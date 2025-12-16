import React from 'react';
import { Printer, Trash2, LayoutGrid, FileCheck } from 'lucide-react';

export default function Controls({ layout, setLayout, onPrint, onClear, imageCount }) {
    return (
        <div className="toolbar">
            <div className="select-wrapper">
                <label style={{
                    display: 'block',
                    marginBottom: '8px',
                    fontSize: '0.85rem',
                    fontWeight: '600',
                    color: 'var(--text-muted)'
                }}>
                    Page Layout
                </label>
                <select value={layout} onChange={(e) => setLayout(parseInt(e.target.value))}>
                    <option value={1}>1 Image per Page (Full)</option>
                    <option value={2}>2 Images per Page (Half)</option>
                    <option value={4}>4 Images per Page (Quarter)</option>
                    <option value={6}>6 Images per Page (Compact)</option>
                </select>
            </div>

            <div style={{ flex: 1 }}></div>

            {imageCount > 0 && (
                <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-end' }}>
                    <button className="btn btn-secondary" onClick={onClear} title="Clear All">
                        <Trash2 size={18} />
                        <span>Clear</span>
                    </button>

                    <button className="btn btn-primary" onClick={onPrint}>
                        <Printer size={18} />
                        <span>Save as PDF / Print</span>
                    </button>
                </div>
            )}
        </div>
    );
}
