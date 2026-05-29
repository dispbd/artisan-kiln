import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { TileId } from '@/lib/tiles';

const GRID_SIZE = 6;

interface GridState {
  cells: (TileId | null)[][];
  selectedTile: TileId | null;
}

const emptyGrid = (): (TileId | null)[][] =>
  Array.from({ length: GRID_SIZE }, () => Array<TileId | null>(GRID_SIZE).fill(null));

const initialState: GridState = {
  cells: emptyGrid(),
  selectedTile: null,
};

const gridSlice = createSlice({
  name: 'grid',
  initialState,
  reducers: {
    selectTile(state, action: PayloadAction<TileId | null>) {
      state.selectedTile = action.payload;
    },
    placeTile(state, action: PayloadAction<{ row: number; col: number }>) {
      if (state.selectedTile) {
        state.cells[action.payload.row][action.payload.col] = state.selectedTile;
      }
    },
    clearCell(state, action: PayloadAction<{ row: number; col: number }>) {
      state.cells[action.payload.row][action.payload.col] = null;
    },
    resetGrid(state) {
      state.cells = emptyGrid();
      state.selectedTile = null;
    },
  },
});

export const { selectTile, placeTile, clearCell, resetGrid } = gridSlice.actions;
export default gridSlice.reducer;
