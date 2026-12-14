export interface NavItem {
  to: string
  label: string
}

export const primaryNav: NavItem[] = [
  { to: '/projets', label: 'Projets' },
  { to: '/engineering', label: 'Engineering' },
  { to: '/agentic', label: 'Agentic' },
  { to: '/lab', label: 'Lab' },
  { to: '/parcours', label: 'Parcours' },
  { to: '/contact', label: 'Contact' },
]
