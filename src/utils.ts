/**
 * Portfolio Client Utilities
 * Structured client error resilience and modular entrypoint helpers
 */

import type { YearUpdateResult } from './types';

/**
 * Safely updates the copyright year element in the DOM with resilient error handling.
 *
 * @param elementId The DOM element ID to update (defaults to 'year')
 * @param date Optional custom Date object for deterministic testing
 * @returns YearUpdateResult containing execution status and applied year
 */
export function updateCopyrightYear(elementId = 'year', date: Date = new Date()): YearUpdateResult {
  const currentYear = date.getFullYear();

  try {
    if (typeof document === 'undefined') {
      return {
        success: false,
        year: currentYear,
        elementId
      };
    }

    const targetElement = document.getElementById(elementId);
    if (!targetElement) {
      return {
        success: false,
        year: currentYear,
        elementId
      };
    }

    targetElement.textContent = String(currentYear);
    return {
      success: true,
      year: currentYear,
      elementId
    };
  } catch (error) {
    if (typeof console !== 'undefined' && console.warn) {
      console.warn(`[Portfolio] Failed to update copyright year for #${elementId}:`, error);
    }
    return {
      success: false,
      year: currentYear,
      elementId
    };
  }
}

/**
 * Safely initializes portfolio client features once the DOM is ready.
 */
export function initPortfolio(): void {
  try {
    if (typeof document === 'undefined') {
      return;
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        updateCopyrightYear();
      });
    } else {
      updateCopyrightYear();
    }
  } catch (error) {
    if (typeof console !== 'undefined' && console.error) {
      console.error('[Portfolio] Initialization error:', error);
    }
  }
}
