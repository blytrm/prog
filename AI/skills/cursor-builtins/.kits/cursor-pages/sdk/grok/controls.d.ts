import { type CSSProperties, type FocusEvent, type JSX } from "react";
import { type KitL10n } from "./kit-l10n.js";
import { type GrokTheme } from "./hooks.js";
export interface InputProps {
    /** Quiet label over the field. */
    label?: string;
    /** The text in the field; keep it in `useState`. */
    value: string;
    onChange: (value: string) => void;
    /**
     * The words the empty field shows in a fainter ink, saying what to type:
     * "Follow up on the review queue before Friday". Prefer one to a
     * prefilled `value`, which the reader has to delete before typing.
     */
    placeholder?: string;
    /** `number` brings up the figure keyboard on a phone; the value stays text. */
    type?: "text" | "number";
    /**
     * What the field holds, as an HTML `autocomplete` token (`name`,
     * `shipping address-line1`, `email`), so the browser can offer what the
     * reader saved. Give every field of a form its token, and the browser
     * fills them together.
     *
     * @kitUnlisted Only a host whose prompt lays out a form teaches it.
     */
    autoComplete?: string;
    /**
     * The field's own name in its form, which a browser reads beside `autoComplete`.
     *
     * @kitUnlisted Only a host whose prompt lays out a form teaches it.
     */
    name?: string;
    /**
     * The keyboard a phone brings up; wins over the one `type` picks.
     *
     * @kitUnlisted Only a host whose prompt lays out a form teaches it.
     */
    inputMode?: "text" | "numeric" | "decimal" | "tel" | "email" | "url" | "search";
    /**
     * What the keyboard's enter key says: `next` on a field with another after it, `done` on the last.
     *
     * @kitUnlisted Only a host whose prompt lays out a form teaches it.
     */
    enterKeyHint?: "enter" | "done" | "go" | "next" | "previous" | "search" | "send";
    /**
     * What a phone's keyboard capitalizes: `words` for a name, `characters` for a code, `off` for an email.
     *
     * @kitUnlisted Only a host whose prompt lays out a form teaches it.
     */
    autoCapitalize?: "off" | "sentences" | "words" | "characters";
    /**
     * False where a correction would spoil the value: a name, an address, an email.
     * Turns off the keyboard's autocorrect and the spelling underline.
     *
     * @kitUnlisted Only a host whose prompt lays out a form teaches it.
     */
    spellCheck?: boolean;
    /**
     * The field's own `Button`, at its end on the same row, for a field whose
     * button acts on what is typed: one that applies it to the view
     * ("Search"), or one that sends it through a call the page makes ("Add").
     * Its `onClick` reads the typed text from the state the field writes to.
     * The button is off while the field is blank or its own `disabled` is
     * set. Enter in the field presses it.
     */
    action?: ButtonProps;
}
/**
 * A one-line text field, its label above. It fills its block; a `Grid` puts
 * two or three on a row. Give it a `placeholder` that says what to type
 * rather than a prefilled `value`.
 *
 * A `Section`, or the `Page`, that directly holds two or more `Input`s and
 * `Select`s is a form: each is up to 360 px wide, so they share both edges,
 * and fields next to each other stand 16 px apart. Where the form also
 * sets fields side by side in a `Grid`, that row spans the block and so
 * does each field above and below it. The only field in its parent keeps
 * its own width.
 *
 * With `action`, a kit `Button` follows the field on its row, 8 px after it
 * and as tall as it. The field takes the rest of the row and keeps at least
 * 120 px of it, or half a narrower row; where that leaves the button too
 * little room, the button moves to its own line under the field. A label
 * wider than the whole row ends in an ellipsis. Enter in the field presses the
 * button the way a click does, so the press shows on the button as it would
 * on any `Button`.
 */
export declare function Input({ label, value, onChange, placeholder, type, autoComplete, name, inputMode, enterKeyHint, autoCapitalize, spellCheck, action, }: InputProps): JSX.Element;
/**
 * `primary` is the filled button: ink fill, paper label, for the one action
 * a section leads with. `quiet` is the neutral tint, for the rest.
 */
