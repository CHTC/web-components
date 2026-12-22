import type {ElementType, ReactNode} from "react";
import {Box, Container} from "@mui/material";

export interface SubpageHeaderProps {
  title: ReactNode;
  /** Element for the title. Default `h1`. */
  component?: ElementType;
}

/**
 * A full-width `grey.100` band with the page title, ruled above and below
 * in the theme's divider colour. Sits directly under the site header.
 */
export default function SubpageHeader({title, component = "h1"}: SubpageHeaderProps) {
  return (
    <Box sx={{bgcolor: "grey.100", mb: "1.5rem", borderTop: 1, borderBottom: 1, borderColor: "divider"}}>
      <Container maxWidth="xl" sx={{py: "0.5rem"}}>
        <Box
          component={component}
          sx={{
            m: 0,
            fontFamily: "inherit",
            fontWeight: 400,
            lineHeight: 1.5,
            fontSize: {xs: "calc(1.3rem + .6vw)", xl: "1.75rem"},
          }}
        >
          {title}
        </Box>
      </Container>
    </Box>
  );
}
