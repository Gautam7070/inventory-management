import React, { useEffect } from 'react';

const Toast = ({ toasts, removeToast }) => {
    return (
        <div className="toast-container">
            {toasts.map((toast) => (
                <div key={toast.id} className={`toast ${toast.type}`}>
                    <div className="toast-icon">
                        {toast.type === 'success' ? '✅' : '❌'}
                    </div>
                    <div className="toast-content">{toast.message}</div>
                    <div className="toast-close" onClick={() => removeToast(toast.id)}>
                        ✕
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Toast;
