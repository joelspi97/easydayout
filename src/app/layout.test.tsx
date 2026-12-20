import { render, screen, within } from '@testing-library/react';
import RootLayout from './layout';

test('the guest shell offers both account actions and footer links', (): void => {
  render(<RootLayout params={Promise.resolve({})}>Home</RootLayout>, {
    container: document,
  });

  const main: HTMLElement = screen.getByRole('main');
  expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute(
    'href',
    `#${main.id}`,
  );
  expect(main).toHaveAttribute('tabindex', '-1');

  const nav: ReturnType<typeof within> = within(screen.getByRole('navigation'));
  expect(nav.getByRole('button', { name: 'Sign in' })).toBeVisible();
  expect(nav.getByRole('button', { name: 'Sign up' })).toBeVisible();

  const footer: ReturnType<typeof within> = within(screen.getByRole('contentinfo'));
  expect(footer.getByRole('link', { name: 'Privacy Notice' })).toHaveAttribute(
    'href',
    '/privacy-notice',
  );
  expect(footer.getByRole('link', { name: 'Made by Joel Spinelli' })).toHaveAttribute(
    'href',
    'https://joel-spinelli.com/',
  );
});
