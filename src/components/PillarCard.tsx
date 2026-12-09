interface PillarCardProps {
  number: string;
  title: string;
  description: string;
}

export default function PillarCard({ number, title, description }: PillarCardProps) {
  return (
    <div className="h-full rounded-2xl border border-black/[0.08] bg-white p-6 sm:p-7">
      <span className="font-mono text-xs text-[#7b7266] tabular-nums">
        {number}
      </span>

      <h3 className="mt-6 text-lg font-medium leading-snug text-[#102414]">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-6 text-[#5c665c]">{description}</p>
    </div>
  );
}
