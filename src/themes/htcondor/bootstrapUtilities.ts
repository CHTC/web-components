/**
 * Bootstrap 5 helper classes that HTML content written for Bootstrap relies
 * on: images and figures, floats, alignment, sizing, spacing and the grid.
 * Each selector is wrapped in `:where()`; the utilities carry `!important`
 * as Bootstrap's do.
 */

type Styles = Record<string, Record<string, string | number | Record<string, string | number>>>;

/** Bootstrap's grid breakpoints, from `sm` up. */
const BREAKPOINTS = {sm: 576, md: 768, lg: 992, xl: 1200} as const;

const up = (px: number) => `@media (min-width:${px}px)`;

const important = (styles: Record<string, string | number>) =>
  Object.fromEntries(
    Object.entries(styles).map(([key, value]) => [key, `${value} !important`])
  );

/** `$spacers`: 0 to 5. */
const SPACERS: Record<string, string> = {
  0: "0",
  1: "0.25rem",
  2: "0.5rem",
  3: "1rem",
  4: "1.5rem",
  5: "3rem",
};

const SIDES: Record<string, string[]> = {
  "": [""],
  t: ["Top"],
  b: ["Bottom"],
  s: ["Left"],
  e: ["Right"],
  x: ["Left", "Right"],
  y: ["Top", "Bottom"],
};

function spacing(): Styles {
  const styles: Styles = {};
  for (const [prefix, property] of [["m", "margin"], ["p", "padding"]]) {
    for (const [side, suffixes] of Object.entries(SIDES)) {
      for (const [size, value] of Object.entries(SPACERS)) {
        styles[`:where(.${prefix}${side}-${size})`] = important(
          Object.fromEntries(suffixes.map((suffix) => [`${property}${suffix}`, value]))
        );
      }
    }
  }
  for (const side of ["", "t", "b", "s", "e", "x", "y"]) {
    styles[`:where(.m${side}-auto)`] = important(
      Object.fromEntries(SIDES[side].map((suffix) => [`margin${suffix}`, "auto"]))
    );
  }
  return styles;
}

const percent = (columns: number) => `${(columns / 12) * 100}%`;

function grid(): Styles {
  const styles: Styles = {
    ":where(.row)": {
      display: "flex",
      flexWrap: "wrap",
      marginLeft: "-0.75rem",
      marginRight: "-0.75rem",
    },
    ":where(.row > *)": {
      flexShrink: 0,
      width: "100%",
      maxWidth: "100%",
      paddingLeft: "0.75rem",
      paddingRight: "0.75rem",
    },
    ":where(.col)": {flex: "1 0 0%"},
    ":where(.col-auto)": {flex: "0 0 auto", width: "auto"},
  };
  for (let columns = 1; columns <= 12; columns++) {
    styles[`:where(.col-${columns})`] = {flex: "0 0 auto", width: percent(columns)};
  }
  for (const [name, px] of Object.entries(BREAKPOINTS)) {
    const media: Styles = {
      [`:where(.col-${name})`]: {flex: "1 0 0%"},
      [`:where(.col-${name}-auto)`]: {flex: "0 0 auto", width: "auto"},
    };
    for (let columns = 1; columns <= 12; columns++) {
      media[`:where(.col-${name}-${columns})`] = {flex: "0 0 auto", width: percent(columns)};
    }
    styles[up(px)] = media as unknown as Styles[string];
  }
  return styles;
}

function floats(): Styles {
  const styles: Styles = {
    ":where(.float-start)": important({float: "left"}),
    ":where(.float-end)": important({float: "right"}),
    ":where(.float-none)": important({float: "none"}),
  };
  for (const [name, px] of Object.entries(BREAKPOINTS)) {
    styles[up(px)] = {
      [`:where(.float-${name}-start)`]: important({float: "left"}),
      [`:where(.float-${name}-end)`]: important({float: "right"}),
      [`:where(.float-${name}-none)`]: important({float: "none"}),
    } as unknown as Styles[string];
  }
  return styles;
}

/**
 * Merges style objects, combining the rules under a media query that more
 * than one of them uses.
 */
function merge(...parts: Styles[]): Styles {
  const out: Styles = {};
  for (const part of parts) {
    for (const [key, value] of Object.entries(part)) {
      out[key] = key.startsWith("@media") && out[key] ? {...out[key], ...value} : value;
    }
  }
  return out;
}

export const bootstrapUtilities: Styles = merge(
  {
    ":where(figure)": {margin: "0 0 1rem"},
    ":where(img)": {verticalAlign: "middle"},
    ":where(.figure)": {display: "inline-block"},
    ":where(.figure-img)": {marginBottom: "0.5rem", lineHeight: 1},
    ":where(.figure-caption)": {fontSize: "0.875em", color: "#6c757d"},
    ":where(.img-fluid)": {maxWidth: "100%", height: "auto"},
    ":where(.img-thumbnail)": {
      padding: "0.25rem",
      backgroundColor: "#fff",
      border: "1px solid #dee2e6",
      borderRadius: "0.25rem",
      maxWidth: "100%",
      height: "auto",
    },
    ":where(.rounded)": important({borderRadius: "0.25rem"}),
    ":where(.rounded-circle)": important({borderRadius: "50%"}),
    ":where(.w-25)": important({width: "25%"}),
    ":where(.w-50)": important({width: "50%"}),
    ":where(.w-75)": important({width: "75%"}),
    ":where(.w-100)": important({width: "100%"}),
    ":where(.h-100)": important({height: "100%"}),
    ":where(.mw-100)": important({maxWidth: "100%"}),
    ":where(.d-none)": important({display: "none"}),
    ":where(.d-block)": important({display: "block"}),
    ":where(.d-inline-block)": important({display: "inline-block"}),
    ":where(.d-flex)": important({display: "flex"}),
    ":where(.flex-wrap)": important({flexWrap: "wrap"}),
    ":where(.justify-content-center)": important({justifyContent: "center"}),
    ":where(.justify-content-between)": important({justifyContent: "space-between"}),
    ":where(.align-items-center)": important({alignItems: "center"}),
    ":where(.text-start)": important({textAlign: "left"}),
    ":where(.text-end)": important({textAlign: "right"}),
    ":where(.text-center)": important({textAlign: "center"}),
    ":where(.text-muted)": important({color: "#6c757d"}),
    ":where(.fw-bold)": important({fontWeight: 700}),
    ":where(.fst-italic)": important({fontStyle: "italic"}),
    ":where(.clearfix)::after": {display: "block", clear: "both", content: "\"\""},
  },
  floats(),
  spacing(),
  grid(),
);