export type ButtonVariant = "primary" | "quiet";
export interface ButtonProps {
    /**
     * One or two words, a verb: "Add", "Run", "Block time". The button is as
     * wide as its label, so a long label makes a wide button. Put the rest in
     * the words around it. Never a source, slot or routine id.
     */
    label: string;
    /**
     * Runs the press. On a Page that uses `page`, return the promise a page
     * call gives (`() => page.refetch()`, `() => ping.mutateAsync(args)`) and
     * the button shows it: busy until it settles and every write it sent has
     * an outcome, a tick when it resolves, its own label with the reason when
     * it rejects or any write it sent did not go through, even one it caught,
     * and locked when the reader declined or is not allowed. A press on the
     * failed button runs it again and sends only the writes that did not go
     * through: a write with the same entry and arguments as one that did
     * resolves with that one's result. A Page that never calls `definePage`
     * keeps the button as it was: what `onClick` returns is ignored.
     */
    onClick: () => unknown;
    /**
     * `primary` fills the button in ink with a paper label, for the one action
     * a section leads with (Add, Block time). `quiet`, the default, is the
     * neutral tint, for the rest (Run, Reset). At most one `primary` per
     * section. A primary is filled only while it takes a press. Disabled,
     * busy or locked, it draws the quiet tint.
     */
    variant?: ButtonVariant;
    /**
     * Off: no press, no hover, no focus. A quiet button fades to half. A
     * primary one draws the quiet tint and a faint label.
     */
    disabled?: boolean;
    /**
     * A 14 px glyph before the label, in the label's ink: `arrow-up` to send
     * what a field holds, `calendar` to put something on a calendar, `play` to
     * run, `plus` to add, `refresh` on a button whose press calls
     * `refreshSources`. The glyphs are Lucide's.
     */
    icon?: "arrow-up" | "calendar" | "play" | "plus" | "refresh";
    /**
     * Where the button reports a refresh that failed. `tooltip`, the default,
     * says so in the button's tooltip, which shows as the failure lands.
     * `dialog` opens one over the page, to stop the reader.
     *
     * @kitUnlisted Taught with live sources, the one place a button refreshes.
     */
    failure?: "tooltip" | "dialog";
}
/**
 * A pressable as wide as its label, 36 px tall with an 8 px corner. On a
 * heading line, pass it as the `Section`'s `actions`. One with no words
 * draws nothing.
 *
 * A press whose `onClick` runs a routine holds the button down, busy and
 * refusing presses, until a slot that press named updates or the hold times
 * out, so a second press cannot start a second run.
 *
 * Where the host reports the press a routine or connector helper posted,
 * the button shows it: busy until the press ends, a tick for a moment once
 * it went through, and its own label at its own size when it failed, with
 * the host's reason as its tooltip. A press the reader's team does not allow
 * locks the button, with the host's reason as its tooltip, and offers no
 * other try.
 *
 * On a Page that uses `page`, a press whose `onClick` returns a promise, as
 * every page call does, shows it the same way: busy until it settles and
 * every write it sent has an outcome, a tick once it resolves, its own
 * label with the reason when it rejects or any write it sent did not go
 * through, and locked with the reason when the reader declined or
 * is not allowed. A press on the failed button sends again only the writes
 * that did not go through.
 *
 * A press that sent a connector tool's write, with every write it sent gone
 * through, flashes the button green for two seconds with a tick and the word
 * for what the write did, from the verb its tool is named for (`Created` for
 * `create_event`, `Sent` for `send_email`), else `Done`. The flash lies over
 * the label, so the button keeps its size; a word too long for it leaves the
 * tick alone. A line under the button then says the word and the time it
 * went through, until the Page is opened again. A routine's run shows
 * neither.
 *
 * The line under the button holds the last outcome only. The next write that
 * goes through replaces it with its own time and a brief tint. A button that
 * failed keeps its own label and size, so the reader still sees what the
 * next press does and nothing beside it moves, and the line says why in the
 * danger tone instead. Either line stays while the next press runs. The
 * buttons of a row or a grid share one line under the whole row, which says
 * the last outcome of any of them, and a field's own button puts its line
 * under the field. In a `Table` cell the button draws no line: the
 * flash still shows, and the tooltip says why a press failed. It leads with
 * the alert mark and shows as the failure lands, for a few seconds. After
 * that the pointer brings it back, and so does a finger that rests on the
 * button.
 *
 * A press whose `onClick` calls `refreshSources` shows the read on the
 * button. A ring leads the label and the button takes no press while the
 * read runs, and a press made too soon after the last is held and sent
 * when the shell will take it. A tick shows for a moment once the read
 * lands. When it fails the button keeps its label, and `failure` picks
 * whether its tooltip or a dialog says so. When the reader is not allowed
 * the read, the button locks.
 *
 * The tooltip of a button that refreshes says how current its reads are,
 * under the reason when they failed or are not allowed. It shows under the
 * pointer, on keyboard focus, and when a finger rests on the button, and
 * stands beside the button where the button's line is empty. Until
 * its first press a button knows its reads only when it has the refresh
 * `icon` and the page declares one source.
 */
