import Image from "next/image";
import { FiArrowLeft } from "react-icons/fi";
import { Button } from "@/app/components/ui/button";

export default function Hero() {
  return (
    <section>
      <div className="relative h-150 overflow-hidden">
        <Image
          src="/images/heroImage.jpg"
          alt="فضای داخلی مدرن با مبلمان چوبی"
          fill
          priority
          className="h-100 object-cover"
        />

        <div className="absolute inset-0 lg:bg-linear-to-l from-white/75 via-black/20 to-transparent" />

        <div className="relative bg-amber-100 lg:bg-transparent lg:opacity-100 opacity-50 z-10 p-5 top-5 lg:top-35 md:right-10 max-w-135">
          <h1 className="text-4xl text-gray-800 font-bold">
            انتخاب‌هایی ساده، ماندگار و هماهنگ با سبک زندگی شما...
          </h1>
          <p className="text-xl lg:text-2xl font-medium text-gray-900 mt-6 mb-4">
            فضایی برای زندگی، با انتخاب‌هایی ماندگار...
          </p>
          <Button
            size="lg"
            variant="link"
            className="text-gray-800 text-lg lg:text-xl -mr-8.75"
          >
            مشاهده محصولات
            <FiArrowLeft />
          </Button>
        </div>
      </div>
    </section>
  );
}
