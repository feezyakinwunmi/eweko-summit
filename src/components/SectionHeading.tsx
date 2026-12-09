interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
}: SectionHeadingProps) {
  const onDark = tone === "dark";

  return (
    <div
      className={
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"
      }
    >
      {eyebrow && (
        <p
          className={`mb-4 text-sm font-medium ${
            onDark ? "text-[#9cc58b]" : "text-[#4a7339]"
          }`}
        >
          {eyebrow}
        </p>
      )}

      <h2
        className={`display-heading text-balance text-4xl sm:text-5xl ${
          onDark ? "text-white" : "text-[#102414]"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-5 text-base leading-7 sm:text-lg sm:leading-8 ${
            onDark ? "text-white/60" : "text-[#5c665c]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
