"use client";

export function studySrc(file: string) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return `${base}/illustrations/${file}`;
}

export function StudyArt({
  file,
  alt,
  kicker,
  title,
  caption,
  chips,
}: {
  file: string;
  alt: string;
  kicker?: string;
  title?: string;
  caption?: string;
  chips?: { label: string; body?: string }[];
}) {
  return (
    <figure className="my-6 overflow-hidden rounded-[28px] bg-[#0b1c24] ring-1 ring-white/10">
      <img src={studySrc(file)} alt={alt} className="aspect-video w-full object-cover" />
      {kicker || title || caption || chips?.length ? (
        <figcaption className="space-y-3 bg-[#0b1c24] px-5 py-4 text-white sm:px-6">
          {kicker ? <p className="text-xs font-semibold tracking-[0.18em] text-teal-200/90">{kicker}</p> : null}
          {title ? <p className="text-lg font-bold leading-snug whitespace-pre-line">{title}</p> : null}
          {caption ? <p className="max-w-3xl text-sm leading-7 text-white/75">{caption}</p> : null}
          {chips?.length ? (
            <div className={`grid gap-2 ${chips.length > 3 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3"}`}>
              {chips.map((chip) => (
                <div key={chip.label} className="rounded-2xl bg-white/10 px-3 py-2 ring-1 ring-white/10">
                  <p className="text-sm font-bold">{chip.label}</p>
                  {chip.body ? <p className="mt-1 text-xs leading-5 text-white/70">{chip.body}</p> : null}
                </div>
              ))}
            </div>
          ) : null}
        </figcaption>
      ) : null}
    </figure>
  );
}
