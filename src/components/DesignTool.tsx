'use client';

import { useAppDispatch } from '@/hooks/redux';
import { resetGrid } from '@/store/gridSlice';
import DesignGrid from './DesignGrid';
import DesignPalette from './DesignPalette';

export default function DesignTool() {
  const dispatch = useAppDispatch();

  return (
    <div className="bg-surface rounded-2xl p-6 h-full">
      <div className="flex items-start justify-between mb-1">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight">
            Design Your Layout
          </h2>
          <p className="text-sm text-muted mt-1">
            Select a tile from the palette, then click a cell to place it
          </p>
        </div>
        <button
          onClick={() => dispatch(resetGrid())}
          className="text-xs text-muted hover:text-white transition-colors px-3 py-1.5 rounded-lg bg-dark-700 hover:bg-dark-600 shrink-0 ml-4"
        >
          Reset
        </button>
      </div>
      <div className="mt-5">
        <DesignGrid />
      </div>
      <DesignPalette />
    </div>
  );
}
