import type { DiagramKey } from "./diagrams";
import type { Ref } from "./refs";

export type SectionId =
  | "anatomy" | "evolution" | "feathers" | "feeding" | "communication"
  | "migration" | "behaviour" | "habitats" | "development" | "reproduction";

export const sectionOrder: { id: SectionId; label: string; short: string }[] = [
  { id: "anatomy", label: "Anatomy and physiology", short: "Anatomy & physiology" },
  { id: "evolution", label: "Evolution", short: "Evolution" },
  { id: "feathers", label: "Feathers and flight", short: "Feathers & flight" },
  { id: "feeding", label: "Feeding", short: "Feeding" },
  { id: "communication", label: "Communication", short: "Communication" },
  { id: "migration", label: "Migration", short: "Migration" },
  { id: "behaviour", label: "Behaviour", short: "Behaviour" },
  { id: "habitats", label: "Habitats", short: "Habitats" },
  { id: "development", label: "Development", short: "Development" },
  { id: "reproduction", label: "Reproduction", short: "Reproduction" },
];

/**
 * One bird page. Text may contain citation markers like [[bto-robin]] or [[bto-robin|xu2021]],
 * which become numbered links to the page's reference list. Plain text plus <em> only.
 */
export interface BirdContent {
  slug: string;
  name: string;
  sci: string;
  /** e.g. "Muscicapidae" */
  family: string;
  /** e.g. "Old World flycatchers and chats" */
  familyCommon: string;
  order: string;
  /** RSPB page slug when it differs from the BTO one */
  rspbSlug?: string;
  /** extra quick-facts rows (label, value, citation keys separated by |); BTO rows are added automatically */
  facts?: [string, string, string][];
  intro: string;
  sections: Record<Exclude<SectionId, "reproduction">, string[]>;
  reproduction: {
    mating: string[];
    courtship: string[];
    eggs: string[];
    nesting: string[];
    hatching: string[];
    care: string[];
  };
  /** species notes for the diagrams, keyed by diagram then part id */
  notes?: Partial<Record<DiagramKey, Record<string, string>>>;
  /** extra references only this bird uses */
  extraRefs?: Record<string, Ref>;
}
