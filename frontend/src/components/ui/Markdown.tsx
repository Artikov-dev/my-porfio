import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';
import { headingId } from '@/lib/markdown';

// Inline `code` highlights
const renderInline = (text: string) =>
  text.split(/(`[^`]+`)/g).map((part, i) =>
    part.startsWith('`') && part.endsWith('`') ? (
      <code key={i} className="px-1.5 py-0.5 rounded bg-primary/10 text-primary font-mono text-[0.9em] font-semibold border border-primary/20">
        {part.slice(1, -1)}
      </code>
    ) : (
      part
    )
  );

const CodeBlock = ({ language, code }: { language: string; code: string }) => {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard blocked — nothing useful to do
    }
  };

  return (
    <div className="my-6 rounded-2xl overflow-hidden border border-border/80 bg-[#151312] shadow-xl font-mono text-sm">
      <div className="flex items-center justify-between px-4 py-2 bg-[#1e1c1a] border-b border-white/5 text-xs text-white/60">
        <span className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 inline-block" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-500/80 inline-block" />
          <span className="ml-2 font-semibold text-white/80 uppercase">{language}</span>
        </span>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-white/70 hover:text-white hover:bg-white/10 transition-colors"
          aria-label={copied ? t('code_copied') : t('code_copy')}
        >
          {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
          <span aria-live="polite">{copied ? t('code_copied') : t('code_copy')}</span>
        </button>
      </div>
      <pre className="p-4 md:p-5 overflow-x-auto text-[#9cc2f0] leading-relaxed font-mono">
        <code>{code}</code>
      </pre>
    </div>
  );
};

// Small markdown subset used by blog posts and project write-ups:
// ``` code blocks, ## / ### headings, "- " bullets, "1. " numbered items, paragraphs, `inline code`
export const Markdown = ({ text }: { text: string }) => {
  const elements: React.ReactNode[] = [];
  let inCode = false;
  let codeLanguage = '';
  let codeLines: string[] = [];
  let headingIndex = 0; // same numbering as extractHeadings → the table of contents can link here

  text.split('\n').forEach((line, index) => {
    if (line.startsWith('```')) {
      if (!inCode) {
        inCode = true;
        codeLanguage = line.replace('```', '').trim() || 'code';
        codeLines = [];
      } else {
        inCode = false;
        elements.push(<CodeBlock key={`code-${index}`} language={codeLanguage} code={codeLines.join('\n')} />);
      }
      return;
    }
    if (inCode) {
      codeLines.push(line);
      return;
    }

    if (line.startsWith('### ')) {
      const id = headingId(line.slice(4).trim(), headingIndex++);
      elements.push(
        <h3 key={index} id={id} className="scroll-mt-6 text-xl md:text-2xl font-bold text-foreground mt-8 mb-4 flex items-center gap-2">
          <span className="w-1.5 h-6 bg-primary rounded-full inline-block" aria-hidden="true" />
          {line.slice(4)}
        </h3>
      );
    } else if (line.startsWith('## ')) {
      const id = headingId(line.slice(3).trim(), headingIndex++);
      elements.push(
        <h2 key={index} id={id} className="scroll-mt-6 text-2xl md:text-3xl font-extrabold text-foreground mt-10 mb-4">
          {line.slice(3)}
        </h2>
      );
    } else if (line.startsWith('- ')) {
      elements.push(
        <li key={index} className="ml-5 list-disc text-foreground/85 my-2 leading-relaxed">
          {renderInline(line.slice(2))}
        </li>
      );
    } else if (/^\d+\.\s/.test(line)) {
      elements.push(
        <div key={index} className="flex items-start gap-3 my-2 text-foreground/85 leading-relaxed">
          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center mt-0.5">
            {line.match(/^\d+/)?.[0]}
          </span>
          <p className="flex-1">{renderInline(line.replace(/^\d+\.\s*/, ''))}</p>
        </div>
      );
    } else if (line.trim().length > 0) {
      elements.push(
        <p key={index} className="text-foreground/80 leading-relaxed my-4 text-base md:text-lg">
          {renderInline(line)}
        </p>
      );
    }
  });

  // An unclosed ``` block still shows its code
  if (inCode && codeLines.length) {
    elements.push(<CodeBlock key="code-end" language={codeLanguage} code={codeLines.join('\n')} />);
  }

  return <>{elements}</>;
};
