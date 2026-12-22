import { type JSX } from "react";
/**
 * How much the question weighs. It sets the confirm's look and where keyboard
 * focus lands.
 * - `neutral`: a check with no expected answer, such as a message that came
 *   from a link. Both buttons weigh the same; focus lands on Cancel.
 * - `primary`, the default: the step the reader came to take, such as running
 *   a routine, sending, publishing, or allowing a connector. The confirm is
 *   filled and takes focus.
 * - `warning`: goes ahead at a cost the reader can recover from. It stops work
 *   in progress, spends credits, or takes a while. The confirm is filled, a
 *   warning mark leads the question, and focus lands on Cancel.
 * - `destructive`: removes something or loses it for good, such as a delete or
 *   discarding unsaved edits. The confirm is red, focus lands on Cancel, and
 *   `dontAskAgain` is never offered.
 *
 * @kitFeature page-writes
 */
export type ConfirmIntent = "neutral" | "primary" | "warning" | "destructive";
/**
 * `inline`, the default, opens the question in the page's flow. `dialog` opens
 * it over the page, centered on the part of the screen the reader can see, and
 * as a sheet along the bottom on a phone.
 *
 * @kitFeature page-writes
 */
export type ConfirmPresentation = "inline" | "dialog";
/**
 * Where a confirmed write stands, when the page can see it: `working` while
 * it runs, `done` once the page's data shows it landed, `failed` when the
 * page knows it did not.
 *
 * @kitFeature page-writes
 */
export type ConfirmStatus = "working" | "done" | "failed";
/**
 * One row of what the answer will do: "To" and "ana@example.com", "Amount"
 * and "$40.00".
 *
 * @kitFeature page-writes
 */
export interface ConfirmDetail {
    label: string;
    /** Shown as written; mask anything private before it gets here. */
    value: string;
}
/**
 * A rare third button beside the confirm and Cancel, such as "Save and leave".
 * A question has two buttons; add this only when the flow cannot work without
 * a third answer. It takes the same button as Cancel.
 *
 * @kitFeature page-writes
 */
export interface ConfirmSecondary {
    label: string;
    /** Runs like `onConfirm`: a returned promise keeps the question open until it settles. */
    onSelect: () => void | Promise<unknown>;
}
/**
 * A tick box under the question that lets the reader skip it next time.
 *
 * @kitFeature page-writes
 */
