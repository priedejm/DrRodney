/**
 * Per-photo display options the client sets under Text & Content -> <page> -> Photos.
 * Defaults in src/content/defaults.ts match how each photo looked before the
 * options existed (black & white, cropped to fill, centered).
 */
export type PhotoOpts = {
  /** true = show in color; false = black & white. */
  color: boolean;
  /** true = show the whole photo (no cropping); false = crop to fill the frame. */
  showWholePhoto: boolean;
  /** Which part to keep when cropped. */
  focus: string;
  /** Description read by screen readers. */
  alt: string;
};

// Full class names so Tailwind can see them.
const FOCUS: Record<string, string> = {
  center: "object-center",
  top: "object-top",
  bottom: "object-bottom",
};

/** Classes for an <img> that fills its frame. `extra` adds layout classes (e.g. "absolute inset-0"). */
export function photoClass(o: Pick<PhotoOpts, "color" | "showWholePhoto"> & { focus?: string }, extra = "h-full w-full"): string {
  return [
    extra,
    o.color ? "" : "grayscale",
    o.showWholePhoto ? "object-contain" : `object-cover ${FOCUS[o.focus ?? "center"] ?? "object-center"}`,
  ]
    .filter(Boolean)
    .join(" ");
}
