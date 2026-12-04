import CodeBlock from "./CodeBlock";

export type CodeExampleProps = {
  source: string;
  pseudocode?: string;
  language?: string;
  sourceDescription?: string;
};

export default function CodeExample({
  source,
  pseudocode,
  language = "TypeScript",
  sourceDescription,
}: CodeExampleProps) {
  return (
    <div className="min-w-0 space-y-5">
      {pseudocode && (
        <div className="min-w-0">
          <h3 className="mb-3 font-medium">Pseudocode</h3>
          <CodeBlock code={pseudocode} label="Pseudocode" />
        </div>
      )}

      <details className="min-w-0 rounded-md border border-border bg-panel">
        <summary className="cursor-pointer px-4 py-3 text-sm font-medium">
          View {language} implementation
        </summary>

        {sourceDescription && (
          <p className="px-4 pb-4 text-sm text-text-secondary">
            {sourceDescription}
          </p>
        )}

        <div className="min-w-0 px-4 pb-4">
          <CodeBlock code={source} label={`${language} implementation`} />
        </div>
      </details>
    </div>
  );
}
