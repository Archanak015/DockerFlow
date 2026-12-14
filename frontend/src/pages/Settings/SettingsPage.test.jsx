import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider } from '../../context/ThemeContext';
import SettingsPage from './SettingsPage';

describe('SettingsPage', () => {
  test('toggles light/dark theme and persists preference', async () => {
    const user = userEvent.setup();

    render(
      <ThemeProvider>
        <SettingsPage />
      </ThemeProvider>,
    );

    expect(screen.getByRole('heading', { name: /^settings$/i })).toBeInTheDocument();
    const toggleBtn = screen.getByRole('button', { name: /switch to/i });
    const initialLabel = toggleBtn.textContent;

    await user.click(toggleBtn);
    expect(toggleBtn.textContent).not.toBe(initialLabel);
    expect(['light', 'dark']).toContain(window.localStorage.getItem('dockerflow-theme'));
  });
});
