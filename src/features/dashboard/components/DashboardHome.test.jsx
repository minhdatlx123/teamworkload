import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { DashboardHome } from './DashboardHome.jsx';

afterEach(() => {
  cleanup();
});

describe('DashboardHome', () => {
  it('renders the reporting placeholder without Operations Hub widgets', () => {
    render(<DashboardHome />);

    expect(screen.getByRole('heading', { name: 'Dashboard' })).toBeInTheDocument();
    expect(screen.getByText('Tạo báo cáo trực quan từ dữ liệu task và team.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '+ Tạo dashboard' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Mẫu dashboard' })).toBeInTheDocument();
    expect(screen.getByText('Dashboard sẽ sync dữ liệu từ Task Tracker, Thành viên, Cơ cấu và WorkTree.')).toBeInTheDocument();
    expect(screen.queryByText('Operations Pulse')).not.toBeInTheDocument();
    expect(screen.queryByText('My Tasks')).not.toBeInTheDocument();
  });
});
