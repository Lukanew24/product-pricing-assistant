const productName = "Xion";
let costPerUnit = 350.00;
let basePrice = 600.00;
let discountRate = .25;
let salesTaxRate = .7;
let fixedMonthlyCosts = 40.00;

let discountedPrice = basePrice * (1-discountRate);
let finalPriceWithTax = discountedPrice * (1 + salesTaxRate);
let profitPerUnit = finalPriceWithTax - costPerUnit;
let breakEvenUnits = Math.ceil(fixedMonthlyCosts / profitPerUnit);
let isProfitablePerUnit = Boolean(profitPerUnit > 0);

console.log(productName + " - Product Name");
console.log(discountedPrice.toFixed(2) + " - Discounted Price(before tax)");
console.log(finalPriceWithTax.toFixed(2) + " - Final price with Tax");
console.log(profitPerUnit.toFixed(2) + " - Profit Per Unit");
console.log(breakEvenUnits + " - Break Even Units(integer)");
console.log(isProfitablePerUnit + " - Per-unit profitability (True/False)");