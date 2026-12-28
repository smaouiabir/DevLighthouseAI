// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders DevLighthouseAI title', () => {
    render(<App />);
    const titleElement = screen.getByText(/DevLighthouseAI/i);
    expect(titleElement).toBeInTheDocument();
});
