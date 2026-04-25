// Re-exports the full TSE universe under the legacy "EXTENDED_STOCKS" name
// so existing imports keep working.
import { TSE_UNIVERSE, TSE_UNIVERSE_MAP } from './tseUniverse.js';

export const EXTENDED_STOCKS = TSE_UNIVERSE;
export const EXTENDED_MAP = TSE_UNIVERSE_MAP;
