/**
 * Intelligent Asset Preloader
 * Pre-warms the browser cache for upcoming hero slides and section images
 * in the background using non-blocking idle callbacks.
 */

const CRITICAL_IMAGES = [
  "/src/assets/images/dentist_patient_care_1785145053169.jpg",
  "/src/assets/images/heritage_dental_clinic_1785160026585.jpg",
  "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=80"
];

const preloadedCache = new Set<string>();

export function preloadImage(src: string): Promise<void> {
  if (!src || preloadedCache.has(src)) {
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      preloadedCache.add(src);
      resolve();
    };
    img.onerror = () => resolve();
    img.src = src;
  });
}

export function preloadSiteAssets(): void {
  if (typeof window === "undefined") return;

  // Immediately preload top 2 critical images (hero first slide & heritage)
  preloadImage(CRITICAL_IMAGES[0]);
  preloadImage(CRITICAL_IMAGES[1]);

  // Use requestIdleCallback or small delay for remaining images to avoid blocking main thread
  const loadRemaining = () => {
    CRITICAL_IMAGES.slice(2).forEach((src) => {
      preloadImage(src);
    });
  };

  if ("requestIdleCallback" in window) {
    (window as unknown as { requestIdleCallback: (cb: () => void) => void }).requestIdleCallback(loadRemaining);
  } else {
    setTimeout(loadRemaining, 1000);
  }
}
