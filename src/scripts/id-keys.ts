import { idKeys, type DichotomousKey, type KeyNode } from "../data/idKeys";

const root = document.querySelector<HTMLElement>("[data-id-keys]");
if (root) {
  const tabs = root.querySelector<HTMLElement>("[data-key-tabs]")!;
  const stage = root.querySelector<HTMLElement>("[data-key-stage]")!;
  const hub = root.dataset.hub || "/natures-hub/";
  const blog = root.dataset.blog || "/blog/";
  let key: DichotomousKey = idKeys[0];
  let nodeId = key.start;
  const trail: string[] = [];

  const isResult = (node: KeyNode): node is { result: { name: string; sci?: string; tips: string[]; notes?: { slug: string; title: string }[] } } =>
    "result" in node;

  const paintTabs = () => {
    tabs.replaceChildren();
    idKeys.forEach((k) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ft-chip";
      btn.textContent = k.title;
      btn.setAttribute("aria-pressed", String(k.id === key.id));
      btn.addEventListener("click", () => { key = k; restart(); paintTabs(); });
      tabs.appendChild(btn);
    });
  };

  const restart = () => { nodeId = key.start; trail.length = 0; paint(); };

  const paint = () => {
    stage.replaceChildren();
    const intro = document.createElement("p");
    intro.textContent = key.intro;
    stage.appendChild(intro);
    const crumbs = document.createElement("div");
    crumbs.className = "key-trail";
    trail.forEach((step) => {
      const s = document.createElement("span");
      s.textContent = step;
      crumbs.appendChild(s);
    });
    stage.appendChild(crumbs);
    const node = key.nodes[nodeId];
    if (!node) return;
    if (isResult(node)) {
      const h = document.createElement("h2");
      h.textContent = node.result.name;
      stage.appendChild(h);
      if (node.result.sci) {
        const sci = document.createElement("p");
        sci.style.fontStyle = "italic";
        sci.textContent = node.result.sci;
        stage.appendChild(sci);
      }
      const ul = document.createElement("ul");
      node.result.tips.forEach((tip) => {
        const li = document.createElement("li");
        li.textContent = tip;
        ul.appendChild(li);
      });
      stage.appendChild(ul);
      if (node.result.sci) {
        const a = document.createElement("a");
        a.className = "ft-btn";
        a.href = hub + "?q=" + encodeURIComponent(node.result.sci);
        a.textContent = "Open in Nature's Hub";
        stage.appendChild(a);
      }
      (node.result.notes || []).forEach((note) => {
        const p = document.createElement("p");
        const a = document.createElement("a");
        a.href = blog + note.slug + "/";
        a.textContent = note.title;
        p.appendChild(a);
        stage.appendChild(p);
      });
    } else {
      const q = document.createElement("p");
      q.className = "key-q";
      q.textContent = node.q;
      stage.appendChild(q);
      const row = document.createElement("div");
      row.className = "ft-controls";
      const yes = document.createElement("button");
      yes.type = "button";
      yes.className = "ft-btn ft-btn-primary";
      yes.textContent = node.yesLabel || "Yes";
      yes.addEventListener("click", () => { trail.push("Yes: " + node.q); nodeId = node.yes; paint(); });
      const no = document.createElement("button");
      no.type = "button";
      no.className = "ft-btn";
      no.textContent = node.noLabel || "No";
      no.addEventListener("click", () => { trail.push("No: " + node.q); nodeId = node.no; paint(); });
      row.append(yes, no);
      stage.appendChild(row);
    }
    const nav = document.createElement("div");
    nav.className = "ft-controls";
    const back = document.createElement("button");
    back.type = "button";
    back.className = "ft-btn";
    back.textContent = "Back";
    back.disabled = trail.length === 0;
    back.addEventListener("click", () => {
      if (!trail.length) return;
      trail.pop();
      nodeId = key.start;
      const answers = [...trail];
      trail.length = 0;
      answers.forEach((step) => {
        const cur = key.nodes[nodeId];
        if (!cur || isResult(cur)) return;
        trail.push(step);
        nodeId = step.startsWith("Yes") ? cur.yes : cur.no;
      });
      paint();
    });
    const reset = document.createElement("button");
    reset.type = "button";
    reset.className = "ft-btn";
    reset.textContent = "Restart";
    reset.addEventListener("click", restart);
    nav.append(back, reset);
    stage.appendChild(nav);
  };

  paintTabs();
  paint();
}
