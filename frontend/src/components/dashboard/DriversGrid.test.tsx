import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import DriversGrid from '../DriversGrid';

describe('DriversGrid', () => {
    it('renders all driver metrics correctly', () => {
        const mockData = {
            pipeline: {
                value: 6365441,
                change: 184,
                history: [0, 0, 666333, 1672352, 2240823, 2494844]
            },
            winRate: {
                value: 0,
                change: -69,
                history: [0, 0, 0, 29, 69, 31]
            },
            avgDealSize: {
                value: 0,
                change: -100,
                history: [0, 0, 0, 28260, 54788, 34779]
            },
            salesCycle: {
                value: 0,
                change: -41,
                history: [0, 0, 0, 38, 41, 48]
            }
        };

        render(<DriversGrid data={mockData} />);

        expect(screen.getByText('Revenue Drivers')).toBeInTheDocument();

        expect(screen.getByText('Pipeline Value')).toBeInTheDocument();
        expect(screen.getByText('Win Rate')).toBeInTheDocument();
        expect(screen.getByText('Avg Deal Size')).toBeInTheDocument();
        expect(screen.getByText('Sales Cycle')).toBeInTheDocument();

        expect(screen.getByText(/\$6\.4M/i)).toBeInTheDocument();
        expect(screen.getByText(/0%/i)).toBeInTheDocument();
        expect(screen.getByText(/\$0\.0K/i)).toBeInTheDocument();
        expect(screen.getByText(/0 Days/i)).toBeInTheDocument();
    });

    it('displays positive and negative changes correctly', () => {
        const mockData = {
            pipeline: {
                value: 6365441,
                change: 184,
                history: [0, 0, 666333, 1672352, 2240823, 2494844]
            },
            winRate: {
                value: 50,
                change: -10,
                history: [0, 0, 0, 29, 69, 31]
            },
            avgDealSize: {
                value: 50000,
                change: 25,
                history: [0, 0, 0, 28260, 54788, 34779]
            },
            salesCycle: {
                value: 45,
                change: -5,
                history: [0, 0, 0, 38, 41, 48]
            }
        };

        render(<DriversGrid data={mockData} />);

        expect(screen.getByText(/\+184%/i)).toBeInTheDocument();
        expect(screen.getByText(/\+25%/i)).toBeInTheDocument();

        expect(screen.getByText(/-10%/i)).toBeInTheDocument();
        expect(screen.getByText(/-5 Days/i)).toBeInTheDocument();
    });
});