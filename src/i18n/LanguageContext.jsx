import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
    DEFAULT_LANGUAGE,
    SUPPORTED_LANGUAGES,
    detectDeviceLanguage,
    translate,
} from './translations';

const STORAGE_KEY = 'foliocraft_language';

const LanguageContext = createContext({
    language: DEFAULT_LANGUAGE,
    setLanguage: () => {},
    toggleLanguage: () => {},
    t: (key, params) => translate(DEFAULT_LANGUAGE, key, params),
});

function getInitialLanguage() {
    try {
        if (typeof window !== 'undefined' && window.localStorage) {
            const saved = window.localStorage.getItem(STORAGE_KEY);
            if (saved && SUPPORTED_LANGUAGES.includes(saved)) {
                return saved;
            }
        }
    } catch {
        // Ignore storage access errors in restricted WebViews
    }
    return detectDeviceLanguage();
}

export function LanguageProvider({ children, initialLanguage }) {
    const [language, setLanguageState] = useState(() => {
        if (initialLanguage && SUPPORTED_LANGUAGES.includes(initialLanguage)) {
            return initialLanguage;
        }
        return getInitialLanguage();
    });

    useEffect(() => {
        if (typeof document !== 'undefined') {
            document.documentElement.lang = language;
        }
    }, [language]);

    const setLanguage = (nextLang) => {
        if (!SUPPORTED_LANGUAGES.includes(nextLang)) return;
        setLanguageState(nextLang);
        try {
            if (typeof window !== 'undefined' && window.localStorage) {
                window.localStorage.setItem(STORAGE_KEY, nextLang);
            }
        } catch {
            // Ignore storage write errors
        }
    };

    const toggleLanguage = () => {
        setLanguage(language === 'tr' ? 'en' : 'tr');
    };

    const value = useMemo(
        () => ({
            language,
            setLanguage,
            toggleLanguage,
            t: (key, params) => translate(language, key, params),
        }),
        [language]
    );

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    return useContext(LanguageContext);
}
