import React, { useState } from 'react';
import Header from './components/Header';
import UploadZone from './components/UploadZone.jsx';
import Controls from './components/Controls';
import PreviewRenderer from './components/PreviewRenderer';

function App() {
    const [images, setImages] = useState([]);
    const [layout, setLayout] = useState(2);
    const [loading, setLoading] = useState(false);

    const handleFilesSelected = async (fileList) => {
        setLoading(true);
        const newImages = [];

        // Convert FileList to Array and process
        const files = Array.from(fileList);

        for (const file of files) {
            if (file.type.startsWith('image/')) {
                try {
                    const result = await readFileAsDataURL(file);
                    newImages.push(result);
                } catch (error) {
                    console.error("Error reading file:", file.name, error);
                }
            }
        }

        setImages(prev => [...prev, ...newImages]);
        setLoading(false);
    };

    const readFileAsDataURL = (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => resolve(e.target.result);
            reader.onerror = (e) => reject(e);
            reader.readAsDataURL(file);
        });
    };

    const handlePrint = () => {
        window.print();
    };

    const handleClear = () => {
        if (confirm('Are you sure you want to clear all images?')) {
            setImages([]);
        }
    };

    return (
        <div className="app-container">
            <div className="controls-card">
                <Header />

                <UploadZone onFilesSelected={handleFilesSelected} />

                {loading && (
                    <div style={{ textAlign: 'center', marginTop: '20px', color: 'var(--primary)' }}>
                        Processing images...
                    </div>
                )}

                <Controls
                    layout={layout}
                    setLayout={setLayout}
                    onPrint={handlePrint}
                    onClear={handleClear}
                    imageCount={images.length}
                />
            </div>

            <PreviewRenderer images={images} layout={layout} />

            {images.length === 0 && !loading && (
                <div style={{
                    textAlign: 'center',
                    color: 'var(--text-muted)',
                    marginTop: '50px',
                    opacity: 0.6
                }}>
                    No document created yet. Upload images to start.
                </div>
            )}
        </div>
    );
}

export default App;
