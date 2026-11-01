import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getFrameIndex,
  getAnimationStage,
  getStageTitle,
  getNearestLoadedFrame,
  calculateAspectFit
} from './animation-scroll';

test('getFrameIndex clamps and scales correctly', () => {
  assert.equal(getFrameIndex(0, 151), 0);
  assert.equal(getFrameIndex(0.5, 151), 75);
  assert.equal(getFrameIndex(1.0, 151), 150);
  assert.equal(getFrameIndex(-0.2, 151), 0);
  assert.equal(getFrameIndex(1.5, 151), 150);
});

test('getAnimationStage maps progress to stages correctly', () => {
  assert.equal(getAnimationStage(0, 151), 'assembled');
  assert.equal(getAnimationStage(30, 151), 'assembled');
  assert.equal(getAnimationStage(50, 151), 'separating');
  assert.equal(getAnimationStage(100, 151), 'separating');
  assert.equal(getAnimationStage(120, 151), 'exploded');
  assert.equal(getAnimationStage(150, 151), 'exploded');
});

test('getStageTitle produces correct stage strings', () => {
  assert.match(getStageTitle('assembled'), /Assembled Artifact Core/);
  assert.match(getStageTitle('separating'), /Exploded Layer Separation/);
  assert.match(getStageTitle('exploded'), /Microchip & Antenna Coil/);
});

test('getNearestLoadedFrame finds the closest available frame index', () => {
  const loaded = [0, 20, 40, 60, 80, 100, 120, 140, 150];
  assert.equal(getNearestLoadedFrame(0, loaded), 0);
  assert.equal(getNearestLoadedFrame(25, loaded), 20);
  assert.equal(getNearestLoadedFrame(35, loaded), 40);
  assert.equal(getNearestLoadedFrame(148, loaded), 150);
  assert.equal(getNearestLoadedFrame(90, loaded), 80); // tie chooses first minimum
});

test('calculateAspectFit maintains 16:9 ratio in letterbox and pillarbox', () => {
  // Wide display (e.g. 1440 x 500)
  const fitWide = calculateAspectFit(1440, 500, 960, 540);
  assert.ok(fitWide.drawW <= 1440);
  assert.equal(fitWide.drawH, 500);
  assert.ok(fitWide.offsetX > 0);

  // Tall display (e.g. 390 x 520)
  const fitTall = calculateAspectFit(390, 520, 960, 540);
  assert.equal(fitTall.drawW, 390);
  assert.ok(fitTall.drawH <= 520);
  assert.ok(fitTall.offsetY > 0);
});
