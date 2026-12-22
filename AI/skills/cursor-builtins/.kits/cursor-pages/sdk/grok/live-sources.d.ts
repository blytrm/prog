import { type JSX, type ReactNode } from "react";
import { type KitL10n } from "./kit-l10n.js";
import type { PageQuery } from "./page-hooks.js";
import { type ReadNote } from "./refresh-press.js";
/**
 * Live sources on a page. A page declares the connector reads it depends on
 * in a `cursor-canvas-sources` block at the top of its source; the compiler
 * embeds each source's authoring snapshot in the bundle, and the page shell
 * swaps fresher values in over the frame's host state when a viewer opens
 * the page. `useSource(id)` reads whichever is current, so the first paint
 * shows the snapshot and a refresh re-renders only what changed.
 */
/**
 * A JSON value as a connector returned it.
 *
 * @kitFeature live-sources Listed only for an author whose host teaches the declaration block.
 */
export type SourceJson = string | number | boolean | null | readonly SourceJson[] | {
    readonly [key: string]: SourceJson;
};
/**
 * What `useSource` returns: the current value and where it came from.
 * `fresh` is false while the page shows the authoring snapshot and true once
 * a refresh replaced it; `asOf` stamps the value either way; `error` is a
 * short reason the snapshot stayed: the last refresh failed, or the host
 * does not refresh this source and nothing failed. `SourceStamp` adds no
 * note for that second case, but `error` is set in both, so a page cannot
 * tell the two apart from `error` alone;
 * `updating` is true while the shell is reading a newer value, so the page
 * can show that beside the value it still has.
 *
 * @kitFeature live-sources Listed only for an author whose host teaches the declaration block.
 */
export interface LiveSource<T = SourceJson> {
    readonly value: T;
    readonly asOf: string;
    readonly fresh: boolean;
    readonly updating?: boolean;
    readonly error?: string;
}
/**
 * The current value of a declared source. Pass the id as a string literal:
 * the compiler checks it against the page's `cursor-canvas-sources` block
 * and refuses a page that reads a source it does not declare. The type
 * argument is the author's promise about the value's shape, the same one
 * the block's `shape` note records; it is not checked at runtime.
 *
 * @example
 * ```tsx
 * const bugs = useSource<Issue[]>("openBugs");
 * <Table rows={bugs.value.map(...)} />
 * <SourceStamp source={bugs} />
 * ```
 *
 * @kitFeature live-sources Listed only for an author whose host teaches the declaration block.
 */
export declare function useSource<T = SourceJson>(id: string): LiveSource<T>;
/**
 * Asks the page shell to read the named sources again now. Pass the ids of
 * declared sources (a routine slot a button is bound to, most often); ids
 * the page does not declare are dropped. The shell decides whether to
 * answer: a press from a focused page refreshes, a page cannot refresh on
 * its own schedule, and the values arrive through `useSource`, which
 * reports `updating` meanwhile. A no-op outside a page frame.
 *
 * Call it from a `Button`'s `onClick` and the button shows the read: busy
 * while it runs, a check when it lands, its own label when it fails, and
 * locked when the reader is not allowed it. Its tooltip says how current
 * its reads are, and why when one failed or is not allowed. A press made
 * too soon after the last is held and sent, not dropped.
 *
 * @example
 * ```tsx
 * <Button label="Refresh" icon="refresh" onClick={() => refreshSources(["incidents"])} />
 * ```
 *
 * @kitFeature live-sources Listed only for an author whose host teaches the declaration block.
 */
export declare function refreshSources(ids: readonly string[]): void;
export interface SourceStampProps {
    /** The source whose stamp to show, as `useSource` returned it. */
    source: LiveSource<unknown>;
    /**
     * Shows the line. Left out, the stamp draws nothing: the refresh
     * button's tooltip already says how current its reads are. Set it only
     * when the person asks to see the time on the page.
     */
    visible?: boolean;
}
/**
 * One quiet caption line saying how current a source's value is, shown
 * only with `visible`: `Updated 12 s ago` once a refresh landed, `As of
 * Oct 19, 2026, 3:04 PM` while the page shows its authoring snapshot.
 * While a read runs it says `Updating…`. After a refresh that failed it
 * leads with `Couldn't update` and keeps the age of the value still shown,
 * and for an app the reader has to connect it leads with which one. It is
 * plain text. It ticks so the relative age stays true while the page is
 * open, and its tooltip is always the exact time of the read. Put it under
 * the block that shows the value.
 *
 * @kitFeature live-sources Listed only for an author whose host teaches the declaration block.
 */
export declare function SourceStamp({ source, visible }: SourceStampProps): JSX.Element | null;
export interface StampProps {
    /** The read whose stamp to show, as its `useQuery()` returned it. */
    of: PageQuery<unknown>;
    /**
     * Shows the line. Left out, the stamp draws nothing: the refresh
     * button's tooltip already says how current its reads are. Set it only
     * when the person asks to see the time on the page.
     */
    visible?: boolean;
}
/**
 * `SourceStamp` for a page read: one quiet caption line, shown only with
 * `visible`, saying how current the value `useQuery()` returned is. `As of`
 * the snapshot's date, `Updated 12 s ago` once a read landed, `Updating…`
 * while one runs, and `Couldn't update`, the app to connect, or
 * `You declined this` when it did not go through, beside the age of the
 * value still shown. Put it under the
 * block that shows the value.
 *
 * @kitFeature page-data Listed only for an author whose host teaches `definePage`.
 */
export declare function Stamp({ of, visible }: StampProps): JSX.Element | null;
export interface AwaitProps<T> {
    /** The read to wait for, as its `useQuery()` returned it. */
    of: PageQuery<T>;
    /** Draws the value once the Page has one. */
    children: (data: T) => ReactNode;
    /** How many placeholder rows stand in for the value while the read runs. Default 3. */
    rows?: number;
}
/**
 * Draws a page read's value, and every state before it has one, so a Page
 * writes no spinner, skeleton or error branch. With a value (the snapshot
 * first, then each read) it calls `children` with it, and keeps it while a
 * newer read runs or after one fails; `Stamp` says so. With none yet it
 * draws placeholder rows while a read runs, which app to connect when the
 * reader has not connected it, `Live data is off` when the host does not
 * read it or the app does not run the Page, `You declined this` when the reader declined the read, and
 * `Couldn't load this` when the read failed. The retry is a
 * `Button` that calls `refetch()`.
 *
 * @example
 * ```tsx
 * <Await of={issues}>{(data) => <IssueRows rows={data.issues} />}</Await>
 * ```
 *
 * @kitFeature page-data Listed only for an author whose host teaches `definePage`.
 */
export declare function Await<T>({ of, children, rows }: AwaitProps<T>): JSX.Element;
