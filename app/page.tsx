import type { Metadata } from 'next';
import { LandingPage } from '@/components/LandingPage';

export const metadata: Metadata = {
  title: 'GoyGram — Python framework for Telegram',
  description: 'Build Telegram bots or connect user accounts with one asynchronous Python framework and a native Rust core.',
};

export default function HomePage() {
  return <LandingPage locale="en" />;
}
