export function sum(prices) {
  return prices.reduce((all, price) => all + price, 0);
}
