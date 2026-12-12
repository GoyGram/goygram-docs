import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowDownRight, ArrowRight, ArrowUpRight, GitFork } from 'lucide-react';
import { CopyInstall } from '@/components/CopyInstall';

export const metadata: Metadata = {
  title: 'GoyGram — Python framework for Telegram',
  description: 'Build Telegram bots or connect user accounts with one asynchronous Python framework and a native Rust core.',
};

const repo = 'https://github.com/GoyGram/GoyGram';

const code = [
  'import asyncio',
  'from os import environ',
  'from goygram import GoyGram',
  '',
  'app = GoyGram(bot_token=environ["BOT_TOKEN"])',
  '',
  '@app.on_cmd("start")',
  'async def start(message):',
  '    await message.reply("Hello from GoyGram")',
  '',
  'asyncio.run(app.run())',
];

const paths = [
  {
    id: '01',
    title: 'Bot API',
    description: 'Build a Telegram bot with BotFather. Receive updates by polling or via an HTTPS webhook.',
    href: '/docs/Quick-Start-Bot-API',
    action: 'Build a bot',
  },
  {
    id: '02',
    title: 'MTProto',
    description: 'Connect a user account. Work with Telegram sessions, raw methods, and file transfers.',
    href: '/docs/Quick-Start-MTProto-Userbot',
    action: 'Connect an account',
  },
];

const reading = [
  { title: 'Installation', href: '/docs/Installation', description: 'Supported platforms, wheels, and source builds.' },
  { title: 'Client reference', href: '/docs/GoyGram-Client-Reference', description: 'Methods, configuration, and event objects.' },
  { title: 'Benchmarks', href: '/docs/Benchmarks', description: 'Results and the conditions measured.' },
];

export default function HomePage() {
  return (
    <div className="gg-home">
      <a className="gg-skip" href="#main-content">Skip to content</a>
      <header className="gg-masthead">
        <div className="gg-wrap gg-topline">
          <a href="/" className="gg-wordmark" aria-current="page">GoyGram<span aria-hidden="true">.</span></a>
          <nav aria-label="Main navigation">
            <a href="/docs/Home">Docs</a>
            <a className="gg-nav-bench" href="/docs/Benchmarks">Benchmarks</a>
            <a href={repo}>GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
            <a className="gg-lang" href="/ru/docs/Home" hrefLang="ru" lang="ru" aria-label="Документация на русском">RU</a>
          </nav>
        </div>
      </header>

      <main id="main-content">
        <section className="gg-wrap gg-hero" aria-labelledby="home-heading">
          <div className="gg-hero-copy">
            <p className="gg-index"><span aria-hidden="true"></span> PYTHON FRAMEWORK / TELEGRAM</p>
            <h1 id="home-heading">Build for<br /><span>Telegram.</span></h1>
            <p className="gg-intro">One async Python framework for bots and user accounts, with a native Rust core.</p>
            <div className="gg-actions">
              <a className="gg-primary" href="/docs/Home">Read the docs <ArrowRight size={18} aria-hidden="true" /></a>
              <a className="gg-secondary" href="#transports">Choose a transport <ArrowDownRight size={17} aria-hidden="true" /></a>
            </div>
            <CopyInstall command="pip install goygram" />
          </div>

          <figure className="gg-example">
            <div className="gg-plate">
              <Image src="/brand/goygram.png" width={1672} height={941} alt="" sizes="(max-width: 760px) 90vw, 520px" preload />
              <span className="gg-plate-index" aria-hidden="true">GG / 01</span>
              <GitFork className="gg-plate-symbol" size={19} aria-hidden="true" />
            </div>
            <figcaption><span>start.py</span><span>BOT API / PYTHON</span></figcaption>
            <pre tabIndex={0} aria-label="Minimal Telegram bot Python example"><code>
              {code.map((line, index) => (
                <span key={index} className={line.startsWith('@') || line.includes('await ') ? 'gg-code-em' : undefined}>
                  {line}{index < code.length - 1 ? '\n' : ''}
                </span>
              ))}
            </code></pre>
          </figure>
        </section>

        <div className="gg-meta"><div className="gg-wrap">
          <span>CPython 3.13+</span><span>BOT API + MTPROTO</span><span>AGPL-3.0</span>
        </div></div>

        <section id="transports" className="gg-transport-section" aria-labelledby="transport-heading">
          <div className="gg-wrap gg-transport-grid">
            <div>
              <p className="gg-index">01 / START HERE</p>
              <h2 id="transport-heading">Two transports.<br />One client.</h2>
            </div>
            <div className="gg-paths">
              {paths.map((path) => (
                <a href={path.href} key={path.id} className="gg-path">
                  <span className="gg-path-id" aria-hidden="true">{path.id}</span>
                  <div><h3>{path.title}</h3><p>{path.description}</p><span className="gg-path-action">{path.action}</span></div>
                  <ArrowUpRight size={22} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="gg-wrap gg-reading" aria-labelledby="reading-heading">
          <p className="gg-index">02 / REFERENCE</p>
          <h2 id="reading-heading">Go deeper.</h2>
          <ul>
            {reading.map((item) => (
              <li key={item.href}>
                <a href={item.href}><strong>{item.title}</strong><span>{item.description}</span><ArrowUpRight size={19} aria-hidden="true" /></a>
              </li>
            ))}
          </ul>
          <a className="gg-wiki" href={repo + '/wiki'}>Open the source Wiki <ArrowUpRight size={15} aria-hidden="true" /></a>
        </section>
      </main>

      <footer className="gg-footer"><div className="gg-wrap">
        <a href="/" className="gg-wordmark">GoyGram<span aria-hidden="true">.</span></a>
        <nav aria-label="Footer links">
          <a href="https://pypi.org/project/goygram/">PyPI <ArrowUpRight size={14} aria-hidden="true" /></a>
          <a href={repo}>Source <ArrowUpRight size={14} aria-hidden="true" /></a>
        </nav>
      </div></footer>
    </div>
  );
}
