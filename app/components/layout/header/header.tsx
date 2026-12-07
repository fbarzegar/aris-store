import Link from "next/link";
import ActionHeader from "./actions";
import HeaderNavigation from "./navigation";
import Image from "next/image";

export default function Header() {
  return (
    <header>
      <div className="grid h-15 grid-cols-3 items-center px-6 lg:px-12 xl:px-16">
        <HeaderNavigation />

        <div className="header-logo text-center">
          {/* <Image
            src="/images/logo.webp"
            alt="لوگوی چوب شأن"
            width={40}
            height={40}
            priority
            className="w-8 h-8 object-contain"
          /> */}

          <Link href="/">
            <p className="text-muted text-lg lg:text-2xl underline cursor-pointer">
              چوب شأن
            </p>
          </Link>
          {/* <span className="hidden md:block font-bold decoration-underline text-white">
            مبلمانی در شأن خانه شما
          </span> */}
        </div>

        <ActionHeader />
      </div>
    </header>
  );
}
