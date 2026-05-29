export type TileId = 'ocean-wave' | 'forest-fern' | 'terracotta-dot' | 'yellow-star';

export interface TileDefinition {
  id: TileId;
  name: string;
  price: number;
  bgColor: string;
}

export const TILE_DEFINITIONS: TileDefinition[] = [
  { id: 'ocean-wave',      name: 'Ocean Wave',     price: 12.50, bgColor: '#1a4878' },
  { id: 'forest-fern',     name: 'Forest Fern',    price:  8.00, bgColor: '#1e5430' },
  { id: 'terracotta-dot',  name: 'Terracotta Dot', price: 15.00, bgColor: '#8c3412' },
  { id: 'yellow-star',     name: 'Yellow Star',    price: 10.00, bgColor: '#7a5010' },
];

export const TILE_MAP = Object.fromEntries(
  TILE_DEFINITIONS.map((t) => [t.id, t]),
) as Record<TileId, TileDefinition>;
