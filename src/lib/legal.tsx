import { readFile } from "node:fs/promises";
import path from "node:path";
import { Fragment } from "react";

async function readPolicy(file: "Privacy" | "Terms") {
  "use cache";
  return readFile(path.join(process.cwd(), "content", `${file}.md`), "utf8");
}

/**
 * Reads a policy written for the app (the same Markdown files it bundles), so
 * the website and the app always say the same thing.
 * "# " is the title, "## " a heading, "- " a bullet, "Effective " the date
 * line, and **bold** and email addresses are the only inline markup.
 */
export async function loadPolicy(file: "Privacy" | "Terms") {
  const text = await readPolicy(file);
  const lines = text.split("\n");
  const title = lines.find((l) => l.startsWith("# "))?.slice(2).trim() ?? file;
  const effective = lines.find((l) => l.startsWith("Effective "))?.trim();
  const description = lines.find((l) => l.trim() && !/^(#|-|Effective )/.test(l))?.trim();

  const blocks: React.ReactNode[] = [];
  let bullets: string[] = [];
  const flush = () => {
    if (bullets.length) {
      blocks.push(
        <ul key={`ul${blocks.length}`}>
          {bullets.map((b, i) => (
            <li key={i}>{inline(b)}</li>
          ))}
        </ul>,
      );
      bullets = [];
    }
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (line.startsWith("- ")) {
      bullets.push(line.slice(2));
      continue;
    }
    flush();
    if (!line || line.startsWith("# ") || line.startsWith("Effective ")) continue;
    if (line.startsWith("## ")) blocks.push(<h2 key={`h${blocks.length}`}>{line.slice(3)}</h2>);
    else blocks.push(<p key={`p${blocks.length}`}>{inline(line)}</p>);
  }
  flush();

  return { title, effective, description, blocks };
}

function inline(text: string): React.ReactNode {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    return <Fragment key={i}>{linkEmails(part)}</Fragment>;
  });
}

function linkEmails(text: string): React.ReactNode {
  return text.split(/([\w.+-]+@[\w-]+\.[\w.]+[A-Za-z])/g).map((part, i) =>
    i % 2 === 1 ? (
      <a key={i} href={`mailto:${part}`}>
        {part}
      </a>
    ) : (
      part
    ),
  );
}
