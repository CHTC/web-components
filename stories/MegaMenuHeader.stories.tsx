import type { Meta, StoryObj } from "@storybook/nextjs";
import { Box, Button, Card, Typography } from "@mui/material";
import { MegaMenuColumn, MegaMenuHeader, type MegaMenuItem } from "../src";

const items: MegaMenuItem[] = [
  {
    id: "software",
    label: "Software",
    groups: [
      {
        label: "Product",
        links: [
          { label: "Overview", href: "#overview" },
          { label: "Download", href: "#download" },
          { label: "Documentation", href: "#documentation" },
        ],
      },
      {
        label: "General",
        links: [
          { label: "News", href: "#news" },
          { label: "Security", href: "#security" },
          { label: "License", href: "#license" },
        ],
      },
    ],
    feature: (
      <MegaMenuColumn width="33.333333%">
        <Card sx={{ height: "100%", p: "1rem" }}>
          <Typography variant="h5">Latest release</Typography>
          <hr />
          <Typography>Feature content passed in by the site.</Typography>
        </Card>
      </MegaMenuColumn>
    ),
  },
  {
    id: "community",
    label: "Community",
    gutter: "0.5rem",
    groups: [
      {
        label: "Email Lists",
        links: [
          { label: "Users / Help", href: "#users" },
          { label: "Announcements", href: "#announcements" },
        ],
      },
      { label: "Featured Users", href: "#featured-users", mobileOnly: true },
    ],
  },
  { id: "blog", label: "Blog", href: "#blog" },
];

const meta: Meta<typeof MegaMenuHeader> = {
  title: "Components/MegaMenuHeader",
  component: MegaMenuHeader,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  args: {
    logo: (
      <Box component="a" href="#" sx={{ display: "flex", alignItems: "center", height: 50, fontSize: "1.5rem", fontWeight: 700, textDecoration: "none" }}>
        Logo
      </Box>
    ),
    items,
    action: (
      <Button variant="outlined" href="#contact">
        Contact Us
      </Button>
    ),
  },
  decorators: [
    (Story) => (
      <Box sx={{ minHeight: 600 }}>
        <Story />
        <Box component="main" id="main" sx={{ p: "1.5rem" }}>
          <Typography>Page content. The drawer overlays it.</Typography>
        </Box>
      </Box>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithAnnouncement: Story = {
  args: {
    announcement: (
      <Box sx={{ bgcolor: "secondary.main", color: "common.white", py: "0.5rem", textAlign: "center" }}>
        An announcement above the header.
      </Box>
    ),
  },
};

export const Mobile: Story = {
  globals: {
    viewport: { value: "mobile1" },
  },
};
