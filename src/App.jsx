import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import UploadZone from './components/UploadZone.jsx';
import Controls from './components/Controls';
import PreviewRenderer from './components/PreviewRenderer';
import ConfirmModal from './components/ConfirmModal';
import { useLanguage } from './i18n/LanguageContext';
import { exportImagesAsPdf } from './services/nativeExport';
import { initializeNativeShell } from './services/nativeInit';

function App() {
    const { t } = useLanguage();
    const [images, setImages] = useState([]);
    const [layout, setLayout] = useState(2);
    const [loading, setLoading] = useState(false);
    const [isExporting, setIsExporting] = useState(false);
    const [isClearModalOpen, setIsClearModalOpen] = useState(false);
    const [statusToast, setStatusToast] = useState(null);

    useEffect(() => {
        initializeNativeShell();
    }, []);

    useEffect(() => {
        if (!statusToast) return;
        const timer = window.setTimeout(() => setStatusToast(null), 4000);
        return () => window.clearTimeout(timer);
    }, [statusToast]);

    const showToast = (type, message) => {
        setStatusToast({ type, message });
    };

    const readFileAsDataURL = (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => resolve(e.target.result);
            reader.onerror = (e) => reject(e);
            reader.readAsDataURL(file);
        });
    };

    const handleFilesSelected = async (fileList) => {
        setLoading(true);
        const newImages = [];
        let skippedInvalid = false;

        const files = Array.from(fileList);

        for (const file of files) {
            if (file.type && file.type.startsWith('image/')) {
                try {
                    const result = await readFileAsDataURL(file);
                    newImages.push(result);
                } catch (error) {
                    console.error('Error reading file:', file.name, error);
                }
            } else {
                skippedInvalid = true;
            }
        }

        if (newImages.length > 0) {
            setImages((prev) => [...prev, ...newImages]);
        }

        if (skippedInvalid) {
            showToast('info', t('invalidFileNotice'));
        }

        setLoading(false);
    };

    const handleExportPdf = async () => {
        if (images.length === 0 || isExporting) return;
        setIsExporting(true);

        try {
            const result = await exportImagesAsPdf(images, layout, {
                pageLabel: t('pageLabel'),
                shareTitle: t('shareTitle'),
                shareText: t('shareText'),
                shareDialogTitle: t('shareDialogTitle'),
            });

            if (result.mode === 'web') {
                showToast('success', t('pdfDownloaded', { filename: result.filename }));
            } else if (!result.cancelled) {
                showToast('success', t('pdfShared'));
            }
        } catch (error) {
            console.error('PDF export failed:', error);
            showToast('error', t('pdfError'));
        } finally {
            setIsExporting(false);
        }
    };

    const handleRequestClear = () => {
        if (images.length === 0) return;
        setIsClearModalOpen(true);
    };

    const handleConfirmClear = () => {
        setImages([]);
        setIsClearModalOpen(false);
    };

    const handleRemoveImage = (targetIndex) => {
        setImages((prev) => prev.filter((_, idx) => idx !== targetIndex));
    };

    return (
        <div className="app-container">
            <div className="controls-card">
                <Header />

                <UploadZone
                    onFilesSelected={handleFilesSelected}
                    disabled={loading || isExporting}
                />

                {loading && (
                    <div className="status-inline">
                        {t('processingImages')}
                    </div>
                )}

                {statusToast && (
                    <div
                        className={`toast toast-${statusToast.type}`}
                        role="status"
                        aria-live="polite"
                    >
                        {statusToast.message}
                    </div>
                )}

                <Controls
                    layout={layout}
                    setLayout={setLayout}
                    onExportPdf={handleExportPdf}
                    onClear={handleRequestClear}
                    imageCount={images.length}
                    isExporting={isExporting}
                />
            </div>

            <PreviewRenderer
                images={images}
                layout={layout}
                onRemoveImage={handleRemoveImage}
            />

            {images.length === 0 && !loading && (
                <div className="empty-state">
                    {t('emptyState')}
                </div>
            )}

            <ConfirmModal
                isOpen={isClearModalOpen}
                title={t('clearAllTitle')}
                message={t('clearAllMessage')}
                confirmText={t('confirmClear')}
                cancelText={t('cancel')}
                onConfirm={handleConfirmClear}
                onCancel={() => setIsClearModalOpen(false)}
            />
        </div>
    );
}

export default App;
