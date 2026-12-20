import { render, screen } from '@testing-library/react';
import Home from '@/app/page';

test('introduces Sydney walking itineraries with a single heading', (): void => {
  render(<Home />);

  expect(screen.getAllByRole('heading')).toHaveLength(1);
  expect(
    screen.getByRole('heading', { level: 1, name: 'What\'s your ideal day out?' }),
  ).toBeVisible();
  expect(screen.getByText('Plan a walking itinerary in Sydney.')).toBeVisible();
});

test('guests can read how planning works without signing in', (): void => {
  render(<Home />);

  expect(screen.getByText(/no account needed/i)).toBeVisible();
  const instructions: HTMLElement = screen.getByText(/choose a start time/i);
  expect(instructions).not.toBeVisible();
  screen.getByText('How it works').click();
  expect(instructions).toBeVisible();
});
