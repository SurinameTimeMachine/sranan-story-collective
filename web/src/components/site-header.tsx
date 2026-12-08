import Image from 'next/image';
import Link from 'next/link';

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 bg-[#f5f1ea]">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-2 px-4 py-3 sm:px-12 lg:flex-row lg:items-center lg:gap-4">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 text-(--ssc-river-night) hover:text-(--ssc-kankantrie-root)"
        >
          <Image
            src="/ssc-logo.svg"
            alt=""
            width={24}
            height={26}
            aria-hidden="true"
            className="h-6 w-auto"
          />
          <span className="font-(family-name:--font-story) text-2xl leading-none tracking-[0.01em] sm:text-[1.75rem]">
            Sranan Story Collective
          </span>
        </Link>
      </div>
    </header>
  );
}
