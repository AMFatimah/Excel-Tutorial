import { render, screen } from '@testing-library/react';
import App from './App';

test('renders feedback and complaint forms', () => {
  render(<App />);
  const feedbackHeading = screen.getByRole('heading', { name: /Submit Feedback/i });
  const complaintHeading = screen.getByRole('heading', { name: /Submit Complaint/i });
  expect(feedbackHeading).toBeInTheDocument();
  expect(complaintHeading).toBeInTheDocument();
});
