'use client';

import { motion } from 'framer-motion';
import { useAppSelector, useAppDispatch } from '@/hooks/redux';
import { placeTile, clearCell } from '@/store/gridSlice';
import { TILE_MAP } from '@/lib/tiles';
import TileIcon from './TileIcon';

export default function DesignGrid() {
  const dispatch = useAppDispatch();
  const cells = useAppSelector((s) => s.grid.cells);
  const selectedTile = useAppSelector((s) => s.grid.selectedTile);

  return (
    <div
      className="grid gap-1.5"
      style={{ gridTemplateColumns: 'repeat(6, 1fr)' }}
      role="grid"
      aria-label="Tile design grid"
    >
      {cells.map((row, rowIdx) =>
        row.map((cell, colIdx) => (
          <motion.button
            key={`${rowIdx}-${colIdx}`}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => {
              if (selectedTile) {
                dispatch(placeTile({ row: rowIdx, col: colIdx }));
              } else if (cell) {
                dispatch(clearCell({ row: rowIdx, col: colIdx }));
              }
            }}
            className={`aspect-square rounded overflow-hidden transition-shadow ${
              selectedTile
                ? 'ring-1 ring-gold-500/30 hover:ring-gold-500/70 cursor-crosshair'
                : 'ring-1 ring-divider cursor-pointer'
            }`}
            aria-label={
              cell
                ? `${TILE_MAP[cell].name} at row ${rowIdx + 1}, column ${colIdx + 1}`
                : `Empty cell row ${rowIdx + 1}, column ${colIdx + 1}`
            }
            role="gridcell"
          >
            {cell ? (
              <motion.div
                key={cell + rowIdx + colIdx}
                initial={{ scale: 0, rotate: -8 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 28 }}
                className="w-full h-full"
              >
                <TileIcon tileId={cell} className="w-full h-full block" />
              </motion.div>
            ) : (
              <div className="w-full h-full bg-dark-700 flex items-center justify-center">
                <span className="text-dark-500 text-sm select-none">+</span>
              </div>
            )}
          </motion.button>
        )),
      )}
    </div>
  );
}
