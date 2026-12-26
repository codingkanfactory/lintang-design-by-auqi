export const NON_ICON_EXPORTS: string[];
export interface CatalogEntry { name: string; aliases: string[] }
export function buildCatalog(ns: Record<string, unknown>): { catalog: CatalogEntry[]; totalExports: number; aliasExports: number; deprecatedAliases: string[] };
export const GROUP_NAMES: string[];
export function groupOf(name: string): string;
