import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

type ThreeContextValue = {
  enabled: boolean;
  setEnabled: (value: boolean) => void;
};

const ThreeContext = createContext<ThreeContextValue | undefined>(undefined);

export const ThreeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Start with 3D OFF by default regardless of any previous state to avoid load issues
  const [enabled, setEnabled] = useState<boolean>(false);

  useEffect(() => {
    window.localStorage.setItem('three-enabled', String(enabled));
  }, [enabled]);

  const value = useMemo(() => ({ enabled, setEnabled }), [enabled]);
  return <ThreeContext.Provider value={value}>{children}</ThreeContext.Provider>;
};

export function useThreeToggle(): ThreeContextValue {
  const ctx = useContext(ThreeContext);
  if (!ctx) throw new Error('useThreeToggle must be used within ThreeProvider');
  return ctx;
}

export const ThreeToggleButton: React.FC<{ className?: string }> = ({ className }) => {
  const { enabled, setEnabled } = useThreeToggle();
  return (
    <button
      type="button"
      onClick={() => setEnabled(!enabled)}
      className={`px-3 py-1 text-xs rounded-md border transition-colors ${
        enabled ? 'bg-blue-600 text-white border-blue-600 hover:bg-blue-700' : 'bg-white/10 text-white border-white/30 hover:bg-white/20'
      } ${className ?? ''}`}
      aria-pressed={enabled}
      aria-label={enabled ? 'Disable 3D effects' : 'Enable 3D effects'}
    >
      {enabled ? '3D: On' : '3D: Off'}
    </button>
  );
};


