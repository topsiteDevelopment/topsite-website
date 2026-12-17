import { buildIcons } from "@/sanity/metadata";

const favicon = {
  asset: { _ref: "image-abc123-1024x1024-png", _type: "reference" },
};

describe("buildIcons", () => {
  it("is undefined without a favicon, so /favicon.ico is used", () => {
    expect(buildIcons(null)).toBeUndefined();
    expect(buildIcons({ asset: null })).toBeUndefined();
  });

  it("makes square PNGs at each size from one image", () => {
    const icons = buildIcons(favicon) as {
      icon: { url: string; sizes: string }[];
      apple: { url: string; sizes: string }[];
    };

    expect(icons.icon.map((icon) => icon.sizes)).toEqual(["32x32", "192x192"]);
    expect(icons.icon[0].url).toContain("abc123-1024x1024.png");
    expect(icons.icon[0].url).toMatch(/w=32&h=32/);
    expect(icons.icon[0].url).toContain("fm=png");
  });

  it("gives the Apple icon a white background", () => {
    const icons = buildIcons(favicon) as { apple: { url: string }[] };
    expect(icons.apple[0].url).toContain("bg=ffffff");
    expect(icons.apple[0].url).toMatch(/w=180&h=180/);
  });
});
