import type { Metadata } from 'next';
import { LandingPage } from '@/components/LandingPage';

export const metadata: Metadata = {
  title: 'GoyGram — Python-фреймворк для Telegram',
  description: 'Создавайте ботов и подключайте пользовательские аккаунты Telegram на Python с нативным ядром на Rust.',
};

export default function RuHomePage() {
  return <LandingPage locale="ru" />;
}
