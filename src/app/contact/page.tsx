import Link from "next/link";
import {
ArrowUpRight,
Mail,
MapPin,
MessageCircle,
} from "lucide-react";
import PageHero from "@/components/PageHero";

export default function ContactPage() {
return (
<> <PageHero
     eyebrow="Contact"
     title="Let's talk"
     description="Questions about sponsoring, exhibiting, partnering, media or attending? The Eweko Integrated Services team would be glad to hear from you."
   />


  <section className="section-space">
    <div className="container-eas grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <p className="text-xs font-medium text-[#558244]">
          Eweko Integrated Services Limited
        </p>

        <h2 className="mt-4 text-4xl display-heading text-[#102414] sm:text-5xl">
          Get in touch
        </h2>

        <p className="mt-6 text-base leading-8 text-[#5c665c]">
          Whether you want to sponsor the summit, show your work at the
          exhibition, come on board as a partner or take part in the
          programme, drop us a line.
        </p>

        <div className="mt-10 space-y-5">
          <div className="flex gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e8efe3] text-[#558244]">
              <MapPin size={19} />
            </div>

            <div>
              <p className="text-sm font-medium text-[#102414]">
                Venue
              </p>
              <p className="mt-1 text-sm leading-6 text-[#5c665c]">
                To be announced. We&apos;ll confirm where EAS 2027 is being held soon
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e8efe3] text-[#558244]">
              <Mail size={19} />
            </div>

            <div>
              <p className="text-sm font-medium text-[#102414]">
                Email
              </p>
              <p className="mt-1 text-sm text-[#5c665c]">
                summit@ewekoaggregate.com
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e8efe3] text-[#558244]">
              <MessageCircle size={19} />
            </div>

            <div>
              <p className="text-sm font-medium text-[#102414]">
                Enquiries
              </p>
              <p className="mt-1 text-sm text-[#5c665c]">
                Sponsorship, exhibition, partnership and media
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-3xl bg-[#102414] p-7 text-white sm:p-10">
        <p className="text-xs font-medium text-[#9cc58b]">
          Quick links
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {[
            ["Register your interest", "/register"],
            ["Sponsorship", "/sponsorship"],
            ["Exhibition", "/exhibition"],
            ["Agenda", "/agenda"],
          ].map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="group flex items-center justify-between rounded-xl border border-white/10 p-5 transition hover:bg-white/5"
            >
              <span className="text-sm font-medium">
                {label}
              </span>

              <ArrowUpRight
                size={17}
                className="text-white/40 transition group-hover:text-white"
              />
            </Link>
          ))}
        </div>

        <div className="mt-10 border-t border-white/10 pt-8">
          <p className="text-sm leading-7 text-white/50">
            EAS is open to everyone with a stake in food. Taking part or
            sponsoring doesn&apos;t mean we endorse any one company,
            technology, policy position or product.
          </p>
        </div>
      </div>
    </div>
  </section>
</>


);
}
