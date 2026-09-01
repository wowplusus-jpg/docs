/**
 * Nominal typing helper. Human-readable codes (WOW-CTR-0001) and internal UUIDs
 * are both strings at runtime but must never be interchanged by accident
 * (MASTER_PROJECT_INSTRUCTIONS: "Use UUIDs internally, human-readable codes
 * separately for operations/search/reporting").
 */
export type Branded<T, Brand extends string> = T & { readonly __brand: Brand };

export type Uuid = Branded<string, 'Uuid'>;
