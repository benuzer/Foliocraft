import React from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { paginateImages } from '../utils/pagination';

export default function PreviewRenderer({ images, layout, onRemoveImage }) {
    const { t } = useLanguage();

    if (!images || images.length === 0) return null;

    const pages = paginateImages(images, layout);

    return (
        <div className="preview-area">
            {pages.map((pageImages, pageIndex) => (
                <div key={pageIndex} className={`page layout-${layout}`}>
                    {pageImages.map((imgSrc, imgIndex) => {
                        const globalIndex = pageIndex * layout + imgIndex;
                        return (
                            <div key={`${pageIndex}-${imgIndex}`} className="img-container">
                                <img
                                    src={imgSrc}
                                    alt={`img-${globalIndex + 1}`}
                                    className="img-content"
                                />
                                {onRemoveImage && (
                                    <button
                                        type="button"
                                        className="img-remove-btn"
                                        onClick={() => onRemoveImage(globalIndex)}
                                        aria-label={t('removeImage')}
                                        title={t('removeImage')}
                                    >
                                        <X size={14} />
                                    </button>
                                )}
                            </div>
                        );
                    })}

                    {Array.from({ length: layout - pageImages.length }).map((_, i) => (
                        <div key={`empty-${i}`} className="img-container empty" />
                    ))}

                    <div className="page-footer">
                        {t('pageLabel')} {pageIndex + 1} / {pages.length}
                    </div>
                </div>
            ))}
        </div>
    );
}
