/**
 * Logic for SIA NFC hardware configuration, pricing estimation, and order batch calculation.
 */

export type HardwareMaterial = 'matte-black' | 'natural-oak' | 'tactile-linen' | 'brushed-brass';
export type ChipProtocol = 'ntag424' | 'ntag216' | 'ntag213';

export interface HardwareConfig {
  material: HardwareMaterial;
  chip: ChipProtocol;
  quantity: number;
  customDeboss: boolean;
  cloudSyncSubscription: boolean;
}

export interface QuoteBreakdown {
  unitBasePrice: number;
  materialSurcharge: number;
  chipSurcharge: number;
  debossFeePerUnit: number;
  discountPercentage: number;
  hardwareTotal: number;
  cloudServiceFee: number;
  grandTotal: number;
  estimatedLeadDays: number;
}

const MATERIAL_SURCHARGES: Record<HardwareMaterial, number> = {
  'tactile-linen': 0, // base material
  'matte-black': 8,   // anodized coating
  'natural-oak': 14,  // milled solid wood plinth
  'brushed-brass': 22 // solid precision-milled metal
};

const CHIP_SURCHARGES: Record<ChipProtocol, number> = {
  'ntag213': 0,
  'ntag216': 4,
  'ntag424': 9 // DNA cryptographic authentication chip
};

export function getVolumeDiscount(quantity: number): number {
  if (quantity >= 500) return 0.25;
  if (quantity >= 100) return 0.20;
  if (quantity >= 50) return 0.15;
  if (quantity >= 20) return 0.10;
  if (quantity >= 5) return 0.05;
  return 0;
}

export function calculateHardwareQuote(config: HardwareConfig): QuoteBreakdown {
  const quantity = Math.max(1, Math.floor(config.quantity));
  const unitBasePrice = 35; // base price in USD
  const materialSurcharge = MATERIAL_SURCHARGES[config.material] ?? 0;
  const chipSurcharge = CHIP_SURCHARGES[config.chip] ?? 0;
  const debossFeePerUnit = config.customDeboss ? 6 : 0;

  const rawUnitCost = unitBasePrice + materialSurcharge + chipSurcharge + debossFeePerUnit;
  const discount = getVolumeDiscount(quantity);
  const discountedUnitCost = rawUnitCost * (1 - discount);
  const hardwareTotal = Math.round(discountedUnitCost * quantity * 100) / 100;

  // Cloud management portal (dynamic redirection, telemetry dashboard)
  const cloudServiceFee = config.cloudSyncSubscription ? (quantity > 10 ? 80 : 45) : 0;
  const grandTotal = Math.round((hardwareTotal + cloudServiceFee) * 100) / 100;

  // Estimated lead time in business days
  let leadDays = 4;
  if (config.material === 'natural-oak' || config.material === 'brushed-brass') leadDays += 3;
  if (config.customDeboss) leadDays += 2;
  if (quantity > 100) leadDays += 4;

  return {
    unitBasePrice,
    materialSurcharge,
    chipSurcharge,
    debossFeePerUnit,
    discountPercentage: Math.round(discount * 100),
    hardwareTotal,
    cloudServiceFee,
    grandTotal,
    estimatedLeadDays: leadDays
  };
}

export interface InquiryFormData {
  name: string;
  business: string;
  contact: string;
  service: string;
  description?: string;
}

export function validateInquiry(data: InquiryFormData): { isValid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  if (!data.name || data.name.trim().length < 2) {
    errors.name = 'Please provide your full name (at least 2 characters).';
  }

  if (!data.business || data.business.trim().length < 2) {
    errors.business = 'Please provide your business or practice name.';
  }

  if (!data.contact || data.contact.trim().length < 5) {
    errors.contact = 'Please provide a valid email or phone number.';
  }

  if (!data.service || data.service.trim().length === 0) {
    errors.service = 'Please select a required service category.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}
