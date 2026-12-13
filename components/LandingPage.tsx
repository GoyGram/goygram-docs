import Image from 'next/image';
import { ArrowDownRight, ArrowRight, ArrowUpRight, GitFork } from 'lucide-react';
import { CopyInstall } from '@/components/CopyInstall';

const repo = 'https://github.com/GoyGram/GoyGram';
const telegramChannel = 'https://t.me/goygram_lib';
type Locale = 'en' | 'ru';

function example(greeting: string) {
  return [
    'import asyncio',
    'from os import environ',
    'from goygram import GoyGram',
    '',
    'app = GoyGram(bot_token=environ["TELEGRAM_BOT_TOKEN"])',
    '',
    '@app.on_cmd("start")',
    'async def start(message):',
    '    await message.reply("' + greeting + '")',
    '',
    'asyncio.run(app.run())',
  ];
}

const copy = {
  en: {
    skip: 'Skip to content',
    navigation: 'Main navigation',
    docs: 'Docs',
    languageLabel: 'Сайт на русском',
    eyebrow: 'PYTHON FRAMEWORK / TELEGRAM',
    hero: 'Build for',
    intro: 'GoyGram 2.0 brings native MTProto networking, secret chats, calls, and live streams to Python.',
    readDocs: 'Read the docs',
    chooseTransport: 'Choose a transport',
    telegramChannel: 'Telegram channel',
    greeting: 'Hello from GoyGram',
    exampleLabel: 'Minimal Telegram bot Python example',
    install: {
      copy: 'Copy install command',
      copied: 'Install command copied.',
      failed: 'Could not copy. You can select the command to copy it.',
    },
    startHere: 'START HERE',
    transportHeading: ['Two transports.', 'One client.'],
    paths: [
      { id: '01', title: 'Bot API', slug: 'Quick-Start-Bot-API', description: 'Build a Telegram bot with BotFather. Receive updates by polling or via an HTTPS webhook.', action: 'Build a bot' },
      { id: '02', title: 'MTProto', slug: 'Quick-Start-MTProto-Userbot', description: 'Connect a user account. Work with Telegram sessions, raw methods, and file transfers.', action: 'Connect an account' },
    ],
    reference: 'REFERENCE',
    readingHeading: 'Go deeper.',
    reading: [
      { title: 'Installation', slug: 'Installation', description: 'Supported platforms, wheels, and source builds.' },
      { title: 'Client reference', slug: 'GoyGram-Client-Reference', description: 'Methods, configuration, and event objects.' },
      { title: 'Benchmarks', slug: 'Benchmarks', description: 'Results and the conditions measured.' },
      { title: 'Native networking', slug: 'Native-Networking', description: 'Routes, proxies and parallel transfers.' },
      { title: 'Secret chats', slug: 'Secret-Chats', description: 'Request, verify and send encrypted messages.' },
      { title: 'Calls and live streams', slug: 'Voice-Video-and-Live-Streams', description: 'Voice, video, group calls and RTMP.' },
    ],
    wiki: 'Open the source Wiki',
    footerLinks: 'Footer links',
    source: 'Source',
  },
  ru: {
    skip: 'Перейти к содержанию',
    navigation: 'Основная навигация',
    docs: 'Документация',
    languageLabel: 'Website in English',
    eyebrow: 'PYTHON-ФРЕЙМВОРК ДЛЯ TELEGRAM',
    hero: 'Код для',
    intro: 'GoyGram 2.0: сетевой движок MTProto на Rust, секретные чаты, звонки и трансляции из Python.',
    readDocs: 'Читать документацию',
    chooseTransport: 'Выбрать транспорт',
    telegramChannel: 'Канал в Telegram',
    greeting: 'Привет от GoyGram',
    exampleLabel: 'Простейший бот Telegram на Python',
    install: {
      copy: 'Копировать команду установки',
      copied: 'Команда установки скопирована.',
      failed: 'Не удалось скопировать. Выделите команду и скопируйте её вручную.',
    },
    startHere: 'БЫСТРЫЙ СТАРТ',
    transportHeading: ['Два транспорта.', 'Один клиент.'],
    paths: [
      { id: '01', title: 'Bot API', slug: 'Quick-Start-Bot-API', description: 'Создайте бота через BotFather. Получайте обновления через опрос или HTTPS-вебхук.', action: 'Создать бота' },
      { id: '02', title: 'MTProto', slug: 'Quick-Start-MTProto-Userbot', description: 'Подключите свой аккаунт. Работайте с сессиями, методами Telegram и файлами.', action: 'Подключить аккаунт' },
    ],
    reference: 'СПРАВОЧНИК',
    readingHeading: 'Подробнее',
    reading: [
      { title: 'Установка', slug: 'Installation', description: 'Поддерживаемые платформы, колёса и сборка из исходников.' },
      { title: 'Справочник клиента', slug: 'GoyGram-Client-Reference', description: 'Методы, настройки и объекты событий.' },
      { title: 'Бенчмарки', slug: 'Benchmarks', description: 'Результаты и условия замеров.' },
      { title: 'Сетевой движок', slug: 'Native-Networking', description: 'Маршруты, прокси и параллельная передача файлов.' },
      { title: 'Секретные чаты', slug: 'Secret-Chats', description: 'Приглашения, проверка ключа и зашифрованные сообщения.' },
      { title: 'Звонки и трансляции', slug: 'Voice-Video-and-Live-Streams', description: 'Голос, видео, групповые звонки и RTMP.' },
    ],
    wiki: 'Открыть Wiki на GitHub',
    footerLinks: 'Ссылки в подвале',
    source: 'Исходники',
  },
};

