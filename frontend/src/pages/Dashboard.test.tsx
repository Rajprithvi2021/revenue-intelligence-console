import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Dashboard from '../Dashboard';

global.fetch = vi.fn();

describe('Dashboard', () => {
    beforeEach(() => {
        vi.clearAllMocks();

        (global.fetch as any).mockImplementation((url: string) => {
            if (url.includes('/api/summary')) {
                return Promise.resolve({
                    ok: true,
                    json: () => Promise.resolve({
                        revenue: 0,
                        target: 619785,
                        gapPercent: -100,
                        yoyChange: 0
                    })
                });
            }
            if (url.includes('/api/drivers')) {
                return Promise.resolve({
                    ok: true,
                    json: () => Promise.resolve({
                        pipeline: { value: 6365441, change: 184, history: [0, 0, 666333, 1672352, 2240823, 2494844] },
                        winRate: { value: 0, change: -69, history: [0, 0, 0, 29, 69, 31] },
                        avgDealSize: { value: 0, change: -100, history: [0, 0, 0, 28260, 54788, 34779] },
                        salesCycle: { value: 0, change: -41, history: [0, 0, 0, 38, 41, 48] }
                    })
                });
            }
            if (url.includes('/api/risk-factors')) {
                return Promise.resolve({
                    ok: true,
                    json: () => Promise.resolve([
                        { id: 'risk-1', icon: 'warning', text: '20 Enterprise deals stuck over 30 days' },
                        { id: 'risk-2', icon: 'person_alert', text: 'Rep Varun - Win Rate: 19%' },
                        { id: 'risk-3', icon: 'block', text: '32 Accounts with no recent activity' }
                    ])
                });
            }
            if (url.includes('/api/recommendations')) {
                return Promise.resolve({
                    ok: true,
                    json: () => Promise.resolve([
                        { id: 'rec-1', text: 'Focus on aging deals in Enterprise segment' },
                        { id: 'rec-2', text: 'Coach Ankit to improve closing skills' },
                        { id: 'rec-3', text: 'Increase outreach to inactive accounts' }
                    ])
                });
            }
            if (url.includes('/api/revenue-trend')) {
                return Promise.resolve({
                    ok: true,
                    json: () => Promise.resolve([
                        { month: 'Nov', revenue: 0, target: 0 },
                        { month: 'Dec', revenue: 0, target: 0 },
                        { month: 'Jan', revenue: 0, target: 181715 },
                        { month: 'Feb', revenue: 28260, target: 207359 },
                        { month: 'Mar', revenue: 290850, target: 244409 },
                        { month: 'Apr', revenue: 86503, target: 190480 }
                    ])
                });
            }
            return Promise.reject(new Error('Unknown endpoint'));
        });
    });

    it('renders loading state initially', () => {
        render(<Dashboard />);
        expect(screen.getByRole('progressbar')).toBeInTheDocument();
    });

    it('fetches and displays all dashboard data', async () => {
        render(<Dashboard />);

        await waitFor(() => {
            expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
        });

        expect(screen.getByText('SkyGeni')).toBeInTheDocument();
        expect(screen.getByText(/QTD Revenue/i)).toBeInTheDocument();
        expect(screen.getByText('Revenue Drivers')).toBeInTheDocument();
        expect(screen.getByText('Top Risk Factors')).toBeInTheDocument();
        expect(screen.getByText('Recommended Actions')).toBeInTheDocument();
        expect(screen.getByText(/Revenue Trend/i)).toBeInTheDocument();
    });

    it('makes API calls to all endpoints', async () => {
        render(<Dashboard />);

        await waitFor(() => {
            expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
        });

        expect(global.fetch).toHaveBeenCalledWith('/api/summary');
        expect(global.fetch).toHaveBeenCalledWith('/api/drivers');
        expect(global.fetch).toHaveBeenCalledWith('/api/risk-factors');
        expect(global.fetch).toHaveBeenCalledWith('/api/recommendations');
        expect(global.fetch).toHaveBeenCalledWith('/api/revenue-trend');
    });

    it('displays data from API correctly', async () => {
        render(<Dashboard />);

        await waitFor(() => {
            expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
        });

        expect(screen.getByText(/\$0\.00M/i)).toBeInTheDocument();
        expect(screen.getByText(/\$6\.4M/i)).toBeInTheDocument();
        expect(screen.getByText('20 Enterprise deals stuck over 30 days')).toBeInTheDocument();
        expect(screen.getByText('Focus on aging deals in Enterprise segment')).toBeInTheDocument();
    });

    it('handles segment filter changes', async () => {
        const user = userEvent.setup();
        render(<Dashboard />);

        await waitFor(() => {
            expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
        });

        vi.clearAllMocks();

        const segmentButton = screen.getByRole('combobox');
        await user.click(segmentButton);

        const enterpriseOption = screen.getByRole('option', { name: /enterprise/i });
        await user.click(enterpriseOption);

        await waitFor(() => {
            expect(global.fetch).toHaveBeenCalledWith('/api/summary?segment=Enterprise');
            expect(global.fetch).toHaveBeenCalledWith('/api/drivers?segment=Enterprise');
        });
    });

    it('handles API errors gracefully', async () => {
        (global.fetch as any).mockRejectedValueOnce(new Error('API Error'));

        render(<Dashboard />);

        await waitFor(() => {
            expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
        }, { timeout: 3000 });
    });
});