/**
 * Grandes étapes du parcours. Volontairement sans employeur, intitulé
 * ni date au-delà de 2009 : la chronologie détaillée viendra du CV.
 */
export interface TimelineStep {
  period: string
  title: string
  focus: string
}

export const trajectory: TimelineStep[] = [
  { period: '2009', title: 'Design graphique', focus: 'Composition, typographie, hiérarchie visuelle.' },
  { period: 'Ensuite', title: 'UX / UI', focus: 'Partir des usages, concevoir des parcours et des interfaces.' },
  { period: 'Ensuite', title: 'Développement front-end', focus: 'Construire les interfaces, Vue.js en particulier.' },
  { period: 'Aujourd\'hui', title: 'Architecture et leadership technique', focus: 'Design systems, DX, transmission ; vers un rôle de Lead Frontend.' },
]
