import type { Meta, StoryObj } from "@storybook/nextjs";
import { SubpageHeader } from "../src";

const meta: Meta<typeof SubpageHeader> = {
  title: "Components/SubpageHeader",
  component: SubpageHeader,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "License Information",
  },
};
