import Image from "next/image";
import Link from "next/link";
import { FaHome } from "react-icons/fa";
import { FaAngleLeft } from "react-icons/fa6";

export default function FurnitureIntro() {
  return (
    <section className="w-full px-3 py-6 lg:px-15">
      <nav className="mb-5 text-sm text-muted-foreground">
        <ol className="flex items-center gap-2">
          <li className="flex items-center">
            <FaHome />
            <Link
              href="/"
              className="mr-2 transition-colors hover:text-primary"
            >
              خانه
            </Link>
          </li>

          <li>
            <FaAngleLeft />
          </li>

          <li className="font-medium text-foreground">مبلمان</li>
        </ol>
      </nav>

      <div className="relative min-h-70 overflow-hidden rounded-2xl md:min-h-80 lg:min-h-87.5">
        <Image
          src="/images/furniture/furnitureHero.png"
          alt="مجموعه مبلمان چوب شأن"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-linear-to-l from-[#e8ddce] via-[#e8ddce]/30 to-transparent" />

        <div className="absolute inset-y-0 right-0 flex w-full flex-col justify-center px-6 md:w-[43%] lg:px-10">
          <h1 className="text-3xl font-bold text-foreground lg:text-4xl">
            مبلمان
          </h1>

          <p className="hidden md:block mt-4 max-w-90 text-sm font-medium leading-8 text-foreground/80 lg:text-base">
            انتخابی از مبلمان‌های زیبا و ماندگار برای ساختن فضایی گرم و دلنشین.
          </p>

          <span className="mt-6 h-1 w-25 rounded-full bg-primary" />
        </div>
      </div>
    </section>
  );
}
