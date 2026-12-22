import type { JSX } from "react";
export interface SvgArrowProps {
    /** Where the arrow starts, in the enclosing `<svg>`'s viewBox units: the point that moves. */
    from: readonly [number, number];
    /** Where the head lands: where that point ends up. */
    to: readonly [number, number];
    /**
     * How far the line bows, as a share of its length: `0` is straight, `0.35`
     * (the default) a gentle arc, and a negative value bows to the other side.
     */
    bend?: number;
    /** Stroke color; the accent by default. */
    color?: string;
    /** Stroke width in viewBox units; 2 by default. */
    strokeWidth?: number;
}
/**
 * An arrow inside a drawing of your own: put it in an `<svg>` and give it the
 * two points; it draws the arc and a head that always points along the line's
 * end, so a move from one point to another reads at a glance.
 *
 * @kitUnlisted Only a host whose prompt lays out consumer pages teaches it.
 */
export declare function SvgArrow({ from, to, bend, color, strokeWidth, }: SvgArrowProps): JSX.Element;
