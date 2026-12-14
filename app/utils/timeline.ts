/** Grandes étapes du parcours, tirées du CV (content/cv/cv.yml). */
export interface TimelineStep {
  period: string
  title: string
  focus: string
}

export const trajectory: TimelineStep[] = [
  { period: '2009 – 2015', title: 'Design graphique', focus: 'Infographie, webdesign, puis graphisme et ergonomie d\'un logiciel CRM.' },
  { period: '2016 – 2018', title: 'UX / UI', focus: 'Formation de chef de projet multimédia, recherche UX, maquettes et intégration.' },
  { period: '2018 – 2023', title: 'Développement front-end', focus: 'Introduction de Vue.js, framework interne, puis composants Vue et Nuxt pour l\'e-commerce.' },
  { period: '2023 – aujourd\'hui', title: 'Design system', focus: 'Composants Vue, outillage et accompagnement des équipes UX, produit et développement.' },
]
