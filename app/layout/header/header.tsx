import Link from "next/link";
import ActionHeader from "./actions";
import { Hamburger, HamburgerIcon, Menu } from "lucide-react";

export default function Header() {
  const navItems = [
    { title: "خانه", href: "/" },
    { title: "مبلمان", href: "/furniture" },
    { title: "اکسسوری", href: "/accessories" },
    { title: "درباره ما", href: "/about" },
  ];

  return (
    <header>
      <div className="grid h-20 grid-cols-3 items-center bg-primary px-6 lg:px-12 xl:px-16">
        <div className="hidden lg:block header-nav">
          <nav>
            <ul className="flex gap-5">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>
                    <p className="text-muted text-lg cursor-pointer">
                      {item.title}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex lg:hidden justify-start items-center">
          <Menu className="text-primary-foreground cursor-pointer" size={24} />
        </div>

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
