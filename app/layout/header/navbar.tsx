"use client";
import { useState } from "react";
import { Menu } from "lucide-react";
import Link from "next/link";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/app/components/ui/sheet";

export default function HeaderNavigation() {
  const [open, setOPen] = useState(false);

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
          <SheetTrigger asChild>
            <button
              type="button"
              onClick={() => setOPen(true)}
              aria-label="باز کردن منو"
            >
              <Menu
                className="text-primary-foreground cursor-pointer"
                size={24}
              />
            </button>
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
    </div>
  );
}
