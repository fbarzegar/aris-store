import Link from "next/link";
import Image from "next/image";
import ActionHeader from "./actions";
import HeaderNavigation from "./navigation";

export default function Header() {
  return (
    <header>
      <div className="grid h-20 grid-cols-3 items-center px-6 lg:px-12 xl:px-16 bg-gray-50">
        <HeaderNavigation />

        <div className="header-logo text-center">
          <Link href="/">
            <Image
              src="/images/Logo.png"
              alt="لوگوی چوب شأن"
              width={900}
              height={20}
              priority
              className="h-15 object-contain cursor-pointer"
            />
          </Link>
        </div>

        <ActionHeader />
      </div>
    </header>
  );
}
