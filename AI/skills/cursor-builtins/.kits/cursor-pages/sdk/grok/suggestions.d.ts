import type { JSX } from "react";
/**
 * What a suggestion does, drawn as its icon: `watch` a price or a table,
 * `refresh` a page when what it covers changes, a date (`calendar`), a
 * message (`mail`) or saved items (`bookmarks`), `refine` to their taste,
 * `compare`, `search` further, or a plain `reply`.
 *
 * @kitUnlisted Only a host whose prompt lays out consumer pages teaches it.
 */
export type SuggestionIcon = "watch" | "refresh" | "calendar" | "mail" | "bookmarks" | "refine" | "compare" | "search" | "reply";
/** @kitUnlisted Only a host whose prompt lays out consumer pages teaches it. */
export interface Suggestion {
    /** The next step in their words, a short sentence: `"Watch these four and text me when one drops"`. */
    label: string;
    /** The text a tap fills their reply with, when it should say more than the label; the label when absent or blank. */
    reply?: string;
    /** Its icon; `reply` by default. */
    icon?: SuggestionIcon;
}
/** @kitUnlisted Only a host whose prompt lays out consumer pages teaches it. */
export interface SuggestionsProps {
    /** Three to five next steps, the one that matters most first. */
    items: readonly Suggestion[];
    /** What the list is, for a screen reader; `"Suggestions"` by default. */
    label?: string;
}
/**
 * NOT AVAILABLE unless your instructions name `Suggestions`. Each row is a
 * reply, which works only on a host that delivers replies; elsewhere it
 * renders nothing.
 *
 * Where it is available: the page's last word, a quiet list of next steps,
 * each a row with its icon and a short sentence that fills the reader's
 * reply on a tap. A row fills under the pointer and its icon takes the
 * accent; the first row's icon carries the accent at rest, as the one to
 * lead with.
 *
 * @kitUnlisted Only a host whose prompt lays out consumer pages teaches it.
 */
export declare function Suggestions(props: SuggestionsProps): JSX.Element | null;
