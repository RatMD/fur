import type { BrandNamePart } from '../logo-link/types';

export interface FooterLink {
    label: string;
    href: string;
}
export interface FooterGroup {
    title: string;
    items: FooterLink[];
}
export interface FooterBrand {
    label: string;
    href: string;
    logo: string;
    description?: string;
    labelParts?: BrandNamePart[];
    logoColour?: string;
    logoHoverColour?: string;
    textHoverColour?: string;
}
export interface FooterSponsor extends FooterBrand {
    eyebrow?: string;
    hoverColour?: string;
}
