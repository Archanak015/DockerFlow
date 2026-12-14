import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import UsersPage from './UsersPage';
import { userService } from '../../services/api';

jest.mock('../../services/api', () => ({
  userService: {
    getAll: jest.fn(),
    remove: jest.fn(),
  },
}));

const MOCK_USERS = [
  { id: '1', name: 'Aarav Sharma', email: 'aarav@example.com', role: 'admin', createdAt: '2026-01-10T09:00:00.000Z' },
  { id: '2', name: 'Maya Patel', email: 'maya@example.com', role: 'engineer', createdAt: '2026-01-11T09:00:00.000Z' },
];

describe('UsersPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    userService.getAll.mockResolvedValue({ data: MOCK_USERS });
    userService.remove.mockResolvedValue({ success: true });
  });

  test('loads, searches, and deletes a user with confirmation modal', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <UsersPage />
      </MemoryRouter>,
    );

    expect(await screen.findByText('Aarav Sharma')).toBeInTheDocument();
    expect(screen.getByText('Maya Patel')).toBeInTheDocument();

    const searchInput = screen.getByPlaceholderText(/search users/i);
    await user.type(searchInput, 'maya');

    expect(screen.queryByText('Aarav Sharma')).not.toBeInTheDocument();
    expect(screen.getByText('Maya Patel')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /delete maya patel/i }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /^delete user$/i }));

    await waitFor(() => {
      expect(userService.remove).toHaveBeenCalledWith('2');
    });
  });

  test('shows error banner with retry button on API failure', async () => {
    userService.getAll.mockRejectedValueOnce({ message: 'Backend unreachable' });

    render(
      <MemoryRouter>
        <UsersPage />
      </MemoryRouter>,
    );

    expect(await screen.findByText('Backend unreachable')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /retry/i })).toBeInTheDocument();
  });
});
