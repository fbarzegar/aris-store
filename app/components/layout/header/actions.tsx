"use client";

import { Search, ShoppingBag, User } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/app/components/ui/tooltip";
import { Button } from "../../ui/button";

export default function ActionHeader() {
  const iconList = [
    {
      id: 1,
      label: "جستجو",
      icon: <Search className="text-primary size-4 lg:size-5.5" />,
      onClick: () => {},
    },
    {
      id: 2,
      label: "سبد خرید",
      icon: <ShoppingBag className="text-primary size-4 lg:size-5.5" />,
      onClick: () => {},
    },
    {
      id: 3,
      label: "پروفایل",
      icon: <User className="text-primary size-4 lg:size-5.5" />,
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
                <Button
                  size="icon"
                  className="bg-transparent hover:bg-muted mx-1"
                  onClick={icon.onClick}
                >
                  {icon?.icon}
                </Button>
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
