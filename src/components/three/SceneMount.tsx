import React, { Suspense, useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";

interface SceneMountProps {
  /** Rendered with `active` = on screen; pause the render loop when false. */
  children: (active: boolean) => React.ReactNode;
  /** Shown on the server, before the scene is near the viewport, and while three.js loads. */
  fallback?: React.ReactNode;
  /** Shown only once the browser is known not to support WebGL. Takes over from `fallback` in that case. */
  noWebGL?: React.ReactNode;
  className?: string;
}

/** True when the browser can create a WebGL context. */
const hasWebGL = () => {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
};

/**
 * Client-only, lazily mounted home for a three.js scene. Nothing WebGL-related runs during
 * prerendering; the scene's code is only downloaded once the visitor scrolls close to it.
 */
export const SceneMount: React.FC<SceneMountProps> = ({ children, fallback = null, noWebGL, className }) => {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true, margin: "400px" });
  const visible = useInView(ref, { margin: "100px" });
  const [supported, setSupported] = useState<boolean | null>(null);

  useEffect(() => setSupported(hasWebGL()), []);

  return (
    <div ref={ref} className={className}>
      {supported === false && noWebGL ? noWebGL : near && supported ? <Suspense fallback={fallback}>{children(visible)}</Suspense> : fallback}
    </div>
  );
};
