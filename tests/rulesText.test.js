import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { BAND_COUNT, bandSquares, parseSquare } from '../src/game/board.js';
import { bandMoveName } from '../src/game/notation.js';
import { rotateBand } from '../src/game/state.js';

// The in-game rules are plain text in index.html, so nothing ties them to the code.
const html = readFileSync('index.html', 'utf8');
const rules = html
  .match(/<dialog id="rules"[\s\S]*?<\/dialog>/)[0]
  .replace(/<[^>]+>/g, ' ')
  .replace(/\s+/g, ' ');

function carried(band, direction, from) {
  const board = new Array(64).fill(null);
  board[parseSquare(from)] = { id: 0 };
  return rotateBand(board, band, direction).findIndex(Boolean);
}

describe('in-game rules', () => {
  it('covers every topic players need', () => {
    for (const topic of [
      'The bands',
      'Turning a band',
      "When a band can't turn",
      'What rides along',
      'How turns are written',
      'Normal mode',
    ])
      expect(rules).toContain(topic);
  });

  it('gives the real band sizes', () => {
    const [a, b, c, d] = Array.from({ length: BAND_COUNT }, (_, band) => bandSquares(band).length);
    expect(rules).toContain(
      `A is the outer ring of ${a} squares, then B with ${b}, C with ${c} and D , the ${d} central squares`,
    );
  });

  it('notates its examples the way the game does', () => {
    expect(bandMoveName(0, 1)).toBe('A+');
    expect(rules).toContain('A+ carries a rook on a1 up to a2');
    expect(carried(0, 1, 'a1')).toBe(parseSquare('a2'));
    expect(bandMoveName(3, -1)).toBe('D-');
    expect(rules).toContain('D- turns the centre so a piece on d5 goes to d4');
    expect(carried(3, -1, 'd5')).toBe(parseSquare('d4'));
  });
});
