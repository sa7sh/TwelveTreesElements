import { aboutServices, type ServiceIconName } from '../../data/about'
import { SectionLink } from './SectionLink'
import { container, copy, headingMedium } from './styles'

export function AboutServices() {
  return (
    <section
      id="services"
      aria-labelledby="about-services"
      className="bg-[#f8f8f8] py-[3.75rem] md:py-[4.375rem] lg:py-[6.875rem]"
    >
      <div className={`${container} grid gap-[1.875rem] md:grid-cols-3`}>
        <div className="self-center text-center md:text-left">
          <h2 id="about-services" className={headingMedium}>
            {aboutServices.heading}
          </h2>
          <p className={`mt-5 md:pr-5 ${copy}`}>{aboutServices.text}</p>
          <div className="mt-[1.875rem]">
            <SectionLink to="project">View All</SectionLink>
          </div>
        </div>
        {aboutServices.items.map((item) => {
          const filled = item.filled
          const image = (
            <span
              aria-hidden="true"
              className={`absolute inset-0 bg-cover bg-center transition-opacity duration-400 ${filled ? '' : 'opacity-0 group-hover:opacity-100'}`}
              style={{ backgroundImage: `url(/images/about/${item.background}.webp)` }}
            />
          )
          const turnsWhite = filled ? 'text-white!' : 'transition-colors duration-400 group-hover:text-white'
          return (
            <article
              key={item.title}
              className={`group relative -mx-2.5 p-5 md:mx-0 lg:p-10 ${filled ? 'bg-[#181818]' : 'bg-white'}`}
            >
              {image}
              <div className="relative">
                <ServiceIcon
                  name={item.icon}
                  className={`h-10 w-auto ${filled ? 'text-white' : 'text-[#bc9565] transition-colors duration-400 group-hover:text-white'}`}
                />
                <h3
                  className={`mt-5 font-[Lato,sans-serif] text-[1.25rem] leading-[1.2] font-bold lg:text-[1.5rem] ${filled ? 'text-white' : `text-[#181818] ${turnsWhite}`}`}
                >
                  {item.title}
                </h3>
                <p className={`mt-4 ${copy} ${turnsWhite}`}>{item.text}</p>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

const ICONS: Record<ServiceIconName, string> = {
  house:
    'M3 19 20 5l17 14M8 16v20h24V16M27 11V6h5v9M16 36V26a4 4 0 0 1 8 0v10',
  clipboard:
    'M14 7H7v30h26V7h-7M14 11V6h3a3 3 0 0 1 6 0h3v5zM12 18h2m4 0h10M12 24h2m4 0h10M12 30h2m4 0h10',
  tools:
    'm6 4 8 6 1 4 6 6M20 21l-4 4M4 7l5 8 4 1 6 6M27 25l9 9-3 3-9-9M36 6l-5 5-4-1-1-4 5-4a9 9 0 0 0-11 11L5 28a4.5 4.5 0 0 0 7 7l15-15A9 9 0 0 0 36 6Z',
  tasks: 'm4 9 3 3 6-6M18 9h18M4 20h8M18 20h18M4 31h8M18 31h18',
  building:
    'M4 36V22l6-5 6 5M24 22l6-5 6 5v14M12 19v-9l8-6 8 6v9M2 36h36M17 36v-7a3 3 0 0 1 6 0v7M16 13h2m4 0h2M16 19h2m4 0h2M8 26h3M8 31h3M29 26h3M29 31h3',
}

function ServiceIcon({ name, className }: { name: ServiceIconName; className: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 40"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={name === 'clipboard' || name === 'tasks' ? 2.5 : 1.5}
      strokeLinejoin="round"
    >
      <path d={ICONS[name]} />
    </svg>
  )
}
