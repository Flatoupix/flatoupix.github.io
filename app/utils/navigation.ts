export interface NavItem {
  to: string
  label: string
}

export const primaryNav: NavItem[] = [
  { to: '/projets', label: 'Projets' },
  { to: '/engineering', label: 'Engineering' },
  { to: '/agentic', label: 'Agentic' },
  { to: '/parcours', label: 'Parcours' },
  { to: '/contact', label: 'Contact' },
]
