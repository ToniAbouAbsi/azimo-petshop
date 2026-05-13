/**
 * AZIMO PET SHOP - Dynamic WhatsApp Link Generator
 * Matches the flat JSON structure provided.
 */
export const generateWhatsAppLink = (adminPhone, orderData) => {
  // 1. Safety Check: Ensure orderData exists
  if (!orderData || !orderData.items) {
    console.error('WhatsApp Link Error: Order items are missing');
    return '';
  }

  // 2. Destructure directly from the top level (based on your JSON)
  const {
    items,
    subtotal,
    total,
    discountAmount,
    discountPercent,
    isLoyaltyEnabled,
  } = orderData;

  // 3. Format Admin Phone
  const formattedPhone = adminPhone
    ? adminPhone.toString().replace(/\D/g, '')
    : '97333000000';

  // 4. Item Summary (Uses item.quantity from your JSON)
  const itemSummary = items
    .map(
      (item) =>
        `• ${item.name} (x${item.quantity}) - $${(parseFloat(item.price) * item.quantity).toFixed(2)}`,
    )
    .join('\n');

  // 5. Pricing logic (Respects isLoyaltyEnabled toggle)
  let pricingSummary = `Subtotal: $${parseFloat(subtotal).toFixed(2)}`;

  if (isLoyaltyEnabled && discountPercent > 0) {
    pricingSummary += `\nTier Discount (${discountPercent}%): -$${parseFloat(discountAmount).toFixed(2)}`;
    pricingSummary += `\n*Final Total: $${parseFloat(total).toFixed(2)}*`;
  } else {
    // If loyalty is disabled, we show the subtotal as the total
    pricingSummary += `\n*Total: $${parseFloat(subtotal).toFixed(2)}*`;
  }

  const message = `*NEW ORDER - AZIMO PET SHOP* 🐾
--------------------------------
*Items:*
${itemSummary}

--------------------------------
${pricingSummary}

_Please confirm my order!_`;

  return `https://wa.me/${formattedPhone}?text=${encodeURIComponent(message)}`;
};
