import kitImage from '../assets/generated/arivya-wellness-kit.svg'
import capsuleImage from '../assets/generated/arivya-shilajit-capsules.svg'
import oilImage from '../assets/generated/arivya-oil.svg'
import herbalCapsuleImage from '../assets/generated/arivya-herbal-capsules.svg'
import juiceImage from '../assets/generated/arivya-herbal-juice.svg'
import essentialsImage from '../assets/generated/arivya-botanicals.svg'
import stillLifeImage from '../assets/generated/arivya-still-life.svg'
import botanicalsImage from '../assets/generated/arivya-botanicals.svg'
import oilSceneImage from '../assets/generated/arivya-oil.svg'

const originalGalleryImages = [stillLifeImage, botanicalsImage, oilSceneImage]

export const previewProducts = [
  {
    slug: 'mens-wellness-kit',
    name: "Men's Wellness Kit",
    category: "Men's Wellness Kits",
    description: 'A considered collection of everyday wellness essentials, presented together in one thoughtfully assembled kit.',
    price: 2499,
    rating: null,
    reviewCount: 0,
    badge: 'Signature set',
    image: kitImage,
    details: ['A curated wellness set', 'Clear product information', 'Discreet delivery'],
  },
  {
    slug: 'shilajit-capsules',
    name: 'Shilajit Capsules',
    category: 'Shilajit Collection',
    description: 'A convenient capsule format featuring shilajit as part of a considered daily wellness routine.',
    price: 1199,
    rating: null,
    reviewCount: 0,
    badge: 'Bestseller',
    image: capsuleImage,
    details: ['Capsule format', 'See product packaging for ingredients', 'Follow the manufacturer’s directions'],
  },
  {
    slug: 'shilajit-wellness-oil',
    name: 'Shilajit Wellness Oil',
    category: 'Wellness Oils',
    description: 'A botanical oil presented as part of Arivya’s modern Ayurvedic wellness collection.',
    price: 999,
    rating: null,
    reviewCount: 0,
    badge: '',
    image: oilImage,
    details: ['Oil format', 'See product packaging for ingredients', 'Follow the manufacturer’s directions'],
  },
  {
    slug: 'herbal-wellness-capsules',
    name: 'Herbal Wellness Capsules',
    category: 'Herbal Supplements',
    description: 'A convenient capsule option for those who prefer a simple, consistent wellness routine.',
    price: 899,
    rating: null,
    reviewCount: 0,
    badge: 'Everyday essential',
    image: herbalCapsuleImage,
    details: ['Capsule format', 'See product packaging for ingredients', 'Follow the manufacturer’s directions'],
  },
  {
    slug: 'herbal-wellness-juice',
    name: 'Herbal Wellness Juice',
    category: 'Herbal Essentials',
    description: 'A herbal wellness product in a ready-to-use liquid format. Refer to the product label for complete details.',
    price: 699,
    rating: null,
    reviewCount: 0,
    badge: '',
    image: juiceImage,
    details: ['Liquid format', 'See product packaging for ingredients', 'Follow the manufacturer’s directions'],
  },
  {
    slug: 'ayurvedic-wellness-essentials',
    name: 'Ayurvedic Wellness Essentials',
    category: 'Men’s Wellness',
    description: 'A thoughtfully presented addition to the Arivya collection, designed for modern everyday routines.',
    price: 1499,
    rating: null,
    reviewCount: 0,
    badge: 'Explore',
    image: essentialsImage,
    details: ['Thoughtfully presented', 'See product packaging for ingredients', 'Follow the manufacturer’s directions'],
  },
]

export function getProductSlug(product) {
  return product.slug || product._id
}

export function getProductImage(product) {
  const firstImage = product.images?.[0]
  return product.image || (typeof firstImage === 'string' ? firstImage : firstImage?.url) || kitImage
}

export function getProductGallery(product) {
  const additionalImages = (product.images || [])
    .slice(1)
    .map((image) => typeof image === 'string' ? image : image?.url)
    .filter(Boolean)
  const category = String(product.category?.name || product.category || '').toLowerCase()
  const featuredOriginal = category.includes('oil') ? oilSceneImage : category.includes('capsule') || category.includes('shilajit') ? botanicalsImage : stillLifeImage
  const otherOriginals = originalGalleryImages.filter((image) => image !== featuredOriginal)

  return [...new Set([getProductImage(product), ...additionalImages, featuredOriginal, ...otherOriginals])].slice(0, 3)
}

export function getProductPrice(product) {
  return product.discountPrice || product.price || 0
}

export function getProductRating(product) {
  return product.rating ?? product.ratings?.average ?? null
}
