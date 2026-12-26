"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { BiMenuAltRight } from "react-icons/bi";
import { Button } from "@/components/ui/button";

export default function HeaderNavigation() {
  return (
    <Suspense fallback={<NavigationFallback />}>
      <NavigationContent />
    </Suspense>
  );
}

function NavigationFallback() {
  return <div />;
}

function NavigationContent() {
  const [open, setOPen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  const navItems = [
    { title: "خانه", href: "/" },
    { title: "مبلمان", href: "/furniture" },
    { title: "اکسسوری", href: "/accessories" },
    { title: "درباره ما", href: "/about" },
  ];

  return (
    <div>
      <div className="flex lg:hidden">
        <Sheet>
          <SheetTrigger>
            <Button type="button" aria-label="باز کردن منو">
              <BiMenuAltRight size={24} />
            </Button>
          </SheetTrigger>

          {open && (
            <SheetContent side="right">
              <SheetTitle className="mb-3">منوی اصلی</SheetTitle>
              <div className="border-t border-t-primary" />

              <ul className="gap-5 mt-3">
                {navItems.map((item) => (
                  <li key={item.href} className="hover:bg-border p-2">
                    <Link href={item.href}>
                      <p className="cursor-pointer">{item.title}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </SheetContent>
          )}
        </Sheet>
      </div>

      <div className="hidden lg:block header-nav">
        <nav>
          <ul className="flex gap-10">
            {navItems.map((item) => (
              <li
                key={item.href}
                className={`${
                  isActive(item.href) ? "border-b-2 border-primary" : ""
                }`}
              >
                <Link href={item.href}>
                  <p className="text-primary text-md cursor-pointer font-medium">
                    {item.title}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
