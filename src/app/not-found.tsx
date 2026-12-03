import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="mx-auto max-w-[720px] px-5 pb-28 pt-36 text-center sm:px-10">
      <p className="text-[12px] font-medium uppercase tracking-[2.4px] text-[#795448]">
        404 · PAGE NOT FOUND
      </p>
      <h1 className="mt-3 font-gayathri text-[42px] leading-tight text-[#25211F] sm:text-[52px]">
        This drape could not be found
      </h1>
      <p className="mt-3 text-[15px] leading-relaxed text-[#81766D]">
        The page you are looking for may have moved or is no longer available.
        Explore our handwoven saree collections below.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link href="/shop">
          <Button variant="primary" size="lg">
            Explore Sarees
          </Button>
        </Link>
        <Link href="/">
          <Button variant="outline" size="lg">
            Return Home
          </Button>
        </Link>
      </div>
    </section>
  );
}
