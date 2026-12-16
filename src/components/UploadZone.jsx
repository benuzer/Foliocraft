import React, { useRef } from 'react';
import { UploadCloud } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function UploadZone({ onFilesSelected, disabled = false }) {
    const fileInputRef = useRef(null);
    const { t } = useLanguage();

    const handleDragOver = (e) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (disabled) return;
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            onFilesSelected(e.dataTransfer.files);
        }
    };

    const handleClick = () => {
        if (disabled) return;
        fileInputRef.current?.click();
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleClick();
        }
    };

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files.length > 0) {
            onFilesSelected(e.target.files);
            e.target.value = '';
        }
    };

    return (
        <div
            className={`drop-zone${disabled ? ' is-disabled' : ''}`}
            role="button"
            tabIndex={disabled ? -1 : 0}
            aria-disabled={disabled}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onClick={handleClick}
            onKeyDown={handleKeyDown}
        >
            <div className="upload-icon-circle">
                <UploadCloud className="icon-upload" />
            </div>
            <div>
                <h3 className="upload-title">{t('uploadTitle')}</h3>
                <p>{t('uploadSubtitle')}</p>
            </div>
            <input
                type="file"
                ref={fileInputRef}
                style={{ display: 'none' }}
                multiple
                accept="image/*"
                onChange={handleFileChange}
            />
        </div>
    );
}
