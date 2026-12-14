import type { ReactNode } from 'react';
import type { CodeSnippet } from '../data/content';

/** Colorea un extracto de JavaScript/TypeScript sin librerías (comentarios, textos, palabras clave, números). */
const TOKEN =
  /(\/\*[\s\S]*?\*\/|\/\/[^\n]*)|('(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|`(?:[^`\\]|\\.)*`)|\b(import|from|export|class|extends|constructor|super|const|let|var|function|async|await|return|if|else|while|try|catch|new|type|as|this|throw|for|of|in|true|false|null|undefined|satisfies|readonly)\b|\b(\d+(?:\.\d+)?)\b/g;

function highlight(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const m of text.matchAll(TOKEN)) {
    const at = m.index ?? 0;
    if (at > last) out.push(text.slice(last, at));
    const cls = m[1] ? 'c' : m[2] ? 's' : m[3] ? 'k' : 'n';
    out.push(
      <span key={i++} className={`code__${cls}`}>
        {m[0]}
      </span>,
    );
    last = at + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** Extracto de código real del proyecto. El bloque se puede recorrer con el teclado (Tab y flechas). */
export function CodeBlock({ snippet }: { snippet: CodeSnippet }) {
  return (
    <figure className="code">
      <figcaption className="code__bar">
        <span className="code__file">{snippet.file}</span>
        <span className="code__lang">{snippet.language}</span>
      </figcaption>
      <pre className="code__pre" tabIndex={0} aria-label={`Código: ${snippet.file}`}>
        <code>{highlight(snippet.text)}</code>
      </pre>
      {snippet.note && <p className="code__note">{snippet.note}</p>}
    </figure>
  );
}
