import React, { useEffect } from 'react';
import { AlertTriangle, X } from 'lucide-react';

export default function ConfirmModal({
    isOpen,
    title,
    message,
    confirmText,
    cancelText,
    onConfirm,
    onCancel,
}) {
    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                onCancel();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onCancel]);

    if (!isOpen) return null;

    return (
        <div
            className="modal-backdrop"
            role="presentation"
            onClick={onCancel}
        >
            <div
                className="modal-card"
                role="dialog"
                aria-modal="true"
                aria-labelledby="confirm-modal-title"
                aria-describedby="confirm-modal-message"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="modal-header">
                    <div className="modal-icon-badge">
                        <AlertTriangle size={20} />
                    </div>
                    <h3 id="confirm-modal-title" className="modal-title">
                        {title}
                    </h3>
                    <button
                        type="button"
                        className="modal-close-btn"
                        onClick={onCancel}
                        aria-label={cancelText}
                    >
                        <X size={18} />
                    </button>
                </div>

                <p id="confirm-modal-message" className="modal-message">
                    {message}
                </p>

                <div className="modal-actions">
                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={onCancel}
                    >
                        {cancelText}
                    </button>
                    <button
                        type="button"
                        className="btn btn-danger"
                        onClick={onConfirm}
                    >
                        {confirmText}
                    </button>
                </div>
            </div>
        </div>
    );
}
