import type { RigSummary } from './engine';

export interface AnimationEdit { id: string; label: string; description: string }

/** Called only after the engine accepts a document mutation, never for pose previews. */
export function describeRigEdit(before: RigSummary, after: RigSummary): Omit<AnimationEdit, 'id'> | null {
  const changes: string[] = [];
  function compare<T>(previous: T[], next: T[], name: (item: T) => string, noun: string) {
    const old = new Map(previous.map(item => [name(item), item]));
    const names = new Set(next.map(name));
    for (const item of next) {
      const prior = old.get(name(item));
      if (!prior) changes.push(`Add ${noun} ${name(item)}`);
      else if (JSON.stringify(prior) !== JSON.stringify(item)) changes.push(`Edit ${noun} ${name(item)}`);
    }
    for (const item of previous) if (!names.has(name(item))) changes.push(`Remove ${noun} ${name(item)}`);
  }
  compare(before.parts, after.parts, item => item.name, 'part');
  compare(before.joints, after.joints, item => item.name, 'mate');
  compare(before.clips, after.clips, item => item.name, 'clip');
  compare(before.relations, after.relations, item => item.driven, 'relationship');
  if (!changes.length && JSON.stringify(before.identity) !== JSON.stringify(after.identity)) changes.push('Rename character');
  if (!changes.length) return null;
  return { label: changes.length === 1 ? changes[0] : `${changes[0]} +${changes.length - 1}`, description: changes.join('\n') };
}
