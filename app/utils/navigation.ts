export interface NavItem {
  to: string
  label: string
}

export const primaryNav: NavItem[] = [
  { to: '/projets', label: 'Projets' },
  { to: '/jouer', label: 'Jouer' },
  { to: '/engineering', label: 'Engineering' },
  { to: '/agentic', label: 'Agentic' },
  { to: '/musique', label: 'Musique' },
  { to: '/parcours', label: 'Profil' },
  { to: '/contact', label: 'Contact' },
]
