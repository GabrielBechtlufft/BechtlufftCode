import { useEffect, useState } from "react";

const CELEBRATION_MS = 4_000;

/** True for a moment after `isWorking` turns false, unless `resetKey` changed with it. */
export function useJustCompleted(isWorking: boolean, resetKey: string): boolean {
  const [observed, setObserved] = useState({ isWorking, resetKey });
  const [justCompleted, setJustCompleted] = useState(false);
  if (observed.isWorking !== isWorking || observed.resetKey !== resetKey) {
    setObserved({ isWorking, resetKey });
    setJustCompleted(observed.resetKey === resetKey && !isWorking);
  }
  // oxlint-disable-next-line t3code/no-unreasoned-state-sync -- timer that ends the celebration
  useEffect(() => {
    if (!justCompleted) return;
    const timer = setTimeout(() => setJustCompleted(false), CELEBRATION_MS);
    return () => clearTimeout(timer);
  }, [justCompleted]);
  return justCompleted;
}
