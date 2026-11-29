import { Fragment, type ReactNode } from 'react'
import { Link } from 'react-router'
import { headingId, type ArticleBlock } from '../../data/blog'
import { BlogPicture } from './BlogPicture'

const LINK_PATTERN = /\[([^\]]+)\]\(([^)]+)\)/g
const inlineLink =
  'text-ink underline decoration-line-strong underline-offset-4 transition-colors duration-150 hover:text-accent hover:decoration-accent'

/** Renders text with `[label](href)` inline links (internal → router Link). */
function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = []
  let last = 0
  for (const match of text.matchAll(LINK_PATTERN)) {
    const [whole, label, href] = match
    const index = match.index ?? 0
    if (index > last) parts.push(text.slice(last, index))
    parts.push(
      href.startsWith('/') ? (
        <Link key={index} to={href} className={inlineLink}>
          {label}
        </Link>
      ) : (
        <a key={index} href={href} className={inlineLink} rel="noopener noreferrer">
          {label}
        </a>
      ),
    )
    last = index + whole.length
  }
  if (last < text.length) parts.push(text.slice(last))
  return <>{parts}</>
}

const paragraph = 'mt-s4 font-sans text-body leading-[1.75] text-ink-muted'

function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case 'h2':
      return (
        <h2
          id={headingId(block.text)}
          className="mt-s8 scroll-mt-28 font-display text-[1.5rem] leading-[1.2] font-medium tracking-[-0.01em] text-ink lg:text-[1.75rem]"
        >
          {block.text}
        </h2>
      )
    case 'h3':
      return (
        <h3 className="mt-s6 font-display text-title leading-snug font-medium text-ink">
          {block.text}
        </h3>
      )
    case 'p':
      return (
        <p className={paragraph}>
          <RichText text={block.text} />
        </p>
      )
    case 'ul':
    case 'ol': {
      const List = block.type
      return (
        <List className="mt-s4 space-y-s2 p-0">
          {block.items.map((item, i) => (
            <li
              key={item}
              className="flex gap-s4 font-sans text-body leading-[1.7] text-ink-muted"
            >
              <span
                aria-hidden="true"
                className={
                  block.type === 'ol'
                    ? 'min-w-6 font-display text-accent'
                    : 'mt-[0.8em] h-px w-4 shrink-0 bg-accent'
                }
              >
                {block.type === 'ol' ? `${i + 1}.` : null}
              </span>
              <span>
                <RichText text={item} />
              </span>
            </li>
          ))}
        </List>
      )
    }
    case 'quote':
      return (
        <blockquote className="my-s7 border-l border-accent pl-s5 lg:pl-s6">
          <p className="font-display text-[1.375rem] leading-[1.3] font-medium tracking-[-0.01em] text-ink lg:text-[1.625rem]">
            {block.text}
          </p>
        </blockquote>
      )
    case 'callout':
      return (
        <aside
          aria-label={block.title ?? 'Note'}
          className="mt-s5 border border-line-bronze bg-bg-elevated p-s5 md:p-s6"
        >
          {block.title ? (
            <p className="folio-mark font-sans text-caption font-medium tracking-[0.08em] text-ink-subtle uppercase">
              {block.title}
            </p>
          ) : null}
          <p className="mt-s3 font-sans text-body leading-[1.75] text-ink">
            <RichText text={block.text} />
          </p>
        </aside>
      )
    case 'image': {
      const portrait = block.image.height > block.image.width
      return (
        <figure className={`my-s7 ${portrait ? 'mx-auto max-w-[24rem]' : ''}`}>
          <div className="overflow-hidden bg-line/40">
            <BlogPicture
              image={block.image}
              sizes={portrait ? '(min-width: 640px) 384px, 100vw' : '(min-width: 1024px) 704px, 100vw'}
              className="block h-auto w-full"
            />
          </div>
          {block.caption ? (
            <figcaption className="mt-s3 font-sans text-caption text-ink-subtle">
              {block.caption}
            </figcaption>
          ) : null}
        </figure>
      )
    }
  }
}

type Props = {
  intro: readonly string[]
  blocks: readonly ArticleBlock[]
}

/** Article content renderer: lede + structured blocks from the data layer. */
export function ArticleBody({ intro, blocks }: Props) {
  return (
    <div>
      {intro.map((text, i) => (
        <p
          key={i}
          className={
            i === 0
              ? 'font-sans text-[1.1875rem] leading-[1.7] text-ink lg:text-[1.3125rem]'
              : paragraph
          }
        >
          <RichText text={text} />
        </p>
      ))}
      {blocks.map((block, i) => (
        <Fragment key={i}>
          <Block block={block} />
        </Fragment>
      ))}
    </div>
  )
}
