import { Check, MapPin, Target, Users } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import PillarCard from "@/components/PillarCard";
import SummitCTA from "@/components/SummitCTA";
import { summitPillars } from "@/data/summit";

const principles = [
  ["Farmer centred", "Farmers and producer groups speak throughout the day, not just in one session."],
  ["Ecosystem driven", "Production, markets, infrastructure, finance, technology, research and policy are treated as parts of one system."],
  ["Market connected", "Talk about production and investment starts from real demand: quality, timing, volumes and whether it pays."],
  ["Evidence informed", "We separate what we know from what we assume, and better local data on food loss is a priority."],
  ["Action oriented", "Every session should end in something concrete: a recommendation, a partnership, a pilot, a commitment or a piece of follow-up work."],
  ["Food safe and inclusive", "Cutting loss must keep food safe and nutritious, and must work for women, young people and small businesses."],
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About EAS 2027"
        title="A summit built around how the food system really works"
        description="EAS 2027 brings farmers and the realities of production together with the markets, infrastructure, finance, technology, policy and partners needed to make the food system stronger and fairer."
      />

      <section className="section-space">
        <div className="container-eas grid gap-14 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="The summit"
              title="Grow more, lose less, connect better"
            />

            <div className="mt-7 space-y-5 text-base leading-7 text-[#5c665c]">
              <p>
                EAS 2027 is a one-day hybrid summit, in person and online,
                for farmers, businesses, investors, policymakers, researchers,
                technology providers and development partners.
              </p>

              <p>
                The first summit took place in Epe, Lagos, in 2026, using
                Southwest Nigeria as a practical place to start learning
                lessons for the wider region. EAS 2027 builds on it. We&apos;ll
                announce the date and venue soon.
              </p>

              <p>
                The summit is about more than production. It follows food all
                the way from the farm to the market, and keeps asking where it
                gets lost along the way.
              </p>
            </div>
          </div>

          <div className="rounded-3xl bg-[#102414] p-8 text-white sm:p-10">
            <Target size={22} strokeWidth={1.5} className="text-[#9cc58b]" />

            <p className="mt-8 text-sm font-medium text-[#9cc58b]">
              The question we&apos;re asking
            </p>

            <h3 className="display-heading mt-4 text-3xl leading-tight">
              How can the region grow more, lose less and connect farmers to
              markets that pay?
            </h3>

            <p className="mt-8 border-t border-white/10 pt-6 text-sm leading-6 text-white/60">
              The day turns that question into practical conversations,
              partnerships and a roadmap shaped by the people in the room.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#f5f3ea] py-16 md:py-24">
        <div className="container-eas">
          <SectionHeading
            eyebrow="Why Southwest Nigeria"
            title="A food economy with a lot of room to grow"
            description="The Southwest has big consumer cities, varied farming areas, active agribusinesses, universities and research institutes, banks, transport corridors, processors and fast-growing food markets."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {
                icon: MapPin,
                title: "Where it started",
                text: "Epe, a farming and fishing area on the edge of Lagos, where growing, gathering, transport and city demand all meet.",
              },
              {
                icon: Users,
                title: "Who's at the table",
                text: "Farmers, producer groups, buyers, processors, investors, government, researchers, technology providers and development partners.",
              },
              {
                icon: Target,
                title: "What comes next",
                text: "A practical roadmap for a more resilient and inclusive food system, built on evidence and on people following through.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-2xl border border-black/[0.06] bg-white p-6 sm:p-7"
              >
                <Icon size={20} strokeWidth={1.5} className="text-[#558244]" />
                <h3 className="mt-6 text-lg font-medium text-[#102414]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#5c665c]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-eas">
          <SectionHeading
            eyebrow="Programme"
            title="Five pillars"
            description="Food loss and waste runs through all of them, instead of being treated as a separate environmental topic."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {summitPillars.map((pillar) => (
              <PillarCard key={pillar.number} {...pillar} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#102414] py-16 text-white md:py-24">
        <div className="container-eas">
          <SectionHeading
            tone="dark"
            eyebrow="How we work"
            title="What every edition holds to"
            description="We keep the summit practical, open to everyone with a stake in food, and focused on results."
          />

          <div className="mt-10 grid gap-x-10 gap-y-2 md:grid-cols-2">
            {principles.map(([title, text]) => (
              <div
                key={title}
                className="flex gap-4 border-t border-white/10 py-6"
              >
                <Check
                  size={18}
                  strokeWidth={1.5}
                  className="mt-0.5 shrink-0 text-[#9cc58b]"
                />
                <div>
                  <h3 className="font-medium">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/60">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SummitCTA />
    </>
  );
}
