/**
 * Portfolio Type Definitions
 */

export interface ProjectMeta {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly tags: readonly string[];
  readonly description: string;
  readonly link?: string;
}

export interface PortfolioConfig {
  readonly author: string;
  readonly currentYear: number;
  readonly location: string;
  readonly email: string;
}

export interface YearUpdateResult {
  readonly success: boolean;
  readonly year: number;
  readonly elementId: string;
}
