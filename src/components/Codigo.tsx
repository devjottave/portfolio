const PARTES = /(`[^`]*`|"[^"]*"|\b(?:export|function|const|return|if|number)\b|\b\d+(?:\.\d+)?\b|\b[a-zA-Z]+(?=\())/g;

function classe(parte: string) {
  if (/^["`]/.test(parte)) return "c-texto";
  if (/^\d/.test(parte)) return "c-numero";
  if (/^(export|function|const|return|if|number)$/.test(parte)) return "c-chave";
  return "c-funcao";
}

export function Codigo({ texto }: { texto: string }) {
  return (
    <pre className="codigo" tabIndex={0}>
      <code>
        {texto.split("\n").map((linha, i) => (
          <span className="linha" key={i}>
            {linha.split(PARTES).map((p, n) => (n % 2 ? <span key={n} className={classe(p)}>{p}</span> : p))}
            {"\n"}
          </span>
        ))}
      </code>
    </pre>
  );
}
