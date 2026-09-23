import Link from 'next/link';

const paths = [
  {
    title: 'Drop-in widget',
    body: 'A hosted, branded code-entry UI in an iframe. React, Vue, or any framework.',
    href: '/docs/widget',
  },
  {
    title: 'Verify API',
    body: 'Send a code, check it. Two calls from your server, your own UI.',
    href: '/docs/verify-api',
  },
  {
    title: 'Node SDK',
    body: '@cubis/verifyme — typed, zero dependencies, server and browser.',
    href: '/docs/sdk',
  },
];

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center gap-10 px-4 py-16">
      <div className="flex flex-col gap-4">
        <p className="text-sm font-medium text-fd-primary">Verifyme documentation</p>
        <h1 className="text-4xl font-semibold tracking-tight">
          One-time codes, without the plumbing.
        </h1>
        <p className="max-w-2xl text-lg text-fd-muted-foreground">
          Verifyme sends and checks verification codes over SMS, email, WhatsApp
          and Telegram, with routing, a firewall and an embeddable widget built in.
        </p>
        <div className="flex gap-3">
          <Link
            href="/docs/quickstart"
            className="rounded-lg bg-fd-primary shadow-sm transition-opacity hover:opacity-90 px-4 py-2 text-sm font-medium text-fd-primary-foreground"
          >
            Quickstart
          </Link>
          <Link href="/docs" className="rounded-lg border bg-fd-card px-4 py-2 text-sm font-medium transition-colors hover:bg-fd-accent">
            Read the docs
          </Link>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {paths.map((p) => (
          <Link
            key={p.href}
            href={p.href}
            className="rounded-xl border bg-fd-card p-5 shadow-sm transition-colors hover:border-fd-primary/40"
          >
            <h2 className="font-medium">{p.title}</h2>
            <p className="mt-1 text-sm text-fd-muted-foreground">{p.body}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
