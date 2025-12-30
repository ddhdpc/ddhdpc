import { LucideIcon } from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  target?: string;
}

export interface Feature {
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface MenuItem {
  name: string;
  description: string;
  price: string;
  image: string;
  tag?: string;
}

export interface ContactInfo {
  icon: LucideIcon;
  text: string;
  href?: string;
}