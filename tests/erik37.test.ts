import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { primaryArtifact } from '../src/catalog';
import { validatePackage } from '../src/install/package';
import { assertRoute } from '../src/install/policy';

it.each(['SMK-37 Pro', 'SMK-37 Elite', 'MKE-P37'] as const)(
  'opens the verified Erik37 1.3 package for %s and recognizes its running firmware',
  async model => {
    const target = primaryArtifact('erik37', model)!;
    expect(target.version).toBe('1.3');
    const bytes = new Uint8Array(readFileSync('.local/packages/' + target.filename));
    const pkg = await validatePackage(bytes, target);
    expect(pkg.identity).toBe(model + '_480103');
    expect(target.loaderIdentity).toBe('ota-' + model + '_900');
    expect(() => assertRoute({ text: pkg.identity, model, version: 480103 }, target, model, 'erik37')).not.toThrow();
    expect(() => assertRoute({ text: model + '_480104', model, version: 480104 }, target, model, 'erik37')).toThrow();
  }
);
