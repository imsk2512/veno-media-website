
import { CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/reveal";

const reasons = [
  {
    title: "All-in-One Marketing",
    description:
      "From social media management and Meta Ads to branding and website development, everything your brand needs is under one roof.",
  },
  {
    title: "Creative That Connects",
    description:
      "We create engaging content and meaningful brand experiences that capture attention and connect with your target audience.",
  },
  {
    title: "Strategy-Driven Approach",
    description:
      "Every project starts with understanding your business, audience, and goals so that every action has a clear purpose.",
  },
  {
    title: "Focused on Results",
    description:
      "We focus on reaching the right audience, improving brand visibility, and creating opportunities for business growth.",
  },
  {
    title: "Transparent Communication",
    description:
      "Clear communication, regular updates, and a collaborative approach keep you informed throughout every project.",
  },
  {
    title: "Your Growth Partner",
    description:
      "We work alongside your business with dedicated creative and marketing support to help your brand move forward.",
  },
];

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="bg-white py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex rounded-full border border-cyan-200 bg-cyan-50 px-4 py-2 text-xs font-semibold text-cyan-700 sm:text-sm">
              Why Choose Us
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:mt-6 sm:text-5xl">
              Why Brands Choose
              <span className="text-cyan-500"> Veno Media</span>
            </h2>

            <p className="mt-5 text-base leading-7 text-slate-500 sm:mt-6 sm:text-lg sm:leading-8">
              We bring strategy, creativity, and digital expertise together
              to help businesses build stronger brands and grow with confidence.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:mt-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {reasons.map((item, index) => (
            <Reveal key={index} delay={index * 80}>
              <div className="group h-full rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-cyan-300 hover:shadow-xl sm:p-8 lg:hover:-translate-y-2">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-[#123D9A] to-cyan-400 text-white">
                  <CheckCircle2 className="h-7 w-7" />
                </div>

                <h3 className="mt-5 text-xl font-semibold text-slate-900 sm:mt-6 sm:text-2xl">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500 sm:mt-4 sm:text-base">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
