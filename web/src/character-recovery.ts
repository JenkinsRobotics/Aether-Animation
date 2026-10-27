/** Recovery transports the engine DTO unchanged; only the engine converts it to .anima. */
export function characterRecoveryFile(raw: string): string {
  return JSON.stringify({ format: 'aether-animation-recovery', version: 1, rig: JSON.parse(raw) }, null, 2);
}

export function readCharacterRecovery(text: string): unknown {
  const value = JSON.parse(text);
  if (value?.format !== 'aether-animation-recovery' || value.version !== 1 ||
      !value.rig || typeof value.rig !== 'object' || Array.isArray(value.rig)) {
    throw new Error('Choose an Aether Animation recovery file.');
  }
  return value.rig;
}
