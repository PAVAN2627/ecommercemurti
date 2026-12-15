import type { Product } from '../types';
import type { Lang } from '../i18n';

export function formatPrice(price: number): string {
  return '₹' + price.toLocaleString('en-IN');
}

export function effectivePrice(product: Product): number {
  return product.discount_price ?? product.price;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 60);
}

export function buildWhatsAppUrl(
  whatsappNumber: string,
  message: string
): string {
  const number = whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function productOrderMessage(
  product: Product,
  whatsappNumber: string,
  productUrl: string,
  lang: Lang
): string {
  const price = formatPrice(effectivePrice(product));
  if (lang === 'en') {
    return [
      'Hello, I would like to order the following idol.',
      '',
      `Product name: ${product.name}`,
      `Product ID: ${product.sku}`,
      `Price: ${price}`,
      `Product link: ${productUrl}`,
      '',
      'Please share more details.',
    ].join('\n');
  }
  if (lang === 'hi') {
    return [
      'नमस्कार, मुझे निम्नलिखित मूर्ति ऑर्डर करनी है।',
      '',
      `उत्पाद का नाम: ${product.name}`,
      `उत्पाद ID: ${product.sku}`,
      `कीमत: ${price}`,
      `उत्पाद लिंक: ${productUrl}`,
      '',
      'कृपया अधिक जानकारी दें।',
    ].join('\n');
  }
  return [
    'नमस्कार, मला खालील मूर्ती ऑर्डर करायची आहे.',
    '',
    `उत्पादनाचे नाव: ${product.name}`,
    `उत्पादन ID: ${product.sku}`,
    `किंमत: ${price}`,
    `उत्पादन लिंक: ${productUrl}`,
    '',
    'कृपया अधिक माहिती द्यावी.',
  ].join('\n');
}

export function generalEnquiryMessage(
  businessName: string,
  lang: Lang
): string {
  if (lang === 'en') {
    return `Hello, I would like more information about the brass idols from ${businessName}. Please contact me.`;
  }
  if (lang === 'hi') {
    return `नमस्कार, मुझे ${businessName} की पीतल मूर्तियों के बारे में जानकारी चाहिए। कृपया संपर्क करें।`;
  }
  return `नमस्कार, मला ${businessName} यांच्याकडून पितळी मूर्तीबद्दल माहिती हवी आहे. कृपया संपर्क करावा.`;
}
