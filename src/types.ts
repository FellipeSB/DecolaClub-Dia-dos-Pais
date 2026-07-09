/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface InclusionItem {
  id: string;
  text: string;
  isExclusive?: boolean;
}

export interface CollectionItem {
  id: string;
  title: string;
  subtitle: string;
  placeholderPath: string;
  iconName: "gift" | "mug" | "sparkles" | "image" | "layout" | "package" | "award" | "heart";
}

export interface SupportCardItem {
  id: string;
  title: string;
  text: string;
  iconType: "support" | "immediate" | "lifetime";
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
