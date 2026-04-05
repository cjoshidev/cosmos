import { useEffect, useRef } from 'react';
import { useAppContext } from '../context/AppContext';

export const useTelemetry = (isActive = true) => {
  const { incrementMetric } = useAppContext();
  const timerInterval = useRef(null);

  useEffect(() => {
    if (!isActive) return;

    const handleBlur = () => {
      incrementMetric('blurCount');
      // Visual feedback via a custom event that editor components can listen to
      window.dispatchEvent(new CustomEvent('telemetry_warning', { 
        detail: { type: 'blur', message: 'Tab switched. AI assists are strictly monitored.' }
      }));
    };

    window.addEventListener('blur', handleBlur);

    // Track time
    timerInterval.current = setInterval(() => {
      incrementMetric('timeSpentSeconds', 1);
    }, 1000);

    return () => {
      window.removeEventListener('blur', handleBlur);
      if (timerInterval.current) clearInterval(timerInterval.current);
    };
  }, [isActive, incrementMetric]);

  const handleCopy = () => {
    if (!isActive) return;
    incrementMetric('copyCount');
  };

  const handlePaste = () => {
    if (!isActive) return;
    incrementMetric('pasteCount');
    window.dispatchEvent(new CustomEvent('telemetry_warning', { 
      detail: { type: 'paste', message: 'Pasting from clipboard detected.' }
    }));
  };

  const handleKeyDown = (e) => {
    if (!isActive) return;
    // Debounce or just track all typing
    // Avoiding tracking modifiers like Shift/Ctrl alone
    if (e.key.length === 1 || e.key === 'Backspace' || e.key === 'Enter') {
      incrementMetric('keyStrokes');
    }
  };

  return {
    handleCopy,
    handlePaste,
    handleKeyDown
  };
};
