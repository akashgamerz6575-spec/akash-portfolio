/**
 * Akash V Portfolio - Client Entry Point
 * Strict TypeScript module providing error resilience and automated DOM initialization.
 */

import { initPortfolio } from './utils';

export * from './types';
export * from './utils';

// Automatically initialize in browser contexts
initPortfolio();
