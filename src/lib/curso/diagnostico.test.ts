import { describe, expect, it } from 'vitest';
import { calcularCausa } from './diagnostico';

// Índices de opción: P1 [P, E, S] · P2 [P, E, S] · P3 [Sí=0, No=S, Sin fechas=E]
describe('calcularCausa', () => {
  it('detecta precio', () => {
    expect(calcularCausa([0, 0, 0])).toBe('P');
  });

  it('detecta evasiva', () => {
    expect(calcularCausa([1, 1, 2])).toBe('E');
  });

  it('detecta seguimiento', () => {
    expect(calcularCausa([2, 2, 1])).toBe('S');
  });

  it('"Sí, con fecha" no suma puntos', () => {
    expect(calcularCausa([2, 2, 0])).toBe('S');
    expect(calcularCausa([1, 0, 0])).toBe('E'); // empate P=E → E
  });

  it('empate P = E gana evasiva', () => {
    expect(calcularCausa([0, 1, 0])).toBe('E');
  });

  it('empate P = S gana seguimiento', () => {
    expect(calcularCausa([0, 2, 0])).toBe('S');
  });

  it('empate E = S gana seguimiento', () => {
    expect(calcularCausa([1, 2, 0])).toBe('S');
  });

  it('empate triple gana seguimiento', () => {
    expect(calcularCausa([0, 1, 1])).toBe('S');
  });

  it('dos de tres gana aunque no tenga prioridad', () => {
    expect(calcularCausa([0, 0, 1])).toBe('P');
  });
});
