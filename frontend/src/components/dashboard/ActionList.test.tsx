import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import ActionList from '../ActionList';

describe('ActionList', () => {
    it('renders recommended actions correctly', () => {
        const mockActions = [
            { id: 'rec-1', text: 'Focus on aging deals in Enterprise segment' },
            { id: 'rec-2', text: 'Coach Ankit to improve closing skills' },
            { id: 'rec-3', text: 'Increase outreach to inactive accounts' }
        ];

        render(<ActionList data={mockActions} />);

        expect(screen.getByText('Recommended Actions')).toBeInTheDocument();

        expect(screen.getByText('Focus on aging deals in Enterprise segment')).toBeInTheDocument();
        expect(screen.getByText('Coach Ankit to improve closing skills')).toBeInTheDocument();
        expect(screen.getByText('Increase outreach to inactive accounts')).toBeInTheDocument();
    });

    it('renders empty list when no actions provided', () => {
        render(<ActionList data={[]} />);

        expect(screen.getByText('Recommended Actions')).toBeInTheDocument();
        expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
    });

    it('renders correct number of action items', () => {
        const mockActions = [
            { id: 'rec-1', text: 'Action 1' },
            { id: 'rec-2', text: 'Action 2' },
            { id: 'rec-3', text: 'Action 3' }
        ];

        render(<ActionList data={mockActions} />);

        const listItems = screen.getAllByRole('listitem');
        expect(listItems).toHaveLength(3);
    });
});