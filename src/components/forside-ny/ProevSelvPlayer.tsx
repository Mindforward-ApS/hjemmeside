"use client";

import { Player, type PlayerRef } from "@remotion/player";
import { useEffect, useRef } from "react";
import { LOOP_FPS, LOOP_H, LOOP_SECONDS, LOOP_W, ProevSelvLoop } from "./ProevSelvLoop";

// The live Remotion loop (no audio), sized by its parent. Plays while it is on screen, pauses when it leaves;
// with reduced motion it stays on a still frame of the plugin page.
export function ProevSelvPlayer() {
  const ref = useRef<PlayerRef>(null);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const p = ref.current;
    if (!p || !box.current) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { p.seekTo(LOOP_FPS * 7); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) p.play(); else p.pause(); }, { threshold: 0.25 });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={box}>
      <Player
        ref={ref}
        component={ProevSelvLoop}
        durationInFrames={LOOP_FPS * LOOP_SECONDS}
        fps={LOOP_FPS}
        compositionWidth={LOOP_W}
        compositionHeight={LOOP_H}
        loop
        controls={false}
        clickToPlay={false}
        numberOfSharedAudioTags={0}
        acknowledgeRemotionLicense
        style={{ width: "100%", aspectRatio: `${LOOP_W} / ${LOOP_H}`, display: "block" }}
      />
    </div>
  );
}
