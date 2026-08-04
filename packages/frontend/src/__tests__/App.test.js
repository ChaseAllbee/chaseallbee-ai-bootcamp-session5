import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from '../App';

// Create a test query client
const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

// Mock fetch for tests
global.fetch = jest.fn();

test('renders TODO App heading', async () => {
  global.fetch.mockResolvedValueOnce({
    ok: true,
    json: () => Promise.resolve([]),
  });

  const testQueryClient = createTestQueryClient();

  render(
    <QueryClientProvider client={testQueryClient}>
      <App />
    </QueryClientProvider>
  );

  const headingElement = await screen.findByText(/TODO App/i);
  expect(headingElement).toBeInTheDocument();
});

test('displays empty state message when no todos', async () => {
  global.fetch.mockResolvedValueOnce({
    ok: true,
    json: () => Promise.resolve([]),
  });

  const testQueryClient = createTestQueryClient();

  render(
    <QueryClientProvider client={testQueryClient}>
      <App />
    </QueryClientProvider>
  );

  const emptyMessage = await screen.findByText(/no todos yet/i);
  expect(emptyMessage).toBeInTheDocument();
});

test('deletes a todo when delete button is clicked', async () => {
  const mockTodos = [
    { id: 1, title: 'Test Todo', completed: false },
  ];

  global.fetch
    .mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockTodos),
    })
    .mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({}),
    })
    .mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve([]),
    });

  const testQueryClient = createTestQueryClient();
  const user = userEvent.setup();

  render(
    <QueryClientProvider client={testQueryClient}>
      <App />
    </QueryClientProvider>
  );

  await screen.findByText('Test Todo');

  const deleteButtons = screen.getAllByTestId('delete-button');
  await user.click(deleteButtons[0]);

  await waitFor(() => {
    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining('/1'),
      expect.objectContaining({ method: 'DELETE' })
    );
  });
});

test('displays correct stats for incomplete and completed todos', async () => {
  const mockTodos = [
    { id: 1, title: 'Incomplete 1', completed: false },
    { id: 2, title: 'Incomplete 2', completed: false },
    { id: 3, title: 'Completed 1', completed: true },
  ];

  global.fetch.mockResolvedValueOnce({
    ok: true,
    json: () => Promise.resolve(mockTodos),
  });

  const testQueryClient = createTestQueryClient();

  render(
    <QueryClientProvider client={testQueryClient}>
      <App />
    </QueryClientProvider>
  );

  await screen.findByText('Incomplete 1');

  expect(await screen.findByText('2 items left')).toBeInTheDocument();
  expect(await screen.findByText('1 completed')).toBeInTheDocument();
});

test('shows error message when API fails', async () => {
  global.fetch.mockRejectedValueOnce(new Error('Network error'));

  const testQueryClient = createTestQueryClient();

  render(
    <QueryClientProvider client={testQueryClient}>
      <App />
    </QueryClientProvider>
  );

  const errorMessage = await screen.findByText(/error loading todos/i);
  expect(errorMessage).toBeInTheDocument();
});

afterEach(() => {
  jest.clearAllMocks();
});
