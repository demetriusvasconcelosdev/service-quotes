export const quoteTotal = (row: {
  qty: number;
  unit: number;
  discount: number;
}) => Math.round((row.qty * row.unit * (100 - row.discount)) / 100);
