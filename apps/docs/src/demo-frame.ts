const overlayFloor = 640, tallest = 1200;
export function clampFrameHeight(record: { layout: 'inline' | 'overlay'; minHeight: number }, height: number): number {
 const reserved = Number.isFinite(record.minHeight) ? record.minHeight : 0;
 const wanted = Number.isFinite(height) ? height : reserved;
 return Math.min(tallest, record.layout === 'overlay' ? Math.max(overlayFloor, reserved, wanted) : wanted);
}
