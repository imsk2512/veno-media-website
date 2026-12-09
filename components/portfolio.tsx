
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const projects = [
  {
    title: 'Social Media Management',
    category: 'Social Media',
    image: '/portfolio-instagram.png',
    result:
      'Build a recognizable digital presence through strategic content planning, engaging reels, creative posts, and consistent audience communication.',
    span: 'lg:col-span-2',
  },
  {
    title: 'Meta Advertising',
    category: 'Meta Ads',
    image: '/portfolio-branding.png',
    result:
      'Connect with potential customers through targeted Facebook and Instagram campaigns designed to increase awareness, generate leads, and drive conversions.',
    span: '',
  },
  {
    title: 'BTL Marketing & Activations',
    category: 'BTL Marketing',
    image: '/portfolio-real-estate.png',
    result:
      'Create memorable offline brand experiences through on-ground promotions, brand activations, promotional events, and direct customer engagement.',
    span: '',
  },
  {
    title: 'Brand Identity & Design',
    category: 'Branding',
    image: '/portfolio-luxury.png',
    result:
      'Give your business a distinctive identity through logo design, visual systems, brand guidelines, creative direction, and consistent brand communication.',
    span: 'lg:col-span-2',
  },
  {
    title: 'Creative Content Production',
    category: 'Content Creation',
    image: '/portfolio-restaurant.png',
    result:
      'Capture attention with professional graphics, engaging reels, promotional videos, and creative visual storytelling that brings your brand to life.',
    span: 'lg:col-span-2',
  },
  {
    title: 'Website Design & Development',
    category: 'Website Development',
    image: '/portfolio-video.png',
    result:
      'Turn your website into a powerful business asset with modern design, responsive development, smooth user experience, and clear brand communication.',
    span: '',
  },
]

const tags = [
  'Social Media Management',
  'Meta Ads',
  'Content Creation',
  'BTL Marketing',
  'Branding',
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
              Our Expertise
            </p>

            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
              Ideas That Inspire. Creativity That Delivers.
            </h2>

            <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
              From digital campaigns and brand identity to content production
              and website development, we bring creative ideas and strategic
              thinking together to build stronger brands.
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
