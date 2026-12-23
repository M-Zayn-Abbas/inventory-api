// Stock calculation logic: remaining = quantity - sold
function isNonNegativeInteger(value) {
  return Number.isInteger(value) && value >= 0;
}

function calculateStock(quantity, sold) {
  if (!isNonNegativeInteger(quantity) || !isNonNegativeInteger(sold)) {
    throw new Error('quantity and sold must be non-negative integers');
  }
  if (sold > quantity) {
    throw new Error('sold cannot exceed quantity');
  }
  return quantity - sold;
}

module.exports = { calculateStock };
