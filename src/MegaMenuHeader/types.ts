import type {ReactNode} from "react";

/** One link in a menu group. */
export interface MegaMenuLink {
  label: string;
  href: string;
}

/**
 * A titled group of links: a column in the desktop drawer, a nested
 * dropdown in the mobile menu. A group with `href` and no `links` is a
 * single link.
 */
export interface MegaMenuGroup {
  label: string;
  links?: MegaMenuLink[];
  href?: string;
  /** Shown in the mobile menu only; the desktop drawer leaves it out. */
  mobileOnly?: boolean;
}

/** A top-level menu entry. */
export interface MegaMenuItem {
  /** Unique, URL-safe; used for element ids. */
  id: string;
  label: string;
  /** The entry is a plain link when it has `href` and no `groups`. */
  href?: string;
  groups?: MegaMenuGroup[];
  /**
   * Extra content placed after the group columns in the desktop drawer,
   * inside the same centred, wrapping row. Wrap each part in
   * `MegaMenuColumn` to give it a width and the row's gutter.
   */
  feature?: ReactNode;
  /** Horizontal gap between the drawer's columns. Default `1.5rem`. */
  gutter?: string;
}

export interface MegaMenuHeaderProps {
  /** The site logo, usually an image wrapped in a link to the home page. */
  logo: ReactNode;
  items: MegaMenuItem[];
  /** Placed at the right end of the desktop bar, e.g. a Contact button. */
  action?: ReactNode;
  /** Rendered above the header, below the skip link. */
  announcement?: ReactNode;
  /** The visually hidden link that jumps past the header; `null` leaves it out. */
  skipLink?: {href: string; label: string} | null;
  /** Accessible name of the navigation landmark. Default "Main". */
  ariaLabel?: string;
}
