import Link from "next/link";
import ActionHeader from "./actions";
import HeaderNavigation from "./navbar";

export default function Header() {
  return (
    <header>
      <div className="grid h-20 grid-cols-3 items-center bg-primary px-6 lg:px-12 xl:px-16">
        <HeaderNavigation />

        <div className="header-logo text-center">
          <Link href="/">
            <p className="text-muted text-lg lg:text-2xl underline cursor-pointer">
              چوب شأن
            </p>
          </Link>
          <span className="hidden md:block font-bold decoration-underline text-white">
            مبلمانی در شأن خانه شما
          </span>
        </div>

        <ActionHeader />
      </div>
    </header>
  );
}
