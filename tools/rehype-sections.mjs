/**
 * Lays post bodies out as "sections": each H2 section (and, in long intros, each chunk of paragraphs)
 * becomes a two-column row with the text on the left and real photo cards / fact cards on the right.
 * Sections with no media are paired up or run full width so no column is ever left empty.
 * Media is configured per post in src/data/sectionMedia.json and src/data/sectionPhotos.json.
 */
import { readFileSync } from "node:fs";
import { basename } from "node:path";
import GithubSlugger from "github-slugger";

const media = JSON.parse(readFileSync(new URL("../src/data/sectionMedia.json", import.meta.url), "utf8"));
const photos = JSON.parse(readFileSync(new URL("../src/data/sectionPhotos.json", import.meta.url), "utf8"));

const el = (tagName, properties = {}, children = []) => ({ type: "element", tagName, properties, children });
const text = (value) => ({ type: "text", value });
const isEl = (n) => n && n.type === "element";
const isBlank = (n) => n.type === "text" && !n.value.trim();

function textOf(node) {
  if (node.type === "text") return node.value;
  return (node.children || []).map(textOf).join("");
}

function hasFullWidthContent(node) {
  // Raw HTML blocks in the markdown arrive as "raw" nodes before rehype-raw has run.
  if (node.type === "raw") return /class="mfw"|id="mantis-food-web"|<svg|<table/i.test(node.value);
  if (!isEl(node)) return false;
  const cls = [].concat(node.properties?.className || []);
  if (["svg", "table"].includes(node.tagName) || cls.includes("mfw") || node.properties?.id === "mantis-food-web") return true;
  return (node.children || []).some(hasFullWidthContent);
}

function photoFigure(item) {
  const p = photos[item.photo];
  if (!p) throw new Error(`sectionMedia: unknown photo "${item.photo}"`);
  const credit = el("span", { className: ["sec-credit"] }, [
    text("Photo: "),
    el("a", { href: p.source, rel: "noopener", target: "_blank" }, [text(p.artist)]),
    text(", "),
    p.licenceUrl
      ? el("a", { href: p.licenceUrl, rel: "noopener license", target: "_blank" }, [text(p.licence)])
      : text(p.licence),
    text(", Wikimedia Commons"),
  ]);
  return el("figure", { className: ["sec-fig"] }, [
    el(
      "button",
      { type: "button", className: ["sec-fig-btn"], "data-lb-src": p.src, "data-lb-alt": item.alt, ariaLabel: `Enlarge photo: ${item.caption}` },
      [el("img", { src: p.src, alt: item.alt, width: p.width, height: p.height, loading: "lazy", decoding: "async" })],
    ),
    el("figcaption", {}, [el("strong", {}, [text(item.caption)]), credit]),
  ]);
}

function factCard(item) {
  const f = item.facts;
  const rows = f.rows.map(([k, v]) => el("div", {}, [el("dt", {}, [text(k)]), el("dd", {}, [text(v)])]));
  const kids = [el("h3", { className: ["fact-title"] }, [text(f.title)]), el("dl", {}, rows)];
  if (f.source) {
    kids.push(
      el("p", { className: ["fact-src"] }, [
        text("Source: "),
        el("a", { href: f.source.url, rel: "noopener", target: "_blank" }, [text(f.source.label)]),
      ]),
    );
  }
  return el("aside", { className: ["fact-card"], ariaLabel: f.title }, kids);
}

export default function rehypeSections() {
  return (tree, file) => {
    const slug = basename(file.path || "", ".md");
    const cfg = media[slug] || {};
    const splits = cfg._introSplits || [];
    const slugger = new GithubSlugger();

    const nodes = tree.children.filter((n) => !isBlank(n));
    const groups = [];
    let cur = { key: "intro", heading: null, title: "", blocks: [] };
    for (const n of nodes) {
      if (isEl(n) && n.tagName === "h2") {
        groups.push(cur);
        const title = textOf(n).trim();
        cur = { key: slugger.slug(title), heading: n, title, blocks: [] };
      } else cur.blocks.push(n);
    }
    groups.push(cur);

    // Split a long intro into chunks so each chunk can carry its own media.
    const first = groups[0];
    if (splits.length && first.blocks.length) {
      const chunks = [];
      let start = 0;
      for (const at of [...splits, first.blocks.length]) {
        if (at > start) chunks.push(first.blocks.slice(start, at));
        start = at;
      }
      const replacement = chunks.map((blocks, i) => ({ key: i === 0 ? "intro" : `intro-${i + 1}`, heading: null, title: "", blocks }));
      groups.splice(0, 1, ...replacement);
    }

    const out = [];
    let pair = null;
    groups.forEach((g, index) => {
      const items = (cfg[g.key] || []).map((item) => (item.photo ? photoFigure(item) : factCard(item)));
      const children = [...(g.heading ? [g.heading] : []), ...g.blocks];
      const refs = /^(sources|photo credits)$/i.test(g.title);
      const full = children.some(hasFullWidthContent);
      const lead = index === 0 && !g.heading;
      const classes = ["sec"];
      let kind = "media";
      if (refs) kind = "refs";
      else if (full) kind = "full";
      else if (!items.length) kind = lead ? "lead" : "plain";
      classes.push(`sec--${kind}`);
      if (lead) classes.push("sec--lead");

      const section = el("section", { className: classes, "data-sec": g.key }, [
        el("div", { className: ["sec-text"] }, children),
        ...(items.length && !refs && !full ? [el("div", { className: ["sec-aside"] }, items)] : []),
      ]);

      if (kind === "plain") {
        if (!pair) {
          pair = el("div", { className: ["sec-pair"] }, []);
          out.push(pair);
        }
        pair.children.push(section);
      } else {
        pair = null;
        out.push(section);
      }
    });
    tree.children = out;
  };
}
