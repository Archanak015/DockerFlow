import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import UserForm from './UserForm';

describe('UserForm', () => {
  test('validates required fields and email format', async () => {
    const user = userEvent.setup();
    const onSubmit = jest.fn();

    render(<UserForm onSubmit={onSubmit} submitLabel="Create User" />);

    await user.click(screen.getByRole('button', { name: /create user/i }));

    expect(await screen.findByText('Name is required')).toBeInTheDocument();
    expect(screen.getByText('Email is required')).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();

    await user.type(screen.getByLabelText(/full name/i), 'Priya Nair');
    await user.type(screen.getByLabelText(/email address/i), 'invalid-email');
    await user.click(screen.getByRole('button', { name: /create user/i }));

    expect(await screen.findByText('Please enter a valid email address')).toBeInTheDocument();
  });

  test('submits valid user data', async () => {
    const user = userEvent.setup();
    const onSubmit = jest.fn();

    render(<UserForm onSubmit={onSubmit} onCancel={jest.fn()} submitLabel="Save User" />);

    await user.type(screen.getByLabelText(/full name/i), 'Priya Nair');
    await user.type(screen.getByLabelText(/email address/i), 'priya@example.com');
    await user.selectOptions(screen.getByLabelText(/role/i), 'admin');
    await user.click(screen.getByRole('button', { name: /save user/i }));

    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit.mock.calls[0][0]).toEqual({
      name: 'Priya Nair',
      email: 'priya@example.com',
      role: 'admin',
    });
  });
});
