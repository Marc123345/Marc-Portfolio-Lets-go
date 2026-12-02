"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from 'react';

/*
  Live cursors for /blog/multiplayer-cursors-in-react.
  Talks to the `blog-cursors` Cloudflare Worker (cursors-worker/ in this repo):
  one Durable Object per post relays { x, y } between everyone reading it.
  Positions are fractions of the wrapped element, so they land on roughly the
  same paragraph whatever the reader's screen width.
*/

const SERVER = process.env.NEXT_PUBLIC_CURSORS_URL || 'wss://cursors.marcfriedmanportfolio.com';

const COLORS = ['#A3D1FF', '#FFB4A2', '#B8F2C8', '#F6E27F', '#D7B8FF', '#8FE3F0'];
const ADJ = ['Quiet', 'Curious', 'Swift', 'Sunny', 'Patient', 'Brisk', 'Gentle', 'Lucky'];
const ANIMAL = ['Heron', 'Otter', 'Fox', 'Lynx', 'Wren', 'Badger', 'Koi', 'Moth'];

const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
export const colorFor = (id: string) => COLORS[hash(id) % COLORS.length];
export const nameFor = (id: string) => `${ADJ[hash(id) % ADJ.length]} ${ANIMAL[hash(id + 'x') % ANIMAL.length]}`;

type Peer = { x: number; y: number; seen: number };
type Status = 'connecting' | 'live' | 'offline';
type Presence = { status: Status; count: number; me: string | null };

const PresenceContext = createContext<Presence>({ status: 'connecting', count: 0, me: null });
export const usePresence = () => useContext(PresenceContext);

export default function LiveCursors({ room, children }: { room: string; children: React.ReactNode }) {
  const areaRef = useRef<HTMLDivElement>(null);
  const [peers, setPeers] = useState<Record<string, Peer>>({});
  const [presence, setPresence] = useState<Presence>({ status: 'connecting', count: 0, me: null });

  useEffect(() => {
    let ws: WebSocket | null = null;
    let retry = 0;
    let retryTimer: ReturnType<typeof setTimeout> | undefined;
    let closed = false;
    let pending: { x: number; y: number } | null = null;
    let lastSent = 0;
    let flushTimer: ReturnType<typeof setTimeout> | undefined;

    const send = (msg: object) => ws?.readyState === WebSocket.OPEN && ws.send(JSON.stringify(msg));

    const connect = () => {
      ws = new WebSocket(`${SERVER}/room/${room}`);
      ws.onopen = () => {
        retry = 0;
        setPresence((p) => ({ ...p, status: 'live' }));
      };
      ws.onmessage = (e) => {
        const m = JSON.parse(e.data);
        if (m.type === 'hello') setPresence((p) => ({ ...p, me: m.id }));
        if (m.type === 'count') setPresence((p) => ({ ...p, count: m.n }));
        if (m.type === 'move') setPeers((all) => ({ ...all, [m.id]: { x: m.x, y: m.y, seen: Date.now() } }));
        if (m.type === 'leave')
          setPeers((all) => {
            const next = { ...all };
            delete next[m.id];
            return next;
          });
      };
      ws.onclose = () => {
        setPeers({});
        setPresence((p) => ({ ...p, status: 'offline', count: 0 }));
        if (closed) return;
        retry = Math.min(retry + 1, 6);
        retryTimer = setTimeout(connect, 1000 * 2 ** retry); // 2s, 4s … 64s
      };
    };
    connect();

    // Send at most every 50 ms; the latest position wins.
    const flush = () => {
      flushTimer = undefined;
      if (!pending) return;
      send(pending);
      pending = null;
      lastSent = performance.now();
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || !areaRef.current) return;
      const r = areaRef.current.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      if (x < 0 || x > 1 || y < 0 || y > 1) return;
      pending = { x, y };
      if (flushTimer) return;
      flushTimer = setTimeout(flush, Math.max(0, 50 - (performance.now() - lastSent)));
    };
    const onLeave = () => send({ type: 'leave' });
    const onVisibility = () => document.visibilityState === 'hidden' && onLeave();

    window.addEventListener('pointermove', onMove);
    document.documentElement.addEventListener('mouseleave', onLeave);
    document.addEventListener('visibilitychange', onVisibility);

    // Drop cursors that have been still for a minute.
    const sweep = setInterval(() => {
      const cutoff = Date.now() - 60_000;
      setPeers((all) => Object.fromEntries(Object.entries(all).filter(([, p]) => p.seen > cutoff)));
    }, 10_000);

    return () => {
      closed = true;
      clearTimeout(retryTimer);
      clearTimeout(flushTimer);
      clearInterval(sweep);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      ws?.close();
    };
  }, [room]);

  return (
    <PresenceContext.Provider value={presence}>
      <div ref={areaRef} className="relative">
        {children}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {Object.entries(peers).map(([id, p]) => (
            <div
              key={id}
              className="absolute transition-[left,top] duration-100 ease-linear motion-reduce:transition-none"
              style={{ left: `${p.x * 100}%`, top: `${p.y * 100}%` }}
            >
              <svg width="18" height="20" viewBox="0 0 18 20" style={{ color: colorFor(id) }}>
                <path d="M1 1l15 7.5-6.5 1.8L6.6 18z" fill="currentColor" stroke="#000" strokeWidth="1.2" strokeLinejoin="round" />
              </svg>
              <span
                className="ml-3 -mt-1 inline-block rounded-md px-2 py-0.5 font-mono text-[11px] text-black whitespace-nowrap"
                style={{ background: colorFor(id) }}
              >
                {nameFor(id)}
              </span>
            </div>
          ))}
        </div>
      </div>
      <PresencePill />
    </PresenceContext.Provider>
  );
}