export function LandingPage({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const prefix = locale === 'ru' ? '/ru' : '';
  const home = prefix || '/';
  const alternate = locale === 'ru' ? '/' : '/ru';
  const alternateLocale = locale === 'ru' ? 'en' : 'ru';
  const code = example(c.greeting);
  const docs = (slug: string) => prefix + '/docs/' + slug;
  return (
    <div className="gg-home" lang={locale}>
      <a className="gg-skip" href="#main-content">{c.skip}</a>
      <header className="gg-masthead">
        <div className="gg-wrap gg-topline">
          <a href={home} className="gg-wordmark" aria-current="page">GoyGram<span aria-hidden="true">.</span></a>
          <nav aria-label={c.navigation}>
            <a href={docs("Home")}>{c.docs}</a>
            <a className="gg-nav-bench" href={docs("Benchmarks")}>{c.reading[2].title}</a>
            <a href={repo}>GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
            <a className="gg-lang" href={alternate} hrefLang={alternateLocale} lang={alternateLocale} aria-label={c.languageLabel}>{alternateLocale.toUpperCase()}</a>
          </nav>
        </div>
      </header>

      <main id="main-content">
        <section className="gg-wrap gg-hero" aria-labelledby="home-heading">
          <div className="gg-hero-copy">
            <p className="gg-index"><span aria-hidden="true"></span> {c.eyebrow}</p>
            <h1 id="home-heading">{c.hero}<br /><span>Telegram.</span></h1>
            <p className="gg-intro">{c.intro}</p>
            <div className="gg-actions">
              <a className="gg-primary" href={docs("Home")}>{c.readDocs} <ArrowRight size={18} aria-hidden="true" /></a>
              <a className="gg-secondary" href="#transports">{c.chooseTransport} <ArrowDownRight size={17} aria-hidden="true" /></a>
              <a className="gg-secondary" href={telegramChannel}>{c.telegramChannel} <ArrowUpRight size={17} aria-hidden="true" /></a>
            </div>
            <CopyInstall command="pip install goygram" labels={c.install} />
          </div>

          <figure className="gg-example">
            <div className="gg-plate">
              <Image src="/brand/goygram.png" width={1672} height={941} alt="" sizes="(max-width: 760px) 90vw, 520px" preload />
              <span className="gg-plate-index" aria-hidden="true">GG / 01</span>
              <GitFork className="gg-plate-symbol" size={19} aria-hidden="true" />
            </div>
            <figcaption><span>start.py</span><span>BOT API / PYTHON</span></figcaption>
            <pre tabIndex={0} aria-label={c.exampleLabel}><code>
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
              <p className="gg-index">01 / {c.startHere}</p>
              <h2 id="transport-heading">{c.transportHeading[0]}<br />{c.transportHeading[1]}</h2>
            </div>
            <div className="gg-paths">
              {c.paths.map((path) => (
                <a href={docs(path.slug)} key={path.id} className="gg-path">
                  <span className="gg-path-id" aria-hidden="true">{path.id}</span>
                  <div><h3>{path.title}</h3><p>{path.description}</p><span className="gg-path-action">{path.action}</span></div>
                  <ArrowUpRight size={22} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="gg-wrap gg-reading" aria-labelledby="reading-heading">
          <p className="gg-index">02 / {c.reference}</p>
          <h2 id="reading-heading">{c.readingHeading}</h2>
          <ul>
            {c.reading.map((item) => (
              <li key={item.slug}>
                <a href={docs(item.slug)}><strong>{item.title}</strong><span>{item.description}</span><ArrowUpRight size={19} aria-hidden="true" /></a>
              </li>
            ))}
          </ul>
          <a className="gg-wiki" href={repo + '/wiki'}>{c.wiki} <ArrowUpRight size={15} aria-hidden="true" /></a>
        </section>
      </main>

      <footer className="gg-footer"><div className="gg-wrap">
        <a href={home} className="gg-wordmark">GoyGram<span aria-hidden="true">.</span></a>
        <nav aria-label={c.footerLinks}>
          <a href="https://pypi.org/project/goygram/">PyPI <ArrowUpRight size={14} aria-hidden="true" /></a>
          <a href={repo}>{c.source} <ArrowUpRight size={14} aria-hidden="true" /></a>
        </nav>
      </div></footer>
    </div>
  );
}
