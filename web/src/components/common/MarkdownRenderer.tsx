import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import styled from 'styled-components';

const MarkdownRoot = styled.div`
  color: var(--text-primary);
  font-size: 15px;
  line-height: 1.75;
  word-break: break-word;

  > *:first-child {
    margin-top: 0;
  }

  > *:last-child {
    margin-bottom: 0;
  }

  p {
    margin: 0 0 12px;
  }

  h1,
  h2,
  h3,
  h4 {
    color: var(--text-primary);
    font-weight: 700;
    margin: 20px 0 8px;
    line-height: 1.4;
  }

  ul,
  ol {
    margin: 8px 0 14px;
    padding-left: 22px;
  }

  li + li {
    margin-top: 4px;
  }

  code {
    font-family: var(--font-mono);
    font-size: 0.88em;
    background-color: var(--bg-subtle);
    color: var(--text-primary);
    padding: 2px 6px;
    border-radius: 5px;
    border: 1px solid var(--border-default);
  }

  pre {
    margin: 12px 0;
    padding: 14px 16px;
    border-radius: 8px;
    background-color: var(--bg-subtle);
    border: 1px solid var(--border-default);
    overflow-x: auto;
    line-height: 1.6;

    code {
      background: transparent;
      border: none;
      padding: 0;
      font-size: 13px;
    }
  }

  blockquote {
    margin: 12px 0;
    padding: 10px 14px;
    border-left: 3px solid var(--accent);
    background-color: var(--bg-subtle);
    color: var(--text-secondary);
    border-radius: 0 8px 8px 0;

    p:last-child {
      margin-bottom: 0;
    }
  }

  table {
    width: 100%;
    border-collapse: collapse;
    margin: 14px 0;
    font-size: 14px;
    display: block;
    overflow-x: auto;
  }

  th,
  td {
    border: 1px solid var(--border-default);
    padding: 8px 12px;
    text-align: left;
  }

  th {
    background-color: var(--bg-subtle);
    font-weight: 600;
  }

  a {
    color: var(--accent-text);
    text-decoration: underline;
    text-underline-offset: 2px;
  }

  hr {
    border: none;
    border-top: 1px solid var(--border-default);
    margin: 18px 0;
  }
`;

interface MarkdownRendererProps {
  content: string;
}

const MarkdownRenderer = ({ content }: MarkdownRendererProps) => {
  return (
    <MarkdownRoot>
      <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>
        {content}
      </ReactMarkdown>
    </MarkdownRoot>
  );
};

export default MarkdownRenderer;