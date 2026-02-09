import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import SummaryBanner from '../SummaryBanner';

describe('SummaryBanner', () => {
    it('renders revenue and target correctly', () => {
        const mockData = {
            revenue: 1420000,
            target: 2000000,
            gapPercent: -29,
            yoyChange: 15
        };

        render(<SummaryBanner data={mockData} />);

        expect(screen.getByText(/QTD Revenue: \$1\.42M/i)).toBeInTheDocument();

        expect(screen.getByText(/Target: \$2\.00M/i)).toBeInTheDocument();

        expect(screen.getByText(/-29% to Goal/i)).toBeInTheDocument();
    });

    it('displays zero revenue correctly', () => {
        const mockData = {
            revenue: 0,
            target: 619785,
            gapPercent: -100,
            yoyChange: 0
        };

        render(<SummaryBanner data={mockData} />);

        expect(screen.getByText(/QTD Revenue: \$0\.00M/i)).toBeInTheDocument();
        expect(screen.getByText(/Target: \$0\.62M/i)).toBeInTheDocument();
    });

    it('displays positive gap with plus sign', () => {
        const mockData = {
            revenue: 2500000,
            target: 2000000,
            gapPercent: 25,
            yoyChange: 30
        };

        render(<SummaryBanner data={mockData} />);

        expect(screen.getByText(/\+25% to Goal/i)).toBeInTheDocument();
    });
});