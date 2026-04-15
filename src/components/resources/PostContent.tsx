import { parseContentBlocks } from '@/lib/content-blocks';

function looksLikeHtml(content: string) {
  return /<[^>]+>/.test(content);
}

function renderLegacyContent(content: string) {
  const blocks = content
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean);

  return blocks.map((block) => {
    const lines = block.split('\n').map((line) => line.trim()).filter(Boolean);
    const key = block.slice(0, 40);

    if (lines.every((line) => line.startsWith('- '))) {
      return (
        <ul key={key} className="space-y-3 pl-6 text-[1.02rem] leading-8 text-slate-700">
          {lines.map((line) => (
            <li key={line} className="list-disc">
              {line.replace(/^- /, '')}
            </li>
          ))}
        </ul>
      );
    }

    if (lines.length === 1 && lines[0].startsWith('## ')) {
      return (
        <h2 key={key} className="pt-4 text-2xl font-semibold text-slate-950">
          {lines[0].replace(/^## /, '')}
        </h2>
      );
    }

    return (
      <p key={key} className="text-[1.02rem] leading-8 text-slate-700">
        {lines.join(' ')}
      </p>
    );
  });
}

export function PostContent({ content }: { content: string }) {
  const blocks = parseContentBlocks(content);

  if (!blocks) {
    if (looksLikeHtml(content)) {
      return (
        <div
          className="article-rich-content"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      );
    }

    return <div className="editorial-measure space-y-5">{renderLegacyContent(content)}</div>;
  }

  return (
    <div className="editorial-measure space-y-5">
      {blocks.map((block) => {
        if (block.type === 'heading') {
          return (
            <h2 key={block.id} className="pt-4 text-2xl font-semibold text-slate-950">
              {block.text}
            </h2>
          );
        }

        if (block.type === 'paragraph') {
          return (
            <p key={block.id} className="text-[1.02rem] leading-8 text-slate-700">
              {block.text}
            </p>
          );
        }

        if (block.type === 'list') {
          return (
            <ul
              key={block.id}
              className="space-y-3 pl-6 text-[1.02rem] leading-8 text-slate-700"
            >
              {block.items.map((item) => (
                <li key={item} className="list-disc">
                  {item}
                </li>
              ))}
            </ul>
          );
        }

        if (!block.src) {
          return null;
        }

        return (
          <figure key={block.id} className="space-y-4">
            <div className="article-inline-media overflow-hidden rounded-[1.7rem] border border-slate-200 bg-slate-100 shadow-[0_24px_50px_rgba(15,23,42,0.08)]">
              <img
                alt={block.alt || block.caption || 'Article image'}
                className="h-full w-full object-contain"
                src={block.src}
              />
            </div>
            {block.caption ? (
              <figcaption className="text-sm leading-7 text-slate-500">
                {block.caption}
              </figcaption>
            ) : null}
          </figure>
        );
      })}
    </div>
  );
}
