"use client";

import { Search, ShoppingBag, User } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../../components/ui/tooltip";

export default function ActionHeader() {
  const iconList = [
    {
      id: 1,
      label: "جستجو",
      icon: <Search className="text-primary-foreground size-4 lg:size-5.5" />,
      onClick: () => {},
    },
    {
      id: 2,
      label: "سبد خرید",
      icon: (
        <ShoppingBag className="mx-6 text-primary-foreground size-4 lg:size-5.5" />
      ),
      onClick: () => {},
    },
    {
      id: 3,
      label: "پروفایل",
      icon: <User className="text-primary-foreground size-4 lg:size-5.5" />,
      onClick: () => {},
    },
  ];

  return (
    <div className="dir-rtl flex justify-end">
      {iconList?.map((icon) => {
        return (
          <TooltipProvider key={icon.id}>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  className="cursor-pointer"
                  onClick={icon.onClick}
                >
                  {icon?.icon}
                </button>
              </TooltipTrigger>

              <TooltipContent className="bg-white text-primary">
                <p>{icon?.label || ""}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        );
      })}
    </div>
  );
}
