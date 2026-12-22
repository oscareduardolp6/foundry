import { expect, it } from 'vitest';
import pkg from '../../../package.json' with { type: 'json' };
import { storageKey } from './storage-key';

it('antepone el nombre del paquete', () => {
  expect(storageKey('users.list')).toBe(`${pkg.name}.users.list`);
});
