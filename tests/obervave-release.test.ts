import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { artifactsFor, primaryArtifact } from '../src/catalog';
import { validatePackage } from '../src/install/package';
import { assertRoute } from '../src/install/policy';

const models = ['SMK-37 Pro', 'SMK-37 Elite', 'MKE-P37'] as const;

it.each(models)('OberVave 3.5.2 validates the %s file and recognises its application identity', async model => {
  const latest = primaryArtifact('obervave', model)!;
  expect(latest.version).toBe('3.5.2');
  const bytes = new Uint8Array(readFileSync(`.local/packages/${latest.filename}`));
  const { identity } = await validatePackage(bytes, latest);
  expect(identity).toBe(`${model}_9535`);

  const prior = artifactsFor('obervave', model).find(a => a.version === '3.3.2')!;
  expect(() => assertRoute({ model, text: identity, version: 9535 }, prior, model, 'obervave')).not.toThrow();
  const other = primaryArtifact('obervave', models.find(m => m !== model)!)!;
  await expect(validatePackage(bytes, other)).rejects.toThrow();
});
