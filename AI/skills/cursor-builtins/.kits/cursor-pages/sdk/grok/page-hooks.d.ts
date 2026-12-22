import { type QueryClient, type QueryObserverOptions } from "@tanstack/query-core";
import type { PageAction } from "./mobile-app-host.js";
import { type PageReadKind } from "./page-support.js";
import type { PageError } from "./page.js";
/**
 * The hooks on a page entry, over the same cache its promise calls use. The
 * host owns when a read runs, so a Page passes `select` and nothing else:
 * no interval, retry or focus refetch reaches the engine.
 */
/**
 * What a fixed read's `useQuery` takes. `select` narrows the tool's untyped
 * result to what the Page draws.
 *
 * @kitFeature page-data Listed only for an author whose host teaches `definePage`.
 */
export interface PageQueryOptions<T> {
    readonly select?: (raw: unknown) => T;
}
/**
 * A fixed read in a component. `data` is the value the Page has, the
 * snapshot first; without one the read starts `isPending`. `isFetching` is
 * true while a read runs, on open or from a press, and keeps `data`.
 * `isStale` is true until a read this session replaced the snapshot, and
 * again after a read that failed. `dataUpdatedAt` is when `data` was read,
 * in milliseconds. `refetch()` is the entry's `refetch()`; call it from a
 * click.
 *
 * @kitFeature page-data Listed only for an author whose host teaches `definePage`.
 */
export interface PageQuery<T> {
    readonly data: T | undefined;
    readonly error: PageError | null;
    readonly isPending: boolean;
    readonly isFetching: boolean;
    readonly isStale: boolean;
    readonly dataUpdatedAt: number;
    readonly refetch: () => Promise<void>;
}
/**
 * A call in a component: an open tool or a routine, taking `A`. `mutate()` runs it and
 * keeps its outcome here; `mutateAsync()` also returns the promise, for a
 * `Button`'s `onClick`. `reset()` forgets the last outcome.
 *
 * @kitFeature page-data Listed only for an author whose host teaches `definePage`.
 */
export interface PageMutation<A, T> {
    readonly mutate: (args: A) => void;
    readonly mutateAsync: (args: A) => Promise<T>;
    readonly status: "idle" | "pending" | "error" | "success";
    readonly isPending: boolean;
    readonly data: T | undefined;
    readonly error: PageError | null;
    readonly reset: () => void;
}
export {};
