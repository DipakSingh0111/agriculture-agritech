import React from "react";
import {
  LuLeaf,
  LuSprout,
  LuTractor,
  LuDroplet,
  LuShieldCheck,
  LuCpu,
  LuArrowRight,
  LuSearch,
  LuCalendar,
  LuTrendingUp,
  LuUsers,
  LuMail,
  LuPhone,
  LuMapPin,
  LuMenu,
  LuX,
  LuChevronDown,
  LuChevronLeft,
  LuChevronRight,
  LuCircleCheck,
  LuGlobe,
  LuHouse,
  LuLayers,
  LuLinkedin,
  LuInstagram,
  LuYoutube,
  LuStar,
} from "react-icons/lu";

interface IconProps {
  className?: string;
}

export function LeafIcon({ className = "w-5 h-5" }: IconProps) {
  return <LuLeaf className={className} />;
}

export function SproutIcon({ className = "w-5 h-5" }: IconProps) {
  return <LuSprout className={className} />;
}

export function TractorIcon({ className = "w-5 h-5" }: IconProps) {
  return <LuTractor className={className} />;
}

export function DropletIcon({ className = "w-5 h-5" }: IconProps) {
  return <LuDroplet className={className} />;
}

export function ShieldCheckIcon({ className = "w-5 h-5" }: IconProps) {
  return <LuShieldCheck className={className} />;
}

export function CpuIcon({ className = "w-5 h-5" }: IconProps) {
  return <LuCpu className={className} />;
}

export function ArrowRightIcon({ className = "w-4 h-4" }: IconProps) {
  return <LuArrowRight className={className} />;
}

export function SearchIcon({ className = "w-5 h-5" }: IconProps) {
  return <LuSearch className={className} />;
}

export function CalendarIcon({ className = "w-5 h-5" }: IconProps) {
  return <LuCalendar className={className} />;
}

export function TrendingUpIcon({ className = "w-5 h-5" }: IconProps) {
  return <LuTrendingUp className={className} />;
}

export function UsersIcon({ className = "w-5 h-5" }: IconProps) {
  return <LuUsers className={className} />;
}

export function MailIcon({ className = "w-4 h-4" }: IconProps) {
  return <LuMail className={className} />;
}

export function PhoneIcon({ className = "w-4 h-4" }: IconProps) {
  return <LuPhone className={className} />;
}

export function MapPinIcon({ className = "w-4 h-4" }: IconProps) {
  return <LuMapPin className={className} />;
}

export function MenuIcon({ className = "w-6 h-6" }: IconProps) {
  return <LuMenu className={className} />;
}

export function XIcon({ className = "w-6 h-6" }: IconProps) {
  return <LuX className={className} />;
}

export function ChevronDownIcon({ className = "w-4 h-4" }: IconProps) {
  return <LuChevronDown className={className} />;
}

export function ChevronLeftIcon({ className = "w-5 h-5" }: IconProps) {
  return <LuChevronLeft className={className} />;
}

export function ChevronRightIcon({ className = "w-5 h-5" }: IconProps) {
  return <LuChevronRight className={className} />;
}

export function CheckCircleIcon({ className = "w-5 h-5" }: IconProps) {
  return <LuCircleCheck className={className} />;
}

export function GlobeIcon({ className = "w-5 h-5" }: IconProps) {
  return <LuGlobe className={className} />;
}

export function HomeIcon({ className = "w-4 h-4" }: IconProps) {
  return <LuHouse className={className} />;
}

export function LayersIcon({ className = "w-5 h-5" }: IconProps) {
  return <LuLayers className={className} />;
}

export function StarIcon({ className = "w-4 h-4" }: IconProps) {
  return <LuStar className={className} />;
}

export function LinkedinIcon({ className = "w-4 h-4" }: IconProps) {
  return <LuLinkedin className={className} />;
}

export function InstagramIcon({ className = "w-4 h-4" }: IconProps) {
  return <LuInstagram className={className} />;
}

export function YoutubeIcon({ className = "w-4 h-4" }: IconProps) {
  return <LuYoutube className={className} />;
}
