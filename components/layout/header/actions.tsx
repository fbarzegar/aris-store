"use client";

import { IoMdSearch } from "react-icons/io";
import { FiShoppingBag } from "react-icons/fi";
import { FaRegCircleUser } from "react-icons/fa6";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";

export default function ActionHeader() {
  const iconList = [
    {
      id: 1,
      label: "جستجو",
      icon: <IoMdSearch className="text-primary size-4 lg:size-5.5" />,
      onClick: () => {},
    },
    {
      id: 2,
      label: "سبد خرید",
      icon: <FiShoppingBag className="text-primary size-4 lg:size-5.5" />,
      onClick: () => {},
    },
    {
      id: 3,
      label: "پروفایل",
      icon: <FaRegCircleUser className="text-primary size-4 lg:size-5.5" />,
      onClick: () => {},
    },
  ];

  return (
    <div className="dir-rtl flex justify-end">
      {iconList?.map((icon) => {
        return (
          <TooltipProvider key={icon.id}>
            <Tooltip>
              <TooltipTrigger>
                <Button
                  size="icon"
                  variant="ghost"
                  className="mx-1"
                  aria-label={icon.label}
                  onClick={icon.onClick}
                >
                  {icon.icon}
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
