import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateHardwareQuote, getVolumeDiscount, validateInquiry } from './nfc-pricing';

test('volume discount calculates correctly across tiers', () => {
  assert.equal(getVolumeDiscount(1), 0);
  assert.equal(getVolumeDiscount(4), 0);
  assert.equal(getVolumeDiscount(5), 0.05);
  assert.equal(getVolumeDiscount(20), 0.10);
  assert.equal(getVolumeDiscount(50), 0.15);
  assert.equal(getVolumeDiscount(100), 0.20);
  assert.equal(getVolumeDiscount(600), 0.25);
});

test('calculateHardwareQuote calculates base card single unit', () => {
  const quote = calculateHardwareQuote({
    material: 'tactile-linen',
    chip: 'ntag213',
    quantity: 1,
    customDeboss: false,
    cloudSyncSubscription: false
  });

  assert.equal(quote.unitBasePrice, 35);
  assert.equal(quote.materialSurcharge, 0);
  assert.equal(quote.chipSurcharge, 0);
  assert.equal(quote.hardwareTotal, 35);
  assert.equal(quote.grandTotal, 35);
  assert.equal(quote.discountPercentage, 0);
});

test('calculateHardwareQuote adds NTAG424 DNA cryptographic surcharge and material surcharge', () => {
  const quote = calculateHardwareQuote({
    material: 'matte-black', // +8
    chip: 'ntag424',       // +9
    quantity: 10,          // 5% discount (10 units is in 5-19 bracket = 5%)
    customDeboss: true,    // +6
    cloudSyncSubscription: true // +45
  });

  // raw unit cost = 35 + 8 + 9 + 6 = 58
  // 5% discount = 58 * 0.95 = 55.10
  // hardwareTotal = 55.10 * 10 = 551.00
  // grandTotal = 551 + 45 = 596.00
  assert.equal(quote.discountPercentage, 5);
  assert.equal(quote.hardwareTotal, 551);
  assert.equal(quote.grandTotal, 596);
});

test('validateInquiry flags invalid and accepts valid inputs', () => {
  const invalid = validateInquiry({
    name: '',
    business: 'A',
    contact: '12',
    service: ''
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.business);
  assert.ok(invalid.errors.contact);
  assert.ok(invalid.errors.service);

  const valid = validateInquiry({
    name: 'Anand Varma',
    business: 'Varma Architecture',
    contact: 'anand@varma.in',
    service: 'NFC Products'
  });
  assert.equal(valid.isValid, true);
  assert.equal(Object.keys(valid.errors).length, 0);
});
