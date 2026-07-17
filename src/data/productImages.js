// High-quality Unsplash product images for each category
const phoneImages = [
  'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1546054454-aa26e2b734c7?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1589492477829-5e65395b66cc?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1632661674596-df8be9a1a1c8?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1598965402089-897ce52e8355?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1520906378981-e2b3bfc08fa8?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1567581935884-3349723552ca?w=400&h=400&fit=crop',
];

const audioImages = [
  'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=400&h=400&fit=crop',
];

const speakerImages = [
  'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=400&h=400&fit=crop',
];

const watchImages = [
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1546868871-af0de0ae72e7?w=400&h=400&fit=crop',
];

const accessoryImages = [
  'https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&h=400&fit=crop',
];

// Simple hash function to get deterministic image index
function hashId(id) {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    const char = id.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return Math.abs(hash);
}

// Returns a high-quality Unsplash URL based on product category and id
export function getProductImage(product) {
  const idx = hashId(product.id);

  if (['airpods', 'earbuds'].includes(product.category)) {
    return audioImages[idx % audioImages.length];
  }
  if (product.category === 'speakers') {
    return speakerImages[idx % speakerImages.length];
  }
  if (product.category === 'watches') {
    return watchImages[idx % watchImages.length];
  }
  if (product.category === 'accessories') {
    return accessoryImages[idx % accessoryImages.length];
  }

  // Default to phone images for all phone categories
  return phoneImages[idx % phoneImages.length];
}

// Mapping of product IDs to specific curated images for variety
const curatedImages = {
  'iphone-16-pro-max': phoneImages[0],
  'iphone-16-pro': phoneImages[1],
  'iphone-16-plus': phoneImages[2],
  'iphone-16': phoneImages[3],
  'iphone-15-pro-max': phoneImages[4],
  'iphone-15-pro': phoneImages[5],
  'iphone-15-plus': phoneImages[6],
  'iphone-15': phoneImages[7],
  'iphone-14-pro-max': phoneImages[8],
  'iphone-14-pro': phoneImages[9],
  'iphone-14-plus': phoneImages[10],
  'iphone-14': phoneImages[11],
  'iphone-13-pro-max': phoneImages[0],
  'iphone-13-pro': phoneImages[1],
  'iphone-13': phoneImages[2],
  'iphone-13-mini': phoneImages[3],
  'iphone-se-3': phoneImages[4],
  'iphone-12-pro-max': phoneImages[5],
  'iphone-12': phoneImages[6],
  'iphone-12-mini': phoneImages[7],
  'samsung-s24-plus': phoneImages[8],
  'samsung-s24': phoneImages[9],
  'samsung-s23-ultra': phoneImages[10],
  'samsung-s23-plus': phoneImages[11],
  'samsung-s23': phoneImages[0],
  'samsung-s23-fe': phoneImages[1],
  'samsung-s22-ultra': phoneImages[2],
  'samsung-s22-plus': phoneImages[3],
  'samsung-s22': phoneImages[4],
  'samsung-z-fold6': phoneImages[5],
  'samsung-z-flip6': phoneImages[6],
  'samsung-z-fold5': phoneImages[7],
  'samsung-z-flip5': phoneImages[8],
  'samsung-a55': phoneImages[9],
  'samsung-a35': phoneImages[10],
  'samsung-a25': phoneImages[11],
  'samsung-a15': phoneImages[0],
  'airpods-pro-2-usbc': audioImages[0],
  'airpods-4': audioImages[1],
  'airpods-3': audioImages[2],
  'airpods-2': audioImages[0],
  'airpods-max': audioImages[1],
  'galaxy-buds-3-pro': audioImages[2],
  'galaxy-buds-3': audioImages[0],
  'galaxy-buds-fe': audioImages[1],
  'redmi-buds-5-pro': audioImages[2],
  'xiaomi-buds-5-pro': audioImages[0],
  'jbl-tune-beam': audioImages[1],
  'sony-wh-1000xm5': audioImages[2],
};

export function getCuratedProductImage(product) {
  if (curatedImages[product.id]) {
    return curatedImages[product.id];
  }
  return getProductImage(product);
}

export default getCuratedProductImage;
