'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useAppSelector, useAppDispatch } from '@/hooks/redux';
import { selectTile } from '@/store/gridSlice';
import { TILE_DEFINITIONS } from '@/lib/tiles';
import TileIcon from './TileIcon';

export default function DesignPalette() {
  const dispatch = useAppDispatch();
  const selectedTile = useAppSelector((s) => s.grid.selectedTile);

  return (
    <div className="mt-5">
      <p className="text-xs font-semibold text-muted uppercase tracking-widest mb-3">
        Design Palette
      </p>
      <div className="grid grid-cols-4 gap-3">
        {TILE_DEFINITIONS.map((tile) => {
          const isSelected = selectedTile === tile.id;
          return (
            <motion.button
              key={tile.id}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => dispatch(selectTile(isSelected ? null : tile.id))}
              className={`flex flex-col items-center gap-2 p-3 rounded-xl transition-all ${
                isSelected
                  ? 'bg-dark-600 ring-2 ring-gold-500 shadow-lg shadow-gold-500/10'
                  : 'bg-dark-700 hover:bg-dark-600 ring-1 ring-divider'
              }`}
              aria-pressed={isSelected}
              aria-label={`Select ${tile.name} tile`}
            >
              <TileIcon tileId={tile.id} size={60} className="rounded-md" />
              <span className="text-xs text-white font-semibold text-center leading-tight">
                {tile.name}
              </span>
              <span className="text-xs text-gold-500 font-medium">
                ${tile.price.toFixed(2)}
              </span>
            </motion.button>
          );
        })}
      </div>
      <AnimatePresence>
        {selectedTile && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="mt-3 text-xs text-gold-500/80 text-center"
          >
            Click a cell in the grid to place your tile
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
