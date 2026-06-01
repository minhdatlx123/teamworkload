import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import App from './App.jsx';

globalThis.ResizeObserver = class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
};

afterEach(cleanup);

describe('App navigation', () => {
  it('keeps the daily overview separate from the reporting dashboard', () => {
    render(<App />);

    expect(screen.getByRole('button', { name: /Tổng quan/i })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByText('Operations Pulse')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Dashboard$/i }));

    expect(screen.getByRole('heading', { name: 'Dashboard' })).toBeInTheDocument();
    expect(screen.getByText('Tạo báo cáo trực quan từ dữ liệu task và team.')).toBeInTheDocument();
    expect(screen.queryByText('Operations Pulse')).not.toBeInTheDocument();
  });
});
