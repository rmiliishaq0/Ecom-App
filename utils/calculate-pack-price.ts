const getToolDiscount = (count: number) => {
  return Math.min(Math.max(count - 1, 0) * 0.05, 0.25);
};

const getDurationDiscount = (months: number) => {
  if (months >= 12) return 0.15;
  if (months >= 6) return 0.10;
  if (months >= 3) return 0.05;
  return 0;
};

export const calculatePackPrice = (
  subtotal: number,
  toolCount: number,
  months: number
) => {
  const toolDiscount = getToolDiscount(toolCount);
  const durationDiscount = getDurationDiscount(months);

  const totalDiscount = 1 - (1 - toolDiscount) * (1 - durationDiscount);

  const discountAmount = subtotal * totalDiscount;
  const total = subtotal - discountAmount;

  return {
    subtotal,
    toolDiscount,
    durationDiscount,
    totalDiscount,
    discountAmount,
    total,
  };
};