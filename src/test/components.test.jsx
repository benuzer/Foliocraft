import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Header from '../components/Header';
import Controls from '../components/Controls';
import UploadZone from '../components/UploadZone.jsx';
import ConfirmModal from '../components/ConfirmModal';
import PreviewRenderer from '../components/PreviewRenderer';
import { LanguageProvider } from '../i18n/LanguageContext';

function renderWithLang(ui, initialLanguage = 'en') {
    return render(
        <LanguageProvider initialLanguage={initialLanguage}>
            {ui}
        </LanguageProvider>
    );
}

describe('UI Components', () => {
    it('renders Header and switches between EN and TR', () => {
        renderWithLang(<Header />, 'en');
        expect(screen.getByText('FolioCraft')).toBeInTheDocument();
        expect(screen.getByText('Smart PDF Builder')).toBeInTheDocument();

        const langBtn = screen.getByRole('button', { name: /Switch language/i });
        fireEvent.click(langBtn);

        expect(screen.getByText('Akıllı PDF Oluşturucu')).toBeInTheDocument();
    });

    it('Controls triggers export, clear, and layout actions correctly', () => {
        const handleExportPdf = vi.fn();
        const handleClear = vi.fn();
        const setLayout = vi.fn();

        renderWithLang(
            <Controls
                layout={2}
                setLayout={setLayout}
                onExportPdf={handleExportPdf}
                onClear={handleClear}
                imageCount={5}
            />,
            'en'
        );

        expect(screen.getByText('5 images')).toBeInTheDocument();
        expect(screen.getByText('3 pages')).toBeInTheDocument();

        const exportButton = screen.getByText(/Save \/ Share PDF/i);
        const clearButton = screen.getByText(/Clear/i);

        fireEvent.click(exportButton);
        expect(handleExportPdf).toHaveBeenCalledTimes(1);

        fireEvent.click(clearButton);
        expect(handleClear).toHaveBeenCalledTimes(1);

        const select = screen.getByRole('combobox');
        fireEvent.change(select, { target: { value: '4' } });
        expect(setLayout).toHaveBeenCalledWith(4);
    });

    it('UploadZone shows localized text in Turkish', () => {
        renderWithLang(<UploadZone onFilesSelected={() => {}} />, 'tr');
        expect(screen.getByText(/Resim seçmek için dokun veya sürükle/i)).toBeInTheDocument();
    });

    it('ConfirmModal handles confirm, cancel, and Escape key', () => {
        const onConfirm = vi.fn();
        const onCancel = vi.fn();

        render(
            <ConfirmModal
                isOpen={true}
                title="Clear All Images"
                message="Are you sure?"
                confirmText="Yes, Clear All"
                cancelText="Cancel"
                onConfirm={onConfirm}
                onCancel={onCancel}
            />
        );

        expect(screen.getByRole('dialog')).toBeInTheDocument();
        fireEvent.click(screen.getByText('Yes, Clear All'));
        expect(onConfirm).toHaveBeenCalledTimes(1);

        fireEvent.click(screen.getByText('Cancel'));
        expect(onCancel).toHaveBeenCalledTimes(1);

        fireEvent.keyDown(window, { key: 'Escape' });
        expect(onCancel).toHaveBeenCalledTimes(2);
    });

    it('PreviewRenderer paginates and supports removing an individual image', () => {
        const onRemoveImage = vi.fn();
        renderWithLang(
            <PreviewRenderer
                images={['data:image/png;base64,1', 'data:image/png;base64,2', 'data:image/png;base64,3']}
                layout={2}
                onRemoveImage={onRemoveImage}
            />,
            'tr'
        );

        expect(screen.getByText('Sayfa 1 / 2')).toBeInTheDocument();
        expect(screen.getByText('Sayfa 2 / 2')).toBeInTheDocument();

        const removeButtons = screen.getAllByRole('button', { name: /Resmi kaldır/i });
        expect(removeButtons).toHaveLength(3);
        fireEvent.click(removeButtons[1]);
        expect(onRemoveImage).toHaveBeenCalledWith(1);
    });
});
