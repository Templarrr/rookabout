import { BAND_COUNT, BOARD_SIZE, FILES, squareCoords } from '../game/board.js';
import { BAND_LETTERS } from '../game/notation.js';
import { PALETTE } from '../render/palette.js';

const SVG = 'http://www.w3.org/2000/svg';
const CELL = 10;
const MARGIN = 7;

function el(name, attrs, text) {
  const node = document.createElementNS(SVG, name);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  if (text !== undefined) node.textContent = text;
  return node;
}

/** A flat board with the band borders and each band's letter on its own file. */
export function drawBandDiagram(container) {
  const size = BOARD_SIZE * CELL;
  const svg = el('svg', {
    viewBox: `${-MARGIN} 0 ${size + MARGIN} ${size + MARGIN}`,
    role: 'img',
    'aria-label': 'The four bands A to D, from the outer ring to the centre',
  });
  for (let sq = 0; sq < BOARD_SIZE * BOARD_SIZE; sq++) {
    const { file, rank } = squareCoords(sq);
    svg.append(
      el('rect', {
        x: file * CELL,
        y: (BOARD_SIZE - 1 - rank) * CELL,
        width: CELL,
        height: CELL,
        fill: (file + rank) % 2 ? PALETTE.lightSquare : PALETTE.darkSquare,
      }),
    );
  }
  for (let band = 0; band < BAND_COUNT; band++) {
    const inset = band * CELL;
    svg.append(
      el('rect', {
        x: inset,
        y: inset,
        width: size - 2 * inset,
        height: size - 2 * inset,
        fill: 'none',
        stroke: PALETTE.inlay,
        'stroke-width': 0.8,
      }),
    );
    // On rank 4, which every band crosses on its own file.
    svg.append(
      el(
        'text',
        { x: (band + 0.5) * CELL, y: 4.5 * CELL, class: 'band-letter' },
        BAND_LETTERS[band],
      ),
    );
  }
  for (let i = 0; i < BOARD_SIZE; i++) {
    svg.append(el('text', { x: (i + 0.5) * CELL, y: size + MARGIN / 2, class: 'coord' }, FILES[i]));
    svg.append(
      el('text', { x: -MARGIN / 2, y: (BOARD_SIZE - 0.5 - i) * CELL, class: 'coord' }, i + 1),
    );
  }
  container.replaceChildren(svg);
}
