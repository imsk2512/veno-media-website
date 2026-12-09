
import { Target, Layers, LineChart } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const pillars = [
  {
    icon: Target,
    title: 'Strategy That Makes Sense',
    text: 'We understand your business, audience, and goals before creating marketing strategies that deliver meaningful results.',
  },
  {
    icon: Layers,
    title: 'Creativity That Stands Out',
    text: 'From engaging content to powerful brand identities, we create experiences that make your business memorable.',
  },
  {
    icon: LineChart,
    title: 'Focused on Your Growth',
    text: 'We combine creative thinking, digital marketing, and performance-driven execution to help your business move forward.',
  },
]

export function About() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent sm:text-sm">
                About Veno Media
              </p>

              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                We Make Brands
                <br className="hidden sm:block" />
                Impossible to Ignore.
              </h2>

              <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:mt-6 sm:text-lg sm:leading-8">
                Veno Media is a creative marketing agency helping businesses
                build stronger brands and meaningful connections with their
                audiences. We bring together social media management, Meta
                Ads, content creation, BTL marketing, branding, and website
                development to create a consistent and powerful brand presence.
              </p>

              <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                Our approach combines fresh ideas, strategic thinking, and
                creative execution to help businesses stand out, connect with
                customers, and grow with confidence.
              </p>
            </div>
          </Reveal>

          <div className="space-y-4 sm:space-y-5">
            {pillars.map((pillar, i) => (
              <Reveal key={pillar.title} delay={i * 100}>
                <div className="group flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft transition-all duration-300 hover:border-accent/40 hover:shadow-lg sm:p-6 lg:hover:-translate-y-1">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-muted text-primary transition-all duration-300 group-hover:bg-brand-gradient group-hover:text-white">
                    <pillar.icon className="h-5 w-5" />
                  </span>

                  <div>
                    <h3 className="text-lg font-semibold text-foreground sm:text-xl">
                      {pillar.title}
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-muted-foreground sm:text-base">
                      {pillar.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
