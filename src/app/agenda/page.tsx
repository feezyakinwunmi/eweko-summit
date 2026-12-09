import { CalendarDays, Clock3, MapPin } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import SummitCTA from "@/components/SummitCTA";
import { agenda, summitEvent } from "@/data/summit";

export default function AgendaPage() {
  return (
    <>
      <PageHero
        eyebrow="Programme"
        title="A day for conversation, connection and action"
        description="From the opening remarks and keynotes to the solution showcases, the stakeholder dialogue and the closing call to action, here's how the day is expected to run."
      />

      <section className="section-space">
        <div className="container-eas">
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { icon: CalendarDays, label: "Date", value: summitEvent.date },
              { icon: Clock3, label: "Format", value: "One-day hybrid summit" },
              { icon: MapPin, label: "Venue", value: summitEvent.venue },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="rounded-2xl bg-[#f5f3ea] p-6">
                <Icon size={20} strokeWidth={1.5} className="text-[#558244]" />
                <p className="mt-5 text-sm text-[#5c665c]">{label}</p>
                <p className="mt-1 font-medium text-[#102414]">{value}</p>
              </div>
            ))}
          </div>

          <div className="mt-16">
            <SectionHeading
              eyebrow="How the day should run"
              title="Summit agenda"
              description="This is the expected shape of the day, based on the first summit. We'll confirm the 2027 timings and speakers closer to the date."
            />

            <ol className="relative mt-12">
              <span
                aria-hidden
                className="absolute bottom-8 left-[7px] top-8 w-px bg-[#558244]/30 md:left-[187px]"
              />

              {agenda.map((item, index) => (
                <li
                  key={`${item.time}-${item.title}`}
                  className="relative grid gap-3 py-6 pl-10 md:grid-cols-[160px_1fr] md:gap-12 md:pl-0"
                >
                  <span
                    aria-hidden
                    className={`absolute left-0 top-8 z-10 h-[15px] w-[15px] rounded-full border-2 border-[#558244] md:left-[180px] ${
                      index === 0 || index === agenda.length - 1
                        ? "bg-[#558244]"
                        : "bg-[#fdfcf8]"
                    }`}
                  />

                  <div className="md:pt-1 md:text-right">
                    <p className="text-sm font-medium text-[#3f6a31] tabular-nums">
                      {item.time}
                    </p>
                    <p className="mt-1 text-xs text-[#7b7266]">
                      {item.duration}
                    </p>
                  </div>

                  <div className="md:pl-8">
                    <p className="text-sm text-[#7b7266]">{item.type}</p>

                    <h3 className="mt-1 text-xl font-medium text-[#102414]">
                      {item.title}
                    </h3>

                    <p className="mt-2 max-w-2xl text-sm leading-6 text-[#5c665c]">
                      {item.description}
                    </p>

                    <p className="mt-4 text-sm text-[#5c665c]">
                      Led by{" "}
                      <span className="font-medium text-[#102414]">
                        {item.lead}
                      </span>
                    </p>

                    {item.panelists && item.panelists.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {item.panelists.map((panelist) => (
                          <span
                            key={panelist}
                            className="rounded-md bg-[#f5f3ea] px-3 py-1.5 text-xs text-[#5c665c]"
                          >
                            {panelist}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <SummitCTA title="Want to be part of the programme?" />
    </>
  );
}
