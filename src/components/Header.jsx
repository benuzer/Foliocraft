import React from 'react';
import { BookOpen, FileText } from 'lucide-react';

export default function Header() {
    return (
        <header>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{
                    background: 'linear-gradient(135deg, var(--primary), var(--accent))',
                    padding: '10px',
                    borderRadius: '12px',
                    display: 'flex',
                    color: 'white'
                }}>
                    <FileText size={24} />
                </div>
                <div className="logo">FolioCraft</div>
            </div>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                Smart PDF Builder
            </div>
        </header>
    );
}
