/**
 * Central pricing multiplier ("Web Factor").
 * Changing WEB_FACTOR automatically scales every option across /calculator.
 * Keep this value in code only so visitors never see or edit the base factor.
 */
export const WEB_FACTOR = 1000;

export interface CalculatorOption {
  id: string;
  label: string;
  multiplier: number;
}

export const PHASE1_CONFIG = {
  homepageBaseMultiplier: 3.5, // ₹3,500 at WEB_FACTOR = 1000
  designRevisionMultiplier: 1.5, // ₹1,500 per optional design revision
  devRevisionMultiplier: 2.5, // ₹2,500 per optional development revision
};

export const PAGE_OPTIONS: CalculatorOption[] = [
  { id: 'page-about', label: 'About Page', multiplier: 2.5 },
  { id: 'page-services', label: 'Services Page', multiplier: 2.5 },
  { id: 'page-contact', label: 'Contact Page', multiplier: 1.5 },
  { id: 'page-terms', label: 'Terms & Policy Pages', multiplier: 0.5 },
  { id: 'page-blog-archive', label: 'Blog Archive Page', multiplier: 1.5 },
  { id: 'page-single-post', label: 'Single Post Page', multiplier: 1.5 },
  { id: 'page-products-archive', label: 'Products Archive Page', multiplier: 1.5 },
  { id: 'page-single-product', label: 'Single Product Page', multiplier: 1.5 },
  { id: 'page-product-search', label: 'Product Search Page', multiplier: 1.5 },
  { id: 'page-user-account', label: 'User Account Pages', multiplier: 4.5 },
];

export const PHASE2_CONFIG = {
  additionalMajorPageMultiplier: 2, // ₹2,000 per additional major page
  additionalMinorPageMultiplier: 1, // ₹1,000 per additional minor page
  additionalDesignRevMultiplier: 0.5, // ₹500 per page per design revision
  devRevisionMultiplier: 1.5, // ₹1,500 per page per development revision
};

export const FUNCTIONALITY_OPTIONS: CalculatorOption[] = [
  { id: 'fn-dashboard', label: 'Dashboard', multiplier: 1.5 },
  { id: 'fn-payment', label: 'Payment Integration', multiplier: 1.5 },
  { id: 'fn-chatbot', label: 'Chatbot Integration', multiplier: 1.5 },
  { id: 'fn-filtering', label: 'Product Filtering', multiplier: 1.5 },
  { id: 'fn-shipping', label: 'Shipping Integration', multiplier: 1.5 },
];

export const MOBILE_OPT_CONFIG = {
  homepageMultiplier: 1.5, // 1.5× WEB_FACTOR (₹1,500) for Homepage
  perPageMultiplier: 1, // 1× WEB_FACTOR (₹1,000) per other page
  revisionMultiplier: 0.5, // 0.5× WEB_FACTOR (₹500) per page per mobile revision
};

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
