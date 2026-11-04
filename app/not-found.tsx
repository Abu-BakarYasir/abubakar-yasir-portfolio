import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="relative isolate grid min-h-[calc(100svh-60px)] place-items-center overflow-hidden px-6 py-16">
      <div aria-hidden className="reeds-ground absolute inset-0 -z-10">
        <div className="reeds-glow absolute top-0 left-[22%] h-full w-[56%]" />
        <div className="reeds-ribs absolute inset-0" />
        <div className="absolute inset-0 bg-navy/44" />
      </div>
      <div className="max-w-xl text-center">
        <p className="text-sm leading-5 font-medium">404</p>
        <h1 className="mt-3 text-[44px] leading-[46px] font-normal tracking-[-0.045em] lg:text-[64px] lg:leading-[1.02]">
          Nothing here.
        </h1>
        <p className="mx-auto mt-4 max-w-sm leading-6">
          That link doesn&apos;t go anywhere. It may have moved, or it may never have existed.
        </p>
        <Link
          href="/"
          className="group mt-6 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-coral px-5 text-[15px] font-medium text-navy no-underline transition-[background-color,transform] duration-200 ease-(--ease-soft) hover:bg-coral-bright active:scale-[0.98]"
        >
          <ArrowLeft
            aria-hidden
            className="h-4 w-4 transition-transform duration-200 ease-(--ease-soft) group-hover:-translate-x-0.5"
            strokeWidth={2}
          />
          Back home
        </Link>
      </div>
    </main>
  );
}
