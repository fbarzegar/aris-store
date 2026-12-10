// import Image from "next/image";
import Link from "next/link";
import { FaInstagram, FaTelegram } from "react-icons/fa";
import { FiClock, FiMail, FiMapPin, FiPhone } from "react-icons/fi";

export default function Footer() {
  const footerLinks = [
    {
      title: "دسترسی سریع",
      links: [
        { title: "صفحه اصلی", href: "/" },
        { title: "مبلمان", href: "/furniture" },
        { title: "اکسسوری", href: "/accessories" },
        { title: "مقالات", href: "/journal" },
        { title: "درباره ما", href: "/about" },
      ],
    },
    {
      title: "راهنمای مشتریان",
      links: [
        { title: "نحوه ثبت سفارش", href: "/guide/order" },
        { title: "روش‌های ارسال", href: "/guide/shipping" },
        { title: "شرایط بازگشت کالا", href: "/guide/returns" },
        { title: "سؤالات متداول", href: "/faq" },
      ],
    },
  ];

  const contactInfo = [
    {
      icon: FiMapPin,
      text: "آدرس فروشگاه یا دفتر شما",
    },
    {
      icon: FiPhone,
      text: "۰۹۱۲۱۲۳۴۵۶۷",
      href: "tel:09121234567",
    },
    {
      icon: FiMail,
      text: "info@example.com",
      href: "mailto:info@example.com",
    },
    {
      icon: FiClock,
      text: "شنبه تا پنجشنبه، ساعت ۹ تا ۲۱",
    },
  ];

  return (
    <footer className="bg-[#777B50] text-[#F4EFE7]">
      <div className="max-w-10xl p-5 lg:p-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1.5fr_1.5fr_1.5fr]">
          <div className="md:col-span-1">
            <h3 className="text-2xl font-bold text-[#F4EFE7]">چوب شأن</h3>

            <p className="mt-2 text-lg font-bold leading-8 text-[#F4EFE7]/80">
              مبلمانی در شأن خانه‌ی شما
            </p>

            <p className="text-sm mt-10 mb-5">
              ما را در شبکه‌های اجتماعی دنبال کنید.
            </p>
            <div className="flex gap-5">
              <FaInstagram size={20} className="cursor-pointer" />
              <FaTelegram size={20} className="cursor-pointer" />
            </div>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="mb-5 text-base font-bold">{group.title}</h3>

              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#F4EFE7]/80 transition-colors hover:text-[#D8C8B5]"
                    >
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <ul className="space-y-4">
            {contactInfo.map((item, index) => {
              const Icon = item.icon;

              return (
                <li key={index} className="flex items-start gap-3">
                  <Icon size={19} className="mt-1 shrink-0" />

                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-sm leading-7 text-[#F4EFE7]/80 transition-colors hover:text-[#D8C8B5]"
                    >
                      {item.text}
                    </a>
                  ) : (
                    <span className="text-sm leading-7 text-[#F4EFE7]/80">
                      {item.text}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="my-5 border-t border-border" />
      <p className="text-center text-sm mb-5">
        © تمامی حقوق محفوظ و متعلق به چوب شأن می‌باشد.
      </p>
    </footer>
  );
}
