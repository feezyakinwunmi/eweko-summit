import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
}

export default function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="eweko-gradient relative overflow-hidden pb-20 pt-36 text-white md:pb-24 md:pt-44">
      <div className="container-eas relative">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-white/55 transition-colors hover:text-white"
        >
          <ArrowLeft size={16} strokeWidth={1.5} />
          Home
        </Link>

        <div className="max-w-4xl">
          <p className="mb-5 text-sm font-medium text-[#9cc58b]">{eyebrow}</p>

          <h1 className="display-heading text-balance text-5xl sm:text-6xl">
            {title}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-white/65 sm:text-lg sm:leading-8">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
