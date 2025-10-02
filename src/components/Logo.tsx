
import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
}

const Logo = ({ className }: LogoProps) => (
  <Image
    src="/images/SHREEVATSA AYUR WELLNESS LOGO.png"
    alt="Shreevatsa Ayur Wellness Logo"
    width={120}   // 3x bigger (default was ~40px)
    height={120}
    className={cn("w-28 h-28 object-contain", className)}
    priority
  />
);

export default Logo;
