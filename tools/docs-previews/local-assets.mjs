import { copyFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

export const localAssetsDirectory = 'apps/fixture-react/public/local-assets';
export const localAssets = ['example-landscape.svg', 'specimen-audio.wav', 'specimen-icon-dark.svg', 'specimen-icon-light.svg', 'specimen-logo.svg'];

export function copyLocalAssets({ root, outputDir }) {
  mkdirSync(resolve(outputDir, 'local-assets'), { recursive: true });
  for (const name of localAssets) copyFileSync(resolve(root, localAssetsDirectory, name), resolve(outputDir, 'local-assets', name));
}
