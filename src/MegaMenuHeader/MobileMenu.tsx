'use client'

import {useState} from "react";
import Link from "next/link";
import {Box, Collapse} from "@mui/material";
import {alpha, darken, type Theme} from "@mui/material/styles";

import {MegaMenuGroup, MegaMenuItem} from "./types";
import {caretSx, navLinkSx, resetButtonSx} from "./styles";

const MENU_ID = "mobile-navbar";

const dropdownMenuSx = (theme: Theme) => ({
  position: "static",
  listStyle: "none",
  m: 0,
  mt: "0.125rem",
  py: "0.5rem",
  px: 0,
  minWidth: "10rem",
  fontSize: "1rem",
  color: theme.palette.text.primary,
  textAlign: "left",
  bgcolor: theme.palette.background.paper,
  backgroundClip: "padding-box",
  border: `1px solid ${alpha(theme.palette.common.black, 0.15)}`,
  borderRadius: "0.25rem",
});

const dropdownItemSx = (theme: Theme) => ({
  ...resetButtonSx,
  display: "block",
  width: "100%",
  p: "0.25rem 1rem",
  fontWeight: 400,
  lineHeight: 1.5,
  color: theme.palette.text.primary,
  whiteSpace: "nowrap",
  textDecoration: "none",
  bgcolor: "transparent",
  "&:hover, &:focus": {
    color: darken(theme.palette.text.primary, 0.1),
    bgcolor: theme.palette.grey[200],
  },
});

interface MobileBarProps {
  logo: React.ReactNode;
  items: MegaMenuItem[];
  ariaLabel: string;
}

/**
 * The bar below the desktop breakpoint: logo and a bordered toggler. The
 * menu expands inline under them and pushes the page down; each top-level
 * entry opens a bordered dropdown of its groups, and each group opens its
 * links inside it.
 */
export function MobileBar({logo, items, ariaLabel}: MobileBarProps) {
  const [open, setOpen] = useState(false);
  const [openItem, setOpenItem] = useState<string | null>(null);
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  const closeAll = () => {
    setOpen(false);
    setOpenItem(null);
    setOpenGroup(null);
  };

  return (
    <Box
      component="nav"
      aria-label={ariaLabel}
      onClick={(e: React.MouseEvent) => {
        if ((e.target as Element).closest("a")) closeAll();
      }}
      onKeyDown={(e: React.KeyboardEvent) => {
        if (e.key !== "Escape") return;
        if (openGroup) setOpenGroup(null);
        else if (openItem) setOpenItem(null);
        else setOpen(false);
      }}
      sx={{
        display: {xs: "flex", lg: "none"},
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        py: "1rem",
      }}
    >
      <Box sx={{display: "flex"}}>{logo}</Box>
      <Box
        component="button"
        type="button"
        aria-controls={MENU_ID}
        aria-expanded={open}
        aria-label="Toggle navigation"
        onClick={() => setOpen((o) => !o)}
        sx={(theme: Theme) => ({
          ...resetButtonSx,
          p: "0.25rem 0.75rem",
          fontSize: "1.25rem",
          lineHeight: 1,
          color: alpha(theme.palette.common.black, 0.55),
          border: `1px solid ${alpha(theme.palette.common.black, 0.1)}`,
          borderRadius: "0.25rem",
          transition: "box-shadow .15s ease-in-out",
          "&:focus": {outline: 0, boxShadow: "0 0 0 0.25rem"},
        })}
      >
        <Box
          component="svg"
          viewBox="0 0 30 30"
          aria-hidden="true"
          sx={{display: "inline-block", width: "1.5em", height: "1.5em", verticalAlign: "middle"}}
        >
          <path stroke="currentColor" strokeLinecap="round" strokeMiterlimit="10" strokeWidth="2" d="M4 7h22M4 15h22M4 23h22" />
        </Box>
      </Box>
      <Collapse in={open} timeout={350} sx={{flexBasis: "100%", flexGrow: 1}}>
        <Box id={MENU_ID} component="ul" sx={{display: "flex", flexDirection: "column", listStyle: "none", m: 0, mb: "0.5rem", p: 0}}>
          {items.map((item) => (
            <li key={item.id}>
              {item.groups?.length ? (
                <>
                  <Box
                    component="button"
                    type="button"
                    aria-expanded={openItem === item.id}
                    onClick={() => {
                      setOpenItem(openItem === item.id ? null : item.id);
                      setOpenGroup(null);
                    }}
                    sx={(theme: Theme) => ({...resetButtonSx, ...navLinkSx(theme), ...caretSx, width: "100%", p: "0.5rem 0"})}
                  >
                    {item.label}{" "}
                  </Box>
                  {openItem === item.id && (
                    <Box component="ul" sx={dropdownMenuSx}>
                      {item.groups.map((group) => (
                        <MobileGroup
                          key={group.label}
                          group={group}
                          open={openGroup === group.label}
                          onToggle={() => setOpenGroup(openGroup === group.label ? null : group.label)}
                        />
                      ))}
                    </Box>
                  )}
                </>
              ) : (
                <Box component={Link} href={item.href ?? "#"} sx={(theme: Theme) => ({...navLinkSx(theme), p: "0.5rem 0"})}>
                  {item.label}
                </Box>
              )}
            </li>
          ))}
        </Box>
      </Collapse>
    </Box>
  );
}

const MobileGroup = ({group, open, onToggle}: {group: MegaMenuGroup; open: boolean; onToggle: () => void}) => {
  if (!group.links?.length) {
    return (
      <li>
        <Box component={Link} href={group.href ?? "#"} sx={dropdownItemSx}>
          {group.label}
        </Box>
      </li>
    );
  }
  return (
    <li>
      <Box
        component="button"
        type="button"
        aria-expanded={open}
        onClick={onToggle}
        sx={(theme: Theme) => ({...dropdownItemSx(theme), ...caretSx})}
      >
        {group.label}{" "}
      </Box>
      {open && (
        <Box component="ul" sx={dropdownMenuSx}>
          {group.links.map((link) => (
            <li key={link.href + link.label}>
              <Box component={Link} href={link.href} sx={dropdownItemSx}>
                {link.label}
              </Box>
            </li>
          ))}
        </Box>
      )}
    </li>
  );
};
