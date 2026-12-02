import avatarUrl from "../assets/bechtlufft-avatar.png";
import { cn } from "../lib/utils";

/** The whole mascot holding the laptop, still, for places too small for an animated pose. */
export function BrandAvatar({ className }: { className?: string }) {
  return (
    <img
      src={avatarUrl}
      alt=""
      aria-hidden="true"
      draggable={false}
      className={cn("shrink-0 select-none", className)}
    />
  );
}
