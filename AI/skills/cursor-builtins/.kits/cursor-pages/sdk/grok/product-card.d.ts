import { type CSSProperties, type JSX, type ReactNode, type Ref } from "react";
import { type KitL10n } from "./kit-l10n.js";
import { type GalleryPhoto } from "./gallery.js";
import { type GrokTheme } from "./hooks.js";
import { type PropertyItem } from "./properties.js";
import { type GrokRenderLimits } from "./render-limits.js";
/**
 * One product or place as a card or a row shows it.
 *
 * @kitUnlisted Only a host whose prompt lays out consumer pages teaches it.
 */
export interface ProductItem {
    /** Its name as the store or site lists it. */
    title: string;
    /** Its price as listed: `"$5,388"`, or a band for a place such as `"$$$"`. */
    price?: string;
    /** One short line on what sets it apart: `"Hand-turned kauri, made to order"`, `"Best value"`. */
    note?: string;
    /** Where it is sold or listed: `"The Oblist"`, `"Resy"`. */
    store?: string;
    /** The store's own small mark beside its name, as `asset:<name>`; its initial is drawn when unset. */
    storeMark?: string;
    /** Its rating out of 5, as the store lists it: `4.8`. */
    rating?: number;
    /** How many ratings that score is from: `212` or `"1.2k"`. */
    reviews?: number | string;
    /** Its photo: the `asset:<name>` the upload returned. Left out, the item shows no picture. */
    image?: string;
    /** What the photo shows, in a sentence; the title when unset. */
    alt?: string;
    /** One to three words that mark the one item the page recommends, such as `"My pick"`. */
    badge?: string;
    /**
     * The item's own page at the store or site. A full card ends in a View
     * link to it; a compact card, a row or a tile with nothing more to show
     * opens it in a new tab on a tap, and one that opens its detail in place
     * shows the View link there, under the choice.
     */
    href?: string;
    /**
     * Several photos of the item, swiped through in the card in place of
     * `image`; one photo is shown as `image` is.
     */
    photos?: readonly GalleryPhoto[];
    /**
     * The item's own facts, one row each under its store line: its colors,
     * where else it is sold, an alternative to it. Facts that set items
     * against each other belong in a table after the items.
     */
    details?: readonly PropertyItem[];
    /**
     * The item's own choice, a `ReplyButton` that picks it, for an item in a
     * `ProductRows` list or a `PhotoStrip`: with one, a tap on the row or tile
     * opens the item's detail in place of the store's page, the choice at its
     * foot beside the View link. A `ProductCard` takes its choice as its
     * children instead.
     */
    choice?: ReactNode;
}
export interface ProductCardProps extends ProductItem {
    /** The photo's height in px: give every card in a row the same one so their photos match. 240 by default; on a phone page a lone photo with none takes its own shape. */
    imageHeight?: number;
    /** The words on the card's link to `href`; `View` by default, named `View <title>` to a screen reader and in its tooltip. */
    viewLabel?: string;
    /**
     * A half-width card for a `CardGrid`, treated as a strip tile: the photo
     * at the top, then one line each for the name beside the badge, the price
     * and note, and the store with its score. With a choice, `details` or
     * several `photos`, a tap on the whole card opens the item's detail in
     * place: the full card, over the page, with the choice and the View link
     * at its foot. With none of those, or on a host that has not turned the
     * detail on, a tap opens `href` in a new tab.
     */
    compact?: boolean;
    /** The item's own choice, such as a `ReplyButton` that picks it, set beside its View link. */
    children?: ReactNode;
}
export interface ProductRowsProps {
    /** The items in order, one row each with a square thumbnail. */
    items: readonly ProductItem[];
}
/**
 * One product or place as a raised card, led by its photo, or by several to
 * swipe through: the photos across the top, then its name with an optional
 * badge, its price and a short note, the store it is sold at with its stars
 * and score, and its own facts. It ends in the item's own choice beside a
 * quiet View pill, named for the item, that opens `href` in a new tab. Cards that
 * share an `imageHeight` share one crop. A `compact` card with a choice,
 * facts or several photos opens all of that in place on a tap, as the full
 * card over the page, so the reader chooses without leaving; a host that
 * has not turned the detail on keeps the card as the store's link.
 *
 * @kitUnlisted Only a host whose prompt lays out consumer pages teaches it.
 */
export declare function ProductCard(props: ProductCardProps): JSX.Element;
/**
 * Products or places as a list in one raised card: a square thumbnail per
 * row, the name with an optional badge, the price and a note, and the store
 * with its stars and score. A row with a `choice`, `details` or several
 * `photos` opens the item's detail in place on a tap, the full card over the
 * page, where the host has turned the detail on; one with only `href`, or on
 * a host without it, opens the item's page in a new tab. Either ends in a
 * chevron. Every thumbnail shares one crop. No items draws nothing.
 *
 * @kitUnlisted Only a host whose prompt lays out consumer pages teaches it.
 */
export declare function ProductRows(props: ProductRowsProps): JSX.Element | null;
