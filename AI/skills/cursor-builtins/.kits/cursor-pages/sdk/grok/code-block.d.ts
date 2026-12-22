import { type JSX } from "react";
export interface CodeBlockProps {
    /**
     * The snippet, exactly as the reader should copy it: a command, a config,
     * a query, a prompt or a brief. Its spaces and line breaks are kept, and a
     * line longer than the block wraps.
     */
    children: string;
    /**
     * Language for syntax highlighting (for example `"typescript"`, `"python"`,
     * `"bash"`, `"json"`). Common aliases (`"ts"`, `"py"`, `"sh"`, `"yml"`) are
     * accepted. Leave unset for plain text, prompts, or briefs.
     */
    language?: string;
    /** The tallest the block grows, in px; a longer snippet scrolls inside it. Grows to fit by default. */
    maxHeight?: number;
}
/**
 * A snippet the reader may take away, in the mono face inside a bordered
 * box, with syntax highlighting when `language` is given and a Copy button
 * in its top corner that shows on hover or keyboard focus and puts the
 * snippet's text on the clipboard. For code, a command, a config, or a
 * prompt to paste elsewhere; a word of code inside a sentence goes between
 * backticks in the `Text`. One with nothing in it draws nothing.
 *
 * @example
 * ```tsx
 * <CodeBlock language="bash">{`pnpm install\npnpm dev`}</CodeBlock>
 * ```
 */
export declare function CodeBlock(props: CodeBlockProps): JSX.Element | null;