export interface ConfirmDontAskAgain {
    /**
     * True once the reader confirmed with the box ticked. A `ConfirmButton`
     * then runs `onConfirm` on the press without asking. Keep it in the page's
     * state, and give the reader a way to turn it back off.
     */
    checked: boolean;
    /** Called with `true` when the reader confirms with the box ticked. */
    onChange: (checked: boolean) => void;
    /** "Don't ask again" when absent. */
    label?: string;
}
export interface ConfirmProps {
    /** Shown while true. Open it from what asked, such as a changed choice that makes a write. */
    open: boolean;
    /** Called when it should close: Cancel, Escape, a press outside a dialog, or once the answer went through. */
    onClose: () => void;
    /** The question: "Move 3 tasks to Done?" */
    title: string;
    /** What the answer changes and whether it can be undone, in one sentence. */
    description?: string;
    /** Rows that spell out the write: the recipient, the amount, a tool's arguments. */
    details?: readonly ConfirmDetail[];
    /** `primary` by default. */
    intent?: ConfirmIntent;
    /** The words on the confirm, a verb: "Leave", "Send", "Allow". */
    confirmLabel: string;
    /** "Cancel" by default: "Keep editing" for a discard, "Not now" for a consent. */
    cancelLabel?: string;
    /** Leave it out: two buttons are the rule. Only for a flow that needs a third answer. */
    secondary?: ConfirmSecondary;
    dontAskAgain?: ConfirmDontAskAgain;
    /**
     * The answer itself. Return a promise to keep the question open, its
     * confirm busy, until it settles and every write it sent has an outcome.
     * A rejection, or any write it sent that did not go through, keeps it open
     * with `failedText` so the reader can try again or cancel. A confirm
     * pressed again sends only the writes that did not go through.
     */
    onConfirm: () => void | Promise<unknown>;
    /**
     * The line when the answer fails: what went wrong and what is unchanged.
     * Left out, a page call that failed says why in the kit's words.
     */
    failedText?: string;
    /** `inline` by default. */
    presentation?: ConfirmPresentation;
}
/** A `Confirm`'s props, without `open` and `onClose` and with `title` and `confirmLabel` optional, plus the button's own. */
export interface ConfirmButtonProps {
    /**
     * The action as a verb and its object, with the count: "Send 3 invites",
     * "Delete 40 emails". The button says it and, by default, so do the
     * question and the confirm.
     */
    label: string;
    /** The question; `label` with a question mark when absent. */
    title?: string;
    description?: string;
    details?: readonly ConfirmDetail[];
    /** `primary` by default. */
    intent?: ConfirmIntent;
    /** The words on the confirm; `label` when absent. */
    confirmLabel?: string;
    cancelLabel?: string;
    /** Leave it out: two buttons are the rule. Only for a flow that needs a third answer. */
    secondary?: ConfirmSecondary;
    dontAskAgain?: ConfirmDontAskAgain;
    onConfirm: () => void | Promise<unknown>;
    /**
     * Set only from what the page can see, such as the data the write fills,
     * never from the press alone: the app can still ask in a bar of its own,
     * and the person can decline there. Unset, the button puts itself back
     * once the answer goes through.
     */
    status?: ConfirmStatus;
    /** The line once the write is done, in the past tense: "Sent 3 invites". */
    doneText?: string;
    failedText?: string;
    /** `inline` by default. */
    presentation?: ConfirmPresentation;
}
/**
 * A question before an action, opened by the page: Move 3 tasks to Done? Send
 * the summary to the team? It shows the question, what the answer changes,
 * optional detail rows, and two buttons, the confirm beside Cancel, with an
 * optional "don't ask again" box. `intent` sets how much it weighs.
 * Escape, Cancel, or a press outside the dialog closes it. A confirm that
 * returns a promise stays busy until it settles and shows `failedText` if it
 * fails. On a phone the buttons stack full width with the confirm on top.
 *
 * @example
 * ```tsx
 * <Confirm
 *   open={moving !== null}
 *   onClose={() => setMoving(null)}
 *   title="Move 3 tasks to Done?"
 *   description="Ana and Raj get a notification for each task."
 *   confirmLabel="Move 3 tasks"
 *   onConfirm={() => moveTasks(moving)}
 * />
 * ```
 *
 * @kitFeature page-writes Listed only for an author whose page buttons can write.
 */
export declare function Confirm(props: ConfirmProps): JSX.Element | null;
/**
 * A button that asks before it acts. The press opens the question, in place
 * of the button by default or as a dialog over the page, with the same
 * answers as a `Confirm`; `label` is the button, the question, and the
 * confirm unless `title` and `confirmLabel` say otherwise. Once the reader
 * ticked `dontAskAgain`, the press acts without asking, except for a
 * `destructive` intent, which always asks. `status` then shows the write in
 * the button's place: the button busy, a line once it landed, or what failed
 * with Try again. Try again does not ask again, and sends again only the
 * writes that did not go through. A write the host does not run for a
 * standing reason, such as a mobile app that does not run it yet, shows the
 * reason without Try again. The button stays busy until every write its
 * press sent has an outcome.
 *
 * @example
 * ```tsx
 * <ConfirmButton
 *   label="Send 3 invites"
 *   description="Ana, Raj, and Mei get an email with a link to this Page."
 *   details={[{ label: "To", value: "ana@example.com, raj@example.com, mei@example.com" }]}
 *   onConfirm={sendInvites}
 * />
 * ```
 *
 * @kitFeature page-writes Listed only for an author whose page buttons can write.
 */
export declare function ConfirmButton({ label, title, confirmLabel, status, doneText, description, details, intent, cancelLabel, secondary, dontAskAgain, onConfirm, failedText, presentation, }: ConfirmButtonProps): JSX.Element | null;
