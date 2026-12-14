import news from "../data/dailyNews.json";
import type { CategoryId } from "../data/categories";

export interface NewsLink {
  kind: "paper" | "news";
  label: string;
  url: string;
}

export interface NewsItem {
  id: string;
  date: string;
  category: CategoryId;
  species: string;
  headline: string;
  summary: string;
  why: string;
  links: NewsLink[];
}

/** Newest first. To add a story, append an object to src/data/dailyNews.json. */
export function loadNews(): NewsItem[] {
  return [...(news as NewsItem[])].sort((a, b) => b.date.localeCompare(a.date));
}
