"use client";

import { IoMdSearch } from "react-icons/io";
import { FiShoppingBag } from "react-icons/fi";
import { FaRegCircleUser } from "react-icons/fa6";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/app/components/ui/tooltip";
import { Button } from "@/app/components/ui/button";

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
