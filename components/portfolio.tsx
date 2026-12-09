
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const projects = [
  {
    title: 'Social Media Management',
    category: 'Social Media',
    image: '/portfolio-instagram.png',
    result:
      'Complete social media management including content calendars, creative posts, reels, captions, audience engagement, and platform growth strategies.',
    span: 'lg:col-span-2',
  },
  {
    title: 'Meta Ads Campaigns',
    category: 'Meta Ads',
    image: '/portfolio-branding.png',
    result:
      'Strategic Facebook and Instagram advertising campaigns, audience targeting, ad creatives, lead generation, and performance optimization.',
    span: '',
  },
  {
    title: 'BTL Marketing Campaigns',
    category: 'BTL Marketing',
    image: '/portfolio-real-estate.png',
    result:
      'On-ground brand activations, promotional campaigns, product sampling, corporate events, outdoor promotions, and customer engagement initiatives.',
    span: '',
  },
  {
    title: 'Branding & Identity',
    category: 'Branding',
    image: '/portfolio-luxury.png',
    result:
      'Building memorable brand identities through logo design, brand guidelines, visual communication, creative direction, and consistent brand positioning.',
    span: 'lg:col-span-2',
  },
  {
    title: 'Creative Content Creation',
    category: 'Content Creation',
    image: '/portfolio-restaurant.png',
    result:
      'High-quality social media graphics, reels, videos, carousels, promotional creatives, and engaging visual content for businesses.',
    span: 'lg:col-span-2',
  },
  {
    title: 'Website Design & Development',
    category: 'Website Development',
    image: '/portfolio-video.png',
    result:
      'Modern, responsive, and user-friendly business websites designed to strengthen your online presence and turn visitors into potential customers.',
    span: '',
  },
]

const tags = [
  'Social Media Management',
  'Meta Ads',
  'BTL Marketing',
  'Branding',
  'Content Creation',
  'Website Development',
]

export function Portfolio() {
  return (
    <section
      id="portfolio"
      className="relative scroll-mt-24 bg-white py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent sm:text-sm">
              Our Work
            </p>

            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
              Creative Solutions That Drive Business Growth
            </h2>

            <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
              Discover how we help businesses grow through strategic digital
              marketing, creative branding, engaging content, and powerful
              online experiences.
            </p>
          </div>

          {/* Service Tags */}
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-border bg-muted px-3 py-1.5 text-xs font-medium text-secondary sm:px-3.5"
              >
                {tag}
              </span>
            ))}
          </div>
        </Reveal>

        {/* Portfolio Projects */}
        <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal
              key={project.title}
              delay={(i % 3) * 80}
              className={project.span}
            >
              <article className="group relative h-72 overflow-hidden rounded-3xl border border-border bg-primary shadow-soft sm:h-80">

                {/* Project Image */}
                <Image
                  src={project.image}
                  alt={`${project.title} — ${project.category}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 lg:group-hover:scale-110"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#071A3D]/95 via-[#071A3D]/35 to-transparent" />

                {/* Project Details */}
                <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-6">

                  <span className="inline-flex w-fit items-center rounded-full bg-cyan-400 px-3 py-1 text-xs font-semibold text-slate-950">
                    {project.category}
                  </span>

                  <h3 className="mt-3 text-xl font-semibold leading-tight text-white sm:text-2xl">
                    {project.title}
                  </h3>

                  <p className="mt-2 max-w-md text-sm leading-6 text-white/80">
                    {project.result}
                  </p>
                </div>

                {/* Arrow Icon */}
                <span className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white opacity-100 backdrop-blur-md transition-all duration-300 sm:right-5 sm:top-5 sm:h-11 sm:w-11 lg:opacity-0 lg:group-hover:opacity-100">
                  <ArrowUpRight className="h-5 w-5" />
                </span>

              </article>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  )
}
