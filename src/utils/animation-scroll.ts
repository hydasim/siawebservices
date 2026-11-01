/**
 * Helper utilities for scroll-driven exploded NFC card animation
 */

export type AnimationStage = 'assembled' | 'separating' | 'exploded';

/**
 * Calculates clamped frame index from normalized scroll progress (0..1)
 */
export function getFrameIndex(progress: number, totalFrames: number): number {
  if (totalFrames <= 1) return 0;
  const clamped = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
  return Math.round(clamped * (totalFrames - 1));
}

/**
 * Maps frame index to semantic product breakdown stage
 */
export function getAnimationStage(frameIndex: number, totalFrames: number): AnimationStage {
  if (totalFrames <= 1) return 'assembled';
  const progress = Math.max(0, Math.min(1, frameIndex / (totalFrames - 1)));
  if (progress < 0.25) return 'assembled';
  if (progress < 0.70) return 'separating';
  return 'exploded';
}

/**
 * Returns human-readable stage title
 */
export function getStageTitle(stage: AnimationStage): string {
  switch (stage) {
    case 'assembled':
      return '01 // Assembled Artifact Core';
    case 'separating':
      return '02 // Exploded Layer Separation';
    case 'exploded':
      return '03 // Microchip & Antenna Coil';
  }
}

/**
 * Finds the nearest loaded frame index to prevent blank frames or flicker during fast scrubbing
 */
export function getNearestLoadedFrame(targetIndex: number, loadedIndices: number[]): number {
  if (!loadedIndices || loadedIndices.length === 0) return 0;
  let nearest = loadedIndices[0];
  let minDist = Math.abs(targetIndex - nearest);

  for (let i = 1; i < loadedIndices.length; i++) {
    const dist = Math.abs(targetIndex - loadedIndices[i]);
    if (dist < minDist) {
      minDist = dist;
      nearest = loadedIndices[i];
    }
  }

  return nearest;
}

/**
 * Calculates letterboxed aspect-fit bounds for 2D canvas drawing
 */
export function calculateAspectFit(
  displayWidth: number,
  displayHeight: number,
  imageWidth: number,
  imageHeight: number,
  verticalPadding: number = 0
): { drawW: number; drawH: number; offsetX: number; offsetY: number } {
  const availH = Math.max(1, displayHeight - verticalPadding * 2);
  const imgAspect = imageWidth / imageHeight;
  const canvasAspect = displayWidth / availH;

  let drawW = displayWidth;
  let drawH = availH;
  let offsetX = 0;
  let offsetY = verticalPadding;

  if (canvasAspect > imgAspect) {
    drawH = availH;
    drawW = availH * imgAspect;
    offsetX = (displayWidth - drawW) / 2;
  } else {
    drawW = displayWidth;
    drawH = displayWidth / imgAspect;
    offsetY = (availH - drawH) / 2 + verticalPadding;
  }

  return { drawW, drawH, offsetX, offsetY };
}
