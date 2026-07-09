import type { Category } from '@/types'

export const categories: Category[] = [
  { id: 'cat-1', slug: 'aroids', name: 'Aroids', parentSlug: null },
  { id: 'cat-2', slug: 'succulents', name: 'Succulents', parentSlug: null },
  { id: 'cat-3', slug: 'exotic-palms', name: 'Exotic Palms', parentSlug: null },
  { id: 'cat-4', slug: 'rare-foliage', name: 'Rare Foliage', parentSlug: null },

  { id: 'cat-5', slug: 'variegated-monstera', name: 'Variegated Monstera', parentSlug: 'aroids' },
  {
    id: 'cat-6',
    slug: 'variegated-philodendron',
    name: 'Variegated Philodendron',
    parentSlug: 'aroids',
  },
  { id: 'cat-7', slug: 'rare-anthurium', name: 'Rare Anthurium', parentSlug: 'aroids' },

  { id: 'cat-8', slug: 'rare-euphorbia', name: 'Rare Euphorbia', parentSlug: 'succulents' },
  {
    id: 'cat-9',
    slug: 'variegated-succulents',
    name: 'Variegated Succulents',
    parentSlug: 'succulents',
  },
]
