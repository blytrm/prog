import { type PageMutation, type PageQuery, type PageQueryOptions } from "./page-hooks.js";
/**
 * A Page's data, declared once. `definePage` names the connector tools and
 * routines a Page uses; the server reads the literal from the source, so it
 * must be a plain literal. Each tool entry with `args` is a fixed read: the
 * shell reads it on open, and the Page shows the value it last had first.
 * Every entry is a promise call, over one cache the kit keeps.
 *
 * The cache engine stays inside this module: nothing it exports names the
 * engine, so a Page never depends on it.
 */
/**
 * A JSON value, as a tool takes its arguments and a routine writes its output.
 *
 * @kitFeature page-data Listed only for an author whose host teaches `definePage`.
 */
export type PageJson = string | number | boolean | null | readonly PageJson[] | {
    readonly [key: string]: PageJson;
};
/**
 * The literal `definePage` takes. A tool entry's `tool` is
 * `"<connector>/<tool>"`; with `args` it is a fixed read, without them the
 * call gives them. A routine entry names the routine, the instruction it
 * runs with, and the shape of what it writes back.
 *
 * @kitFeature page-data Listed only for an author whose host teaches `definePage`.
 */
export interface PageDeclaration {
    readonly tools?: {
        readonly [entry: string]: {
            readonly tool: string;
            readonly args?: {
                readonly [key: string]: PageJson;
            };
        };
    };
    readonly routines?: {
        readonly [entry: string]: {
            readonly routine: string;
            readonly instruction: string;
            readonly output: PageJson;
        };
    };
}
/**
 * Why a call or a read was refused or failed.
 *
 * @kitFeature page-data Listed only for an author whose host teaches `definePage`.
 */
export type PageErrorCode = "declined" | "cancelled" | "not_allowed" | "not_connected" | "rate_limited" | "failed" | "host_outdated" | "unconfirmed";
/**
 * What every page call rejects with. `code` says why; `connector` names the
 * app the reader has to connect when `code` is `not_connected`. On an app
 * that does not run the Page, a call or `refetch()` a press makes stays open
 * instead of rejecting: the Page's banner tells the reader, and the button
 * locks.
 *
 * @example
 * ```tsx
 * page.tools.channel.refetch().catch((e: PageError) => setNote(e.code));
 * ```
 *
 * @kitFeature page-data Listed only for an author whose host teaches `definePage`.
 */
export interface PageError extends Error {
    readonly code: PageErrorCode;
    readonly connector?: string;
}
/**
 * A tool entry with `args`. `call()` answers with the value the Page has
 * (the cached read, else the snapshot), or waits for the read on open when
 * it has neither. `refetch()` reads again. The result is not typed: narrow
 * it. `useQuery({ select })` draws the same value in a component.
 *
 * @kitFeature page-data Listed only for an author whose host teaches `definePage`.
 */
export interface PageFixedTool {
    readonly call: () => Promise<unknown>;
    readonly refetch: () => Promise<unknown>;
    readonly useQuery: <T = unknown>(options?: PageQueryOptions<T>) => PageQuery<T>;
}
/**
 * A tool entry without `args`: the call gives them. A call with the same
 * arguments as one still in flight sends nothing and settles with that
 * call's outcome, so a press that lands twice writes once.
 * `useMutation()` runs the same call from a component and keeps its outcome.
 *
 * @kitFeature page-data Listed only for an author whose host teaches `definePage`.
 */
export interface PageOpenTool {
    readonly call: (args: {
        readonly [key: string]: PageJson;
    }) => Promise<unknown>;
    readonly useMutation: () => PageMutation<{
        readonly [key: string]: PageJson;
    }, unknown>;
}
/**
 * A routine entry: `call()` runs it and resolves with the output that call's
 * own run stores, which can take as long as the routine runs. When the shell
 * cannot say how the run went, the call waits a while for the routine's next
 * output and rejects `unconfirmed` if none lands. A call while one runs joins
 * it rather than starting a second run. `useMutation()` runs it from a
 * component and keeps its outcome. `useQuery()` reads the output it last
 * stored, the literal's `output` until a run writes one; a run that ends
 * after its call gave up still lands there.
 *
 * @kitFeature page-data Listed only for an author whose host teaches `definePage`.
 */
export interface PageRoutine<T> {
    readonly call: () => Promise<T>;
    readonly useMutation: () => PageMutation<void, T>;
    readonly useQuery: <S = T>(options?: PageQueryOptions<S>) => PageQuery<S>;
}
/**
 * What `definePage` returns: one entry per declared name, typed from the
 * literal, and `refetch()`, which reads every fixed tool again in one press.
 *
 * @kitFeature page-data Listed only for an author whose host teaches `definePage`.
 */
export interface DefinedPage<D extends PageDeclaration> {
    readonly tools: {
        readonly [E in keyof D["tools"]]: D["tools"][E] extends {
            readonly args: object;
        } ? PageFixedTool : PageOpenTool;
    };
    readonly routines: {
        readonly [E in keyof D["routines"]]: D["routines"][E] extends {
            readonly output: infer O;
        } ? PageRoutine<O> : never;
    };
    readonly refetch: () => Promise<void>;
}
/**
 * Declares the tools and routines a Page uses, once, and returns `page`:
 * `page.tools.<entry>` and `page.routines.<entry>`, typed from the literal.
 * Write it as a plain literal and export the result; the server reads the
 * literal, never runs it. A tool entry with `args` is a fixed read the shell
 * runs on open: `call()` answers with the value the Page has, and
 * `refetch()` reads again. `page.refetch()` reads every fixed
 * tool again. Every call rejects with a {@link PageError}. In a component,
 * a fixed read's `useQuery()` and a call's `useMutation()` read the same
 * cache.
 *
 * @example
 * ```tsx
 * export const page = definePage({
 *   tools: { issues: { tool: "team-Linear/list_issues", args: { limit: 12 } } },
 * });
 * const list = await page.tools.issues.call();
 * const issues = page.tools.issues.useQuery({ select: (raw) => raw as IssueList });
 * <Button label="Refresh" onClick={() => page.refetch()} />
 * ```
 *
 * @kitFeature page-data Listed only for an author whose host teaches `definePage`.
 */
export declare function definePage<D extends PageDeclaration>(declaration: D): DefinedPage<D>;
