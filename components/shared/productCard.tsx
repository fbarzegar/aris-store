import Image from "next/image";
import { FaRegHeart } from "react-icons/fa6";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

type ProductCardProps = {
  title: string;
  image: string;
  price: number | string;
  oldPrice?: number | string;
};

export default function ProductCard({
  title,
  image,
  price,
  oldPrice,
}: ProductCardProps) {
  return (
    <article className="overflow-hidden rounded-xl bg-white shadow-sm transition hover:shadow-md">
      <div className="relative aspect-4/3 overflow-hidden bg-[#f4efe7]">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger className="absolute left-3 top-3">
              <button
                type="button"
                aria-label="افزودن به علاقه‌مندی‌ها"
                className=" flex size-9 items-center justify-center rounded-full bg-white/90 text-[#493c31] shadow-sm transition hover:bg-[#777b50] hover:text-white cursor-pointer"
              >
                <FaRegHeart size={18} strokeWidth={1.6} />
              </button>
            </TooltipTrigger>

            <TooltipContent className="bg-white text-primary">
              <p>افزودن به علاقه‌مندی‌ها</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
      <div className="space-y-3 p-4">
        <h3 className="font-medium text-[#493c31]">{title}</h3>

        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-1">
            {oldPrice && (
              <span className="text-sm text-[#8b735e] line-through">
                {oldPrice.toLocaleString("fa-IR")} تومان
              </span>
            )}

            <span className="font-semibold text-[#493c31]">
              {price.toLocaleString("fa-IR")} تومان
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
