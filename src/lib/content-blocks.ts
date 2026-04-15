export type ContentBlockType = 'paragraph' | 'heading' | 'list' | 'image';

export type ParagraphBlock = {
  id: string;
  text: string;
  type: 'paragraph';
};

export type HeadingBlock = {
  id: string;
  text: string;
  type: 'heading';
};

export type ListBlock = {
  id: string;
  items: string[];
  type: 'list';
};

export type ImageBlock = {
  alt: string;
  caption?: string;
  fileKey?: string;
  id: string;
  src?: string;
  type: 'image';
};

export type ContentBlock = ParagraphBlock | HeadingBlock | ListBlock | ImageBlock;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function readString(value: unknown) {
  return typeof value === 'string' ? value : '';
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function normalizeId(value: unknown, fallback: string) {
  const id = readString(value).trim();
  return id || fallback;
}

function parseBlock(item: unknown, index: number): ContentBlock | null {
  if (!isRecord(item)) {
    return null;
  }

  const type = readString(item.type) as ContentBlockType;
  const fallbackId = `block-${index + 1}`;

  switch (type) {
    case 'paragraph':
      return {
        id: normalizeId(item.id, fallbackId),
        text: readString(item.text).trim(),
        type,
      };
    case 'heading':
      return {
        id: normalizeId(item.id, fallbackId),
        text: readString(item.text).trim(),
        type,
      };
    case 'list':
      return {
        id: normalizeId(item.id, fallbackId),
        items: Array.isArray(item.items)
          ? item.items.map((entry) => readString(entry).trim()).filter(Boolean)
          : [],
        type,
      };
    case 'image':
      return {
        alt: readString(item.alt).trim(),
        caption: readString(item.caption).trim() || undefined,
        fileKey: readString(item.fileKey).trim() || undefined,
        id: normalizeId(item.id, fallbackId),
        src: readString(item.src).trim() || undefined,
        type,
      };
    default:
      return null;
  }
}

export function parseContentBlocks(content: string): ContentBlock[] | null {
  const trimmed = content.trim();

  if (!trimmed.startsWith('[')) {
    return null;
  }

  try {
    const parsed = JSON.parse(trimmed);

    if (!Array.isArray(parsed)) {
      return null;
    }

    const blocks = parsed
      .map((item, index) => parseBlock(item, index))
      .filter((block): block is ContentBlock => Boolean(block));

    return blocks.length ? blocks : null;
  } catch {
    return null;
  }
}

export function serializeContentBlocks(blocks: ContentBlock[]) {
  return JSON.stringify(blocks);
}

function stripHtml(value: string) {
  return value
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function looksLikeHtml(value: string) {
  return /<[^>]+>/.test(value);
}

export function contentToEditableHtml(content: string) {
  const trimmed = content.trim();

  if (!trimmed) {
    return '';
  }

  const blocks = parseContentBlocks(content);

  if (blocks) {
    return blocks
      .map((block) => {
        switch (block.type) {
          case 'paragraph':
            return `<p>${escapeHtml(block.text)}</p>`;
          case 'heading':
            return `<h2>${escapeHtml(block.text)}</h2>`;
          case 'list':
            return `<ul>${block.items
              .map((item) => `<li>${escapeHtml(item)}</li>`)
              .join('')}</ul>`;
          case 'image':
            return [
              block.src
                ? `<img src="${escapeHtml(block.src)}" alt="${escapeHtml(block.alt || '')}" />`
                : '',
              block.caption ? `<p>${escapeHtml(block.caption)}</p>` : '',
            ].join('');
        }
      })
      .join('');
  }

  if (looksLikeHtml(content)) {
    return content;
  }

  const legacyBlocks = content
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean);

  return legacyBlocks
    .map((block) => {
      const lines = block.split('\n').map((line) => line.trim()).filter(Boolean);

      if (lines.every((line) => line.startsWith('- '))) {
        return `<ul>${lines
          .map((line) => `<li>${escapeHtml(line.replace(/^- /, ''))}</li>`)
          .join('')}</ul>`;
      }

      if (lines.length === 1 && lines[0].startsWith('## ')) {
        return `<h2>${escapeHtml(lines[0].replace(/^## /, ''))}</h2>`;
      }

      return `<p>${escapeHtml(lines.join(' '))}</p>`;
    })
    .join('');
}

export function getContentPlainText(content: string) {
  const blocks = parseContentBlocks(content);

  if (!blocks) {
    return stripHtml(content);
  }

  return blocks
    .flatMap((block) => {
      switch (block.type) {
        case 'paragraph':
        case 'heading':
          return [block.text];
        case 'list':
          return block.items;
        case 'image':
          return [block.alt, block.caption || ''].filter(Boolean);
      }
    })
    .filter(Boolean)
    .join(' ');
}
