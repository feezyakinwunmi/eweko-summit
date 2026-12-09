import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface SummitCTAProps {
  title?: string;
  description?: string;
}

export default function SummitCTA({
  title = "Come and be part of it",
  description = "Farmers, traders, lenders, technology providers and government officials, all in one room for a day. Tell us you're interested and we'll keep you posted as the 2027 details come together.",
}: SummitCTAProps) {
  return (
    <section className="section-space">
      <div className="container-eas">
        <div className="rounded-3xl bg-[#102414] px-6 py-12 text-white sm:px-10 md:px-16 md:py-16">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="mb-4 text-sm font-medium text-[#9cc58b]">
                EAS 2027
              </p>

              <h2 className="display-heading text-4xl sm:text-5xl">{title}</h2>

              <p className="mt-5 text-base leading-7 text-white/60 sm:text-lg">
                {description}
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Link
                href="/register"
                className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#558244] px-6 text-sm font-medium transition-colors hover:bg-[#659951]"
              >
                Register your interest
                <ArrowUpRight size={16} strokeWidth={1.5} />
              </Link>

              <Link
                href="/sponsorship"
                className="inline-flex h-12 items-center justify-center whitespace-nowrap rounded-full border border-white/15 px-6 text-sm font-medium transition-colors hover:bg-white/5"
              >
                Partner with us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
