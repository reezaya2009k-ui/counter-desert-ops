/**
 * Protocol constants for counter-desert-ops.
 *
 * This module is the editable source of truth for protocol metadata.
 * The standalone index.html contains the same constants inline so the
 * downloaded file keeps working offline without a module loader.
 */
export const COUNTER_DESERT_OPS_PROTOCOL =
  "Browser FPS round protocol with team economy, buy menu, armor and weapons, bot opponents, radar, kill feed, and touch/keyboard controls";
// Protocol text describes implemented systems only; planned online
// features must not be added here until they actually ship.

/** Semantic version of the save/protocol contract. */
export const COUNTER_DESERT_OPS_PROTOCOL_VERSION = "0.1.0";

/**
 * Recommended interval, in seconds, for reviewing balance, content,
 * and save compatibility. 7200 seconds = 2 hours during active
 * development; it never upgrades a save automatically.
 */
export const PROTOCOL_UPGRADE_FREQUENCY = 7200;