export declare function Button({ label, onClick, variant, disabled, icon, failure, }: ButtonProps): JSX.Element | null;
/** An option whose shown label differs from the value kept in state. */
export interface SelectOption<T extends string = string> {
    value: T;
    label: string;
}
/**
 * `T` is the option value type, inferred from `options`, `value`, and
 * `onChange` together, so a pick kept in a `useState<"a" | "b">` and a
 * handler typed on that union type-check without a cast.
 */
export interface SelectProps<T extends string = string> {
    /** Quiet label over the pick, as on an `Input`. */
    label?: string;
    /** The choices, as short labels or `{ value, label }` pairs when the label shown differs from the value kept in state. */
    options: readonly (T | SelectOption<T>)[];
    /** The chosen value; keep it in `useState`. */
    value: T;
    onChange: (value: T) => void;
    /** What the pick reads before a choice, or when `value` matches no option. */
    placeholder?: string;
    /** A faded pick that cannot be opened. */
    disabled?: boolean;
    /**
     * What the pick holds, as an HTML `autocomplete` token (`shipping address-level1`),
     * so the browser can choose the option the reader saved. It matches the
     * saved value against each option's label.
     *
     * @kitUnlisted Only a host whose prompt lays out a form teaches it.
     */
    autoComplete?: string;
    /**
     * The pick's own name in its form, which a browser reads beside `autoComplete`.
     *
     * @kitUnlisted Only a host whose prompt lays out a form teaches it.
     */
    name?: string;
}
/**
 * A pick from a list, for a filter row: the field's 36 px box with the
 * choice and a chevron, opening the platform's own menu. It is as wide as
 * its longest option, except in a form, where it takes the width an `Input`
 * does. Six or more choices, or choices that would not
 * fit a `Segmented`, are a `Select`.
 *
 * @example
 * ```tsx
 * const [region, setRegion] = useState("All");
 * <Select options={["All", "EMEA", "APAC"]} value={region} onChange={setRegion} />
 * ```
 */
export declare function Select<T extends string = string>({ label, options, value, onChange, placeholder, disabled, autoComplete, name, }: SelectProps<T>): JSX.Element;
export interface ToggleProps {
    /** The words after the switch, e.g. "Show inactive". */
    label?: string;
    /** On or off; keep it in `useState`. */
    value: boolean;
    onChange: (value: boolean) => void;
    /** A faded switch that cannot be flipped. */
    disabled?: boolean;
}
/**
 * An on/off switch with its label after it, for a filter row or a what-if
 * card: a 28 × 16 px track that fills with ink when on and carries a paper
 * knob. A view with two named states is a `Segmented`; a yes/no is a
 * `Toggle`.
 *
 * @example
 * ```tsx
 * const [inactive, setInactive] = useState(false);
 * <Toggle label="Show inactive" value={inactive} onChange={setInactive} />
 * ```
 */
export declare function Toggle({ label, value, onChange, disabled }: ToggleProps): JSX.Element;
export interface CheckboxProps {
    /** The words after the box, e.g. "Include refunds". */
    label?: string;
    /** The recorded status: ticked or not. */
    value: boolean;
    /** A faded box: a status that does not apply as recorded. */
    disabled?: boolean;
}
/**
 * A tick box with its label after it, showing a recorded status: an 18 px
 * box, inked with a check when ticked, outlined when not. It is read-only on
 * the page: a Page is a document only its author updates, so the status
 * changes when the author edits the page, through the conversation or a
 * routine, never from a click. A list of items with a status each is a
 * `Checklist`; a setting the reader may flip to change the view is a
 * `Toggle`.
 *
 * @example
 * ```tsx
 * <Checkbox label="Refunds included" value />
 * ```
 *
 * @kitNote Shows recorded status; the viewer cannot tick it. Phrase copy as status ("as of…"), and edit the page when it changes.
 */
export declare function Checkbox({ label, value, disabled }: CheckboxProps): JSX.Element;
export interface StepperProps {
    /** The step in view, counting from 1. */
    step: number;
    /** How many steps there are. */
    count: number;
    /** Called with the step to show next: one back or one on. */
    onChange: (step: number) => void;
    /** What each step is called in the count, `Step` by default: "Step 3 of 12". */
    noun?: string;
}
/**
 * Moves through a sequence one step at a time: the count ("Step 3 of 12")
 * at the start of the row, and the back and next chevrons side by side at
 * its end, the back one inert on the first step and the next one on the
 * last. The inert end keeps focus, so a keyboard stays in the row. Holds no
 * state: keep the step in `useState`.
 *
 * @kitUnlisted Only a host whose prompt lays out consumer pages teaches it.
 */
export declare function Stepper({ step, count, onChange, noun: ownNoun, }: StepperProps): JSX.Element | null;
export {};
