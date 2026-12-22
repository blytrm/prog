import { type JSX } from "react";
export interface Link {
    title: string;
    /** Where it lives, e.g. "Slack · #design-review" or "Figma". */
    site?: string;
    date?: string;
    href: string;
    /** The site's own small mark (its favicon), as `asset:<name>`; the tile shows it in place of the link glyph. */
    mark?: string;
}
export interface LinkCardsProps {
    links: readonly Link[];
    /** Number the cards so findings can cite them; the index takes the tile. */
    numbered?: boolean;
}
/**
 * References to documents and pages, which leave the page: one bordered
 * card, and a group of links is one card with a divider between its rows.
 * Each row leads with a tile for the cited site's mark: its `mark` when the
 * link has one, the `link` glyph otherwise, or the row's number when
 * `numbered`. No links draws nothing, not an empty card.
 */
export declare function LinkCards(props: LinkCardsProps): JSX.Element | null;
