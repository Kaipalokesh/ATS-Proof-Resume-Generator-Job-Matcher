import React, { createContext, useContext, useState, useCallback } from 'react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  }, []);

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div style={styles.container}>
        {toasts.map(t => (
          <div key={t.id} style={{ ...styles.toast, ...styles[t.type] }} className="fade-up">
            <span style={{ marginRight: 10 }}>
              {t.type === 'success' ? '✅' : t.type === 'error' ? '❌' : 'ℹ️'}
            </span>
            {t.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);

const styles = {
  container: {
    position: 'fixed',
    bottom: 24,
    right: 24,
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
    zIndex: 9999,
  },
  toast: {
    padding: '14px 20px',
    borderRadius: 10,
    background: 'var(--panel)',
    border: '1px solid var(--border)',
    color: 'var(--text)',
    fontSize: '0.88rem',
    fontWeight: 500,
    boxShadow: 'var(--shadow-lg)',
    display: 'flex',
    alignItems: 'center',
    minWidth: 260,
  },
  success: { borderLeft: '4px solid var(--accent3)', background: 'rgba(110, 231, 183, 0.05)' },
  error:   { borderLeft: '4px solid var(--danger)', background: 'rgba(248, 113, 113, 0.05)' },
  info:    { borderLeft: '4px solid var(--accent2)', background: 'rgba(91, 142, 240, 0.05)' },
};
