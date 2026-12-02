import { DurableObject } from 'cloudflare:workers';

// Pages allowed to open a socket. Anything else gets a 403.
const ORIGINS = ['https://www.marcfriedmanportfolio.com', 'https://marcfriedmanportfolio.com'];
const isAllowed = (o) => ORIGINS.includes(o) || /^http:\/\/localhost:\d+$/.test(o || '');

const MAX_PEERS = 50; // per post
const MAX_MSGS_PER_SEC = 40; // per reader; anything over is dropped

const clamp = (n) => (Number.isFinite(n) ? Math.min(1, Math.max(0, n)) : null);

export class Room extends DurableObject {
  async fetch() {
    if (this.ctx.getWebSockets().length >= MAX_PEERS) {
      return new Response('Room full', { status: 429 });
    }
    const { 0: client, 1: server } = new WebSocketPair();
    const id = crypto.randomUUID().slice(0, 8);
    this.ctx.acceptWebSocket(server); // hibernation API: the object sleeps between messages
    server.serializeAttachment({ id, sec: 0, n: 0 });
    server.send(JSON.stringify({ type: 'hello', id }));
    this.broadcast({ type: 'count', n: this.ctx.getWebSockets().length });
    return new Response(null, { status: 101, webSocket: client });
  }

  webSocketMessage(ws, raw) {
    if (typeof raw !== 'string' || raw.length > 200) return;
    const a = ws.deserializeAttachment();
    const sec = Math.floor(Date.now() / 1000);
    if (sec !== a.sec) {
      a.sec = sec;
      a.n = 0;
    }
    if (++a.n > MAX_MSGS_PER_SEC) return;
    ws.serializeAttachment(a);

    let m;
    try {
      m = JSON.parse(raw);
    } catch {
      return;
    }
    if (m.type === 'leave') return this.broadcast({ type: 'leave', id: a.id }, ws);
    const x = clamp(m.x);
    const y = clamp(m.y);
    if (x === null || y === null) return;
    this.broadcast({ type: 'move', id: a.id, x, y }, ws);
  }

  webSocketClose(ws, code, reason) {
    this.gone(ws);
    try {
      ws.close(code, reason); // finish the close handshake
    } catch {
      /* already closed */
    }
  }

  webSocketError(ws) {
    this.gone(ws);
  }

  gone(ws) {
    const { id } = ws.deserializeAttachment() || {};
    const left = this.ctx.getWebSockets().filter((p) => p !== ws).length;
    this.broadcast({ type: 'leave', id }, ws);
    this.broadcast({ type: 'count', n: left }, ws);
  }

  broadcast(msg, except) {
    const out = JSON.stringify(msg);
    for (const peer of this.ctx.getWebSockets()) {
      if (peer === except) continue;
      try {
        peer.send(out);
      } catch {
        /* socket already closing */
      }
    }
  }
}

export default {
  async fetch(req, env) {
    const { pathname } = new URL(req.url);
    const match = pathname.match(/^\/room\/([a-z0-9-]{1,100})$/);
    if (!match) return new Response('Not found', { status: 404 });
    if (req.headers.get('Upgrade') !== 'websocket') {
      return new Response('Expected a WebSocket', { status: 426 });
    }
    if (!isAllowed(req.headers.get('Origin'))) return new Response('Forbidden', { status: 403 });
    return env.ROOM.get(env.ROOM.idFromName(match[1])).fetch(req);
  },
};
