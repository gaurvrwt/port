import Image from "next/image";

export function Portrait({ src, alt }: { src: string; alt: string }) {
  return <figure className="portrait-frame group relative isolate aspect-[4/5] w-full max-w-[17rem] overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">
    <Image src={src} alt={alt} width={869} height={858} priority sizes="(max-width: 767px) 240px, 272px" className="h-full w-full object-cover object-center" />
    <span aria-hidden="true" className="portrait-tint pointer-events-none absolute inset-0 transition-opacity duration-300 group-hover:opacity-0 group-active:opacity-0" />
  </figure>;
}