function PresencePill() {
  const { status, count } = usePresence();
  const others = Math.max(0, count - 1);
  const label =
    status === 'live'
      ? others === 0
        ? 'Just you reading right now'
        : `${others} other ${others === 1 ? 'person' : 'people'} reading now`
      : status === 'connecting'
        ? 'Connecting to live cursors…'
        : 'Live cursors offline';
  return (
    <div
      role="status"
      className="fixed bottom-5 left-5 z-40 flex items-center gap-2 rounded-full bg-[#141414]/90 border border-white/10 px-4 py-2 font-mono text-xs text-white/80 backdrop-blur"
    >
      <span className={`h-2 w-2 rounded-full ${status === 'live' ? 'bg-[#B8F2C8] animate-pulse' : 'bg-white/30'}`} />
      {label}
    </div>
  );
}

/** In-article card that shows your own name and colour, plus the live count. */
export function PresenceCard() {
  const { status, count, me } = usePresence();
  return (
    <div className="not-prose ui-card p-6 my-10">
      <p className="font-mono text-[11px] tracking-[0.25em] uppercase text-white/50 mb-4">Live on this page</p>
      {status === 'live' && me ? (
        <>
          <p className="text-white text-lg mb-2">
            You&rsquo;re{' '}
            <span className="rounded-md px-2 py-0.5 font-mono text-sm text-black" style={{ background: colorFor(me) }}>
              {nameFor(me)}
            </span>{' '}
            to everyone else here.
          </p>
          <p className="text-white/70">
            {count <= 1
              ? 'Nobody else is reading at the moment. Open this post in a second window and move the mouse in one of them to watch your other cursor show up.'
              : `${count} people have this post open right now, you included. Move your mouse and they can see where you are.`}
          </p>
        </>
      ) : (
        <p className="text-white/70">
          {status === 'connecting'
            ? 'Connecting…'
            : 'The cursor server isn’t answering right now, so you’re reading this one alone. The code below still works the same way.'}
        </p>
      )}
    </div>
  );
}
