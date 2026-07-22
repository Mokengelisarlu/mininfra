
export interface NewsItem {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  type: "image" | "video";
  image: string;
  date: string;
  readTime: string;
  isFeatured?: boolean;
  videoUrl?: string;
}

export const newsItems: NewsItem[] = [
  {
    id: 7,
    title: "RDC : Vers le lancement des travaux de fibre optique sur l’axe Lubumbashi–Kasumbalesa",
    excerpt: "Le ministre Jean-Claude Sengaka-Fido a réuni les acteurs clés pour lever les contraintes techniques du déploiement de la fibre optique dans le Haut-Katanga.",
    content: `
      <p><strong>Lubumbashi, Haut-Katanga</strong> — La question du lancement des travaux d’installation de la fibre optique sur l’axe stratégique Lubumbashi–Kasumbalesa, long de plus de 100 kilomètres, était au centre d’une réunion de haut niveau présidée par le ministre provincial des Infrastructures, Travaux publics, Urbanisme, Habitat et Aménagement du territoire.</p>

      <p>Au cours de ces échanges, le ministre Jean-Claude Sengaka-Fido a réuni autour de la table les principaux acteurs impliqués dans la mise en œuvre de ce projet d’envergure. Parmi eux figuraient la Société Nationale d'Électricité (SNEL), l’Agence Congolaise des Grands Travaux (ACGT), l’Autorité de Régulation de la Poste et des Télécommunications du Congo (ARPTC), ainsi que la Société Congolaise des Postes et Télécommunications (SCPT). Les responsables régionaux de Orange, entreprise fortement impliquée dans l’exécution du projet, ont également pris part à la rencontre.</p>

      <div class="my-8 rounded-2xl bg-gray-50 p-6 border-l-4 border-drc-blue">
        <p class="italic text-gray-700">"Cette réunion avait pour objectif principal de lever les contraintes techniques et administratives qui freinent encore le démarrage effectif des travaux. Selon les conclusions, une descente sur le terrain impliquant l’ensemble des services concernés pourrait intervenir dans les tout prochains jours."</p>
      </div>

      <p>Cette étape marquera un tournant décisif vers la concrétisation du projet. Le ministre a réaffirmé l’engagement des autorités provinciales à accompagner cette initiative, tout en insistant sur la nécessité de protéger les intérêts des opérateurs économiques. Il a également appelé ces derniers à travailler en étroite collaboration avec les services de l’État afin de garantir une mise en œuvre harmonieuse.</p>

      <h3>Un corridor numérique stratégique</h3>
      <p>Considéré comme un projet structurant pour la région du Haut-Katanga, le déploiement de la fibre optique sur cet axe vise à améliorer significativement la connectivité numérique entre Lubumbashi et Kasumbalesa, un corridor économique majeur reliant la République démocratique du Congo à ses voisins de la région australe.</p>

      <p>Dossier technique et stratégique à la fois, ce projet reste désormais entre les mains des autorités techniques, chargées de définir les paramètres nécessaires pour son lancement effectif, dans l’intérêt de toutes les parties prenantes.</p>
    `,
    category: "Télécoms",
    type: "image",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200",
    date: "22 Avril 2024",
    readTime: "4 min",
    isFeatured: false
  },
  {
    id: 8,
    title: "RDC : Les provinces s’alignent sur la vision stratégique nationale lors de la conférence sur les infrastructures",
    excerpt: "Le ministre Jean-Claude SENGA KAFINDO a présenté à Kinshasa le bilan et les ambitions d'infrastructures pour le Haut-Katanga.",
    content: `
      <p><strong>Kinshasa</strong> — À l’occasion du cinquième panel consacré à la gouvernance locale et à l’accompagnement territorial dans la vision stratégique nationale, les gouverneurs des 26 provinces de la République démocratique du Congo ont dressé un état des lieux détaillé des infrastructures.</p>

      <p>Le ministre provincial des Infrastructures, <strong>Jean-Claude SENGA KAFINDO</strong>, a porté la voix du Haut-Katanga avec une intervention remarquée. Devant un parterre composé de responsables provinciaux et des services techniques de l’État, il a livré un exposé structuré sur les ponts, routes, et bâtiments administratifs illustrant les efforts entrepris sur le terrain.</p>

      <h3>Des ambitions chiffrées pour le Haut-Katanga</h3>
      <p>Ces réalisations s’inscrivent dans le plan d’action du gouverneur Martin Kazembe Shula. Parmi les actions projetées figurent :</p>
      
      <ul class="list-disc pl-6 space-y-2 my-4">
        <li>La construction de <strong>1 825 km</strong> de routes en terre stabilisée</li>
        <li>La construction de <strong>50 ponts</strong></li>
        <li>La réalisation de <strong>250 km</strong> de routes asphaltées reliant Lubumbashi, Likasi, Kasumbalesa</li>
        <li>La réhabilitation de <strong>720 km</strong> de routes asphaltées</li>
        <li>La construction de <strong>10 passerelles</strong> et 10 ouvrages de franchissement</li>
        <li>La réhabilitation et l’équipement de <strong>69 bâtiments</strong> administratifs</li>
      </ul>

      <div class="my-8 rounded-2xl bg-drc-blue/5 p-6 border-r-4 border-drc-blue text-right">
        <p class="italic">"Transformer le « Grand Katanga » avec des infrastructures modernes et durables, en cohérence avec le programme du Chef de l’État."</p>
      </div>

      <p>La conférence nationale, organisée au Centre Culturel de Kinshasa, s’achèvera le 10 avril 2026, marquant une étape importante dans la coordination des politiques publiques d’infrastructures à l’échelle nationale.</p>
    `,
    category: "Infrastructures",
    type: "video",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb194812e?q=80&w=1200",
    date: "10 Avril 2026",
    readTime: "6 min",
    isFeatured: true,
    videoUrl: "/videos/MinInfra News 02.mp4"
  },
  {
    id: 1,
    title: "Modernisation de la RN1 : Les travaux de terrassement avancent à grands pas",
    excerpt: "Le Ministre Provincial a inspecté le chantier ce matin. Ce projet stratégique permettra de relier les zones minières aux ports fluviaux.",
    content: "<p>Le Ministre Provincial a inspecté le chantier ce matin. Ce projet stratégique permettra de relier les zones minières aux ports fluviaux en un temps record, boostant ainsi l'économie locale de manière significative.</p>",
    category: "Routes",
    type: "image",
    image: "/images/news-road.jpg",
    date: "15 Avril 2024",
    readTime: "5 min",
    isFeatured: false
  },
  {
    id: 2,
    title: "Reportage Vidéo : Inauguration du nouveau pont sur la rivière Lualaba",
    excerpt: "Revivez les moments forts de l'inauguration. Un ouvrage d'art de 120 mètres qui change la donne.",
    content: "<p>Revivez les moments forts de l'inauguration. Un ouvrage d'art de 120 mètres qui change la donne pour les populations locales.</p>",
    category: "Vidéos",
    type: "video",
    image: "/news-video.png",
    date: "12 Avril 2024",
    readTime: "3:45 min",
    isFeatured: false,
    videoUrl: "/videos/bridge-inauguration.mp4"
  },
  {
    id: 3,
    title: "Appel d'offre : Construction de 10 nouveaux centres de santé",
    excerpt: "Le ministère lance une consultation pour la construction de structures sanitaires dans les zones rurales reculées.",
    content: "<p>Le ministère lance une consultation pour la construction de structures sanitaires dans les zones rurales reculées.</p>",
    category: "Communiqués",
    type: "image",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800",
    date: "10 Avril 2024",
    readTime: "2 min",
    isFeatured: false
  },
  {
    id: 4,
    title: "Réhabilitation des bureaux du Secrétariat Général",
    excerpt: "Un environnement de travail modernisé pour une meilleure efficacité administrative au service des citoyens.",
    content: "<p>Un environnement de travail modernisé pour une meilleure efficacité administrative au service des citoyens.</p>",
    category: "Bâtiments",
    type: "image",
    image: "/images/news-bridge.jpg",
    date: "08 Avril 2024",
    readTime: "4 min",
    isFeatured: false
  },
  {
    id: 5,
    title: "Bilan Trimestriel : Plus de 200 km de routes réhabilitées",
    excerpt: "Les statistiques du premier trimestre 2024 montrent une accélération sans précédent des chantiers en cours.",
    content: "<p>Les statistiques du premier trimestre 2024 montrent une accélération sans précédent des chantiers en cours dans la province.</p>",
    category: "Communiqués",
    type: "image",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb194812e?q=80&w=800",
    date: "05 Avril 2024",
    readTime: "6 min",
    isFeatured: false
  },
  {
    id: 6,
    title: "Vidéo : Interview exclusive du Ministre sur les projets 2024",
    excerpt: "Vision, financement et calendrier des grands travaux : toutes les réponses à vos questions.",
    content: "<p>Vision, financement et calendrier des grands travaux : toutes les réponses à vos questions dans cet entretien.</p>",
    category: "Vidéos",
    type: "video",
    image: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?q=80&w=800",
    date: "02 Avril 2024",
    readTime: "12:10 min",
    isFeatured: false
  }
];
