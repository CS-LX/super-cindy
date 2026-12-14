import type { CSSProperties, ReactNode } from 'react';

/** Original local game items replace chrome glyphs only in the owner's skin.
 * Both variants are decorative; their parent keeps the original accessible name. */
export type GameItem = 'comparator' | 'painting' | 'gold_ingot' | 'clock' | 'name_tag'
  | 'diamond' | 'amethyst_shard' | 'goat_horn' | 'book' | 'paper' | 'ender_pearl'
  | 'writable_book' | 'redstone' | 'iron_pickaxe' | 'compass' | 'knowledge_book'
  | 'feather' | 'arrow';

export function GameItemIcon({ item, children }: { item: GameItem; children: ReactNode }) {
  return <span aria-hidden="true" className="cindy-game-icon" style={{ '--mc-item-image': `var(--mc-item-${item}-image)` } as CSSProperties}>
    <span className="cindy-game-icon-original">{children}</span>
    <span className="cindy-game-icon-item" />
  </span>;
}
