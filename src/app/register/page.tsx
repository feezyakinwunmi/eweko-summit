import Link from "next/link";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  Landmark,
  Sprout,
  Users,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import { summitEvent } from "@/data/summit";

const notifyMeLink =
  "mailto:summit@ewekoaggregate.com?subject=EAS%202027%20Registration%20Interest&body=Hello%20Eweko%20Team%2C%0A%0AI%20would%20like%20to%20be%20notified%20when%20registration%20for%20the%20Eweko%20Agribusiness%20Summit%202027%20opens.%0A%0AName%3A%20%0AOrganisation%3A%20%0APhone%3A%20%0A%0AThank%20you.";

const audiences = [
  {
    icon: Sprout,
    title: "Farmers and producers",
    text: "Bring what you see on the ground: the problems, the opportunities and what has worked for you.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Agribusinesses",
    text: "Meet buyers, investors, technology providers, farmers and possible partners.",
  },
  {
    icon: Landmark,
    title: "Finance and investment",
    text: "Find opportunities in production, working capital, logistics, processing and infrastructure.",
  },
  {
    icon: Building2,
    title: "Government and institutions",
    text: "Help shape practical policy, infrastructure and institutional fixes.",
  },
  {
    icon: Users,
    title: "Technology and research",
    text: "Show your solutions and bring evidence to the conversation.",
  },
];

export default function RegisterPage() {
  return (
    <>
      <PageHero
        eyebrow="Attend EAS 2027"
        title="Be in the room where the food system gets fixed"
        description="Farmers, businesses, buyers, lenders, technology providers, policymakers and researchers, together for one practical day of talking and doing."
      />

      <section className="section-space">
        <div className="container-eas">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-medium text-[#4a7339]">Registration</p>

            <h2 className="display-heading mt-4 text-4xl text-[#102414] sm:text-5xl">
              Registration for EAS 2027 opens soon
            </h2>

            <p className="mt-5 text-base leading-7 text-[#5c665c]">
              We&apos;re still confirming the date and venue. We expect around
              250 to 300 people in person, with more joining online. Leave us
              your details and we&apos;ll tell you as soon as registration
              opens.
            </p>

            <Link
              href={notifyMeLink}
              className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-[#558244] px-6 text-sm font-medium text-white transition-colors hover:bg-[#466e38]"
            >
              Tell me when registration opens
              <ArrowUpRight size={16} strokeWidth={1.5} />
            </Link>
          </div>

          <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {audiences.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="card-hover rounded-2xl border border-black/[0.08] bg-white p-6 sm:p-7"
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

      <section className="bg-[#f5f3ea] py-16 md:py-20">
        <div className="container-eas grid gap-10 md:grid-cols-3">
          <div>
            <p className="text-sm font-medium text-[#4a7339]">Date</p>
            <p className="display-heading mt-3 text-2xl text-[#102414]">
              {summitEvent.date}
            </p>
            <p className="mt-1 text-sm text-[#5c665c]">{summitEvent.year}</p>
          </div>

          <div>
            <p className="text-sm font-medium text-[#4a7339]">Venue</p>
            <p className="display-heading mt-3 text-2xl text-[#102414]">
              {summitEvent.venue}
            </p>
            <p className="mt-1 text-sm text-[#5c665c]">
              {summitEvent.venueDetail}
            </p>
          </div>

          <div>
            <p className="text-sm font-medium text-[#4a7339]">Format</p>
            <p className="display-heading mt-3 text-2xl text-[#102414]">
              Hybrid
            </p>
            <p className="mt-1 text-sm text-[#5c665c]">In person and online</p>
          </div>
        </div>
      </section>
    </>
  );
}
