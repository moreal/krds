export interface CoachPosition { left: number; top: number; maxHeight: number; }
const MARGIN = 8;
const SMALLEST_READABLE_HEIGHT = 160;
/**
 * Where a coach mark goes on screen: under its target, or above it when there is no room below, so it never
 * covers the target. When neither side has room for all of it, it takes the larger side and scrolls inside maxHeight.
 */
export function coachPosition(target: { left: number; top: number; bottom: number }, panel: { width: number; height: number }, viewport: { width: number; height: number }): CoachPosition {
  const below = viewport.height - target.bottom - 2 * MARGIN, above = target.top - 2 * MARGIN;
  const under = panel.height <= below || panel.height > above && below >= above;
  const maxHeight = Math.max(under ? below : above, SMALLEST_READABLE_HEIGHT);
  const height = Math.min(panel.height, maxHeight);
  const top = under ? target.bottom + MARGIN : target.top - MARGIN - height;
  const onScreen = (start: number, size: number, limit: number) => Math.max(MARGIN, Math.min(start, limit - size - MARGIN));
  return { left: onScreen(target.left, panel.width, viewport.width), top: onScreen(top, height, viewport.height), maxHeight };
}
