import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import HomePage from './HomePage';

describe('HomePage', () => {
  test('renders hero heading, quick links, and tech stack', () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { name: /dockerflow devops & observability console/i }),
    ).toBeInTheDocument();
    expect(screen.getByText('Live Dashboard')).toBeInTheDocument();
    expect(screen.getAllByText('Docker Compose').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Prometheus').length).toBeGreaterThan(0);
  });
});
