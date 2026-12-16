import React from 'react';
import { FileDown, Loader2, Trash2 } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { getPageCount } from '../utils/pagination';

export default function Controls({
    layout,
    setLayout,
    onExportPdf,
    onClear,
    imageCount,
    isExporting = false,
}) {
    const { t } = useLanguage();
    const pageCount = getPageCount(imageCount, layout);

    const imageSummary = imageCount === 1
        ? t('imageCountSingle')
        : t('imageCountPlural', { count: imageCount });
    const pageSummary = pageCount === 1
        ? t('pageCountSingle')
        : t('pageCountPlural', { count: pageCount });

    return (
        <div className="toolbar">
            <div className="select-wrapper">
                <label htmlFor="layout-select" className="select-label">
                    {t('pageLayout')}
                </label>
                <select
                    id="layout-select"
                    value={layout}
                    disabled={isExporting}
                    onChange={(e) => setLayout(parseInt(e.target.value, 10))}
                >
                    <option value={1}>{t('layout1')}</option>
                    <option value={2}>{t('layout2')}</option>
                    <option value={4}>{t('layout4')}</option>
                    <option value={6}>{t('layout6')}</option>
                </select>
            </div>

            {imageCount > 0 && (
                <div className="toolbar-right">
                    <div className="stats-pill" aria-live="polite">
                        <span>{imageSummary}</span>
                        <span className="stats-dot">•</span>
                        <span>{pageSummary}</span>
                    </div>

                    <div className="toolbar-actions">
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={onClear}
                            disabled={isExporting}
                            title={t('clear')}
                        >
                            <Trash2 size={18} />
                            <span>{t('clear')}</span>
                        </button>

                        <button
                            type="button"
                            className="btn btn-primary"
                            onClick={onExportPdf}
                            disabled={isExporting}
                        >
                            {isExporting ? (
                                <Loader2 size={18} className="spin" />
                            ) : (
                                <FileDown size={18} />
                            )}
                            <span>{isExporting ? t('exportingPdf') : t('savePdf')}</span>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
