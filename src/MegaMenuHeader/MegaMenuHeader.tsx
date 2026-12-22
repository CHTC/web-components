'use client'

import {useCallback, useEffect, useRef, useState} from "react";
import {Box, Container} from "@mui/material";
import {type Theme} from "@mui/material/styles";

import {MegaMenuHeaderProps} from "./types";
import {DesktopBar, Drawer} from "./DesktopMenu";
import {MobileBar} from "./MobileMenu";

const DEFAULT_SKIP_LINK = {href: "#main", label: "Skip to main content."};

/**
 * A site header with a mega-menu.
 *
 * From the theme's `lg` breakpoint up: logo, centred top-level toggles and
 * an action on the right. Clicking a toggle (or Enter/Space on it) opens a
 * full-width drawer under the header with the item's groups as titled link
 * columns, followed by its `feature` content. The drawer overlays the page
 * and closes on a second click, a click outside it, a scroll, Escape (focus
 * returns to the toggle), focus leaving the header, or following one of its
 * links. Opening one item closes the others.
 *
 * Below `lg`: logo and a toggler that expands the menu inline; each item
 * opens a dropdown of its groups, and each group opens its links.
 *
 * Colours come from the theme: `primary` for labels and links, `secondary`
 * for link hover, `grey.200` for the drawer, `background.paper` for the bar.
 */
export default function MegaMenuHeader({
  logo,
  items,
  action,
  announcement,
  skipLink = DEFAULT_SKIP_LINK,
  ariaLabel = "Main",
}: MegaMenuHeaderProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const toggleRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const close = useCallback(() => setOpenId(null), []);
  const toggle = useCallback((id: string) => setOpenId((current) => (current === id ? null : id)), []);

  useEffect(() => {
    if (!openId) return;

    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (!target) return;
      if (drawerRef.current?.contains(target)) return;
      if (target.closest?.("[data-mega-menu-toggle]")) return;
      close();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      toggleRefs.current[openId]?.focus();
      close();
    };

    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", close, {passive: true});
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", close);
    };
  }, [openId, close]);

  return (
    <>
      {skipLink && (
        <Box
          component="a"
          href={skipLink.href}
          sx={(theme: Theme) => ({
            position: "absolute",
            top: 0,
            left: "50%",
            zIndex: theme.zIndex.tooltip,
            height: 60,
            p: "8px",
            bgcolor: "grey.100",
            color: "primary.main",
            textDecoration: "underline",
            transform: "translateY(-100%)",
            transition: "transform 0.3s",
            "&:focus": {transform: "translateY(0%)"},
          })}
        >
          {skipLink.label}
        </Box>
      )}
      {announcement}
      <Box
        component="header"
        ref={headerRef}
        onBlur={(e: React.FocusEvent) => {
          const next = e.relatedTarget as Node | null;
          if (next && !headerRef.current?.contains(next)) close();
        }}
        sx={{position: "relative", bgcolor: "background.paper"}}
      >
        <Container maxWidth="xl">
          <MobileBar logo={logo} items={items} ariaLabel={ariaLabel} />
          <DesktopBar
            logo={logo}
            items={items}
            action={action}
            ariaLabel={ariaLabel}
            openId={openId}
            onToggle={toggle}
            toggleRefs={toggleRefs}
          />
        </Container>
        <Drawer items={items} openId={openId} onClose={close} drawerRef={drawerRef} />
      </Box>
    </>
  );
}
