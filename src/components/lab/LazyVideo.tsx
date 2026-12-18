"use client";

import { useEffect, useRef, useState, type VideoHTMLAttributes } from "react";

// Autoplay video that only starts downloading when it nears the viewport, so it does not compete with the hero on load.
// Looks identical: the poster shows until the clip is close.
export function LazyVideo({ src, ...rest }: VideoHTMLAttributes<HTMLVideoElement> & { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setNear(true); io.disconnect(); }
    }, { rootMargin: "400px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} src={near ? src : undefined} preload="none" {...rest} />;
}
