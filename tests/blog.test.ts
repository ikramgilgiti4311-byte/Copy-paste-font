import { describe, expect, it } from "vitest";
import {
  blogPosts,
  formatPostDate,
  instagramBioCount,
  instagramBioGroups,
  instagramCaptionCount,
  instagramCaptionGroups,
  pubgNameCount,
  pubgNameGroups,
} from "@/data/blog";
import { authors, getAuthor } from "@/data/authors";
import {
  CAPTION_FONT_OPTIONS,
  MIXED_STYLE_IDS,
  assignMixedStyles,
  captionStyleId,
  captionText,
  styleCaption,
} from "@/lib/caption-styles";
import { getStyle } from "@/lib/styles";

describe("blog posts", () => {
  it("has unique, valid slugs, titles and descriptions", () => {
    for (const key of ["slug", "title", "description", "h1"] as const) {
      const values = blogPosts.map((p) => p[key]);
      expect(new Set(values).size, `duplicate ${key}`).toBe(values.length);
    }
    for (const p of blogPosts) {
      expect(p.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(p.description.length, p.slug).toBeGreaterThan(70);
      expect(p.description.length, p.slug).toBeLessThanOrEqual(170);
      expect(p.image.src.startsWith("/")).toBe(true);
      expect(p.image.alt.length).toBeGreaterThan(10);
      expect(p.dateModified >= p.datePublished).toBe(true);
      expect(p.faqs.length).toBeGreaterThanOrEqual(4);
    }
  });

  it("credits every post to an existing author", () => {
    for (const p of blogPosts) expect(getAuthor(p.author), p.slug).toBeDefined();
    for (const a of authors) {
      expect(a.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(a.bio.length).toBeGreaterThan(20);
    }
  });

  it("formats dates without timezone drift", () => {
    expect(formatPostDate("2026-11-12")).toBe("November 12, 2026");
  });
});

describe("instagram captions post", () => {
  const post = blogPosts.find((p) => p.slug === "instagram-captions")!;

  it("headline number matches the real caption count", () => {
    const claimed = Number(post.h1.match(/^(\d+)/)?.[1]);
    expect(claimed).toBe(instagramCaptionCount);
    expect(post.title.startsWith(`${instagramCaptionCount} `)).toBe(true);
  });

  it("stores every caption as plain, readable words", () => {
    for (const c of instagramCaptionGroups.flatMap((g) => g.captions)) {
      // No math-alphanumeric, circled or small-caps letters in the stored text.
      expect(captionText(c)).not.toMatch(/[\u{1D400}-\u{1D7FF}Ⓐ-ⓩᴀ-ᴫꜰ-ꟿ]/u);
    }
  });

  const all = instagramCaptionGroups.flatMap((g) => g.captions);
  const mixed = assignMixedStyles(all);

  it("keeps the writer's original look for pinned captions", () => {
    const styledAs = (t: string) => {
      const i = all.findIndex((c) => captionText(c) === t);
      return styleCaption(all[i], mixed[i], "mixed");
    };
    expect(styledAs("golden hour thoughts")).toBe("𝓰𝓸𝓵𝓭𝓮𝓷 𝓱𝓸𝓾𝓻 𝓽𝓱𝓸𝓾𝓰𝓱𝓽𝓼");
    expect(styledAs("less noise, more peace")).toBe("ʟᴇꜱꜱ ɴᴏɪꜱᴇ, ᴍᴏʀᴇ ᴘᴇᴀᴄᴇ");
    expect(styledAs("slow mornings are my favorite")).toBe("𝘴𝘭𝘰𝘸 𝘮𝘰𝘳𝘯𝘪𝘯𝘨𝘴 𝘢𝘳𝘦 𝘮𝘺 𝘧𝘢𝘷𝘰𝘳𝘪𝘵𝘦");
    expect(styledAs("stay sweet")).toBe("ⓢⓣⓐⓨ ⓢⓦⓔⓔⓣ");
    expect(styledAs("Home is wherever I'm happy")).toBe("𝘏𝘰𝘮𝘦 𝘪𝘴 𝘸𝘩𝘦𝘳𝘦𝘷𝘦𝘳 𝘐'𝘮 𝘩𝘢𝘱𝘱𝘺");
    expect(styledAs("Bet on yourself.")).toBe("𝗕𝗲𝘁 𝗼𝗻 𝘆𝗼𝘂𝗿𝘀𝗲𝗹𝗳.");
  });

  it("gives neighboring captions different fonts in Mixed mode and supports every picker option", () => {
    expect(mixed.length).toBe(all.length);
    for (let i = 1; i < mixed.length; i++) expect(mixed[i], `caption ${i}`).not.toBe(mixed[i - 1]);
    expect(captionStyleId(mixed[0], "plain")).toBeNull();
    expect(captionStyleId(mixed[0], "fraktur")).toBe("fraktur");
    for (const id of [...MIXED_STYLE_IDS, ...CAPTION_FONT_OPTIONS.map((o) => o.id)]) {
      if (id === "mixed" || id === "plain") continue;
      expect(getStyle(id), id).toBeDefined();
    }
    expect(styleCaption("Just vibing.", mixed[0], "plain")).toBe("Just vibing.");
  });

  it("has no duplicate captions or group ids", () => {
    const all = instagramCaptionGroups.flatMap((g) => g.captions.map(captionText));
    expect(new Set(all).size).toBe(all.length);
    const ids = instagramCaptionGroups.map((g) => g.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe("instagram bio fonts post", () => {
  const post = blogPosts.find((p) => p.slug === "instagram-bio-fonts")!;
  const all = instagramBioGroups.flatMap((g) => g.captions);
  const mixed = assignMixedStyles(all);

  it("headline number matches the real bio count", () => {
    expect(post.h1).toContain(`${instagramBioCount} Bio Ideas`);
    expect(post.title).toContain(`${instagramBioCount} Bio Ideas`);
    expect(post.description.startsWith(`${instagramBioCount} `)).toBe(true);
  });

  it("stores every bio as plain words that fit Instagram's 150-character limit when styled", () => {
    all.forEach((c, i) => {
      expect(captionText(c)).not.toMatch(/[\u{1D400}-\u{1D7FF}Ⓐ-ⓩᴀ-ᴫꜰ-ꟿ]/u);
      // Instagram counts UTF-16 code units; styled letters use two each.
      expect(styleCaption(c, mixed[i], "mixed").length, captionText(c)).toBeLessThanOrEqual(150);
      expect(getStyle(mixed[i]), mixed[i]).toBeDefined();
    });
  });

  it("gives neighboring bios different fonts in Mixed mode", () => {
    for (let i = 1; i < mixed.length; i++) expect(mixed[i], `bio ${i}`).not.toBe(mixed[i - 1]);
  });

  it("has no duplicate bios, no group ids shared with the captions post, and no bio reused as a caption", () => {
    const bios = all.map(captionText);
    expect(new Set(bios).size).toBe(bios.length);
    const ids = [...instagramBioGroups, ...instagramCaptionGroups].map((g) => g.id);
    expect(new Set(ids).size).toBe(ids.length);
    const captions = new Set(instagramCaptionGroups.flatMap((g) => g.captions.map(captionText)));
    for (const b of bios) expect(captions.has(b), b).toBe(false);
  });
});

describe("pubg names post", () => {
  const post = blogPosts.find((p) => p.slug === "pubg-names")!;
  const all = pubgNameGroups.flatMap((g) => g.captions);
  const mixed = assignMixedStyles(all);

  it("headline number matches the real name count", () => {
    expect(post.h1.startsWith(`${pubgNameCount} `)).toBe(true);
    expect(post.title.startsWith(`${pubgNameCount} `)).toBe(true);
    expect(post.description.startsWith(`${pubgNameCount} `)).toBe(true);
  });

  it("stores every name as plain letters within PUBG Mobile's 14-character limit", () => {
    all.forEach((c, i) => {
      const plain = captionText(c);
      expect(plain).not.toMatch(/[\u{1D400}-\u{1D7FF}Ⓐ-ⓩᴀ-ᴫꜰ-ꟿ]/u);
      // Styling swaps letters one for one, so the visible length stays the same.
      expect([...plain].length, plain).toBeLessThanOrEqual(14);
      expect(getStyle(mixed[i]), mixed[i]).toBeDefined();
    });
  });

  it("gives neighboring names different fonts in Mixed mode and has no duplicates", () => {
    for (let i = 1; i < mixed.length; i++) expect(mixed[i], `name ${i}`).not.toBe(mixed[i - 1]);
    const names = all.map(captionText);
    expect(new Set(names).size).toBe(names.length);
    const ids = [...pubgNameGroups, ...instagramBioGroups, ...instagramCaptionGroups].map((g) => g.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
