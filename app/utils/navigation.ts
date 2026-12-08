export interface NavItem {
  to: string
  label: string
}

export const primaryNav: NavItem[] = [
  { to: '/projets', label: 'Projets' },
  { to: '/engineering', label: 'Engineering' },
  { to: '/agentic', label: 'Agentic' },
  { to: '/game-lab', label: 'Game Lab' },
  { to: '/product-lab', label: 'Product Lab' },
  { to: '/parcours', label: 'Parcours' },
  { to: '/contact', label: 'Contact' },
]
