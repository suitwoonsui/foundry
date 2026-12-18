/**
 * The names.
 *
 * One owner, so the rebrand is one edit instead of seven.
 *
 * The ecosystem name leads and the product name follows, so the product reads
 * "SuiTwo Community Foundry" and, once the ecosystem is renamed, it reads
 * "<new name> Community Foundry" without any other change. The ecosystem name
 * is the part the rebrand replaces. The product name is the part that stays.
 *
 * Nothing outside this module writes a name out.
 */

export const ECOSYSTEM_NAME = "SuiTwo";

export const PRODUCT_NAME = "Community Foundry";

/** The full name, ecosystem first. Used wherever the name is one string. */
export const PRODUCT_FULL_NAME = `${ECOSYSTEM_NAME} ${PRODUCT_NAME}`;

/** The line under the wordmark. */
export const PRODUCT_TAGLINE = "Choose what we build together.";

/**
 * The mark.
 *
 * One swap point for the rebrand: drop the file in and every surface that
 * shows it follows. It stays null until the mark ships, and the wordmark
 * stands alone in the meantime.
 */
export const PRODUCT_MARK_SRC: string | null = null;
