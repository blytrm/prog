import { type JSX } from "react";
import { type GrokTheme } from "./hooks.js";
import { type Leaflet, type LeafletGridLayerClass } from "./map-leaflet.js";
import { type MapTileStyle } from "./map-tiles.js";
/**
 * A place on the map.
 *
 * @kitFeature maps Listed only for an author whose host loads the map runtime.
 */
export interface MapMarker {
    /** Names the place in `selected` and `onSelect`; its position in `markers`, as a string, when absent. */
    id?: string;
    lat: number;
    lng: number;
    /** The place's name: on the pin's label and in its popup. */
    label: string;
    /** One line under the name in the popup: hours, a rating, why it made the list. */
    detail?: string;
    /** The group the pin is colored by, named in the legend; pins with none share the first color. */
    category?: string;
    /** A place already done or ruled out: a gray pin, named in the legend by `doneLabel`. */
    done?: boolean;
}
export interface MapViewProps {
    /** The places to pin, in the order the pins are numbered. */
    markers: readonly MapMarker[];
    /** The pin drawn as the current one, larger and ringed, and brought into view (a marker's `id`); the page keeps it from `onSelect`. */
    selected?: string;
    /** Called with a marker's `id` when the reader taps its pin. */
    onSelect?: (id: string) => void;
    /** The map's height in px; 320 by default. */
    height?: number;
    /** Where the map opens; by default it fits every pin, or the world when there is none. */
    center?: {
        lat: number;
        lng: number;
    };
    /** The zoom the map opens at with `center`, 0 (the world) to 19 (a building); 14 by default. */
    zoom?: number;
    /** Numbers on the pins, in marker order; on by default. */
    numbered?: boolean;
    /** The legend under the map; drawn by default when the markers have two or more categories or a `done` one. */
    legend?: boolean;
    /** The legend's name for `done` markers; "Done" by default. */
    doneLabel?: string;
}
/**
 * Places on a street map: a numbered, color-coded pin per marker over map
 * tiles, fitted to show every pin. A tap opens a pin's popup (its name and
 * `detail`) and hands `onSelect` its `id`, so the page can show that
 * place's card below; `selected` marks that pin and keeps it in view. Pins take one
 * `dataviz` color per `category` in order of first appearance, and a `done`
 * pin goes gray; the legend under the map names them. The map follows the
 * viewer's light or dark mode, and its tiles come from the host, never from
 * an address the page names. On an app that cannot load the map, the same
 * places are listed in order instead, so the page still reads.
 *
 * @kitNote For places with coordinates; it fits every pin, so pass no `center` unless the page is about one spot. Draw a detail card for `selected` below it.
 * @kitFeature maps Listed only for an author whose host loads the map runtime.
 */
export declare function MapView(props: MapViewProps): JSX.Element;
