import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect } from 'storybook/test';
import Home from './page';

const meta = {
  component: Home,
  tags: ['ai-generated'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Home>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: /deploy now/i })).toHaveAttribute(
      'href',
      expect.stringContaining('https://vercel.com/new'),
    );
    await expect(canvas.getByRole('link', { name: /documentation/i })).toHaveAttribute(
      'target',
      '_blank',
    );
  },
};

export const Mobile: Story = {
  globals: { viewport: { value: 'mobile1', isRotated: false } },
};

export const CssCheck: Story = {
  play: async ({ canvas }) => {
    // The "Deploy Now" link uses bg-foreground (--foreground: #171717) and rounded-full —
    // fails if Tailwind / app/globals.css did not load.
    const deploy = canvas.getByRole('link', { name: /deploy now/i });
    await expect(getComputedStyle(deploy).backgroundColor).toBe('rgb(23, 23, 23)');
    await expect(getComputedStyle(deploy).height).toBe('48px');
  },
};
