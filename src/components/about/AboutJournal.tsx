import { aboutJournal } from '../../data/about'
import { articlePath, articles } from '../../data/blog'
import { AppLink } from '../common/AppLink'
import { BlogPicture } from '../blog/BlogPicture'
import { copy, headingLarge } from './styles'

const dateFormat = new Intl.DateTimeFormat('en-IN', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
})

export function AboutJournal() {
  return (
    <section aria-labelledby="about-journal" className="mx-auto max-w-[72.5rem] px-2.5 pt-2.5 pb-[3.75rem] md:pb-[4.375rem] lg:pb-[6.875rem]">
      <div className="text-center">
        <h2 id="about-journal" className={headingLarge}>
          {aboutJournal.heading}
        </h2>
        <p className={`mt-5 ${copy}`}>{aboutJournal.text}</p>
      </div>
      <ul className="mt-[3.25rem] grid list-none gap-[1.875rem] pb-2.5 md:grid-cols-2 lg:grid-cols-3 lg:gap-y-[2.1875rem]">
        {articles.slice(0, 6).map((article) => (
          <li key={article.slug}>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-[3px] bg-white shadow-[0_0_10px_0_rgb(0_0_0/0.15)] transition-shadow duration-250 hover:shadow-[0_0_30px_0_rgb(0_0_0/0.15)]">
              <div className="relative h-[11.0625rem] overflow-hidden lg:h-[13.75rem]">
                <BlogPicture
                  image={article.coverImage}
                  sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw"
                  className="img-cover absolute inset-0"
                />
                <span className="absolute top-5 right-5 rounded-full bg-[#69727d] px-[0.9rem] py-[0.45rem] font-[Heebo,sans-serif] text-[0.75rem] leading-none text-white uppercase">
                  {aboutJournal.category}
                </span>
              </div>
              <div className="flex-1 px-[1.875rem] pt-10 pb-6">
                <h3 className="font-[Lato,sans-serif] text-[1.3125rem] leading-[1.4] font-bold tracking-[0.0625rem] text-black uppercase">
                  <AppLink to={articlePath(article)} className="after:absolute after:inset-0">
                    {article.title}
                  </AppLink>
                </h3>
                <p aria-hidden="true" className="mt-[1.5625rem] font-[Heebo,sans-serif] text-[0.75rem] leading-[1.625rem] font-bold text-black uppercase">
                  Read More »
                </p>
              </div>
              <p className="border-t border-[#eaeaea] px-[1.875rem] py-[0.9375rem] font-[Heebo,sans-serif] text-[0.75rem] leading-[1.3] font-light text-[#767676]">
                <time dateTime={article.publishedAt}>{dateFormat.format(new Date(article.publishedAt))}</time>
              </p>
            </article>
          </li>
        ))}
      </ul>
    </section>
  )
}
