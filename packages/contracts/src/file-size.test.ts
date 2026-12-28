import { expect, it } from 'vitest';
import { formatFileSize } from './file-size.js';

it.each([[0, '0B'], [512, '512B'], [1024, '1KB'], [17_408, '17KB'], [1_572_864, '1.5MB'], [20_971_520, '20MB'], [1_048_575, '1MB'], [5_368_709_120, '5GB']])('shows %i bytes as %s', (bytes, text) => {
  expect(formatFileSize(bytes)).toBe(text);
});
