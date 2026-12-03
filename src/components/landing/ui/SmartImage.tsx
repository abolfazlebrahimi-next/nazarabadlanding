import { useEffect, useRef, useState } from "react";
import type { ImgHTMLAttributes } from "react";

interface SmartImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  /** Plain fade only — no skeleton and no scale (marks, logos). */
  plain?: boolean;
  /** Extra class for the wrapper that holds the skeleton. */
  boxClassName?: string;
}

/**
 * Image with a loading skeleton and a soft reveal.
 *
 * The <img> keeps its width/height attributes, so its layout box is reserved
 * before the file arrives (no layout shift). While loading, the wrapper shows
 * a shimmer in that same box; once the file has loaded, the skeleton goes away
 * and the image fades in with a gentle scale. SSR-safe: the markup is rendered
 * in the loading state and flips on hydration (or on the load event for lazy
 * images). A file that fails to load is treated as finished, so the skeleton
 * never stays on top of a broken image. Without scripting — or if React never
 * hydrates — the stylesheet keeps every image visible (see styles/images.css).
 */
export function SmartImage({
  className,
  boxClassName,
  plain = false,
  onLoad,
  onError,
  ...rest
}: SmartImageProps) {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const img = ref.current;
    // cached / already decoded before hydration
    if (img?.complete) setLoaded(true);
  }, []);

  const box = ["smart-img-box"];
  if (plain) box.push("smart-img-box--plain");
  if (loaded) box.push("is-loaded");
  if (boxClassName) box.push(boxClassName);

  return (
    <span className={box.join(" ")}>
      <img
        {...rest}
        ref={ref}
        className={`smart-img${className ? ` ${className}` : ""}`}
        onLoad={(event) => {
          setLoaded(true);
          onLoad?.(event);
        }}
        onError={(event) => {
          setLoaded(true);
          onError?.(event);
        }}
      />
    </span>
  );
}
