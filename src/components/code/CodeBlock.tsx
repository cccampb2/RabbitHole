export type CodeBlockProps = {
  code: string;
  label: string;
};

export default function CodeBlock({ code, label }: CodeBlockProps) {
  return (
    <pre
      role="region"
      aria-label={label}
      tabIndex={0}
      className="max-h-96 min-w-0 max-w-full overflow-auto rounded-md border border-border bg-panel p-4 font-mono text-sm leading-relaxed"
    >
      <code>{code}</code>
    </pre>
  );
}
