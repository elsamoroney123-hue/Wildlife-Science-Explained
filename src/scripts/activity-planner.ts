import { moonInfo } from "../lib/moon";

const PLACES: Record<string, { lat: number; lon: number; label: string }> = {
  oxford: { lat: 51.737, lon: -1.246, label: "Oxford / Kennington, UK" },
  london: { lat: 51.507, lon: -0.128, label: "London, UK" },
  edinburgh: { lat: 55.953, lon: -3.188, label: "Edinburgh, UK" },
  cardiff: { lat: 51.481, lon: -3.179, label: "Cardiff, UK" },
  belfast: { lat: 54.597, lon: -5.930, label: "Belfast, UK" },
};

const root = document.querySelector<HTMLElement>("[data-planner]");
if (root) {
  const place = root.querySelector<HTMLSelectElement>("[data-place]")!;
  const status = root.querySelector<HTMLElement>("[data-plan-status]")!;
  const windows = root.querySelector<HTMLElement>("[data-plan-windows]")!;
  const moonEl = root.querySelector<HTMLElement>("[data-plan-moon]")!;
  const weatherEl = root.querySelector<HTMLElement>("[data-plan-weather]")!;

  const fmt = (iso: string) => new Date(iso).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });

  const addHours = (iso: string, hours: number) => new Date(new Date(iso).getTime() + hours * 3600000).toISOString();

  const paintMoon = () => {
    const m = moonInfo(new Date());
    moonEl.replaceChildren();
    const disc = document.createElement("div");
    disc.className = "moon-disc";
    disc.style.boxShadow = `inset ${Math.round((m.phase - 0.5) * 36)}px 0 0 rgba(47,54,47,0.28)`;
    const p = document.createElement("p");
    p.textContent = m.name + " · " + Math.round(m.illumination * 100) + "% illuminated · " + m.ageDays.toFixed(1) + " days old";
    moonEl.append(disc, p);
  };

  const load = async (lat: number, lon: number, label: string) => {
    status.textContent = "Loading today's light and weather for " + label + "…";
    windows.replaceChildren();
    try {
      const u = new URL("https://api.open-meteo.com/v1/forecast");
      u.searchParams.set("latitude", String(lat));
      u.searchParams.set("longitude", String(lon));
      u.searchParams.set("daily", "sunrise,sunset,daylight_duration");
      u.searchParams.set("current", "cloud_cover,weather_code,temperature_2m");
      u.searchParams.set("timezone", "auto");
      const data = await fetch(u.href).then((r) => {
        if (!r.ok) throw new Error("meteo");
        return r.json();
      }) as {
        daily?: { sunrise?: string[]; sunset?: string[]; daylight_duration?: number[] };
        current?: { cloud_cover?: number; temperature_2m?: number };
      };
      const sunrise = data.daily?.sunrise?.[0];
      const sunset = data.daily?.sunset?.[0];
      if (!sunrise || !sunset) throw new Error("no sun");
      const dawnStart = addHours(sunrise, -1);
      const duskEnd = addHours(sunset, 1);
      const blocks = [
        { title: "Dawn chorus", time: fmt(dawnStart) + " – " + fmt(sunrise), text: "Songbirds are loudest in the hour around sunrise. Listen for robins, blackbirds and wrens; pollinators stay quiet until the air warms." },
        { title: "Daytime", time: fmt(sunrise) + " – " + fmt(sunset), text: "Butterflies, bees and basking reptiles use the warm hours. Woodland birds keep feeding, but many mammals rest under cover." },
        { title: "Dusk", time: fmt(sunset) + " – " + fmt(duskEnd), text: "Crepuscular mammals such as badgers, foxes and deer become active. Look for the first bats as light falls, and for moths gathering at pale flowers." },
        { title: "Night", time: fmt(duskEnd) + " – " + fmt(dawnStart), text: "Owls, moths, amphibians and many small mammals own the dark. A bright moon can make prey more cautious; a dark night is often better for listening." },
      ];
      blocks.forEach((b) => {
        const art = document.createElement("article");
        art.className = "plan-win";
        const h = document.createElement("h3");
        h.textContent = b.title;
        const t = document.createElement("p");
        t.textContent = b.time;
        const p = document.createElement("p");
        p.textContent = b.text;
        art.append(h, t, p);
        windows.appendChild(art);
      });
      const hours = ((data.daily?.daylight_duration?.[0] || 0) / 3600).toFixed(1);
      weatherEl.textContent = "Daylight today: " + hours + " hours. Cloud cover " + (data.current?.cloud_cover ?? "–") + "%. Air " + (data.current?.temperature_2m ?? "–") + "°C.";
      status.textContent = "Plan for " + label + ". Sunrise " + fmt(sunrise) + ", sunset " + fmt(sunset) + ".";
    } catch {
      status.textContent = "Open-Meteo could not be reached. Try again in a moment.";
    }
    paintMoon();
  };

  const run = () => {
    const p = PLACES[place.value] || PLACES.oxford;
    void load(p.lat, p.lon, p.label);
  };
  place.addEventListener("change", run);
  root.querySelector<HTMLButtonElement>("[data-geo]")?.addEventListener("click", () => {
    if (!navigator.geolocation) { status.textContent = "This browser cannot share a location."; return; }
    status.textContent = "Asking for your location…";
    navigator.geolocation.getCurrentPosition(
      (pos) => { void load(pos.coords.latitude, pos.coords.longitude, "your location"); },
      () => { status.textContent = "Location was not shared. Using the selected town instead."; run(); },
    );
  });
  run();
}
