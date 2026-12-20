import type { Component } from 'vue';

export interface SocialLink {
    label: string;
    href: string;
    icon?: Component;
    image?: string;
    colour?: string;
}

export interface HeaderLink {
    label: string;
    href: string;
    description?: string;
    icon?: Component;
    muted?: boolean;
    highlight?: boolean;
    current?: boolean;
    hoverColour?: string;
}

export interface HeroEntry extends HeaderLink {
    id: string;
    actionLabel?: string;
    currentLabel?: string;
}

export interface HeaderLabels {
    navigation?: string;
    socials?: string;
    colorToggle?: string;
    openNavigation?: string;
    closeNavigation?: string;
    closeProjects?: string;
    projects?: string;
    projectLinks?: string;
    currentProject?: string;
}

export interface HeaderItem {
    id: string;
    label: string;
    href?: string;
    active?: boolean;
    kind?: 'links' | 'columns' | 'hero';
    items?: HeaderLink[];
    columns?: HeaderLink[][];
    projects?: HeroEntry[];
    footerLinks?: HeaderLink[];
}

export interface HeaderSelector {
    label: string;
    mark?: string;
    items: HeroEntry[];
    footerLinks?: HeaderLink[];
}
