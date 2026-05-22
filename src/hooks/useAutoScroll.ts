import { useEffect, useState } from "react";

export function useAutoScroll(count: number, interval = 4000) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || count <= 1) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), interval);
    return () => clearInterval(timer);
  }, [count, interval, paused]);

  return { index, setIndex, setPaused };
}
