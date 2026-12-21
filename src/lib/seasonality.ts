/** Month-by-month GBIF occurrence seasonality, drawn as a simple bar chart. */

export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;

export type Seasonality = { months: number[]; total: number; peak: number[] };

const nf = new Intl.NumberFormat("en-GB");

export async function fetchSeasonality(taxonKey: number, signal?: AbortSignal): Promise<Seasonality> {
  const url = "https://api.gbif.org/v1/occurrence/search?taxonKey=" + encodeURIComponent(String(taxonKey)) + "&facet=month&facetLimit=12&limit=0";
  const res = await fetch(url, { signal, headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error("Seasonality unavailable");
  const data = await res.json() as { count?: number; facets?: { field?: string; counts?: { name: string; count: number }[] }[] };
  const months = Array.from({ length: 12 }, () => 0);
  const counts = (data.facets || []).find((f) => (f.field || "").toUpperCase() === "MONTH")?.counts || [];
  for (const row of counts) {
    const i = Number(row.name) - 1;
    if (i >= 0 && i < 12) months[i] = row.count || 0;
  }
  const max = Math.max(...months, 0);
  const peak = months.map((n, i) => (n === max && max > 0 ? i : -1)).filter((i) => i >= 0);
  return { months, total: data.count || months.reduce((a, b) => a + b, 0), peak };
}

export function renderSeasonality(host: HTMLElement, data: Seasonality | null, opts?: { compact?: boolean; error?: string }) {
  host.replaceChildren();
  host.classList.add("season-chart");
  if (opts?.compact) host.classList.add("season-chart--compact");
  const title = document.createElement("p");
  title.className = "season-chart-title";
  title.textContent = "When it is recorded through the year";
  host.appendChild(title);
  if (opts?.error) {
    const p = document.createElement("p");
    p.className = "season-chart-note";
    p.textContent = opts.error;
    host.appendChild(p);
    return;
  }
  if (!data) {
    const p = document.createElement("p");
    p.className = "season-chart-note";
    p.textContent = "Loading worldwide records by month…";
    host.appendChild(p);
    return;
  }
  const max = Math.max(...data.months, 1);
  const bars = document.createElement("div");
  bars.className = "season-bars";
  bars.setAttribute("role", "img");
  const peakNames = data.peak.map((i) => MONTHS[i]).join(" and ");
  bars.setAttribute("aria-label", data.total
    ? `Records by month. Peak ${peakNames || "unknown"}. ${nf.format(data.total)} records in total.`
    : "No monthly records available.");
  data.months.forEach((n, i) => {
    const col = document.createElement("div");
    col.className = "season-bar" + (data.peak.includes(i) ? " is-peak" : "");
    const fill = document.createElement("span");
    fill.className = "season-bar-fill";
    fill.style.height = Math.max(4, Math.round((n / max) * 100)) + "%";
    fill.title = MONTHS[i] + ": " + nf.format(n);
    const lab = document.createElement("span");
    lab.className = "season-bar-label";
    lab.textContent = MONTHS[i];
    col.append(fill, lab);
    bars.appendChild(col);
  });
  host.appendChild(bars);
  const meta = document.createElement("p");
  meta.className = "season-chart-meta";
  meta.textContent = data.total
    ? (peakNames ? "Peak month" + (data.peak.length > 1 ? "s" : "") + ": " + peakNames + ". " : "") + nf.format(data.total) + " GBIF records worldwide."
    : "GBIF has no dated records for this species yet.";
  host.appendChild(meta);
  const note = document.createElement("p");
  note.className = "season-chart-note";
  note.textContent = "These bars show when people recorded the species, not a full census. Quiet months can mean the animal is hidden, migrated, or simply less often noticed.";
  host.appendChild(note);
}
