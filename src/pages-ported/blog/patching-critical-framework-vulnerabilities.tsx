"use client";

import React from 'react';
import PostShell, { Code, Note } from '@/components/blog/PostShell';

export const PATCHING_IMAGE =
  'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=2000&q=80';

export default function PatchingPost() {
  return (
    <PostShell
      slug="patching-critical-framework-vulnerabilities"
      title="Patching Critical Server and Framework Vulnerabilities Without Panic"
      description="What React2Shell and the Next.js middleware bypass taught me about patching fast: knowing what you run, judging whether a flaw reaches you, shipping the fix in hours and cleaning up afterwards."
      date="December 2, 2026"
      isoDate="2026-12-02"
      readTime="9 min read"
      image={PATCHING_IMAGE}
      imageAlt="A glowing circuit-board pattern on a dark screen, seen at an angle."
      faq={[
        {
          q: 'What was React2Shell?',
          a: 'React2Shell is the nickname for CVE-2025-55182, disclosed in December 2025. A flaw in how React Server Components decoded incoming requests let an attacker run code on the server without logging in. It scored 10.0, the maximum, and affected Next.js App Router sites and other frameworks that use React Server Components until they upgraded.',
        },
        {
          q: 'Is my site affected by a framework vulnerability if it is hosted on Vercel or Netlify?',
          a: 'Sometimes. Hosting platforms can block some attacks at their edge, and a few flaws only affect self-hosted setups, but many vulnerabilities live in your application code and are only fixed by upgrading the package and redeploying. Read the advisory for your hosting setup and upgrade anyway.',
        },
        {
          q: 'How quickly should a critical vulnerability be patched?',
          a: 'For a flaw that allows remote code execution without logging in, the same day if possible. Public exploit code for serious framework bugs has tended to appear within days, and attackers scan the whole internet for vulnerable versions automatically.',
        },
        {
          q: 'Do I need to do anything after upgrading?',
          a: 'If the flaw allowed code to run on your server and your site was exposed before you patched, assume your environment variables may have been read. Rotate API keys, database passwords and other secrets, and check logs for unusual requests from the exposure window.',
        },
      ]}
      cta={{
        heading: 'Not sure what your site is running?',
        body: 'I can check which framework versions your sites use, whether the recent advisories reach them, and set up the alerts so the next one doesn’t catch you out.',
      }}
      related={[
        {
          slug: 'passkeys-and-auth-in-the-age-of-ai',
          title: 'Passkeys and Login in the Age of AI',
          blurb: 'Login that can’t be phished, and safe access for AI agents.',
          image: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=2000&q=80',
        },
        {
          slug: 'getting-the-best-out-of-cloudflare',
          title: 'Getting the Best Out of Cloudflare',
          blurb: 'Caching, security rules and the settings worth changing.',
          image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=2000&q=80',
        },
      ]}
    >
      <p>For years the frameworks I build on rarely made security news. That changed in 2025. In March, Next.js disclosed a way to skip its middleware entirely by sending one extra header. In December, React disclosed React2Shell, a bug in React Server Components that let anyone run code on an affected server without logging in. It scored 10.0 out of 10, and follow-up advisories landed within days of the first fix.</p>

      <p>Neither was the framework teams being careless. Server Components and middleware moved a lot of work from the browser back onto the server, and code on a server that takes requests from the internet is what attackers go after. If you ship React and Next.js, patching is now part of the job, the same as it always was for WordPress.</p>

      <p>This is the routine I use. It’s built so the next critical advisory is a two-hour job rather than a lost week.</p>

      <h2>The two advisories that changed my routine</h2>

      <p><strong>The Next.js middleware bypass (CVE-2025-29927, March 2025).</strong> Next.js used an internal header, <code>x-middleware-subrequest</code>, to stop middleware calling itself in a loop. Anyone could send that header from outside, and the framework would skip the middleware. If your login check lived in middleware, it was gone. Sites on Vercel weren’t affected; self-hosted ones were, until they upgraded or stripped the header at the proxy.</p>

      <p><strong>React2Shell (CVE-2025-55182, December 2025).</strong> React Server Components send data between browser and server in their own format. The code that decoded that format on the server trusted input it shouldn’t have, and a crafted request could run commands. Any App Router site on an affected version was exposed, including plenty that never wrote a Server Action. Hosts rolled out firewall rules quickly and were clear that the rules weren’t a replacement for upgrading. Attacks were reported soon after disclosure, and fixes for two related bugs (one that could hang the server, one that could leak server code) followed in the next week.</p>

      <p>What I took from both: the attack surface was in the framework, not my code, and it was reachable on sites whose owners had no idea they used the feature.</p>

      <h2>Step 1: know what you run, before you need to</h2>

      <p>When an advisory lands, the first question is “which of my sites have this?” If answering means opening every repo by hand, you’ve already lost hours. I keep a short list of every live site with its framework, version, hosting and who to call. It’s a spreadsheet. Nothing fancy.</p>

      <p>For a single project, the lockfile is the source of truth. The version in <code>package.json</code> is a range; what actually ships is what’s locked:</p>

      <Code label="terminal">{`# what's really installed, including packages pulled in by other packages
npm ls next react react-dom react-server-dom-webpack

# known advisories in the dependency tree
npm audit --omit=dev`}</Code>

      <p>Across many repos, turn on GitHub’s Dependabot alerts or Renovate. They read lockfiles and open a pull request when a fix exists, and the alert email is often the fastest notice you’ll get.</p>

      <h2>Step 2: decide quickly whether it reaches you</h2>

      <p>Advisories list affected versions, and they usually say which setups are exposed. I read for three things:</p>

      <ul>
        <li><strong>Is the vulnerable code running on a server I control?</strong> This portfolio is a static export served as plain files, so a Server Components flaw has no server here to attack. A client portal on the App Router does.</li>
        <li><strong>Does hosting change the picture?</strong> The middleware bypass didn’t affect Vercel-hosted apps. React2Shell affected everyone on the vulnerable versions, wherever they ran.</li>
        <li><strong>Can it be reached without logging in?</strong> If yes, it goes to the top of the list.</li>
      </ul>

      <p>If I’m unsure, I treat it as exposed. Upgrading a site that turns out to be fine costs an hour. Guessing wrong the other way can cost the database.</p>

      <h2>Step 3: patch in the smallest possible step</h2>

      <p>Security releases land on every supported line, so you rarely need a major upgrade to get the fix. Move to the patched version of the line you’re on, nothing more:</p>

      <Code label="terminal">{`# stay on your current minor line, e.g. 15.5.x → the patched 15.5 release
npm install next@15.5 react@19.1 react-dom@19.1

npm run build && npm run test
git commit -am "Upgrade Next.js and React for CVE-2025-55182"`}</Code>

      <p>Then it goes out the way everything else does: a preview deployment, a quick click through the pages that matter (log in, a form, checkout if there is one), then production. Having that preview step already in place is what makes a same-day fix realistic.</p>

      <p>This is also where an old framework version hurts. A site three majors behind may have no patched release on its line at all, and an emergency fix becomes an emergency migration. Staying within one major of current is the cheapest security work I do.</p>

      <Note title="If you can’t upgrade today">
        <p>Look for a temporary block. For the middleware bypass, stripping <code>x-middleware-subrequest</code> at your proxy or CDN closed the hole. For React2Shell, managed hosts and Cloudflare shipped firewall rules matching the attack requests. Treat these as a few hours of breathing room. Attackers rework their requests to get past firewall rules, and the published rules said as much.</p>
      </Note>

      <h2>Step 4: clean up after anything that ran code</h2>

      <p>For a flaw that let attackers run code, patching closes the door but doesn’t tell you whether anyone walked through it first. Anything the server could read could have been taken. The standard advice after React2Shell was to rotate every secret on a project that ran a vulnerable version in public:</p>

      <ul>
        <li>Database passwords and connection strings</li>
        <li>API keys for payment, email, CRM and AI providers</li>
        <li>Auth secrets that sign sessions (this logs everyone out, which is fine)</li>
        <li>Webhook signing secrets</li>
      </ul>

      <p>Then read the logs for the exposure window: unusual POST requests to pages that don’t normally get them, new outbound connections, spikes in errors. Usually there’s nothing. You only know that if you look.</p>

      <h2>The routine, written down</h2>

      <ol>
        <li>Keep a list of live sites with framework, version and host.</li>
        <li>Turn on dependency alerts for every repo, and follow the security pages of your framework and host.</li>
        <li>When an advisory lands: is it running, is it reachable, does hosting change anything?</li>
        <li>Patch within the current version line, deploy to preview, check the key pages, ship.</li>
        <li>If you can’t ship today, add a temporary firewall rule and set a deadline.</li>
        <li>After a code-execution flaw, rotate secrets and read the logs.</li>
        <li>Stay within one major version of current so a patch never turns into a migration.</li>
      </ol>

      <p>Most of this is preparation. The sites that took days to patch in December weren’t harder to fix. Their owners just had to work out what they were running first.</p>
    </PostShell>
  );
}
