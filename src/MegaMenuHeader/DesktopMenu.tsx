'use client'

import {type MutableRefObject, type RefObject} from "react";
import Link from "next/link";
import {Box, Container} from "@mui/material";
import {type Theme} from "@mui/material/styles";

import {MegaMenuItem} from "./types";
import {caretSx, navLinkSx, resetButtonSx} from "./styles";

export const toggleId = (item: MegaMenuItem) => `${item.id}-desktop-toggle`;
export const panelId = (item: MegaMenuItem) => `${item.id}-desktop-drawer`;

const FOCUSABLE = "a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex='-1'])";

/** The visible, focusable elements inside `root`, in document order. */
const focusables = (root: Element | null): HTMLElement[] =>
  root
    ? Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.getClientRects().length > 0)
    : [];

interface DesktopBarProps {
  logo: React.ReactNode;
  items: MegaMenuItem[];
  action?: React.ReactNode;
  ariaLabel: string;
  openId: string | null;
  onToggle: (id: string) => void;
  toggleRefs: MutableRefObject<Record<string, HTMLButtonElement | null>>;
}

/** The desktop bar: logo, centred top-level toggles, and the action at the right. */
export function DesktopBar({logo, items, action, ariaLabel, openId, onToggle, toggleRefs}: DesktopBarProps) {
  return (
    <Box
      component="nav"
      aria-label={ariaLabel}
      sx={{
        display: {xs: "none", lg: "flex"},
        alignItems: "center",
        justifyContent: "space-between",
        py: "1rem",
      }}
    >
      <Box sx={{display: "flex", flexShrink: 0}}>{logo}</Box>
      <Box component="ul" sx={{display: "flex", listStyle: "none", m: 0, p: 0, mx: "auto"}}>
        {items.map((item) => (
          <li key={item.id}>
            {item.groups?.length ? (
              <Box
                component="button"
                type="button"
                id={toggleId(item)}
                data-mega-menu-toggle=""
                aria-expanded={openId === item.id}
                aria-controls={panelId(item)}
                ref={(el: HTMLButtonElement | null) => {
                  toggleRefs.current[item.id] = el;
                }}
                onClick={() => onToggle(item.id)}
                onKeyDown={(e: React.KeyboardEvent) => {
                  // Tab from an open toggle moves into its drawer panel.
                  if (e.key !== "Tab" || e.shiftKey || openId !== item.id) return;
                  const first = focusables(document.getElementById(panelId(item)))[0];
                  if (!first) return;
                  e.preventDefault();
                  first.focus();
                }}
                sx={(theme: Theme) => ({
                  ...resetButtonSx,
                  ...navLinkSx(theme),
                  ...caretSx,
                  p: "0.5rem",
                  "&[aria-expanded='true']": {color: theme.palette.primary.main, fontWeight: 700},
                })}
              >
                {item.label}{" "}
              </Box>
            ) : (
              <Box
                component={Link}
                href={item.href ?? "#"}
                sx={(theme: Theme) => ({...navLinkSx(theme), p: "0.5rem"})}
              >
                {item.label}
              </Box>
            )}
          </li>
        ))}
      </Box>
      {action && <Box sx={{display: "flex", flexShrink: 0}}>{action}</Box>}
    </Box>
  );
}

interface DrawerProps {
  items: MegaMenuItem[];
  openId: string | null;
  onClose: () => void;
  drawerRef: RefObject<HTMLDivElement | null>;
}

/**
 * The full-width panel under the bar. Each top-level item has its own
 * centred row of link columns followed by its feature content; only the
 * open item's row is shown.
 */
export function Drawer({items, openId, onClose, drawerRef}: DrawerProps) {
  return (
    <Box
      id="header-drawer"
      ref={drawerRef}
      hidden={!openId}
      onClick={(e: React.MouseEvent) => {
        if ((e.target as Element).closest("a")) onClose();
      }}
      sx={(theme: Theme) => ({
        display: {xs: "none", lg: "block"},
        "&[hidden]": {display: "none"},
        position: "absolute",
        top: "100%",
        left: 0,
        width: "100%",
        bgcolor: "grey.200",
        boxShadow: `0 3px 4px ${theme.palette.grey[600]}`,
        zIndex: theme.zIndex.appBar,
      })}
    >
      <Container maxWidth="xl">
        {items.filter((item) => item.groups?.length).map((item) => (
          <Box
            key={item.id}
            id={panelId(item)}
            role="region"
            aria-labelledby={toggleId(item)}
            hidden={openId !== item.id}
            onKeyDown={(e: React.KeyboardEvent) => {
              // Tab past the panel's last link continues after its toggle;
              // Shift+Tab from the first link returns to the toggle.
              if (e.key !== "Tab") return;
              const inPanel = focusables(e.currentTarget);
              const toggle = document.getElementById(toggleId(item));
              if (!toggle) return;
              if (e.shiftKey && e.target === inPanel[0]) {
                e.preventDefault();
                toggle.focus();
              } else if (!e.shiftKey && e.target === inPanel[inPanel.length - 1]) {
                const inNav = focusables(toggle.closest("nav"));
                const next = inNav[inNav.indexOf(toggle) + 1];
                if (!next) return;
                e.preventDefault();
                next.focus();
              }
            }}
            sx={{
              "--mega-menu-gutter": item.gutter ?? "1.5rem",
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              py: "1.5rem",
              mx: "calc(var(--mega-menu-gutter) / -2)",
              "&[hidden]": {display: "none"},
            }}
          >
            {item.groups!.filter((group) => !group.mobileOnly).map((group) => (
              <DrawerGroup key={group.label} itemId={item.id} group={group} />
            ))}
            {item.feature}
          </Box>
        ))}
      </Container>
    </Box>
  );
}

const DrawerGroup = ({itemId, group}: {itemId: string; group: NonNullable<MegaMenuItem["groups"]>[number]}) => {
  const headingId = `${itemId}-${group.label.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}-heading`;
  return (
    <Box sx={{flex: "0 0 auto", px: "calc(var(--mega-menu-gutter) / 2)", my: "0.5rem"}}>
      <Box id={headingId} sx={{p: "1px", fontWeight: 700, lineHeight: 1.5, color: "text.primary"}}>
        {group.href && !group.links?.length ? <Box component={Link} href={group.href} sx={drawerLinkSx}>{group.label}</Box> : group.label}
      </Box>
      {!!group.links?.length && (
        <Box component="ul" aria-labelledby={headingId} sx={{listStyle: "none", m: 0, p: 0}}>
          {group.links.map((link) => (
            <Box component="li" key={link.href + link.label} sx={{p: "1px", lineHeight: 1.5}}>
              <Box component={Link} href={link.href} sx={drawerLinkSx}>
                {link.label}
              </Box>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
};

const drawerLinkSx = (theme: Theme) => ({
  color: theme.palette.primary.main,
  textDecoration: "none",
  transition: "color .1s linear",
  "&:hover": {color: theme.palette.secondary.main, textDecoration: "underline"},
});
