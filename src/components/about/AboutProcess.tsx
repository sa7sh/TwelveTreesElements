import { aboutProcess } from '../../data/about'
import { container, copy, headingLarge, lato } from './styles'

export function AboutProcess() {
  return (
    <section
      id="process"
      aria-labelledby="about-process"
      className={`${container} py-[3.125rem] text-center md:py-[4.375rem] lg:py-[6.875rem]`}
    >
      <h2 id="about-process" className={headingLarge}>
        {aboutProcess.heading}
      </h2>
      <p className={`mx-auto mt-5 max-w-[33rem] ${copy}`}>{aboutProcess.text}</p>
      <ol className="mt-[3.125rem] grid list-none gap-[1.5rem] px-2.5 md:mt-[4.375rem] md:grid-cols-3 md:gap-[3.125rem]">
        {aboutProcess.steps.map((step, i) => (
          <li key={step.title}>
            <span
              aria-hidden="true"
              className="block font-[Lato,sans-serif] text-[6.25rem] leading-[1.2] font-bold tracking-[0.0625rem] text-white [text-shadow:5px_0_2px_rgb(0_0_0/0.3)]"
            >
              {`0${i + 1}`}
            </span>
            <h3 className={`mt-2 ${lato} text-[1.25rem] leading-[1.4] tracking-[0.0625rem] uppercase`}>
              {step.title}
            </h3>
            <p className={`mt-[0.9375rem] ${copy}`}>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
