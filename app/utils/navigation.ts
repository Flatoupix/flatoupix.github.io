export interface NavItem {
  to: string
  label: string
}

export const primaryNav: NavItem[] = [
  { to: '/projets', label: 'Projets' },
  { to: '/engineering', label: 'Engineering' },
  { to: '/agentic', label: 'Agentic' },
  { to: '/musique', label: 'Musique' },
  { to: '/parcours', label: 'Parcours' },
  { to: '/contact', label: 'Contact' },
]
