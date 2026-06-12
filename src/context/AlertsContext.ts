import React, { ReactNode, createContext, useCallback, useContext, useState } from 'react';

export interface Alert {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
}

export interface AlertsContextType {
  alerts: Alert[];
  showAlert: (message: string, type?: Alert['type']) => void;
  removeAlert: (id: string) => void;
}

const AlertsContext = createContext<AlertsContextType | undefined>(undefined);


export const AlertProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [alerts, setAlerts] = useState<Alert[]>([]);
    const removeAlert = useCallback((id: string) => {
        setAlerts((prev) => prev.filter((alert) => alert.id !== id));
    }, []);
    
    const showAlert = useCallback((message: string, type: Alert['type'] = 'info', duration = 4000) => {
    const id = Math.random().toString(36).substring(2, 9);

    setAlerts((prev) => [...prev, { id, message, type }]);

  }, []);


  return React.createElement(
    AlertsContext.Provider,
    { value: { alerts, showAlert, removeAlert } },
    children,
  );
};

export const useAlert = (): AlertsContextType => {
  const context = useContext(AlertsContext);
  if (!context) {
    throw new Error('useAlert must be used within an AlertProvider');
  }
  return context;
};