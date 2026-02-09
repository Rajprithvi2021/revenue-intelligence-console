import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import RiskList from '../RiskList';

describe('RiskList', () => {
    it('renders risk factors correctly', () => {
        const mockRisks = [
            { id: 'risk-1', icon: 'warning', text: '20 Enterprise deals stuck over 30 days' },
            { id: 'risk-2', icon: 'person_alert', text: 'Rep Varun - Win Rate: 19%' },
            { id: 'risk-3', icon: 'block', text: '32 Accounts with no recent activity' }
        ];

        render(<RiskList data={mockRisks} />);

        expect(screen.getByText('Top Risk Factors')).toBeInTheDocument();

        expect(screen.getByText('20 Enterprise deals stuck over 30 days')).toBeInTheDocument();
        expect(screen.getByText('Rep Varun - Win Rate: 19%')).toBeInTheDocument();
        expect(screen.getByText('32 Accounts with no recent activity')).toBeInTheDocument();
    });

    it('renders empty list when no risks provided', () => {
        render(<RiskList data={[]} />);

        expect(screen.getByText('Top Risk Factors')).toBeInTheDocument();
        expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
    });

    it('renders correct number of risk items', () => {
        const mockRisks = [
            { id: 'risk-1', icon: 'warning', text: 'Risk 1' },
            { id: 'risk-2', icon: 'warning', text: 'Risk 2' }
        ];

        render(<RiskList data={mockRisks} />);

        const listItems = screen.getAllByRole('listitem');
        expect(listItems).toHaveLength(2);
    });
});