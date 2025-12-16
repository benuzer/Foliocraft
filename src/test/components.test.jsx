import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Header from '../components/Header';
import Controls from '../components/Controls';
import UploadZone from '../components/UploadZone.jsx'; // .jsx uzantısına dikkat

describe('UI Components', () => {
    it('Headers renders correctly', () => {
        render(<Header />);
        expect(screen.getByText('FolioCraft')).toBeInTheDocument();
        expect(screen.getByText('Smart PDF Builder')).toBeInTheDocument();
    });

    it('Controls triggers actions correctly', async () => {
        const handlePrint = vi.fn();
        const handleClear = vi.fn();
        const setLayout = vi.fn();

        render(
            <Controls
                layout={2}
                setLayout={setLayout}
                onPrint={handlePrint}
                onClear={handleClear}
                imageCount={5}
            />
        );

        // Check if buttons exist
        const printButton = screen.getByText(/Save as PDF/i);
        const clearButton = screen.getByText(/Clear/i);

        expect(printButton).toBeInTheDocument();
        expect(clearButton).toBeInTheDocument();

        // Simulate clicks
        fireEvent.click(printButton);
        expect(handlePrint).toHaveBeenCalledTimes(1);

        fireEvent.click(clearButton);
        expect(handleClear).toHaveBeenCalledTimes(1);

        // Change layout
        const select = screen.getByRole('combobox');
        fireEvent.change(select, { target: { value: '4' } });
        expect(setLayout).toHaveBeenCalled();
    });

    it('UploadZone shows correct text', () => {
        render(<UploadZone onFilesSelected={() => { }} />);
        expect(screen.getByText(/Drop images here/i)).toBeInTheDocument();
    });
});
