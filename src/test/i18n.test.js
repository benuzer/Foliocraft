import { describe, it, expect } from 'vitest';
import { DEFAULT_LANGUAGE, detectDeviceLanguage, translate } from '../i18n/translations';

describe('i18n Language Detection & Translation', () => {
    it('detects Turkish from navigator.languages or navigator.language', () => {
        expect(detectDeviceLanguage({ languages: ['tr-TR', 'en-US'] })).toBe('tr');
        expect(detectDeviceLanguage({ language: 'tr' })).toBe('tr');
    });

    it('detects English and falls back to EN for unsupported locales', () => {
        expect(detectDeviceLanguage({ languages: ['en-US'] })).toBe('en');
        expect(detectDeviceLanguage({ languages: ['de-DE', 'fr-FR'] })).toBe(DEFAULT_LANGUAGE);
        expect(detectDeviceLanguage(undefined)).toBe(DEFAULT_LANGUAGE);
    });

    it('translates keys and interpolates parameters', () => {
        expect(translate('en', 'imageCountPlural', { count: 4 })).toBe('4 images');
        expect(translate('tr', 'imageCountPlural', { count: 4 })).toBe('4 resim');
        expect(translate('tr', 'pdfDownloaded', { filename: 'test.pdf' })).toBe('PDF kaydedildi: test.pdf');
    });
});
