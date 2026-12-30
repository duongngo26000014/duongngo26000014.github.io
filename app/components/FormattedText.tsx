import { Fragment } from "react";
import katex from "katex";

const ABBREVIATIONS: Record<string, string> = {
  OA: "Open Access",
};

const ABBR_PATTERN = new RegExp(
  `\\b(${Object.keys(ABBREVIATIONS).join("|")})\\b`,
  "g"
);

const MATH_OR_TEXT_PATTERN = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g;

interface FormattedTextProps {
  text: string;
}

function renderAbbreviations(segment: string, keyPrefix: string) {
  const parts = segment.split(ABBR_PATTERN);
  return parts.map((part, index) => {
    const expansion = ABBREVIATIONS[part];
    if (expansion) {
      return (
        <abbr
          key={`${keyPrefix}-abbr-${index}`}
          title={expansion}
          className="underline decoration-dotted underline-offset-2 cursor-help"
        >
          {part}
        </abbr>
      );
    }
    return <Fragment key={`${keyPrefix}-txt-${index}`}>{part}</Fragment>;
  });
}

/**
 * Renders text with inline/display KaTeX math ($...$, $$...$$) and <abbr> tags.
 */
export function FormattedText({ text }: FormattedTextProps) {
  const segments = text.split(MATH_OR_TEXT_PATTERN);

  return (
    <>
      {segments.map((segment, index) => {
        if (!segment) return null;

        if (segment.startsWith("$$") && segment.endsWith("$$")) {
          const tex = segment.slice(2, -2).trim();
          const html = katex.renderToString(tex, {
            displayMode: true,
            throwOnError: false,
          });
          return (
            <span
              key={`math-block-${index}`}
              className="block my-2 overflow-x-auto"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        }

        if (segment.startsWith("$") && segment.endsWith("$")) {
          const tex = segment.slice(1, -1).trim();
          const html = katex.renderToString(tex, {
            displayMode: false,
            throwOnError: false,
          });
          return (
            <span
              key={`math-inline-${index}`}
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        }

        return (
          <Fragment key={`seg-${index}`}>
            {renderAbbreviations(segment, `seg-${index}`)}
          </Fragment>
        );
      })}
    </>
  );
}
