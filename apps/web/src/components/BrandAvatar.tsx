import avatarUrl from "../assets/bechtlufft-avatar.png";
import { cn } from "../lib/utils";

/** The fork's pixel-art avatar. Size it in multiples of 32px so the pixels stay square. */
export function BrandAvatar({ className }: { className?: string }) {
  return (
    <img
      src={avatarUrl}
      alt=""
      aria-hidden="true"
      draggable={false}
      className={cn("shrink-0 select-none [image-rendering:pixelated]", className)}
    />
  );
}
