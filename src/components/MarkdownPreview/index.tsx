import { useMemo } from "react";

import DOMPurify from "dompurify";
import { marked } from "marked";

import styles from "./MarkdownPreview.module.css";

type MarkdownPreviewProps = {
  markdown: string;
  apiOrigin: string;
};

const escapeHtml = (value: string) =>
  value.replaceAll(/[&<>"']/g, (char) => `&#${char.codePointAt(0)};`);

// サイトの MDC 記法のうち、作品で使っている ::link-card だけを簡易的なカードに置き換える
const replaceLinkCards = (markdown: string) =>
  markdown.replaceAll(/^::link-card\{url="(?<url>[^"]+)"\}\n::$/gm, (_, url: string) => {
    const host = URL.canParse(url) ? new URL(url).hostname : url;
    return `<a data-link-card href="${escapeHtml(url)}" target="_blank" rel="noreferrer"><span data-link-card-title>${escapeHtml(host)}</span><span data-link-card-url>${escapeHtml(url)}</span></a>`;
  });

export const MarkdownPreview = ({ markdown, apiOrigin }: MarkdownPreviewProps) => {
  const html = useMemo(() => {
    const source = replaceLinkCards(markdown).replaceAll("](/images/", `](${apiOrigin}/images/`);
    return DOMPurify.sanitize(marked.parse(source, { async: false }), { ADD_ATTR: ["target"] });
  }, [markdown, apiOrigin]);

  return <div className={styles.preview} dangerouslySetInnerHTML={{ __html: html }} />;
};
