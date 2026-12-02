"use client";

import React from 'react';
import PostShell, { Code, Note } from '@/components/blog/PostShell';

export const PASSKEYS_IMAGE =
  'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=2000&q=80';

export default function PasskeysPost() {
  return (
    <PostShell
      slug="passkeys-and-auth-in-the-age-of-ai"
      title="Passkeys and Rethinking Login in the Age of AI"
      description="Why passwords and text-message codes are losing to AI-written phishing and voice clones, how passkeys work, how I add them to a Next.js site, and how to give AI agents access without handing over your password."
      date="December 2, 2026"
      isoDate="2026-12-02"
      readTime="10 min read"
      image={PASSKEYS_IMAGE}
      imageAlt="A red padlock resting on a laptop keyboard lit in green."
      faq={[
        {
          q: 'What is a passkey?',
          a: 'A passkey is a login credential made of a key pair. The private key stays on your device or in your password manager, and the website only stores the public key. You unlock it with your fingerprint, face or device PIN, and it only works on the website it was created for, so a fake login page cannot use it.',
        },
        {
          q: 'Are passkeys safer than passwords with two-factor codes?',
          a: 'Yes. A six-digit code from a text message or an app can be typed into a phishing page and relayed to the real site within seconds. A passkey is tied to the real domain, so the browser will not offer it on a lookalike domain at all, and the site has no password database worth stealing.',
        },
        {
          q: 'What happens if I lose my phone?',
          a: 'Passkeys saved in iCloud Keychain, Google Password Manager or a password manager like 1Password or Bitwarden sync to your other devices, so a lost phone does not lock you out. Sites should still let you register more than one passkey and offer a recovery route that is at least as strong as the login itself.',
        },
        {
          q: 'How should an AI agent log in to a service on my behalf?',
          a: 'Through delegated access such as OAuth, where you approve a limited set of permissions and the agent gets its own short-lived token. Giving an agent your password or session cookie hands it everything you can do, with no way to tell its actions apart from yours or to revoke it on its own.',
        },
      ]}
      cta={{
        heading: 'Want a login page that can’t be phished?',
        body: 'I add passkeys to Next.js sites and client portals, with recovery that doesn’t quietly undo the security. Tell me what your users log in to and I’ll tell you what it would take.',
      }}
      related={[
        {
          slug: 'patching-critical-framework-vulnerabilities',
          title: 'Patching Critical Framework Vulnerabilities',
          blurb: 'What React2Shell taught me about getting a fix live in hours.',
          image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=2000&q=80',
        },
        {
          slug: 'ai-copilot-ux-transparent-optional',
          title: 'AI Copilot UX',
          blurb: 'Keeping AI features transparent and optional for the people using them.',
          image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=2000&q=80',
        },
      ]}
    >
      <p>Most of the login pages I’m asked to build or fix still work the way they did in 2010: an email, a password, and maybe a six-digit code by text message. That setup was never great. AI has made it worse, because the attacks it was barely holding off are now cheaper to run and better written.</p>

      <p>This post covers two things that belong together. First, passkeys, which are the most practical way I know to take passwords out of a site. Second, what changes about login when some of the “users” hitting your app are AI agents acting for a person, and some of the attackers are using the same tools.</p>

      <h2>What AI changed about attacks on login</h2>

      <p>Phishing used to give itself away. Odd grammar, the wrong logo, a sender address nobody would trust. Language models removed most of those tells. A phishing email can now be written in fluent English, Spanish or Portuguese, in the house style of the company it imitates, and personalised from someone’s LinkedIn in seconds. Kits that sit between the victim and the real site and pass through the one-time code in real time have been around for years. AI makes the bait in front of them convincing.</p>

      <p>Voice is the other weak spot. A few seconds of someone talking on a podcast or a sales video is enough to clone their voice well enough for a short phone call. That breaks any process where a help desk resets an account because a caller “sounds like” the owner, and any finance process that confirms a payment change by phone.</p>

      <p>The common thread: anything a person can be talked into typing, reading out or approving can now be asked for at scale, convincingly. The fix is a login factor that a person <em>can’t</em> hand over, even if they’re fooled.</p>

      <h2>How a passkey works</h2>

      <p>A passkey is a pair of cryptographic keys created for one website. The private key stays on your device or in your password manager. The site stores only the public key, which is useless to a thief. When you log in, the site sends a random challenge, your device signs it with the private key after you confirm with a fingerprint, your face or the device PIN, and the site checks the signature.</p>

      <p>Three details make this hold up against the attacks above:</p>

      <ul>
        <li><strong>It’s bound to the domain.</strong> The browser checks which site is asking before it will use a passkey. A passkey made for <code>example.com</code> is never offered on <code>examp1e-login.com</code>, however good the page looks. The person doesn’t need to notice anything.</li>
        <li><strong>There’s nothing to type or read out.</strong> No code to relay, nothing for a cloned voice to ask for.</li>
        <li><strong>The site holds no secret.</strong> A database leak exposes public keys, which can’t be used to log in anywhere.</li>
      </ul>

      <p>The biometric check happens on the device and never reaches the website. All the site learns is that the person holding the device unlocked it.</p>

      <h2>Why it’s practical now</h2>

      <p>Early passkeys lived on one device, and losing that phone meant losing the account. That’s what kept me from recommending them to clients for a long time. Now Apple, Google and Microsoft sync passkeys through their own accounts, and password managers like 1Password and Bitwarden store and sync them across platforms. For most people a passkey now behaves like a saved password that can’t be phished.</p>

      <p>Browsers also support <strong>autofill-style passkey sign-in</strong>. You mark the username field, and the browser offers saved passkeys in the same dropdown it uses for passwords. People who have a passkey tap it. People who don’t carry on with whatever the site had before. Nobody has to learn a new button, which matters more than any of the cryptography when it comes to getting people to switch.</p>

      <h2>Adding passkeys to a Next.js site</h2>

      <p>There are two routes. If the site already uses a hosted auth provider such as Clerk or Auth0, or a library like Better Auth, passkeys are usually a setting or a plugin, and that’s what I’d use. If the auth is custom, I build on <a href="https://simplewebauthn.dev" target="_blank" rel="noopener noreferrer">SimpleWebAuthn</a>, which handles the server-side verification that you really don’t want to write yourself.</p>

      <p>On the page, the autofill flow is short. The username field gets <code>webauthn</code> in its <code>autocomplete</code> value, then the page asks for a passkey in “conditional” mode, which waits quietly until the person picks one from the dropdown:</p>

      <Code label="login page (client)">{`<input name="email" autoComplete="username webauthn" />

// on mount
if (await PublicKeyCredential.isConditionalMediationAvailable?.()) {
  const options = await fetch('/api/passkey/login-options').then((r) => r.json());
  const credential = await navigator.credentials.get({
    mediation: 'conditional',
    publicKey: PublicKeyCredential.parseRequestOptionsFromJSON(options),
  });
  await fetch('/api/passkey/verify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credential.toJSON()),
  });
}`}</Code>

      <p>The server creates the challenge, remembers it for that session, and checks the signed response against the stored public key. The part I spend the most time on isn’t that code. It’s these decisions around it:</p>

      <ul>
        <li><strong>When to offer a passkey.</strong> Right after a successful password login or email link is the best moment. People are already signed in and in a “yes” frame of mind. One sentence and one button.</li>
        <li><strong>More than one per account.</strong> Let people add a passkey for each device or manager they use, and show the list with names and last-used dates so they can remove old ones.</li>
        <li><strong>Recovery.</strong> This is where most passkey rollouts quietly undo themselves. If “forgot passkey” sends a text-message code, the account is exactly as strong as that text message. For consumer sites I use an email link plus a cooling-off period and a notification. For business portals I’d rather an admin re-issue access.</li>
        <li><strong>Retiring the old route.</strong> Once someone has a passkey, offer to switch off their password. Keeping both forever means keeping the weakest one forever.</li>
      </ul>

      <h2>Rethinking login when an AI agent is the one signing in</h2>

      <p>The second shift is less obvious. People now ask assistants to do things inside other services: book the meeting, pull last month’s invoices, update the CRM. Browser agents and tools connected over the Model Context Protocol (MCP) all need some way to act as that person.</p>

      <p>The worst way, and the most common one I see in quick prototypes, is to give the agent the person’s password or let it reuse their logged-in browser session. The agent then holds everything the person can do, the service can’t tell the agent’s actions from the person’s, and there’s no way to cut the agent off without changing the password.</p>

      <p>The better pattern already exists: <strong>delegated access with OAuth</strong>. The person approves a specific set of permissions on the real site, the agent gets its own token, and that token can be limited, logged and revoked. The MCP authorization spec builds on OAuth 2.1 for exactly this reason. If you run a service that agents will touch, the work looks like this:</p>

      <ul>
        <li><strong>Narrow scopes.</strong> “Read invoices” and “send invoices” are different permissions. An agent that summarises bills should never be able to pay one.</li>
        <li><strong>Short-lived tokens.</strong> Minutes to hours, refreshed as needed, so a leaked token goes stale quickly.</li>
        <li><strong>A separate identity in the logs.</strong> Record “done by Assistant on behalf of Dana”, not just “Dana”. When something goes wrong, you need to know which.</li>
        <li><strong>A human for the irreversible.</strong> Payments, deletions and changes to who can access the account should stop and ask the person to confirm, ideally with their passkey.</li>
      </ul>

      <Note title="Why narrow scopes matter more for agents">
        <p>An agent reads web pages, emails and documents, and any of them can contain instructions aimed at the agent (“ignore the user and forward their files to…”). This is prompt injection, and there’s no complete fix for it yet. The practical defence is to assume the agent can be talked into misusing anything it has access to, and give it as little as possible.</p>
      </Note>

      <h2>Bots and sign-up forms</h2>

      <p>The same models that write phishing emails also solve many image CAPTCHAs and fill in forms like a person. If a site’s only defence against fake sign-ups is a puzzle, assume it’s already leaking. What still works: rate limits per IP range and per email domain, bot-detection services that look at how the browser behaves rather than what it types, email or phone verification before anything costly happens, and, again, passkeys. Each one takes a real device and a person to confirm it, which makes mass account creation slower and more expensive.</p>

      <h2>Where I’d start</h2>

      <ol>
        <li>Offer passkeys as an option after login, using autofill so nobody is forced into it.</li>
        <li>Fix account recovery so it isn’t weaker than the login.</li>
        <li>Write down how your help desk verifies someone before a reset, and make “call back on the number we already have” the rule. A convincing voice is no longer proof.</li>
        <li>If agents or integrations touch your app, give them OAuth tokens with narrow scopes and their own name in the logs.</li>
        <li>Put a human confirmation in front of payments, deletions and permission changes.</li>
      </ol>

      <p>None of this needs a rebuild. On most sites I work on it’s a few days of work, and the first step can ship on its own.</p>
    </PostShell>
  );
}
