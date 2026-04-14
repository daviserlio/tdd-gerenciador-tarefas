import { describe, it, expect } from 'vitest';
import { validateTitle } from '../src/taskManager.js';

describe('validateTitle', () => {
  it('deve retornar true para um título válido', () => {
    expect(validateTitle('Estudar TDD')).toBe(true);
  });
  it('deve retornar false para título curto', () => {
    expect(validateTitle('ab')).toBe(false);
  });
});