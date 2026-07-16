"use client";

import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  return (
    <main className="bg-[#F6F5F1] text-[#16213E]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#16213E] to-[#0B1226] px-6 py-20 sm:py-28">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          {/* Copy */}
          <div>
            <p className="font-mono text-xs tracking-[0.25em] text-white/60 uppercase mb-6">
              AI Meal Planning
            </p>
            <h1 className="font-serif text-5xl sm:text-6xl leading-[1.05] text-white mb-6">
              Dinner, decided before you open the fridge.
            </h1>
            <p className="text-lg text-white/70 max-w-md mb-8 leading-relaxed">
              Tell us what you eat, what you&apos;re avoiding, and how much
              time you&apos;ve got. We hand back a week of meals — shopping
              list included.
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/sign-up"
                className="inline-flex items-center bg-white text-[#16213E] font-medium px-6 py-3 rounded-full hover:bg-[#F6F5F1] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
              >
                Get your first plan
              </Link>
              <Link
                href="#how-it-works"
                className="text-white/70 hover:text-white text-sm underline underline-offset-4 decoration-white/30"
              >
                See how it works
              </Link>
            </div>
          </div>

          {/* Signature element: the meal ticket */}
          <div className="relative mx-auto w-full max-w-sm">
            <div className="rounded-2xl bg-white shadow-2xl overflow-hidden">
              <div className="flex items-center gap-3 bg-[#16213E] px-5 py-4 border-b border-dashed border-white/20">
                <Image
                  src="/meal-plan-logo.png"
                  alt=""
                  width={28}
                  height={28}
                />
                <span className="font-mono text-[11px] tracking-[0.2em] text-white/70 uppercase">
                  Today&apos;s Plan
                </span>
              </div>

              <div className="px-5 py-5 space-y-4">
                {[
                  ["Breakfast", "Yogurt & Berry Bowl", "310"],
                  ["Lunch", "Chickpea Grain Salad", "480"],
                  ["Dinner", "Miso Salmon & Greens", "560"],
                ].map(([meal, dish, kcal]) => (
                  <div key={meal} className="flex items-baseline justify-between">
                    <div>
                      <p className="text-[11px] uppercase tracking-wide text-[#5B6785]">
                        {meal}
                      </p>
                      <p className="text-sm font-medium text-[#16213E]">{dish}</p>
                    </div>
                    <p className="font-mono text-sm text-[#5B6785]">{kcal} kcal</p>
                  </div>
                ))}

                <div className="border-t border-dashed border-[#16213E]/15 pt-4 flex items-baseline justify-between">
                  <p className="text-sm font-semibold text-[#16213E]">Daily total</p>
                  <p className="font-mono text-sm font-semibold text-[#16213E]">
                    1,350 kcal
                  </p>
                </div>
              </div>

              <div className="px-5 py-3 bg-[#F6F5F1] text-center">
                <p className="font-mono text-[10px] tracking-wide text-[#5B6785]">
                  GENERATED FOR YOU · UPDATED WEEKLY
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="px-6 py-20 sm:py-24">
        <div className="max-w-5xl mx-auto">
          <div className="mb-14 max-w-lg">
            <p className="font-mono text-xs tracking-[0.25em] text-[#5B6785] uppercase mb-3">
              Three steps
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#16213E]">
              How it works
            </h2>
          </div>

          <div className="relative grid sm:grid-cols-3 gap-10 sm:gap-8">
            <div className="hidden sm:block absolute top-6 left-0 right-0 border-t border-dashed border-[#16213E]/15" />

            {[
              {
                n: "01",
                title: "Create an account",
                copy: "Sign up in under a minute — no forms to fill out before you've even seen the product.",
              },
              {
                n: "02",
                title: "Set your preferences",
                copy: "Diet, allergies, cook time, household size. The more specific, the better the plan.",
              },
              {
                n: "03",
                title: "Get your meal plan",
                copy: "A full week lands in your account, with a shopping list sorted by aisle.",
              },
            ].map((step) => (
              <div key={step.n} className="relative">
                <span className="relative z-10 font-mono text-sm text-[#16213E] border border-[#16213E]/20 rounded-full w-10 h-10 flex items-center justify-center bg-[#F6F5F1] mb-5">
                  {step.n}
                </span>
                <h3 className="text-lg font-medium text-[#16213E] mb-2">
                  {step.title}
                </h3>
                <p className="text-[#5B6785] text-sm leading-relaxed">{step.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}