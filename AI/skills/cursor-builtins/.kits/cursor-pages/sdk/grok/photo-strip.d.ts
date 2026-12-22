import { type JSX, type ReactNode } from "react";
import type { GalleryPhoto } from "./gallery.js";
import type { PropertyItem } from "./properties.js";
/** @kitUnlisted Only a host whose prompt lays out consumer pages teaches it. */
export interface PhotoStripItem {
    /** Its photo: the `asset:<name>` the upload returned. */
    image: string;
    /** What the photo shows, in a sentence; the title when unset. */
    alt?: string;
    /** Its name; left out, the tile is the photo alone. */
    title?: string;
    /** Its price as listed. */
    price?: string;
    /** One to three words on what sets it apart. */
    note?: string;
    /** Where it is sold or listed. */
    store?: string;
    /** The store's own small mark, as `asset:<name>`. */
    storeMark?: string;
    /** Its rating out of 5, as the store lists it. */
    rating?: number;
    /** How many ratings that score is from. */
    reviews?: number | string;
    /**
     * The item's own page or the photo's source. A product tile ends in a View
     * link to it, or shows that link in the detail it opens in place; a photo
     * tile opens it in a new tab.
     */
    href?: string;
    /** Several photos of the item, swiped through in the detail the tile opens in place. */
    photos?: readonly GalleryPhoto[];
    /** The item's own facts, one row each in the detail the tile opens in place. */
    details?: readonly PropertyItem[];
    /**
     * The item's own choice, a `ReplyButton` that picks it: with one, a tap on
     * the tile opens the item's detail in place of the store's page, the
     * choice at its foot beside the View link.
     */
    choice?: ReactNode;
}
export interface PhotoStripProps {
    /** The tiles in order. */
    items: readonly PhotoStripItem[];
    /** Each tile's width in px. 150 by default. */
    tileWidth?: number;
    /** Each photo's height in px; every tile shares the crop. The tile's width by default. */
    imageHeight?: number;
}
/**
 * A row of photo tiles that scrolls sideways, fading at the edge with more
 * beyond: products as raised cards with a name, price, note and store line
 * under each photo, or a place's photos alone when the tiles have no title.
 * A product tile with a `choice`, `details` or several `photos` opens the
 * item's detail in place on a tap, the full card over the page, where the
 * host has turned the detail on; one with only `href`, or on a host without
 * it, ends in a View pill, named for the item, that opens its page in a new
 * tab. A photo tile with `href` opens it on a tap. No tiles draws nothing.
 *
 * @kitUnlisted Only a host whose prompt lays out consumer pages teaches it.
 */
export declare function PhotoStrip(props: PhotoStripProps): JSX.Element | null;
