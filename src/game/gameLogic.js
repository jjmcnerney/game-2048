import { GRID_SIZE } from './constants';

export function createGrid() {
  return Array.from({ length: GRID_SIZE }, () => Array(GRID_SIZE).fill(0));
}

export function addRandomTile(grid) {
  const empty = [];
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      if (grid[r][c] === 0) empty.push({ r, c });
    }
  }
  if (empty.length === 0) return null;
  const { r, c } = empty[Math.floor(Math.random() * empty.length)];
  grid[r][c] = Math.random() < 0.9 ? 2 : 4;
  return { r, c };
}

export function cloneGrid(grid) {
  return grid.map((row) => [...row]);
}

function compress(row) {
  const filtered = row.filter((v) => v !== 0);
  while (filtered.length < GRID_SIZE) filtered.push(0);
  return filtered;
}

function mergeRow(row) {
  // First compress tiles to one side (slide into empty spaces)
  const compressed = compress(row);
  
  const result = [];
  let score = 0;
  let merged = new Array(GRID_SIZE).fill(false);

  for (let i = 0; i < GRID_SIZE; i++) {
    if (i + 1 < GRID_SIZE && compressed[i] !== 0 && compressed[i] === compressed[i + 1] && !merged[i]) {
      const newValue = compressed[i] * 2;
      result.push(newValue);
      score += newValue;
      merged[i] = true;
      merged[i + 1] = true;
      i++;
    } else {
      result.push(compressed[i]);
    }
  }

  while (result.length < GRID_SIZE) result.push(0);
  return { row: result, score, merged };
}

export function move(grid, direction) {
  let newGrid = cloneGrid(grid);
  let score = 0;
  let moved = false;

  const isVertical = direction === 'up' || direction === 'down';
  const isReverse = direction === 'right' || direction === 'down';

  for (let i = 0; i < GRID_SIZE; i++) {
    let row = isVertical ? newGrid.map((r) => r[i]) : [...newGrid[i]];

    if (isReverse) row = row.reverse();

    const { row: mergedRow, score: rowScore } = mergeRow(row);

    if (isReverse) mergedRow.reverse();

    score += rowScore;

    if (isVertical) {
      for (let j = 0; j < GRID_SIZE; j++) {
        if (newGrid[j][i] !== mergedRow[j]) moved = true;
        newGrid[j][i] = mergedRow[j];
      }
    } else {
      for (let j = 0; j < GRID_SIZE; j++) {
        if (newGrid[i][j] !== mergedRow[j]) moved = true;
        newGrid[i][j] = mergedRow[j];
      }
    }
  }

  return { grid: newGrid, score, moved };
}

export function canMove(grid) {
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      if (grid[r][c] === 0) return true;
      if (c < GRID_SIZE - 1 && grid[r][c] === grid[r][c + 1]) return true;
      if (r < GRID_SIZE - 1 && grid[r][c] === grid[r + 1][c]) return true;
    }
  }
  return false;
}

export function hasWon(grid, target = 2048) {
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      if (grid[r][c] >= target) return true;
    }
  }
  return false;
}
