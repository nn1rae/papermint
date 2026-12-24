import type { CaseSolution } from './types';

const SPOILER_MASK_KEY = 'DUE_DILIGENCE_SPOILER_GUARD_2026';

function xorBytes(input: Uint8Array, key: string): Uint8Array {
  const keyBytes = new TextEncoder().encode(key);
  const out = new Uint8Array(input.length);
  for (let i = 0; i < input.length; i++) {
    out[i] = input[i] ^ keyBytes[i % keyBytes.length] ^ ((i * 31) & 0xff);
  }
  return out;
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function base64ToBytes(base64: string): Uint8Array {
  const binary = atob(base64);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}

/**
 * Encodes a CaseSolution into an opaque string so solution text is not
 * readable by accident in browser DevTools, network payloads, or bundle source.
 */
export function encodeCaseSolution(solution: Partial<CaseSolution>): string {
  const json = JSON.stringify(solution);
  const raw = new TextEncoder().encode(json);
  const masked = xorBytes(raw, SPOILER_MASK_KEY);
  return `dd1:${bytesToBase64(masked)}`;
}

/**
 * Decodes an encoded CaseSolution string. Called strictly in the Debrief view
 * (after report submission) and in offline CLI validation tests.
 */
export function decodeCaseSolution(encoded: string): CaseSolution {
  if (!encoded.startsWith('dd1:')) {
    throw new Error('Invalid encoded solution header.');
  }
  const masked = base64ToBytes(encoded.slice(4));
  const raw = xorBytes(masked, SPOILER_MASK_KEY);
  const json = new TextDecoder().decode(raw);
  return JSON.parse(json) as CaseSolution;
}
