declare module "@caffeineai/qr-code" {
  import type { RefObject } from "react";

  export interface QRResult {
    data: string;
    timestamp: number;
  }

  export interface QRScannerConfig {
    facingMode?: "user" | "environment";
    scanInterval?: number;
    maxResults?: number;
    jsQRUrl?: string;
  }

  export interface CameraError {
    message: string;
    code?: string;
  }

  export interface UseQRScannerReturn {
    qrResults: QRResult[];
    isScanning: boolean;
    jsQRLoaded: boolean;
    isActive: boolean;
    isSupported: boolean | null;
    error: CameraError | null;
    isLoading: boolean;
    currentFacingMode: "user" | "environment";
    startScanning: () => Promise<boolean>;
    stopScanning: () => Promise<void>;
    switchCamera: () => Promise<boolean>;
    clearResults: () => void;
    reset: () => void;
    retry: () => Promise<boolean>;
    videoRef: RefObject<HTMLVideoElement | null>;
    canvasRef: RefObject<HTMLCanvasElement | null>;
    isReady: boolean;
    canStartScanning: boolean;
  }

  export declare function useQRScanner(
    config?: QRScannerConfig,
  ): UseQRScannerReturn;
}
