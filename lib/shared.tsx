import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

export function baseOptions(locale: 'en' | 'ru') {
  return {
    nav: {
      title: 'GoyGram',
      url: locale === 'ru' ? '/ru' : '/',
    },
    githubUrl: 'https://github.com/GoyGram/GoyGram',
    links: [
      {
        type: 'main' as const,
        text: locale === 'ru' ? 'Бенчмарки' : 'Benchmarks',
        url: locale === 'ru' ? '/ru/docs/Benchmarks' : '/docs/Benchmarks',
        active: 'nested-url' as const,
      },
    ],
    sidebar: {
      collapsible: false,
    },
  } satisfies BaseLayoutProps & { sidebar: { collapsible: boolean } };
}
