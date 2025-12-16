import React, { useRef } from 'react';
import { UploadCloud, ImagePlus } from 'lucide-react';

export default function UploadZone({ onFilesSelected }) {
    const fileInputRef = useRef(null);

    const handleDragOver = (e) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            onFilesSelected(e.dataTransfer.files);
        }
    };

    const handleClick = () => {
        fileInputRef.current.click();
    };

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files.length > 0) {
            onFilesSelected(e.target.files);
        }
    };

    return (
        <div
            className="drop-zone"
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onClick={handleClick}
        >
            <div style={{
                background: 'white',
                padding: '20px',
                borderRadius: '50%',
                boxShadow: 'var(--shadow-sm)'
            }}>
                <UploadCloud className="icon-upload" />
            </div>
            <div>
                <h3 style={{ margin: '0 0 5px 0', color: 'var(--text-main)' }}>Drop images here</h3>
                <p>or click to browse from your device</p>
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
