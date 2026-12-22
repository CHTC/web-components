import type {ReactNode} from "react";
import {Box, type Breakpoint, type SxProps} from "@mui/material";
import {type Theme} from "@mui/material/styles";

export interface MegaMenuColumnProps {
  /** Column width, e.g. `{lg: "33.333333%"}`. Default `auto` (fits its content). */
  width?: string | number | Partial<Record<Breakpoint, string | number>>;
  sx?: SxProps<Theme>;
  children: ReactNode;
}

/**
 * A column in a `MegaMenuHeader` drawer row, for an item's `feature`
 * content. It takes the row's gutter as horizontal padding, like the
 * drawer's own link columns.
 */
export default function MegaMenuColumn({width = "auto", sx, children}: MegaMenuColumnProps) {
  return (
    <Box
      sx={[
        {flex: "0 0 auto", width, px: "calc(var(--mega-menu-gutter, 1.5rem) / 2)"},
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {children}
    </Box>
  );
}
