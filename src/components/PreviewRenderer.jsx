import React from 'react';

export default function PreviewRenderer({ images, layout }) {
    if (!images || images.length === 0) return null;

    // Pagination Logic
    const pages = [];
    for (let i = 0; i < images.length; i += layout) {
        pages.push(images.slice(i, i + layout));
    }

    return (
        <div className="preview-area">
            {pages.map((pageImages, pageIndex) => (
                <div key={pageIndex} className={`page layout-${layout}`}>
                    {pageImages.map((imgSrc, imgIndex) => (
                        <div key={`${pageIndex}-${imgIndex}`} className="img-container">
                            <img src={imgSrc} alt={`img-${imgIndex}`} className="img-content" />
                        </div>
                    ))}

                    {/* Fill empty slots if needed to maintain grid structure (optional but good for flex) */}
                    {Array.from({ length: layout - pageImages.length }).map((_, i) => (
                        <div key={`empty-${i}`} className="img-container empty" />
                    ))}

                    <div style={{
                        position: 'absolute',
                        bottom: '5mm',
                        right: '10mm',
                        fontSize: '10px',
                        color: '#ccc'
                    }}>
                        Page {pageIndex + 1}
                    </div>
                </div>
            ))}
        </div>
    );
}
