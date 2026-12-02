import doneUrl from "../../assets/mascot/done.png";
import idleUrl from "../../assets/mascot/idle.png";
import thinkUrl from "../../assets/mascot/think.png";
import waveUrl from "../../assets/mascot/wave.png";
import workUrl from "../../assets/mascot/work.png";
import { cn } from "../../lib/utils";

// Each sprite is a horizontal strip of square frames; index.css times them.
const SPRITES = {
  idle: { url: idleUrl, frames: 3 },
  wave: { url: waveUrl, frames: 4 },
  think: { url: thinkUrl, frames: 2 },
  work: { url: workUrl, frames: 2 },
  done: { url: doneUrl, frames: 4 },
} as const;

export type MascotState = keyof typeof SPRITES;

export function Mascot({ state, className }: { state: MascotState; className?: string }) {
  const sprite = SPRITES[state];
  return (
    <span
      key={state}
      aria-hidden="true"
      data-mascot={state}
      className={cn("mascot inline-block shrink-0 select-none", className)}
      style={{
        backgroundImage: `url(${sprite.url})`,
        backgroundSize: `${sprite.frames * 100}% 100%`,
      }}
    />
  );
}
