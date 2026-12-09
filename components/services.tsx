
import {
  Megaphone,
  Camera,
  TrendingUp,
  Users,
  ArrowUpRight,
  Globe,
  Palette,
  Store,
} from "lucide-react";

const services = [
  {
    icon: Users,
    title: "Social Media Management",
    description:
      "Build a strong social presence with strategic content planning, creative posts, reels, captions, community management, and consistent brand communication.",
  },
  {
    icon: TrendingUp,
    title: "Meta Ads",
    description:
      "Reach the right audience through result-driven Facebook and Instagram advertising campaigns focused on brand awareness, quality leads, and conversions.",
  },
  {
    icon: Camera,
    title: "Content Creation",
    description:
      "Make your brand stand out with engaging reels, professional graphics, creative videos, and compelling visual content that connects with your audience.",
  },
  {
    icon: Store,
    title: "BTL Marketing",
    description:
      "Connect with customers beyond digital platforms through on-ground promotions, brand activations, events, and impactful promotional campaigns.",
  },
  {
    icon: Palette,
    title: "Branding",
    description:
      "Create a memorable brand identity with strategic positioning, logo design, visual identity, brand guidelines, and consistent brand storytelling.",
  },
  {
    icon: Globe,
    title: "Website Development",
    description:
      "Build a powerful online presence with modern, responsive, and user-friendly websites designed to showcase your business and convert visitors into customers.",
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="bg-gradient-to-b from-white to-slate-50 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full border border-cyan-200 bg-cyan-50 px-4 py-2 text-xs font-semibold text-cyan-700 sm:text-sm">
            Our Services
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-tight text-slate-900 sm:mt-6 sm:text-5xl">
            Everything Your Brand Needs
            <span className="text-cyan-500"> To Grow.</span>
          </h2>

          <p className="mt-5 text-base leading-7 text-slate-500 sm:mt-6 sm:text-lg">
            From building your brand identity to creating impactful digital
            campaigns, we deliver creative marketing solutions that help
            businesses connect, grow, and stand out.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:mt-20 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                key={index}
                className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-cyan-300 hover:shadow-xl sm:p-8 lg:hover:-translate-y-2"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-[#123D9A] to-cyan-400 text-white transition-transform duration-300 group-hover:scale-105 sm:h-16 sm:w-16">
                  <Icon className="h-7 w-7 sm:h-8 sm:w-8" />
                </div>

                <h3 className="mt-6 text-xl font-semibold text-slate-900 sm:mt-8 sm:text-2xl">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500 sm:mt-4 sm:text-base">
                  {service.description}
                </p>

                <a
                  href="#contact"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-600 transition-all group-hover:gap-3 sm:mt-8 sm:text-base"
                >
                  Let's Talk
                  <ArrowUpRight size={18} />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
