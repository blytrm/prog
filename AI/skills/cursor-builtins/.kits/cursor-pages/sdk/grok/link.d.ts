import type { CSSProperties, JSX, ReactNode } from "react";
import { type GrokTheme } from "./hooks.js";
/** @kitUnlisted Only a host whose prompt lays out consumer pages teaches it. */
export type LinkButtonVariant = "button" | "text";
export interface LinkButtonProps {
    /** One or two words, as the design writes them: `"View"`, `"Manage"`, `"Read more"`, `"See all"`. */
    label: string;
    /** Where it goes; it opens in a new tab. */
    href: string;
    /**
     * `button`, the default, is a full-width quiet pill, for "View" under a
     * product or two side by side in a `Grid`; `text` is the words alone,
     * underlined like any link, for "Read more" under a paragraph or "See
     * all" at a section's foot.
     */
    variant?: LinkButtonVariant;
    /** The site's own small mark (its favicon) before the words, as `asset:<name>`. */
    mark?: string;
}
/**
 * A link to the store's, the site's or the booking's own page, its words
 * ending in an arrow, after the site's mark when it has one: a quiet pill,
 * or the words alone, underlined like any link. Opens in a new tab. No label or no
 * address draws nothing.
 *
 * @kitUnlisted Only a host whose prompt lays out consumer pages teaches it.
 */
export declare function LinkButton(props: LinkButtonProps): JSX.Element | null;
export interface TextLinkProps {
    /** The linked words, short: `"The Oblist"`, `"Add bags"`. */
    children: string;
    /** Where it goes; it opens in a new tab. */
    href: string;
    /** The site's own small mark (its favicon) before the words, as `asset:<name>`. */
    mark?: string;
}
/**
 * Linked words inside a line, underlined and ending in an arrow,
 * such as a `Properties` value ("Sold by" The Oblist) or a line under a
 * hero. Opens in a new tab. Without an address it is the words alone.
 *
 * @kitUnlisted Only a host whose prompt lays out consumer pages teaches it.
 */
export declare function TextLink({ children, href, mark }: TextLinkProps): JSX.Element;
