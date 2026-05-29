import { calcSubtotal, calcShipping, calcGrandTotal } from '@/lib/calculations';

const sampleItems = [
  { price: 12.50, quantity: 3 }, // Ocean Wave  → 37.50
  { price:  8.00, quantity: 2 }, // Forest Fern → 16.00
  { price: 15.00, quantity: 2 }, // Terracotta  → 30.00
  { price: 10.00, quantity: 1 }, // Yellow Star → 10.00
];

describe('calcSubtotal', () => {
  it('sums price × quantity for each item', () => {
    expect(calcSubtotal(sampleItems)).toBeCloseTo(93.5);
  });

  it('returns 0 for an empty cart', () => {
    expect(calcSubtotal([])).toBe(0);
  });

  it('handles a single item correctly', () => {
    expect(calcSubtotal([{ price: 15, quantity: 4 }])).toBe(60);
  });
});

describe('calcShipping', () => {
  it('charges $25 when subtotal is below the threshold', () => {
    expect(calcShipping(93.5)).toBe(25);
    expect(calcShipping(0)).toBe(25);
    expect(calcShipping(499.99)).toBe(25);
  });

  it('charges $25 when subtotal is exactly $500 (not strictly greater)', () => {
    expect(calcShipping(500)).toBe(25);
  });

  it('is free ($0) when subtotal exceeds $500', () => {
    expect(calcShipping(500.01)).toBe(0);
    expect(calcShipping(1000)).toBe(0);
  });
});

describe('calcGrandTotal', () => {
  it('equals subtotal + shipping for a normal order', () => {
    const subtotal = calcSubtotal(sampleItems); // 93.50
    const shipping = calcShipping(subtotal);    // 25.00
    expect(calcGrandTotal(sampleItems)).toBeCloseTo(subtotal + shipping);
    expect(calcGrandTotal(sampleItems)).toBeCloseTo(118.5);
  });

  it('equals just the subtotal when shipping is free', () => {
    const bigOrder = [{ price: 100, quantity: 6 }]; // subtotal = 600
    const subtotal = calcSubtotal(bigOrder);
    expect(calcGrandTotal(bigOrder)).toBe(subtotal);
  });

  it('returns 25 for an empty cart (0 subtotal + $25 shipping)', () => {
    expect(calcGrandTotal([])).toBe(25);
  });
});
