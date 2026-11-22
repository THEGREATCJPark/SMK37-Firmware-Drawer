import { expect, it } from 'vitest';
import { artifactsFor, primaryArtifact } from '../src/catalog';
import { assertRoute } from '../src/install/policy';

const models = ['SMK-37 Pro', 'SMK-37 Elite', 'MKE-P37'] as const;

it.each(models)('ChoralRoot 0.43 sends %s to the SMK installer for its extended flash layout', model => {
  const packages = artifactsFor('choralroot', model);
  const latest = packages.find(a => a.version === '0.43-smk37')!;
  expect(primaryArtifact('choralroot', model)?.id).toBe(latest.id);
  expect(latest.method).toBe('external');
  expect(latest.externalUrl).toBe('https://quixotic7.github.io/ChoralRootFM1/webapp/smk37/');
  expect(latest.packageIdentity).toBe(model + '_920');
  expect(latest.loaderIdentity).toBe('ota-' + model + '_900');
  expect(() => assertRoute({ model, text: model + '_016', version: 16 }, latest, model, 'stock')).toThrow();
  expect(packages.some(a => a.version === '0.29-smk37' && a.method === 'direct')).toBe(true);
});
