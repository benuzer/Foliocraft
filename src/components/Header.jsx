import React from 'react';
import { FileText, Globe } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function Header() {
    const { language, toggleLanguage, t } = useLanguage();

    return (
        <header className="app-header">
            <div className="brand-group">
                <div className="brand-badge">
                    <FileText size={22} />
                </div>
                <div>
                    <div className="logo">{t('appName')}</div>
                    <div className="tagline">{t('tagline')}</div>
                </div>
            </div>

            <button
                type="button"
                className="lang-toggle"
                onClick={toggleLanguage}
                aria-label={t('switchLanguage')}
                title={t('switchLanguage')}
            >
                <Globe size={16} />
                <span>{language.toUpperCase()}</span>
            </button>
        </header>
    );
}
