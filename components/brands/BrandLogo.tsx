import Image from "next/image";
import type { ClimateBrand } from "@/config/brands";

type BrandLogoProps = {
  brand: Pick<ClimateBrand, "name" | "logo">;
  className?: string;
  priority?: boolean;
};

export function BrandLogo({ brand, className = "h-12 w-40", priority = false }: BrandLogoProps) {
  return (
    <span className={`relative block ${className}`}>
      <Image
        src={brand.logo}
        alt={`Логотип ${brand.name}`}
        fill
        sizes="(max-width: 640px) 140px, 180px"
        className="object-contain"
        priority={priority}
        unoptimized
      />
    </span>
  );
}
