import Image from "next/image";

type EmptyStateProps = {
  title: string;
  description: string;
  image?: string;
};

export default function EmptyState({
  title,
  description,
  image = "/images/noResult.png",
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-4 text-center">
      {image && (
        <Image
          src={image}
          alt="موردی پیدا نشد"
          className="object-contain"
          width={400}
          height={200}
        />
      )}
      <h3 className="mb-2 text-lg font-semibold text-[#493c31]">{title}</h3>

      <p className="max-w-sm text-sm leading-7 text-[#8b735e]">{description}</p>
    </div>
  );
}
