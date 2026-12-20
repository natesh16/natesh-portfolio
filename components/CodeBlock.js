export default function CodeBlock({ code, lang }) {
  return (
    <div className="codeblock">
      <div className="codeblock-bar">
        <span className="codeblock-lang">{lang || 'code'}</span>
      </div>
      <pre data-lang={lang || undefined}><code>{code}</code></pre>
    </div>
  );
}
