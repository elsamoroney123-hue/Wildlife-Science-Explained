/** Plants, fungi and microbes do not get a sound player, even if iNaturalist has a clip. */

const SILENT = /\b(plantae|plants?|trees?|fungi|fungus|chromista|protozoa|bacteria|archaea|viruses?|microbes?)\b/i;

export function taxonMayHaveSound(...labels: Array<string | string[] | undefined | null>): boolean {
  const text = labels
    .flatMap((label) => (Array.isArray(label) ? label : [label]))
    .filter((label): label is string => Boolean(label && label.trim()))
    .join(" ");
  if (!text) return true;
  return !SILENT.test(text);
}
