import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useKorean } from "../../lib/locale";

function Paragraph({ children }) {
  const ko = useKorean();
  if (typeof children !== "string" || !children.includes("[redacted]")) return <p>{children}</p>;
  const [before, after] = children.split("[redacted]");
  return (
    <p>
      {before}
      <span className="redacted">
        <span aria-hidden="true">XXXXXXXXX</span>
        <span className="sr-only">{ko ? "기업명 비공개" : "Company name withheld"}</span>
      </span>
      {after}
    </p>
  );
}

const components = {
  p: Paragraph,
  table: ({ children }) => (
    <div className="overflow-x-auto">
      <table>{children}</table>
    </div>
  ),
  h1: ({ children }) => <h3>{children}</h3>,
  h2: ({ children }) => <h3>{children}</h3>,
};

export default function MarkdownContent({ content }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
      {content}
    </ReactMarkdown>
  );
}
