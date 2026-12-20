import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactElement } from 'react';
import { button, paddedLink, panel, primaryAction, primaryButton } from './styles';
import './globals.css';

const accountButton: string = `${button} p-2.5 text-sm leading-normal`;

const footerLink: string =
  `${paddedLink} hover:text-primary hover:underline focus-visible:text-primary focus-visible:underline`;

export const metadata: Metadata = {
  description: 'Plan a Sydney walking itinerary around your interests and the time you have. Explore as a guest without an account.',
  icons: { icon: '/images/logo.svg' },
  title: 'EasyDayOut | Plan a day out in Sydney',
};

export default function RootLayout({ children }: LayoutProps<'/'>): ReactElement {
  return (
    <html lang="en-AU">
      <body className="flex min-h-dvh flex-col bg-background font-sans text-text antialiased">
        <a
          className="sr-only self-center bg-surface font-bold underline focus:not-sr-only focus:my-2"
          href="#main"
        >
          <span className="block px-4 py-2">Skip to content</span>
        </a>
        <header className="bg-surface">
          <nav
            aria-label="Main"
            className="flex flex-wrap items-center justify-between gap-x-1 gap-y-2 px-gutter py-2"
          >
            <Link
              aria-label="EasyDayOut home"
              className={`${paddedLink} flex items-center gap-[0.25em] text-brand font-extrabold tracking-[-0.055em]`}
              href="/"
            >
              <span className="aspect-84/68 w-[1.8em] bg-[url('/images/logo.svg')] bg-contain bg-center bg-no-repeat" />
              <span>
                EasyDayOut
                <span className="hidden text-xs font-semibold tracking-normal sm:block">
                  Your day, planned in seconds.
                </span>
              </span>
            </Link>
            <div className="flex flex-wrap gap-5">
              <button
                className={`${accountButton} border-primary bg-surface text-primary hover:bg-primary hover:text-on-primary focus-visible:bg-primary focus-visible:text-on-primary`}
                popoverTarget="account"
                type="button"
              >
                Sign in
              </button>
              <button
                className={`${accountButton} ${primaryButton}`}
                popoverTarget="account"
                type="button"
              >
                Sign up
              </button>
            </div>
            <div
              className={`${panel} mx-auto mt-2 mb-auto border-border open:w-[calc(100%-2rem)]`}
              id="account"
              popover="auto"
            >
              <p className="mb-4">
                Sign in and sign up aren't available yet. You can plan as a guest without an account.
              </p>
              <button
                className={primaryAction}
                popoverTarget="account"
                popoverTargetAction="hide"
                type="button"
              >
                Close
              </button>
            </div>
          </nav>
        </header>
        <main className="flex flex-1 flex-col" id="main" tabIndex={-1}>
          {children}
        </main>
        <footer className="flex flex-wrap items-center justify-between gap-2 bg-surface px-gutter py-2 text-sm leading-6 font-bold">
          <Link className={footerLink} href="/privacy-notice">Privacy Notice</Link>
          <a className={footerLink} href="https://joel-spinelli.com/">Made by Joel Spinelli</a>
        </footer>
      </body>
    </html>
  );
}
