"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  MapPin,
  Sprout,
} from "lucide-react";
import { motion, type Variants } from "framer-motion";

import SectionHeading from "@/components/SectionHeading";
import PillarCard from "@/components/PillarCard";
import { summitPillars, audience, summitEvent } from "@/data/summit";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};

const foodRoute = [
  { stage: "Production", note: "Where it's grown" },
  { stage: "Aggregation", note: "Where it's gathered" },
  { stage: "Logistics", note: "How it moves" },
  { stage: "Processing", note: "How it keeps" },
  { stage: "Markets", note: "Where it's sold" },
  { stage: "Consumption", note: "Where it's eaten" },
];

const outcomes = [
  {
    number: "01",
    title: "EAS 2027 Communiqué",
    text: "A short set of recommendations and the commitments people choose to make",
  },
  {
    number: "02",
    title: "Food Systems Roadmap",
    text: "A practical first draft, grounded in what's happening in the Southwest",
  },
  {
    number: "03",
    title: "Action Portfolio",
    text: "The production, market, infrastructure, finance and policy actions to start with",
  },
  {
    number: "04",
    title: "Partnership Pipeline",
    text: "Projects, pilots and funding needs, with names against each one",
  },
];

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      {/* HERO */}
      <section className="relative min-h-[760px] overflow-hidden bg-[#102414] text-white md:min-h-[860px]">
        <Image
          src="https://images.unsplash.com/photo-1509099381441-ea3c0cf98b94?auto=format&fit=crop&w=2200&q=85"
          alt="Women tending a cassava farm with palm trees behind them"
          fill
          priority
          className="object-cover object-[60%_center]"
        />

        <div className="hero-overlay absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#102414] via-transparent to-transparent" />

        <div className="container-eas relative flex min-h-[760px] items-end pb-14 pt-36 md:min-h-[860px] md:pb-20">
          <div className="w-full">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="max-w-4xl"
            >
              <p className="mb-6 text-sm font-medium text-[#c6e0ba]">
                Eweko Agribusiness Summit · Coming in 2027
              </p>

              <h1 className="display-heading text-balance text-5xl sm:text-6xl lg:text-7xl">
                Building a more resilient and inclusive food system
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
                A one-day summit where farmers, traders, lenders, technology
                providers and government work out how to grow more food and
                lose less of it between the farm and the market.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/register"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-[#558244] px-6 text-sm font-medium transition-colors hover:bg-[#659951]"
                >
                  Register your interest
                  <ArrowUpRight size={16} strokeWidth={1.5} />
                </Link>

                <Link
                  href="/sponsorship"
                  className="inline-flex h-12 items-center rounded-full border border-white/20 bg-white/10 px-6 text-sm font-medium backdrop-blur-md transition-colors hover:bg-white/15"
                >
                  Become a partner
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.5, ease }}
              className="mt-12 grid max-w-3xl gap-3 sm:grid-cols-3"
            >
              {[
                { icon: CalendarDays, label: "Date", value: summitEvent.date },
                { icon: MapPin, label: "Venue", value: summitEvent.venue },
                { icon: Clock3, label: "Format", value: "One-day hybrid summit" },
              ].map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="rounded-2xl border border-white/10 bg-black/25 p-5 backdrop-blur-md"
                >
                  <Icon size={18} strokeWidth={1.5} className="text-[#9cc58b]" />
                  <p className="mt-4 text-xs text-white/55">{label}</p>
                  <p className="mt-1 text-sm font-medium">{value}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* INTRO STRIP */}
      <section className="border-b border-black/[0.06] bg-white">
        <div className="container-eas grid grid-cols-1 divide-y divide-black/[0.06] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {[
            { number: "250–300", label: "people expected in the room" },
            { number: "5", label: "programme pillars" },
            { number: "1", label: "day together" },
          ].map(({ number, label }) => (
            <div
              key={label}
              className="flex items-baseline justify-center gap-3 py-7 sm:py-8"
            >
              <span className="display-heading text-3xl text-[#3f6a31] tabular-nums sm:text-4xl">
                {number}
              </span>
              <span className="text-sm text-[#5c665c]">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="section-space overflow-hidden">
        <div className="container-eas grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              <Image
                src="https://images.unsplash.com/photo-1734866675564-34463f5dce1e?auto=format&fit=crop&w=1200&q=85"
                alt="Traders selling tomatoes, peppers and fruit at a busy open market"
                fill
                className="object-cover"
              />
            </div>

            <div className="absolute -bottom-5 left-4 right-4 max-w-[82%] rounded-2xl bg-[#102414] p-5 text-white sm:left-auto sm:right-[-1.5rem] sm:w-[68%] sm:p-6">
              <Sprout size={20} strokeWidth={1.5} className="text-[#9cc58b]" />
              <p className="display-heading mt-4 text-2xl">Farmer centred</p>
              <p className="mt-2 text-sm leading-6 text-white/60">
                Built around the ecosystem, connected to markets and focused on
                action
              </p>
            </div>
          </div>

          <div className="mt-6 lg:mt-0">
            <SectionHeading
              eyebrow="Why this summit"
              title="Growing more food is only half the problem"
              description="Nigeria needs to produce more food. It also needs to keep more of what it already grows."
            />

            <div className="mt-7 space-y-5 text-base leading-7 text-[#5c665c]">
              <p>
                Produce spoils on the way to market because storage,
                processing and transport fall short. Farmers struggle to find
                buyers at harvest, and buyers struggle to find steady supply of
                the quality they need. And because loss is rarely measured, it
                is hard to fix.
              </p>
              <p>
                EAS 2027 puts these problems on one table, with the people who
                grow, move, fund, process and regulate food in the same room.
              </p>
            </div>

            <Link
              href="/about"
              className="group mt-7 inline-flex items-center gap-2 text-sm font-medium text-[#3f6a31]"
            >
              More about the summit
              <ArrowRight
                size={16}
                strokeWidth={1.5}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* PILLARS */}
      <section className="bg-[#f5f3ea] py-16 md:py-24">
        <div className="container-eas">
          <SectionHeading
            eyebrow="What we'll talk about"
            title="Five conversations, one food system"
            description="From the seed in the ground to the plate, with food loss running through every one of them."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {summitPillars.map((pillar) => (
              <PillarCard key={pillar.number} {...pillar} />
            ))}
          </div>

          <Link
            href="/about"
            className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-[#3f6a31]"
          >
            See every programme area
            <ArrowRight
              size={16}
              strokeWidth={1.5}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </section>

      {/* FARM TO PLATE */}
      <section className="relative overflow-hidden bg-[#102414] py-16 text-white md:py-24">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1710149484964-d966b771c204?auto=format&fit=crop&w=2000&q=80"
            alt=""
            fill
            className="object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-[#102414]/75" />
        </div>

        <div className="container-eas relative grid gap-12 lg:grid-cols-[1fr_0.75fr] lg:items-center lg:gap-16">
          <div>
            <p className="text-sm font-medium text-[#9cc58b]">
              Close to where food is grown
            </p>

            <h2 className="display-heading mt-4 max-w-2xl text-4xl sm:text-5xl">
              Following food from the farm to the plate
            </h2>

            <p className="mt-6 max-w-xl text-base leading-7 text-white/65">
              The first summit, in Epe, Lagos, brought farmers, fishers,
              aggregators, transporters and market traders into one room. EAS
              2027 builds on that. We&apos;ll announce where it&apos;s being
              held soon.
            </p>

            <Link
              href="/about"
              className="group mt-7 inline-flex items-center gap-2 text-sm font-medium text-[#b8d9aa]"
            >
              About the summit
              <ArrowRight
                size={16}
                strokeWidth={1.5}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          <ol className="relative">
            <span
              aria-hidden
              className="absolute bottom-5 left-[7px] top-5 w-px bg-[#9cc58b]/35"
            />
            {foodRoute.map(({ stage, note }, index) => (
              <li key={stage} className="relative flex items-center gap-5 py-3">
                <span
                  aria-hidden
                  className={`relative z-10 h-[15px] w-[15px] shrink-0 rounded-full border-2 ${
                    index === 0 || index === foodRoute.length - 1
                      ? "border-[#9cc58b] bg-[#9cc58b]"
                      : "border-[#9cc58b] bg-[#102414]"
                  }`}
                />
                <span className="text-base font-medium">{stage}</span>
                <span className="ml-auto text-sm text-white/50">{note}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* AUDIENCE */}
      <section className="section-space">
        <div className="container-eas grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Who should come"
              title="The people who feed the country, in one room"
              description="Farmers and small businesses get as much of a say as the institutions do."
            />

            <p className="mt-6 max-w-md text-base leading-7 text-[#5c665c]">
              If you grow, move, fund, process, regulate or sell food,
              there&apos;s a seat for you.
            </p>

            <Link
              href="/register"
              className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-[#558244] px-6 text-sm font-medium text-white transition-colors hover:bg-[#466e38]"
            >
              Register your interest
              <ArrowUpRight size={16} strokeWidth={1.5} />
            </Link>
          </div>

          <div>
            <h3 className="text-sm font-medium text-[#5c665c]">
              Who you&apos;ll meet
            </h3>

            <ul className="mt-4 grid border-t border-black/[0.08] sm:grid-cols-2 sm:gap-x-10">
              {audience.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 border-b border-black/[0.08] py-4 text-base text-[#102414]"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#558244]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* OUTCOMES */}
      <section className="bg-[#eef2ea] py-16 md:py-24">
        <div className="container-eas">
          <SectionHeading
            eyebrow="What comes after"
            title="What the day should leave behind"
            description="Nobody writes national policy in a day. The aim is a practical roadmap that the people in the room helped shape: which problems to tackle first, what to do about them, who does it and who can partner on it."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {outcomes.map((item) => (
              <div key={item.number} className="rounded-2xl bg-white p-6">
                <span className="font-mono text-xs text-[#7b7266] tabular-nums">
                  {item.number}
                </span>
                <h3 className="mt-6 text-lg font-medium text-[#102414]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#5c665c]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXHIBITION / SPONSORSHIP */}
      <section className="section-space">
        <div className="container-eas grid gap-4 lg:grid-cols-2">
          <div className="relative min-h-[420px] overflow-hidden rounded-3xl">
            <Image
              src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1400&q=85"
              alt="People talking business around a table"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#102414] via-[#102414]/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
              <p className="text-sm font-medium text-[#b8d9aa]">Exhibition</p>
              <h3 className="display-heading mt-3 text-3xl">
                Show your solution to the people who need it
              </h3>
              <p className="mt-3 max-w-md text-sm leading-6 text-white/70">
                Products, technology, services and business models, in front of
                farmers, buyers and investors.
              </p>
              <Link
                href="/exhibition"
                className="group mt-6 inline-flex items-center gap-2 text-sm font-medium"
              >
                About exhibiting
                <ArrowRight
                  size={16}
                  strokeWidth={1.5}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>

          <div className="flex min-h-[420px] flex-col rounded-3xl bg-[#3f6a31] p-6 text-white sm:p-8">
            <p className="text-sm font-medium text-white/70">Sponsorship</p>
            <h3 className="display-heading mt-3 max-w-lg text-3xl sm:text-4xl">
              Back a summit that&apos;s built for action
            </h3>
            <p className="mt-4 max-w-md text-sm leading-6 text-white/75">
              There are several ways to partner, whatever your organisation
              brings to a stronger food system.
            </p>

            <div className="mt-auto pt-10">
              <div className="mb-6 flex flex-wrap gap-2">
                {["Strategic", "Knowledge", "Finance", "Technology", "Market", "Media"].map(
                  (item) => (
                    <span
                      key={item}
                      className="rounded-md border border-white/15 bg-white/10 px-3 py-1.5 text-xs"
                    >
                      {item}
                    </span>
                  )
                )}
              </div>
              <Link
                href="/sponsorship"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-medium text-[#18351d] transition-colors hover:bg-white/90"
              >
                Ways to partner
                <ArrowUpRight size={16} strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PARTNERS */}
      <section className="border-y border-black/[0.06] bg-white py-14 md:py-16">
        <div className="container-eas flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-medium text-[#4a7339]">
              Partners and sponsors
            </p>
            <h2 className="display-heading mt-2 text-3xl text-[#102414]">
              Who&apos;s backing EAS 2027
            </h2>
            <p className="mt-3 max-w-xl text-base leading-7 text-[#5c665c]">
              We&apos;ll name the organisations supporting the 2027 summit
              here as they come on board. Want yours to be one of them?
            </p>
          </div>
          <Link
            href="/partners"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-medium text-[#3f6a31]"
          >
            Talk to us about partnering
            <ArrowRight
              size={16}
              strokeWidth={1.5}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#102414] py-16 text-white md:py-24">
        <div className="container-eas mx-auto max-w-3xl text-center">
          <h2 className="display-heading text-balance text-4xl sm:text-5xl md:text-6xl">
            Better food systems start with the right people talking
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-white/60">
            EAS 2027 is a day of ideas, honest conversation, practical
            solutions and action. We&apos;ll share the date and venue soon.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/register"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#558244] px-6 text-sm font-medium transition-colors hover:bg-[#659951]"
            >
              Register your interest
              <ArrowUpRight size={16} strokeWidth={1.5} />
            </Link>
            <Link
              href="/agenda"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/15 px-6 text-sm font-medium transition-colors hover:bg-white/5"
            >
              See the programme
              <ArrowRight size={16} strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
