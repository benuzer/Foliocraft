export const SUPPORTED_LANGUAGES = ['en', 'tr'];
export const DEFAULT_LANGUAGE = 'en';

export const translations = {
    en: {
        appName: 'FolioCraft',
        tagline: 'Smart PDF Builder',
        uploadTitle: 'Tap or drop images here',
        uploadSubtitle: 'Select photos from your gallery or device',
        processingImages: 'Processing images...',
        generatingPdf: 'Creating PDF...',
        pageLayout: 'Page Layout',
        layout1: '1 Image per Page (Full)',
        layout2: '2 Images per Page (Half)',
        layout4: '4 Images per Page (Quarter)',
        layout6: '6 Images per Page (Compact)',
        clear: 'Clear',
        clearAllTitle: 'Clear All Images',
        clearAllMessage: 'Are you sure you want to remove all selected images?',
        cancel: 'Cancel',
        confirmClear: 'Yes, Clear All',
        savePdf: 'Save / Share PDF',
        exportingPdf: 'Creating PDF...',
        emptyState: 'No document created yet. Select images to get started.',
        pageLabel: 'Page',
        imageCountSingle: '1 image',
        imageCountPlural: '{count} images',
        pageCountSingle: '1 page',
        pageCountPlural: '{count} pages',
        removeImage: 'Remove image',
        pdfDownloaded: 'PDF saved: {filename}',
        pdfShared: 'PDF is ready to save or share.',
        pdfError: 'Could not generate PDF. Please try again.',
        invalidFileNotice: 'Some unsupported or oversized files were skipped.',
        maxImagesNotice: 'Maximum of {max} images per PDF reached.',
        shareTitle: 'FolioCraft PDF Document',
        shareText: 'Created with FolioCraft',
        shareDialogTitle: 'Save or Share PDF',
        switchLanguage: 'Switch language',
    },
    tr: {
        appName: 'FolioCraft',
        tagline: 'Akıllı PDF Oluşturucu',
        uploadTitle: 'Resim seçmek için dokun veya sürükle',
        uploadSubtitle: 'Galerinizden veya cihazınızdan fotoğraf seçin',
        processingImages: 'Resimler hazırlanıyor...',
        generatingPdf: 'PDF oluşturuluyor...',
        pageLayout: 'Sayfa Düzeni',
        layout1: 'Sayfada 1 Resim (Tam Sayfa)',
        layout2: 'Sayfada 2 Resim (Yarım Sayfa)',
        layout4: 'Sayfada 4 Resim (Çeyrek)',
        layout6: 'Sayfada 6 Resim (Kompakt)',
        clear: 'Temizle',
        clearAllTitle: 'Tüm Resimleri Temizle',
        clearAllMessage: 'Seçili tüm resimleri kaldırmak istediğinize emin misiniz?',
        cancel: 'Vazgeç',
        confirmClear: 'Evet, Temizle',
        savePdf: 'PDF Kaydet / Paylaş',
        exportingPdf: 'PDF Oluşturuluyor...',
        emptyState: 'Henüz belge oluşturulmadı. Başlamak için resim seçin.',
        pageLabel: 'Sayfa',
        imageCountSingle: '1 resim',
        imageCountPlural: '{count} resim',
        pageCountSingle: '1 sayfa',
        pageCountPlural: '{count} sayfa',
        removeImage: 'Resmi kaldır',
        pdfDownloaded: 'PDF kaydedildi: {filename}',
        pdfShared: 'PDF kaydetmeye veya paylaşmaya hazır.',
        pdfError: 'PDF oluşturulamadı. Lütfen tekrar deneyin.',
        invalidFileNotice: 'Desteklenmeyen veya çok büyük bazı dosyalar atlandı.',
        maxImagesNotice: 'PDF başına en fazla {max} resim eklenebilir.',
        shareTitle: 'FolioCraft PDF Belgesi',
        shareText: 'FolioCraft ile oluşturuldu',
        shareDialogTitle: 'PDF Kaydet veya Paylaş',
        switchLanguage: 'Dili değiştir',
    },
};

export function detectDeviceLanguage(nav = typeof navigator !== 'undefined' ? navigator : undefined) {
    if (!nav) return DEFAULT_LANGUAGE;

    const candidates = Array.isArray(nav.languages) && nav.languages.length > 0
        ? nav.languages
        : [nav.language];

    for (const locale of candidates) {
        if (typeof locale !== 'string') continue;
        const normalized = locale.toLowerCase().trim();
        if (normalized.startsWith('tr')) return 'tr';
        if (normalized.startsWith('en')) return 'en';
    }

    return DEFAULT_LANGUAGE;
}

export function translate(lang, key, params = {}) {
    const dict = translations[lang] || translations[DEFAULT_LANGUAGE];
    let text = dict[key] ?? translations[DEFAULT_LANGUAGE][key] ?? key;

    for (const [paramKey, value] of Object.entries(params)) {
        text = text.replace(`{${paramKey}}`, String(value));
    }

    return text;
}
