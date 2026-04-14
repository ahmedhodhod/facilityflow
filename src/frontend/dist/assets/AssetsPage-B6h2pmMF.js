import { c as createLucideIcon, r as reactExports, u as useNavigate, j as jsxRuntimeExports, e as ServiceCategory, L as LoadingState, d as ErrorState, E as EmptyState, S as ServiceType } from "./index-DLRoGmhg.js";
import { L as Layout } from "./Layout-BOjPecG-.js";
import { a as categoryLabels, S as ServiceTypeBadge } from "./ServiceTypeBadge-DuFsJVbj.js";
import { u as useAssets, a as useCreateAsset } from "./useAssets-Hd0o0cPH.js";
import { S as Search, P as Plus } from "./search-xNtAtvBr.js";
import { X } from "./x-BJBGjmzJ.js";
import "./clipboard-list-Cld_YgDz.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  [
    "path",
    {
      d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",
      key: "hh9hay"
    }
  ],
  ["path", { d: "m3.3 7 8.7 5 8.7-5", key: "g66t2b" }],
  ["path", { d: "M12 22V12", key: "d0xqtd" }]
];
const Box = createLucideIcon("box", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["line", { x1: "2", x2: "22", y1: "2", y2: "22", key: "a6p6uj" }],
  ["path", { d: "M7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16", key: "qmtpty" }],
  ["path", { d: "M9.5 4h5L17 7h3a2 2 0 0 1 2 2v7.5", key: "1ufyfc" }],
  ["path", { d: "M14.121 15.121A3 3 0 1 1 9.88 10.88", key: "11zox6" }]
];
const CameraOff = createLucideIcon("camera-off", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",
      key: "1tc9qg"
    }
  ],
  ["circle", { cx: "12", cy: "13", r: "3", key: "1vg3eu" }]
];
const Camera = createLucideIcon("camera", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M11 19H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5", key: "mtk2lu" }],
  ["path", { d: "M13 5h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-5", key: "120jsl" }],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }],
  ["path", { d: "m18 22-3-3 3-3", key: "kgdoj7" }],
  ["path", { d: "m6 2 3 3-3 3", key: "1fnbkv" }]
];
const SwitchCamera = createLucideIcon("switch-camera", __iconNode);
const useCamera = (config = {}) => {
  const { facingMode = "environment", width = 1920, height = 1080, quality = 0.8, format = "image/jpeg" } = config;
  const [isActive, setIsActive] = reactExports.useState(false);
  const [isSupported, setIsSupported] = reactExports.useState(null);
  const [error, setError] = reactExports.useState(null);
  const [isLoading, setIsLoading] = reactExports.useState(false);
  const [currentFacingMode, setCurrentFacingMode] = reactExports.useState(facingMode);
  const videoRef = reactExports.useRef(null);
  const canvasRef = reactExports.useRef(null);
  const streamRef = reactExports.useRef(null);
  const isMountedRef = reactExports.useRef(true);
  reactExports.useEffect(() => {
    var _a;
    const supported = !!((_a = navigator.mediaDevices) == null ? void 0 : _a.getUserMedia);
    setIsSupported(supported);
  }, []);
  const cleanup = reactExports.useCallback(() => {
    if (streamRef.current) {
      for (const track of streamRef.current.getTracks()) {
        track.stop();
      }
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsActive(false);
  }, []);
  reactExports.useEffect(() => {
    return () => {
      isMountedRef.current = false;
      cleanup();
    };
  }, [cleanup]);
  const createMediaStream = reactExports.useCallback(async (facing) => {
    try {
      const constraints = {
        video: {
          facingMode: facing,
          width: { ideal: width },
          height: { ideal: height }
        }
      };
      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      if (!isMountedRef.current) {
        for (const track of stream.getTracks()) {
          track.stop();
        }
        return null;
      }
      return stream;
    } catch (err) {
      let errorType = "unknown";
      let errorMessage = "Failed to access camera";
      if (err.name === "NotAllowedError") {
        errorType = "permission";
        errorMessage = "Camera permission denied";
      } else if (err.name === "NotFoundError") {
        errorType = "not-found";
        errorMessage = "No camera device found";
      } else if (err.name === "NotSupportedError") {
        errorType = "not-supported";
        errorMessage = "Camera is not supported";
      }
      throw { type: errorType, message: errorMessage };
    }
  }, [width, height]);
  const setupVideo = reactExports.useCallback(async (stream) => {
    if (!videoRef.current)
      return false;
    const video = videoRef.current;
    video.srcObject = stream;
    return new Promise((resolve) => {
      const onLoadedMetadata = () => {
        video.removeEventListener("loadedmetadata", onLoadedMetadata);
        video.removeEventListener("error", onError);
        video.play().catch((err) => {
          console.warn("Video autoplay failed:", err);
        });
        resolve(true);
      };
      const onError = () => {
        video.removeEventListener("loadedmetadata", onLoadedMetadata);
        video.removeEventListener("error", onError);
        resolve(false);
      };
      video.addEventListener("loadedmetadata", onLoadedMetadata);
      video.addEventListener("error", onError);
      if (video.readyState >= 1) {
        onLoadedMetadata();
      }
    });
  }, []);
  const startCamera = reactExports.useCallback(async () => {
    if (isSupported === false || isLoading) {
      return false;
    }
    setIsLoading(true);
    setError(null);
    try {
      cleanup();
      const stream = await createMediaStream(currentFacingMode);
      if (!stream)
        return false;
      streamRef.current = stream;
      const success = await setupVideo(stream);
      if (success && isMountedRef.current) {
        setIsActive(true);
        return true;
      }
      cleanup();
      return false;
    } catch (err) {
      if (isMountedRef.current) {
        setError(err);
      }
      cleanup();
      return false;
    } finally {
      if (isMountedRef.current) {
        setIsLoading(false);
      }
    }
  }, [
    isSupported,
    isLoading,
    currentFacingMode,
    cleanup,
    createMediaStream,
    setupVideo
  ]);
  const stopCamera = reactExports.useCallback(async () => {
    if (isLoading)
      return;
    setIsLoading(true);
    cleanup();
    setError(null);
    await new Promise((resolve) => setTimeout(resolve, 100));
    if (isMountedRef.current) {
      setIsLoading(false);
    }
  }, [isLoading, cleanup]);
  const switchCamera = reactExports.useCallback(async (newFacingMode) => {
    if (isSupported === false || isLoading) {
      return false;
    }
    const targetFacingMode = newFacingMode || (currentFacingMode === "user" ? "environment" : "user");
    setIsLoading(true);
    setError(null);
    try {
      cleanup();
      setCurrentFacingMode(targetFacingMode);
      await new Promise((resolve) => setTimeout(resolve, 100));
      const stream = await createMediaStream(targetFacingMode);
      if (!stream)
        return false;
      streamRef.current = stream;
      const success = await setupVideo(stream);
      if (success && isMountedRef.current) {
        setIsActive(true);
        return true;
      }
      cleanup();
      return false;
    } catch (err) {
      if (isMountedRef.current) {
        setError(err);
      }
      cleanup();
      return false;
    } finally {
      if (isMountedRef.current) {
        setIsLoading(false);
      }
    }
  }, [
    isSupported,
    isLoading,
    currentFacingMode,
    cleanup,
    createMediaStream,
    setupVideo
  ]);
  const retry = reactExports.useCallback(async () => {
    if (isLoading)
      return false;
    setError(null);
    await stopCamera();
    await new Promise((resolve) => setTimeout(resolve, 200));
    return startCamera();
  }, [isLoading, stopCamera, startCamera]);
  const capturePhoto = reactExports.useCallback(() => {
    return new Promise((resolve) => {
      if (!videoRef.current || !canvasRef.current || !isActive) {
        resolve(null);
        return;
      }
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve(null);
        return;
      }
      if (currentFacingMode === "user") {
        ctx.scale(-1, 1);
        ctx.drawImage(video, -canvas.width, 0);
      } else {
        ctx.drawImage(video, 0, 0);
      }
      canvas.toBlob((blob) => {
        if (blob) {
          const extension = format.split("/")[1];
          const file = new File([blob], `photo_${Date.now()}.${extension}`, {
            type: format
          });
          resolve(file);
        } else {
          resolve(null);
        }
      }, format, quality);
    });
  }, [isActive, format, quality, currentFacingMode]);
  return {
    // State
    isActive,
    isSupported,
    error,
    isLoading,
    currentFacingMode,
    // Actions
    startCamera,
    stopCamera,
    capturePhoto,
    switchCamera,
    retry,
    // Refs for components
    videoRef,
    canvasRef
  };
};
const useQRScanner = (config) => {
  const { scanInterval = 100, maxResults = 10, jsQRUrl = "https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js", ...cameraConfig } = config;
  const [qrResults, setQrResults] = reactExports.useState([]);
  const [isScanning, setIsScanning] = reactExports.useState(false);
  const [jsQRLoaded, setJsQRLoaded] = reactExports.useState(false);
  const scanIntervalRef = reactExports.useRef(null);
  const lastScanRef = reactExports.useRef("");
  const isMountedRef = reactExports.useRef(true);
  const camera = useCamera(cameraConfig);
  reactExports.useEffect(() => {
    if (typeof window === "undefined")
      return;
    if (window.jsQR) {
      setJsQRLoaded(true);
      return;
    }
    const script = document.createElement("script");
    script.src = jsQRUrl;
    script.onload = () => {
      if (isMountedRef.current) {
        setJsQRLoaded(true);
      }
    };
    script.onerror = () => console.error("Failed to load jsQR library");
    document.head.appendChild(script);
    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, [jsQRUrl]);
  reactExports.useEffect(() => {
    return () => {
      isMountedRef.current = false;
      if (scanIntervalRef.current) {
        clearInterval(scanIntervalRef.current);
      }
    };
  }, []);
  const scanQRCode = reactExports.useCallback(() => {
    if (!camera.videoRef.current || !camera.canvasRef.current || !jsQRLoaded || !window.jsQR) {
      return;
    }
    const video = camera.videoRef.current;
    const canvas = camera.canvasRef.current;
    const context = canvas.getContext("2d");
    if (!context || video.readyState !== video.HAVE_ENOUGH_DATA) {
      return;
    }
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
    const code = window.jsQR(imageData.data, imageData.width, imageData.height);
    if ((code == null ? void 0 : code.data) && code.data !== lastScanRef.current) {
      lastScanRef.current = code.data;
      const newResult = {
        data: code.data,
        timestamp: Date.now()
      };
      if (isMountedRef.current) {
        setQrResults((prev) => [newResult, ...prev.slice(0, maxResults - 1)]);
      }
    }
  }, [camera.videoRef, camera.canvasRef, jsQRLoaded, maxResults]);
  reactExports.useEffect(() => {
    if (isScanning && camera.isActive && jsQRLoaded) {
      scanIntervalRef.current = setInterval(scanQRCode, scanInterval);
    } else {
      if (scanIntervalRef.current) {
        clearInterval(scanIntervalRef.current);
        scanIntervalRef.current = null;
      }
    }
    return () => {
      if (scanIntervalRef.current) {
        clearInterval(scanIntervalRef.current);
      }
    };
  }, [isScanning, camera.isActive, jsQRLoaded, scanQRCode, scanInterval]);
  const startScanning = reactExports.useCallback(async () => {
    if (!camera.isActive) {
      const success = await camera.startCamera();
      if (success) {
        setIsScanning(true);
        return true;
      }
      return false;
    }
    setIsScanning(true);
    return true;
  }, [camera.isActive, camera.startCamera]);
  const stopScanning = reactExports.useCallback(async () => {
    setIsScanning(false);
    await camera.stopCamera();
    lastScanRef.current = "";
  }, [camera.stopCamera]);
  const switchCamera = reactExports.useCallback(async () => {
    const success = await camera.switchCamera();
    if (success && isScanning) {
      lastScanRef.current = "";
    }
    return success;
  }, [camera.switchCamera, isScanning]);
  const clearResults = reactExports.useCallback(() => {
    setQrResults([]);
    lastScanRef.current = "";
  }, []);
  const reset = reactExports.useCallback(() => {
    setIsScanning(false);
    clearResults();
  }, [clearResults]);
  return {
    // QR Scanner state
    qrResults,
    isScanning,
    jsQRLoaded,
    // Camera state (pass-through)
    isActive: camera.isActive,
    isSupported: camera.isSupported,
    error: camera.error,
    isLoading: camera.isLoading,
    currentFacingMode: camera.currentFacingMode,
    // Actions
    startScanning,
    stopScanning,
    switchCamera,
    clearResults,
    reset,
    retry: camera.retry,
    // Refs for components
    videoRef: camera.videoRef,
    canvasRef: camera.canvasRef,
    // Computed state
    isReady: jsQRLoaded && camera.isSupported !== false,
    canStartScanning: jsQRLoaded && camera.isSupported === true && !camera.isLoading
  };
};
const ALL_CATEGORIES = [
  ServiceCategory.hvac,
  ServiceCategory.plumbing,
  ServiceCategory.electrical,
  ServiceCategory.fireSafety,
  ServiceCategory.cleaning,
  ServiceCategory.grounds,
  ServiceCategory.security,
  ServiceCategory.catering
];
const HARD_CATEGORIES = /* @__PURE__ */ new Set([
  ServiceCategory.hvac,
  ServiceCategory.plumbing,
  ServiceCategory.electrical,
  ServiceCategory.fireSafety
]);
function QRScanModal({
  onResult,
  onClose
}) {
  const {
    qrResults,
    isActive,
    isSupported,
    error,
    isLoading,
    canStartScanning,
    startScanning,
    stopScanning,
    switchCamera,
    videoRef,
    canvasRef
  } = useQRScanner({
    facingMode: "environment",
    scanInterval: 150,
    maxResults: 3
  });
  const handledRef = reactExports.useRef(false);
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  reactExports.useEffect(() => {
    startScanning();
    return () => {
      stopScanning();
    };
  }, [startScanning, stopScanning]);
  reactExports.useEffect(() => {
    if (qrResults.length > 0 && !handledRef.current) {
      handledRef.current = true;
      onResult(qrResults[0].data);
    }
  }, [qrResults, onResult]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 z-50 bg-background flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3 border-b border-border bg-card shrink-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-base", children: "Scan Asset QR Code" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "field-label mt-0.5", children: "Point camera at QR code on the asset tag" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: "p-2.5 rounded-sm hover:bg-muted transition-smooth",
          "aria-label": "Close QR scanner",
          "data-ocid": "qr-close-btn",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-5 h-5" })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 relative flex items-center justify-center bg-background overflow-hidden", children: isSupported === false ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-3 text-center px-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CameraOff, { className: "w-14 h-14 text-muted-foreground" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "field-text text-muted-foreground", children: "Camera not supported on this device" })
    ] }) : error ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-3 text-center px-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CameraOff, { className: "w-14 h-14 text-destructive" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "field-text text-destructive", children: error.message }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "btn-primary-field rounded-sm px-6",
          onClick: startScanning,
          disabled: !canStartScanning,
          "data-ocid": "qr-retry-btn",
          children: "Retry"
        }
      )
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "video",
        {
          ref: videoRef,
          className: "w-full h-full object-cover",
          playsInline: true,
          muted: true
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("canvas", { ref: canvasRef, className: "hidden" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center justify-center pointer-events-none", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-56 h-56", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-0 left-0 w-6 h-6 border-t-[3px] border-l-[3px] border-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-0 right-0 w-6 h-6 border-t-[3px] border-r-[3px] border-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute bottom-0 left-0 w-6 h-6 border-b-[3px] border-l-[3px] border-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute bottom-0 right-0 w-6 h-6 border-b-[3px] border-r-[3px] border-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-2 right-2 top-1/2 h-px bg-primary/60" })
      ] }) }),
      isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-4 left-1/2 -translate-x-1/2 bg-card/90 backdrop-blur-sm px-4 py-1.5 rounded-sm text-xs font-display font-semibold", children: "Initialising camera…" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shrink-0 px-4 py-3 bg-card border-t border-border flex gap-3", children: [
      !isActive ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          className: "btn-primary-field flex-1 rounded-sm flex items-center justify-center gap-2 disabled:opacity-50",
          onClick: startScanning,
          disabled: !canStartScanning || isLoading,
          "data-ocid": "qr-start-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "w-4 h-4" }),
            "Start Scanning"
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "flex-1 touch-lg rounded-sm font-display font-semibold text-sm bg-muted text-foreground flex items-center justify-center transition-smooth",
          onClick: stopScanning,
          "data-ocid": "qr-stop-btn",
          children: "Stop"
        }
      ),
      isMobile && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "touch-lg px-4 rounded-sm bg-muted text-muted-foreground flex items-center justify-center transition-smooth hover:text-foreground disabled:opacity-40",
          onClick: switchCamera,
          disabled: isLoading || !isActive,
          "aria-label": "Switch camera",
          "data-ocid": "qr-switch-camera-btn",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(SwitchCamera, { className: "w-5 h-5" })
        }
      )
    ] })
  ] });
}
function CreateAssetModal({
  prefillCode,
  onClose
}) {
  const createAsset = useCreateAsset();
  const [form, setForm] = reactExports.useState({
    name: "",
    assetCode: prefillCode ?? "",
    location: "",
    category: ServiceCategory.hvac
  });
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.assetCode || !form.location) return;
    createAsset.mutate(form, { onSuccess: onClose });
  };
  const inputCls = "w-full bg-input border border-border rounded-sm px-3 py-3 font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm min-h-[48px]";
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "card-elevated rounded-t-lg sm:rounded-sm w-full max-w-lg max-h-[92vh] overflow-y-auto",
      "data-ocid": "create-asset-modal",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between p-4 border-b border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-lg", children: prefillCode ? "Register Scanned Asset" : "New Asset" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: onClose,
              className: "p-2.5 rounded-sm hover:bg-muted transition-smooth",
              "aria-label": "Close",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-5 h-5" })
            }
          )
        ] }),
        prefillCode && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-4 mt-4 px-3 py-2.5 bg-primary/10 border border-primary/30 rounded-sm flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "w-4 h-4 text-primary shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "field-text text-primary text-xs", children: "QR code scanned — asset code pre-filled" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "p-4 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "asset-name", className: "field-label block mb-1.5", children: "Asset Name *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "asset-name",
                type: "text",
                required: true,
                value: form.name,
                onChange: (e) => setForm((f) => ({ ...f, name: e.target.value })),
                className: inputCls,
                placeholder: "e.g. Chiller Unit #3",
                "data-ocid": "create-asset-name"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "asset-code", className: "field-label block mb-1.5", children: "Asset Code *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "asset-code",
                type: "text",
                required: true,
                value: form.assetCode,
                onChange: (e) => setForm((f) => ({ ...f, assetCode: e.target.value })),
                className: `${inputCls} font-mono`,
                placeholder: "e.g. HVAC-B3-007",
                "data-ocid": "create-asset-code"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "asset-location",
                className: "field-label block mb-1.5",
                children: "Location *"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "asset-location",
                type: "text",
                required: true,
                value: form.location,
                onChange: (e) => setForm((f) => ({ ...f, location: e.target.value })),
                className: inputCls,
                placeholder: "e.g. Rooftop, Block B",
                "data-ocid": "create-asset-location"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "asset-category",
                className: "field-label block mb-1.5",
                children: "Category"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "select",
              {
                id: "asset-category",
                value: form.category,
                onChange: (e) => setForm((f) => ({
                  ...f,
                  category: e.target.value
                })),
                className: inputCls,
                "data-ocid": "create-asset-category",
                children: ALL_CATEGORIES.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: cat, children: categoryLabels[cat] }, cat))
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "submit",
              disabled: createAsset.isPending,
              className: "btn-primary-field w-full rounded-sm flex items-center justify-center gap-2 disabled:opacity-50",
              "data-ocid": "create-asset-submit",
              children: createAsset.isPending ? "Saving…" : "Create Asset"
            }
          )
        ] })
      ]
    }
  ) });
}
function AssetsPage() {
  const navigate = useNavigate();
  const [search, setSearch] = reactExports.useState("");
  const [categoryFilter, setCategoryFilter] = reactExports.useState(
    "all"
  );
  const [showCreate, setShowCreate] = reactExports.useState(false);
  const [showQR, setShowQR] = reactExports.useState(false);
  const [prefillCode, setPrefillCode] = reactExports.useState();
  const { data: assets, isLoading, isError, refetch } = useAssets();
  const filtered = (assets ?? []).filter((a) => {
    const q = search.toLowerCase();
    const matchSearch = !q || a.name.toLowerCase().includes(q) || a.location.toLowerCase().includes(q) || a.assetCode.toLowerCase().includes(q);
    const matchCat = categoryFilter === "all" || a.category === categoryFilter;
    return matchSearch && matchCat;
  });
  function handleQRResult(code) {
    setShowQR(false);
    const match = (assets ?? []).find((a) => a.assetCode === code);
    if (match) {
      navigate({ to: "/assets/$id", params: { id: match.id.toString() } });
    } else {
      setPrefillCode(code);
      setShowCreate(true);
    }
  }
  const formatDate = (ts) => ts ? new Date(Number(ts) / 1e6).toLocaleDateString([], {
    month: "short",
    day: "numeric",
    year: "numeric"
  }) : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Layout,
    {
      title: "Assets",
      subtitle: `${filtered.length} assets`,
      headerRight: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "p-2.5 rounded-sm bg-muted hover:bg-muted/80 transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            onClick: () => setShowQR(true),
            "aria-label": "Scan QR code",
            "data-ocid": "qr-scan-btn",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "w-5 h-5 text-foreground" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "btn-primary-field !py-2 !px-3 rounded-sm flex items-center gap-1.5 text-sm",
            onClick: () => {
              setPrefillCode(void 0);
              setShowCreate(true);
            },
            "aria-label": "Add new asset",
            "data-ocid": "create-asset-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4", strokeWidth: 2.5 }),
              "New"
            ]
          }
        )
      ] }),
      children: [
        showQR && /* @__PURE__ */ jsxRuntimeExports.jsx(
          QRScanModal,
          {
            onResult: handleQRResult,
            onClose: () => setShowQR(false)
          }
        ),
        showCreate && /* @__PURE__ */ jsxRuntimeExports.jsx(
          CreateAssetModal,
          {
            prefillCode,
            onClose: () => {
              setShowCreate(false);
              setPrefillCode(void 0);
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "search",
              placeholder: "Search name, code or location…",
              value: search,
              onChange: (e) => setSearch(e.target.value),
              className: "w-full bg-input border border-border rounded-sm pl-9 pr-4 py-3 font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm",
              "data-ocid": "assets-search"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-none",
            "data-ocid": "assets-filter",
            children: ["all", ...ALL_CATEGORIES].map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setCategoryFilter(cat),
                className: `shrink-0 px-3 py-1.5 rounded-sm text-xs font-display font-semibold border transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${categoryFilter === cat ? "bg-primary text-primary-foreground border-primary" : "bg-card text-muted-foreground border-border hover:text-foreground hover:border-primary/40"}`,
                "data-ocid": `filter-${cat}`,
                children: cat === "all" ? "All" : categoryLabels[cat]
              },
              cat
            ))
          }
        ),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingState, { message: "Loading assets…" }) : isError ? /* @__PURE__ */ jsxRuntimeExports.jsx(ErrorState, { message: "Failed to load assets", onRetry: () => refetch() }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          EmptyState,
          {
            icon: Box,
            title: "No assets found",
            description: search || categoryFilter !== "all" ? "Try adjusting your search or filter." : "Add your first asset or scan a QR code to get started.",
            action: !search && categoryFilter === "all" ? {
              label: "Add Asset",
              onClick: () => setShowCreate(true)
            } : void 0
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "assets-list", children: filtered.map((asset) => {
          const isHard = HARD_CATEGORIES.has(asset.category);
          const lastService = formatDate(asset.lastServiceDate);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: "w-full text-left card-elevated rounded-sm overflow-hidden flex items-stretch transition-smooth hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              onClick: () => navigate({
                to: "/assets/$id",
                params: { id: asset.id.toString() }
              }),
              "data-ocid": `asset-row-${asset.id}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `w-1 shrink-0 ${isHard ? "bg-destructive/70" : "bg-primary/60"}`
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 p-4 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 mb-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-sm leading-snug truncate", children: asset.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      ServiceTypeBadge,
                      {
                        serviceType: isHard ? ServiceType.hard : ServiceType.soft,
                        category: asset.category
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap mb-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded-sm", children: asset.assetCode }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "field-text text-muted-foreground text-xs truncate", children: [
                      "📍 ",
                      asset.location
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "field-label text-[10px]", children: lastService ? `Last service: ${lastService}` : "Never serviced" })
                ] })
              ]
            },
            asset.id.toString()
          );
        }) })
      ]
    }
  );
}
export {
  AssetsPage
};
