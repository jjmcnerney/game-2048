import { CELL_SIZE, CELL_GAP, BOARD_PADDING, GRID_SIZE } from './constants';
import { Tile } from './Tile';

export function GameBoard({ grid, newTiles, mergedTiles }) {
  return (
    <div
      className="game-board"
      style={{
        width: BOARD_PADDING * 2 + CELL_SIZE * GRID_SIZE + CELL_GAP * (GRID_SIZE + 1),
        height: BOARD_PADDING * 2 + CELL_SIZE * GRID_SIZE + CELL_GAP * (GRID_SIZE + 1),
        position: 'relative',
        backgroundColor: '#bbada0',
        borderRadius: 6,
      }}
    >
      {Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, i) => {
        const row = Math.floor(i / GRID_SIZE);
        const col = i % GRID_SIZE;
        const x = BOARD_PADDING + col * (CELL_SIZE + CELL_GAP);
        const y = BOARD_PADDING + row * (CELL_SIZE + CELL_GAP);

        return (
          <div
            key={`bg-${i}`}
            className="board-cell"
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: CELL_SIZE,
              height: CELL_SIZE,
              backgroundColor: 'rgba(238, 228, 218, 0.35)',
              borderRadius: 3,
            }}
          />
        );
      })}

      {grid.map((row, r) =>
        row.map((value, c) => {
          if (value === 0) return null;
          const x = BOARD_PADDING + c * (CELL_SIZE + CELL_GAP);
          const y = BOARD_PADDING + r * (CELL_SIZE + CELL_GAP);
          const isNew = newTiles?.some((t) => t.r === r && t.c === c);
          const isMerged = mergedTiles?.some((t) => t.r === r && t.c === c);

          return (
            <div
              key={`tile-${r}-${c}`}
              className="tile-container"
              style={{
                position: 'absolute',
                left: x,
                top: y,
                width: CELL_SIZE,
                height: CELL_SIZE,
              }}
            >
              <Tile value={value} isNew={isNew} isMerged={isMerged} />
            </div>
          );
        })
      )}
    </div>
  );
}
