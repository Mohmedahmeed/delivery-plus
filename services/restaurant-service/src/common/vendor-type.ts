export const VENDOR_TYPES = ['restaurant', 'cafe', 'boulangerie', 'boucherie', 'grande_surface', 'marche'] as const;
export type VendorType = (typeof VENDOR_TYPES)[number];

