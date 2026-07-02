export const GRID_SIZE = 4;

export const TILE_COLORS = {
  0: { bg: '#cdc1b4', text: '#776e65', label: '' },
  2: { bg: '#eee4da', text: '#776e65', label: '2' },
  4: { bg: '#ede0c8', text: '#776e65', label: '4' },
  8: { bg: '#f2b179', text: '#f9f6f2', label: '8' },
  16: { bg: '#f59563', text: '#f9f6f2', label: '16' },
  32: { bg: '#f67c5f', text: '#f9f6f2', label: '32' },
  64: { bg: '#f65e3b', text: '#f9f6f2', label: '64' },
  128: { bg: '#edcf72', text: '#f9f6f2', label: '128' },
  256: { bg: '#edcc61', text: '#f9f6f2', label: '256' },
  512: { bg: '#edc850', text: '#f9f6f2', label: '512' },
  1024: { bg: '#edc53f', text: '#f9f6f2', label: '1024' },
  2048: { bg: '#edc22e', text: '#f9f6f2', label: '2048' },
};

export const getTileColor = (value) => {
  if (value <= 2048) return TILE_COLORS[value];
  return { bg: '#3c3a32', text: '#f9f6f2', label: String(value) };
};

export const CELL_SIZE = 108;
export const CELL_GAP = 12;
export const BOARD_PADDING = CELL_GAP;
