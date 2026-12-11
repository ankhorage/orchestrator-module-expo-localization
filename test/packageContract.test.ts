import { describe, expect, test } from 'bun:test';

import manifest from '../package.json';

const optionalUiPeers = ['@ankhorage/zora', 'expo', 'react', 'react-native'] as const;

describe('package optional UI peer contract', () => {
  test('declares every UI peer of the admin view as optional', () => {
    const peers = new Map(Object.entries(manifest.peerDependencies));
    const meta = new Map(Object.entries(manifest.peerDependenciesMeta));

    for (const name of optionalUiPeers) {
      expect(typeof peers.get(name)).toBe('string');
      expect(meta.get(name)).toEqual({ optional: true });
    }
  });

  test('keeps UI peers out of runtime dependencies', () => {
    const runtimeDependencies = Object.keys(manifest.dependencies);

    for (const name of optionalUiPeers) {
      expect(runtimeDependencies).not.toContain(name);
    }
  });

  test('resolves the admin view through the react-native platform condition', () => {
    const target = manifest.exports['./admin-view'];

    expect(target['react-native']).toBe(target.default);
    expect(Object.keys(target)).not.toContain('bun');
    expect(Object.keys(target)).not.toContain('node');
  });

  test('keeps the root entrypoint free of platform conditions', () => {
    expect(Object.keys(manifest.exports['.']).sort()).toEqual(['default', 'types']);
  });
});
