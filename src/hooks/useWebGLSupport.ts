import { useEffect, useState } from 'react';

export function useWebGLSupport(): boolean {
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl =
        canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl');

      const hardwareConcurrency = navigator.hardwareConcurrency ?? 4;
      const isLowPowerDevice = hardwareConcurrency <= 2;
      setSupported(Boolean(gl) && !isLowPowerDevice);
    } catch {
      setSupported(false);
    }
  }, []);

  return supported;
}
