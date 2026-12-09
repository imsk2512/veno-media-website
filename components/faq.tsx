
"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

const faqs = [
  {
    question: "What services does Veno Media offer?",
    answer:
      "We offer six core services: Social Media Management, Meta Ads, Content Creation, BTL Marketing, Branding, and Website Development. Our solutions are designed to help businesses build a strong brand presence and grow.",
  },
  {
    question: "Do you offer monthly marketing packages?",
    answer:
      "Yes. We offer flexible monthly plans for social media management, Meta Ads, and ongoing content creation. Contact us to discuss a package that suits your business goals.",
  },
  {
    question: "Do you work with businesses of all sizes?",
    answer:
      "Yes. We work with startups, small businesses, growing brands, and established companies. Our approach is tailored to each business's needs and objectives.",
  },
  {
    question: "Can you help build my brand from scratch?",
    answer:
      "Absolutely. From brand identity and creative direction to social media presence and website development, we can help you establish a consistent and professional brand.",
  },
  {
    question: "How long does a project take?",
    answer:
      "Timelines depend on the type and scope of the project. Branding and website development timelines vary according to requirements, while ongoing marketing services are planned on a monthly basis.",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Yes. We can collaborate with businesses across different locations through online meetings, clear communication, and structured project workflows.",
  },
  {
    question: "How do we get started?",
    answer:
      "Getting started is simple. Contact us through our website, WhatsApp, or email. Share your business goals and requirements, and our team will discuss the right solution for your brand.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-[#F8FAFC] py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-cyan-500 sm:text-sm sm:tracking-[0.45em]">
            Frequently Asked Questions
          </p>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:mt-6 sm:text-5xl">
            Everything You Need to Know
          </h2>
        </div>

        <div className="mt-10 space-y-4 sm:mt-20 sm:space-y-6">
          {faqs.map((item, index) => {
            const isOpen = open === index;

            return (
              <div
                key={index}
                className="rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm transition-all duration-300 hover:border-cyan-300 hover:shadow-lg sm:rounded-[32px] sm:px-8 sm:py-7"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <h3 className="text-base font-semibold leading-6 text-slate-900 sm:text-xl">
                    {item.question}
                  </h3>

                  <Plus
                    className={`h-6 w-6 shrink-0 text-cyan-500 transition-transform duration-300 sm:h-7 sm:w-7 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  />
                </button>

                <div
                  className={`grid overflow-hidden transition-all duration-500 ease-in-out ${
                    isOpen
                      ? "mt-4 grid-rows-[1fr] opacity-100 sm:mt-6"
                      : "mt-0 grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-slate-200 pt-4 sm:pt-6">
                      <p className="text-sm leading-7 text-slate-500 sm:text-base sm:leading-8">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
