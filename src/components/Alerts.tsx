import React from 'react';
import { useAlert } from '../context/AlertsContext';

export default function Alerts() {
  const { alerts, removeAlert } = useAlert();

  if (!alerts || alerts.length === 0) return null;

  return (
    <div style={{ position: 'fixed', top: 12, right: 12, zIndex: 9999 }}>
      {alerts.map((a) => (
        <div
          key={a.id}
          style={{
            marginBottom: 8,
            padding: 12,
            borderRadius: 6,
            background:
              a.type === 'success'
                ? '#4caf50'
                : a.type === 'error'
                ? '#f44336'
                : a.type === 'warning'
                ? '#ff9800'
                : '#2196f3',
            color: '#fff',
            minWidth: 200,
            boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>{a.message}</div>
            <button
              onClick={() => removeAlert(a.id)}
              style={{ background: 'transparent', border: 'none', color: '#fff', marginLeft: 8, cursor: 'pointer', fontSize: 18 }}
              aria-label="Close alert"
            >
              ×
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
