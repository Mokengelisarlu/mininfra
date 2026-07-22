/**
 * Seed script to import news data from lib/newsData.ts into Sanity.
 *
 * Usage: npx tsx sanity/seed.ts
 *
 * Requires env vars: NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET
 */
import {createClient} from 'next-sanity'
import {readFileSync, existsSync} from 'fs'
import {join} from 'path'

// Load .env.local manually
const envPath = join(process.cwd(), '.env.local')
if (existsSync(envPath)) {
  const envContent = readFileSync(envPath, 'utf-8')
  for (const line of envContent.split('\n')) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const eqIndex = trimmed.indexOf('=')
    if (eqIndex === -1) continue
    const key = trimmed.slice(0, eqIndex).trim()
    let value = trimmed.slice(eqIndex + 1).trim()
    // Remove surrounding quotes
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1)
    }
    if (!process.env[key]) process.env[key] = value
  }
}

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: '2026-07-20',
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
})

interface NewsItem {
  id: number
  title: string
  excerpt: string
  content: string
  category: string
  type: 'image' | 'video'
  image: string
  date: string
  readTime: string
  isFeatured?: boolean
  videoUrl?: string
}

const newsItems: NewsItem[] = [
  {
    id: 7,
    title: "RDC : Vers le lancement des travaux de fibre optique sur l'axe Lubumbashi–Kasumbalesa",
    excerpt: "Le ministre Jean-Claude Sengaka-Fido a réuni les acteurs clés pour lever les contraintes techniques du déploiement de la fibre optique dans le Haut-Katanga.",
    content: `<p><strong>Lubumbashi, Haut-Katanga</strong> — La question du lancement des travaux d'installation de la fibre optique sur l'axe stratégique Lubumbashi–Kasumbalesa, long de plus de 100 kilomètres, était au centre d'une réunion de haut niveau présidée par le ministre provincial des Infrastructures, Travaux publics, Urbanisme, Habitat et Aménagement du territoire.</p><p>Au cours de ces échanges, le ministre Jean-Claude Sengaka-Fido a réuni autour de la table les principaux acteurs impliqués dans la mise en œuvre de ce projet d'envergure.</p>`,
    category: "Télécoms",
    type: "image",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200",
    date: "2024-04-22",
    readTime: "4 min",
    isFeatured: false,
  },
  {
    id: 8,
    title: "RDC : Les provinces s'alignent sur la vision stratégique nationale lors de la conférence sur les infrastructures",
    excerpt: "Le ministre Jean-Claude SENGA KAFINDO a présenté à Kinshasa le bilan et les ambitions d'infrastructures pour le Haut-Katanga.",
    content: `<p><strong>Kinshasa</strong> — À l'occasion du cinquième panel consacré à la gouvernance locale et à l'accompagnement territorial dans la vision stratégique nationale, les gouverneurs des 26 provinces de la République démocratique du Congo ont dressé un état des lieux détaillé des infrastructures.</p>`,
    category: "Infrastructures",
    type: "video",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200",
    date: "2026-04-10",
    readTime: "6 min",
    isFeatured: true,
    videoUrl: "/videos/MinInfra News 02.mp4",
  },
  {
    id: 1,
    title: "Modernisation de la RN1 : Les travaux de terrassement avancent à grands pas",
    excerpt: "Le Ministre Provincial a inspecté le chantier ce matin. Ce projet stratégique permettra de relier les zones minières aux ports fluviaux.",
    content: "<p>Le Ministre Provincial a inspecté le chantier ce matin. Ce projet stratégique permettra de relier les zones minières aux ports fluviaux en un temps record, boostant ainsi l'économie locale de manière significative.</p>",
    category: "Routes",
    type: "image",
    image: "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?q=80&w=1200",
    date: "2024-04-15",
    readTime: "5 min",
    isFeatured: false,
  },
  {
    id: 2,
    title: "Reportage Vidéo : Inauguration du nouveau pont sur la rivière Lualaba",
    excerpt: "Revivez les moments forts de l'inauguration. Un ouvrage d'art de 120 mètres qui change la donne.",
    content: "<p>Revivez les moments forts de l'inauguration. Un ouvrage d'art de 120 mètres qui change la donne pour les populations locales.</p>",
    category: "Vidéos",
    type: "video",
    image: "/images/news-bridge.jpg",
    date: "2024-04-12",
    readTime: "3 min",
    isFeatured: false,
    videoUrl: "/videos/bridge-inauguration.mp4",
  },
  {
    id: 3,
    title: "Appel d'offre : Construction de 10 nouveaux centres de santé",
    excerpt: "Le ministère lance une consultation pour la construction de structures sanitaires dans les zones rurales reculées.",
    content: "<p>Le ministère lance une consultation pour la construction de structures sanitaires dans les zones rurales reculées.</p>",
    category: "Communiqués",
    type: "image",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800",
    date: "2024-04-10",
    readTime: "2 min",
    isFeatured: false,
  },
  {
    id: 4,
    title: "Réhabilitation des bureaux du Secrétariat Général",
    excerpt: "Un environnement de travail modernisé pour une meilleure efficacité administrative au service des citoyens.",
    content: "<p>Un environnement de travail modernisé pour une meilleure efficacité administrative au service des citoyens.</p>",
    category: "Bâtiments",
    type: "image",
    image: "/images/news-meeting.jpg",
    date: "2024-04-08",
    readTime: "4 min",
    isFeatured: false,
  },
  {
    id: 5,
    title: "Bilan Trimestriel : Plus de 200 km de routes réhabilitées",
    excerpt: "Les statistiques du premier trimestre 2024 montrent une accélération sans précédent des chantiers en cours.",
    content: "<p>Les statistiques du premier trimestre 2024 montrent une accélération sans précédent des chantiers en cours dans la province.</p>",
    category: "Communiqués",
    type: "image",
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=800",
    date: "2024-04-05",
    readTime: "6 min",
    isFeatured: false,
  },
  {
    id: 6,
    title: "Vidéo : Interview exclusive du Ministre sur les projets 2024",
    excerpt: "Vision, financement et calendrier des grands travaux : toutes les réponses à vos questions.",
    content: "<p>Vision, financement et calendrier des grands travaux : toutes les réponses à vos questions dans cet entretien.</p>",
    category: "Vidéos",
    type: "video",
    image: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?q=80&w=800",
    date: "2024-04-02",
    readTime: "12 min",
    isFeatured: false,
  },
]

function parseDate(dateStr: string): string {
  // Handle both "DD Month YYYY" and "YYYY-MM-DD" formats
  if (dateStr.match(/^\d{4}-\d{2}-\d{2}/)) {
    return new Date(dateStr).toISOString()
  }
  const months: Record<string, number> = {
    'Janvier': 0, 'Février': 1, 'Mars': 2, 'Avril': 3,
    'Mai': 4, 'Juin': 5, 'Juillet': 6, 'Août': 7,
    'Septembre': 8, 'Octobre': 9, 'Novembre': 10, 'Décembre': 11,
  }
  const parts = dateStr.split(' ')
  if (parts.length === 3) {
    const day = parseInt(parts[0])
    const month = months[parts[1]] ?? 0
    const year = parseInt(parts[2])
    return new Date(year, month, day).toISOString()
  }
  return new Date(dateStr).toISOString()
}

async function uploadImage(url: string, retries = 2): Promise<{_ref: string} | null> {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      let buffer: Buffer
      if (url.startsWith('http')) {
        const res = await fetch(url, {redirect: 'follow'})
        if (!res.ok) {
          console.error(`   ⚠️  HTTP ${res.status} for ${url}`)
          if (attempt < retries) continue
          return null
        }
        const arrayBuf = await res.arrayBuffer()
        buffer = Buffer.from(arrayBuf)
        if (buffer.length === 0) {
          console.error(`   ⚠️  Empty buffer for ${url}`)
          if (attempt < retries) continue
          return null
        }
      } else {
        // Local file from public/
        const filePath = join(process.cwd(), 'public', url)
        if (!existsSync(filePath)) {
          console.error(`   ⚠️  Local file not found: ${filePath}`)
          return null
        }
        buffer = readFileSync(filePath)
      }

      const ext = url.split('.').pop()?.split('?')[0] || 'jpg'
      const mimeType = ext === 'png' ? 'image/png' : ext === 'webp' ? 'image/webp' : 'image/jpeg'
      const filename = `news-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`

      const asset = await client.assets.upload('image', buffer, {
        filename,
        contentType: mimeType,
      })
      return {_ref: asset._id}
    } catch (e) {
      console.error(`   ⚠️  Upload attempt ${attempt + 1} failed for ${url}:`, e instanceof Error ? e.message : e)
      if (attempt < retries) continue
      return null
    }
  }
  return null
}

async function seedSettings() {
  console.log('\n⚙️  Seeding settings (Mot du Ministre)...')

  const existingSettings = await client.fetch(`*[_type == "settings"][0]._id`)
  if (existingSettings && !process.argv.includes('--force')) {
    console.log('   Settings document already exists. Skipping (use --force to overwrite).')
    return
  }

  // Upload minister portrait
  console.log('   📷 Uploading minister portrait...')
  const portraitRef = await uploadImage('/minstre.png')

  // Upload header images
  console.log('   📷 Uploading header images...')
  const headerLogoRef = await uploadImage('/images/logo-HK.png')
  const headerBgRef = await uploadImage('/images/hero/hero01.jpg')

  const settingsDoc = {
    _type: 'settings',
    _id: 'settings',
    siteTitle: 'Ministère des Infrastructures',
    headerLogo: headerLogoRef || undefined,
    headerBackground: headerBgRef || undefined,
    headerProvince: 'Province du Haut-Katanga',
    headerTitle: 'Ministère des Infrastructures',
    headerDepartment1: 'Urbanisme, Habitat, Aménagement du',
    headerDepartment2: 'Territoire & Affaires Foncières',
    editorialTitle: 'Mot du Ministre',
    editorialQuote:
      "Transformer le Haut-Katanga n\u2019est pas une simple ambition, c\u2019est un devoir que nous portons avec rigueur et détermination pour le bien-être de nos concitoyens.",
    editorialBody: [
      {
        _type: 'block',
        _key: 'eb1',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'es1',
            text: 'Chers compatriotes, la modernisation de nos infrastructures est la clé de voûte de notre développement économique. Sous l\u2019impulsion de notre Gouvernement Provincial, nous engageons des chantiers historiques pour désenclaver nos territoires et fluidifier nos échanges.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'eb2',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'es2',
            text: 'Chaque route asphaltée, chaque pont jeté et chaque bâtiment public érigé est un pas de plus vers l\u2019avenir prospère que nous bâtissons ensemble, pierre par pierre.',
          },
        ],
      },
    ],
    editorialMinisterName: 'Jean-Claude SENGA KAFINDO',
    editorialMinisterTitle: 'Ministre Provincial',
    editorialCtaLabel: 'Découvrir notre vision',
    editorialCtaLink: '#mot-du-ministre',
    editorialPortrait: portraitRef || undefined,
    footerColumns: [
      {
        _key: 'fc1',
        title: 'Navigation',
        links: [
          { _key: 'l1', label: 'Accueil', url: '/' },
          { _key: 'l2', label: 'Ministère', url: '/ministere' },
          { _key: 'l3', label: 'Projets', url: '/projets' },
          { _key: 'l4', label: 'Actualités', url: '/actualites' },
          { _key: 'l5', label: 'Contact', url: '/contact' },
        ],
      },
      {
        _key: 'fc2',
        title: 'Services',
        links: [
          { _key: 'l6', label: 'E-Services', url: '/e-services' },
          { _key: 'l7', label: 'Documents', url: '/documents' },
          { _key: 'l8', label: 'Appels d\u2019offres', url: '/documents' },
        ],
      },
      {
        _key: 'fc3',
        title: 'Légal',
        links: [
          { _key: 'l9', label: 'Mentions légales', url: '#' },
          { _key: 'l10', label: 'Politique de confidentialité', url: '#' },
        ],
      },
    ],
  }

  await client.createOrReplace(settingsDoc)
  console.log('   ✅ Settings document created/updated.')
}

interface MinisterSeed {
  id: string
  name: string
  title: string
  period: string
  image: string
  isCurrent: boolean
  bio: { _type: string; _key: string; style: string; markDefs: unknown[]; children: { _type: string; _key: string; text: string }[] }[]
}

const ministers: MinisterSeed[] = [
  {
    id: 'minister-current',
    name: 'Jean-Claude SENGA KAFINDO',
    title: 'Ministre Provincial des Infrastructures, Travaux Publics, Urbanisme, Habitat et Aménagement du territoire',
    period: 'Mars 2026 - Présent',
    image: '/minstre.png',
    isCurrent: true,
    bio: [
      {
        _type: 'block',
        _key: 'bio-c1',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'bio-c1s1',
            text: "Diplômé en économie, option gestion financière, de l'Université de Lubumbashi, il possède une solide expérience dans l'administration publique provinciale, notamment dans les secteurs de l'habitat, de l'environnement et du développement territorial.",
          },
        ],
      },
      {
        _type: 'block',
        _key: 'bio-c2',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'bio-c2s1',
            text: "Fort de plusieurs années d'expérience institutionnelle, il œuvre pour la modernisation des infrastructures, l'amélioration de la mobilité urbaine, une meilleure organisation de l'espace et une gestion foncière transparente au service des populations du Haut-Katanga.",
          },
        ],
      },
      {
        _type: 'block',
        _key: 'bio-c3',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'bio-c3s1',
            text: "Engagé dans la vie communautaire et politique, il place son action sous le signe de la loyauté, de la patience et du développement durable de la province.",
          },
        ],
      },
    ],
  },
  {
    id: 'minister-1',
    name: 'Nazzem NAZIM',
    title: 'Ministre Provincial des Infrastructures',
    period: 'Janvier 2019 - Février 2023',
    image: '/images/Ministres/Nazzem.jpg',
    isCurrent: false,
    bio: [
      {
        _type: 'block',
        _key: 'bio-1',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'bio-1s1',
            text: "Ancien Ministre Provincial des Infrastructures, Travaux Publics et Reconstruction. Il a supervisé d'importants projets de rehabilitation des routes provinciales et la construction de ponts stratégiques.",
          },
        ],
      },
    ],
  },
  {
    id: 'minister-2',
    name: 'Eric MINOMI',
    title: 'Ministre Provincial des Travaux Publics',
    period: 'Septembre 2016 - Décembre 2018',
    image: '/images/Ministres/Eric.jpg',
    isCurrent: false,
    bio: [
      {
        _type: 'block',
        _key: 'bio-2',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'bio-2s1',
            text: "Sous son mandat, le ministère a lancé le programme de désherbage des axes routiers provinciaux et le renforcement du réseau hydrographique urbain.",
          },
        ],
      },
    ],
  },
  {
    id: 'minister-3',
    name: 'Miguel KATAMB',
    title: 'Ministre Provincial de l\'Urbanisme et Habitat',
    period: 'Mars 2013 - Août 2016',
    image: '/images/Ministres/Miguel.jpg',
    isCurrent: false,
    bio: [
      {
        _type: 'block',
        _key: 'bio-3',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'bio-3s1',
            text: "Pionnier de la politique d'urbanisme durable au Haut-Katanga, il a mis en place le premier plan directeur d'urbanisme de la ville de Lubumbashi.",
          },
        ],
      },
    ],
  },
  {
    id: 'minister-4',
    name: 'Jean-Paul KALALA',
    title: 'Ministre Provincial des Infrastructures',
    period: 'Février 2010 - Février 2013',
    image: '/images/Ministres/jean paul.webp',
    isCurrent: false,
    bio: [
      {
        _type: 'block',
        _key: 'bio-4',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: 'bio-4s1',
            text: "Il a contribué à l'extension du réseau de voirie urbaine et à la construction de bâtiments administratifs dans plusieurs centres de santé de la province.",
          },
        ],
      },
    ],
  },
]

async function seedMinisters() {
  console.log('\n👤 Seeding ministres into Sanity...')

  const existing = await client.fetch(`count(*[_type == "minister"])`)
  if (existing > 0 && !process.argv.includes('--force')) {
    console.log(`   ⚠️  ${existing} ministers already exist. Skipping (use --force to overwrite).`)
    return
  }

  if (existing > 0 && process.argv.includes('--force')) {
    console.log('   --force flag detected, clearing existing ministers...')
    const existingMinisters = await client.fetch<{_id: string}[]>(`*[_type == "minister"]{_id}`)
    for (const m of existingMinisters) {
      await client.delete(m._id)
    }
    const existingDrafts = await client.fetch<{_id: string}[]>(`*[_id in path("drafts.minister-*")]{_id}`)
    for (const draft of existingDrafts) {
      await client.delete(draft._id)
    }
    console.log(`   Deleted ${existingMinisters.length} ministers and ${existingDrafts.length} drafts.`)
  }

  for (const m of ministers) {
    console.log(`  👤 Creating: ${m.name}...`)

    const imageRef = await uploadImage(m.image)
    if (!imageRef) {
      console.error(`   ❌ Failed to upload image for ${m.name}: ${m.image}`)
    } else {
      console.log(`   📷 Image uploaded: ${imageRef._ref}`)
    }

    const doc = {
      _type: 'minister' as const,
      name: m.name,
      title: m.title,
      period: m.period,
      image: imageRef ? {_type: 'image' as const, asset: {_type: 'reference' as const, _ref: imageRef._ref}} : undefined,
      isCurrent: m.isCurrent,
      bio: m.bio,
    }

    await client.create(doc)
  }

  console.log(`\n✅ Seeded ${ministers.length} ministres into Sanity!`)
}

interface CabinetMemberSeed {
  id: string
  name: string
  role: string
  section: 'direction' | 'conseillers' | 'administration' | 'coordination'
  order: number
  image: string
}

const cabinetMembers: CabinetMemberSeed[] = [
  // Direction Politique
  { id: 'cab-1', name: 'Jean-Claude SENGA KAFINDO', role: 'Le Ministre Provincial', section: 'direction', order: 1, image: '/minstre.png' },
  { id: 'cab-2', name: 'Me Jean-Bosco BADIBANGA NGINDU', role: 'Directeur de Cabinet', section: 'direction', order: 2, image: '/images/cabinet/Jean Bosco Badibanga.jpg' },
  // Conseillers
  { id: 'cab-3', name: 'Matthieu MWANZA MAMBWE', role: 'Conseiller Technique en charge des Infrastructures', section: 'conseillers', order: 1, image: '/images/cabinet/Matthieu MWANZA MAMBWE.jpeg' },
  { id: 'cab-4', name: 'Georgette MONGI KUBUYA', role: 'Conseiller en charge de l\'Aménagement et Affaires Foncières', section: 'conseillers', order: 2, image: '/images/cabinet/Georgette MONGI KUBUYA.jpeg' },
  // Administration
  { id: 'cab-5', name: 'MENA FUNDI ESO Adalbert', role: 'Secrétaire particulier', section: 'administration', order: 1, image: '/images/cabinet/Mena Fundi Eso Adalbert.jpeg' },
  { id: 'cab-6', name: 'Clément BILOLO MUAMBA', role: 'Secrétaire de Cabinet', section: 'administration', order: 2, image: '/images/cabinet/Clément BILOLO MUAMBA .jpeg' },
  { id: 'cab-7', name: 'Emmanuel BADIBANGA MWAMBA', role: 'Encodeur', section: 'administration', order: 3, image: '/images/cabinet/Emmanuel Badibanga.jpeg' },
  // Coordination
  { id: 'cab-8', name: 'Heritier KATANGA MASUASUA', role: 'Chargé des missions', section: 'coordination', order: 1, image: '/images/cabinet/Heritier Katanga Masuasua.jpeg' },
  { id: 'cab-9', name: 'Tytyne KAKESE LEMANGOL', role: 'Protocole', section: 'coordination', order: 2, image: '/images/cabinet/Tytyne Kakese Lemangol.jpeg' },
  { id: 'cab-10', name: 'Florence ILUNGA KAFUKU', role: 'Hôtesse', section: 'coordination', order: 3, image: '/images/cabinet/Florence Ilunga Kafuku.jpeg' },
  { id: 'cab-11', name: 'Salomon KUTESHA NGANDI', role: 'Huissier', section: 'coordination', order: 4, image: '/images/cabinet/Salomon Kutesha Ngandi.jpeg' },
]

async function seedCabinetMembers() {
  console.log('\n🏛️  Seeding membres du cabinet into Sanity...')

  const existing = await client.fetch(`count(*[_type == "cabinetMember"])`)
  if (existing > 0 && !process.argv.includes('--force')) {
    console.log(`   ⚠️  ${existing} cabinet members already exist. Skipping (use --force to overwrite).`)
    return
  }

  if (existing > 0 && process.argv.includes('--force')) {
    console.log('   --force flag detected, clearing existing cabinet members...')
    const existingMembers = await client.fetch<{_id: string}[]>(`*[_type == "cabinetMember"]{_id}`)
    for (const m of existingMembers) {
      await client.delete(m._id)
    }
    const existingDrafts = await client.fetch<{_id: string}[]>(`*[_id in path("drafts.cabinetMember-*")]{_id}`)
    for (const draft of existingDrafts) {
      await client.delete(draft._id)
    }
    console.log(`   Deleted ${existingMembers.length} cabinet members and ${existingDrafts.length} drafts.`)
  }

  for (const m of cabinetMembers) {
    console.log(`  👤 Creating: ${m.name}...`)

    const imageRef = await uploadImage(m.image)
    if (!imageRef) {
      console.error(`   ❌ Failed to upload image for ${m.name}: ${m.image}`)
    } else {
      console.log(`   📷 Image uploaded: ${imageRef._ref}`)
    }

    const doc = {
      _type: 'cabinetMember' as const,
      name: m.name,
      role: m.role,
      section: m.section,
      order: m.order,
      image: imageRef ? {_type: 'image' as const, asset: {_type: 'reference' as const, _ref: imageRef._ref}} : undefined,
    }

    await client.create(doc)
  }

  console.log(`\n✅ Seeded ${cabinetMembers.length} membres du cabinet into Sanity!`)
}

async function seedProjects() {
  console.log('\n🏗️  Seeding projets into Sanity...')

  const existing = await client.fetch(`count(*[_type == "project"])`)
  if (existing > 0 && !process.argv.includes('--force')) {
    console.log(`   ⚠️  ${existing} projects already exist. Skipping (use --force to overwrite).`)
    return
  }

  if (existing > 0 && process.argv.includes('--force')) {
    console.log('   --force flag detected, clearing existing projects...')
    const existingProjects = await client.fetch<{_id: string}[]>(`*[_type == "project"]{_id}`)
    for (const p of existingProjects) {
      await client.delete(p._id)
    }
    const existingDrafts = await client.fetch<{_id: string}[]>(`*[_id in path("drafts.project-*")]{_id}`)
    for (const draft of existingDrafts) {
      await client.delete(draft._id)
    }
    console.log(`   Deleted ${existingProjects.length} projects and ${existingDrafts.length} drafts.`)
  }

  const projectsData = [
    {
      id: 'proj-1',
      title: 'Réhabilitation du Boulevard M\'Sir',
      slug: 'boulevard-msiri',
      excerpt: 'Modernisation de l\'artère principale de Lubumbashi avec élargissement des trottoirs et éclairage public.',
      description: 'Ce projet ambitieux vise la réhabilitation complète du Boulevard M\'Sir, artère commerciale et stratégique de la ville de Lubumbashi. Les travaux comprennent l\'élargissement de la chaussée, la construction de trottoirs modernes, l\'installation d\'un éclairage LED et la mise en place d\'un réseau de drainage pluvial. Ce boulevard relie le centre-ville au quartier industriel et constitue un axe majeur de la mobilité urbaine.',
      category: 'route',
      location: 'Lubumbashi',
      image: '/images/Gallery/gallery-02.jpg',
      status: 'ongoing',
      progress: 65,
      contractor: 'Sogea-Satom',
      startDate: '2025-06-15',
      endDate: '2026-12-31',
    },
    {
      id: 'proj-2',
      title: 'Construction du Pont Routier de Likasi',
      slug: 'pont-likasi',
      excerpt: 'Nouveau pont de 80m reliant les deux rives de la rivière Kafubu à Likasi.',
      description: 'Construction d\'un ouvrage d\'art modernede 80 mètres de portée sur la rivière Kafubu dans la ville de Likasi. Ce pont remplacera l\'ancienne structure vétuste et permettra de désenclaver les quartiers périphériques. Le projet inclut les routes d\'accès sur 2,5 km de chaque rive, des trottoirs piétonniers et un éclairage sécurisé.',
      category: 'pont',
      location: 'Likasi',
      image: '/images/Gallery/gallery-03.jpg',
      status: 'ongoing',
      progress: 40,
      contractor: 'China Railway第七局',
      startDate: '2025-09-01',
      endDate: '2027-06-30',
    },
    {
      id: 'proj-3',
      title: 'Poste Frontière de Kasumbalesa',
      slug: 'poste-kasumbalesa',
      excerpt: 'Modernisation des infrastructures douanières et frontalières à la frontière RDC-Zambie.',
      description: 'Réhabilitation et modernisation complète du poste frontière de Kasumbalesa, point de passage stratégique entre la RDC et la Zambie. Le projet comprend la construction de nouveaux bâtiments administratifs, la modernisation des voies de circulation, l\'installation de systèmes de contrôle informatisés et la création d\'une zone de stockage sécurisée.',
      category: 'batiment',
      location: 'Kasumbalesa',
      image: '/images/Gallery/gallery-04.jpg',
      status: 'planned',
      progress: 0,
      contractor: '',
      startDate: '2026-07-01',
      endDate: '2028-12-31',
    },
    {
      id: 'proj-4',
      title: 'Aménagement des Voiries de Kolwezi',
      slug: 'voiries-kolwezi',
      excerpt: 'Réseau de voiries modernes pour désenclaver les quartiers miniers de Kolwezi.',
      description: 'Programme d\'aménagement de 45 km de voiries urbaines dans la ville minière de Kolwezi. Le projet inclut l\'asphalte de routes stratégiques reliant les sites miniers aux axes nationaux, la construction de caniveaux de drainage et l\'installation d\'éclairage public le long des principaux corridors.',
      category: 'route',
      location: 'Kolwezi',
      image: '/images/Gallery/gallery-05.jpg',
      status: 'ongoing',
      progress: 80,
      contractor: 'Groupe Bazano',
      startDate: '2024-03-01',
      endDate: '2026-09-30',
    },
    {
      id: 'proj-5',
      title: 'Échangeur de la R474',
      slug: 'echangeur-r474',
      excerpt: 'Construction d\'un échangeur moderne pour fluidifier le trafic à Lubumbashi.',
      description: 'Construction d\'un échangeur giratoire de dernière génération à l\'intersection de la R474 et du Boulevard de l\'Ufira. Cet ouvrage vise à réduire les embouteillages chroniques dans cette zone stratégique de Lubumbashi et à améliorer la sécurité routière pour les automobilistes et piétons.',
      category: 'route',
      location: 'Lubumbashi',
      image: '/images/Gallery/gallery-06.jpg',
      status: 'completed',
      progress: 100,
      contractor: 'Entreprise Générale des Travaux Publics',
      startDate: '2023-01-15',
      endDate: '2025-03-30',
    },
    {
      id: 'proj-6',
      title: 'Route Minière Kipushi-Kolwezi',
      slug: 'route-kipushi-kolwezi',
      excerpt: 'Réhabilitation de 120 km de route minière stratégique pour le transport des minerais.',
      description: 'Réhabilitation complète de l\'axe routier Kipushi-Kolwezi, long de 120 km, corridor stratégique pour le transport des minerais de cuivre et de cobalt. Les travaux comprennent le renforcement du corps de chaussée, la réhabilitation de 3 ponts et l\'installation de systèmes de signalisation.',
      category: 'route',
      location: 'Kipushi - Kolwezi',
      image: '/images/Gallery/gallery-07.jpg',
      status: 'ongoing',
      progress: 55,
      contractor: 'Vigroux Construction',
      startDate: '2025-01-10',
      endDate: '2027-06-30',
    },
    {
      id: 'proj-7',
      title: 'Centrale Hydroélectrique de Mwadingusha',
      slug: 'centrale-mwadingusha',
      excerpt: 'Réhabilitation de la centrale historique pour augmenter la capacité énergétique provinciale.',
      description: 'Réhabilitation complète de la centrale hydroélectrique de Mwadingusha, construite dans les années 1930. Ce projet stratégique vise à restaurer la capacité de production de 62 MW et à garantir l\'approvisionnement énergétique de la province du Haut-Katanga. Les travaux incluent le remplacement des turbines et des alternateurs.',
      category: 'energie',
      location: 'Mwadingusha',
      image: '/images/Gallery/gallery-09.jpg',
      status: 'ongoing',
      progress: 30,
      contractor: 'SNEL - China International Water & Electric',
      startDate: '2025-04-01',
      endDate: '2028-12-31',
    },
    {
      id: 'proj-8',
      title: 'Poste Frontière de Sakania',
      slug: 'poste-sakania',
      excerpt: 'Modernisation du point de passage frontalier avec la Zambie à Sakania.',
      description: 'Réhabilitation du poste frontière de Sakania, situé à 70 km de Lubumbashi. Le projet comprend la construction d\'un nouveau bâtiment administratif, l\'installation de scanners et d\'équipements de contrôle modernes, ainsi que la réhabilitation des routes d\'accès.',
      category: 'batiment',
      location: 'Sakania',
      image: '/images/Gallery/gallery-10.jpg',
      status: 'completed',
      progress: 100,
      contractor: 'Bouygues Bâtiment International',
      startDate: '2023-06-01',
      endDate: '2025-08-31',
    },
    {
      id: 'proj-9',
      title: 'Route Pweto-Kasenga',
      slug: 'route-pweto-kasenga',
      excerpt: 'Construction de 85 km de route reliant Pweto à Kasenga sur le lac Tanganyika.',
      description: 'Construction d\'une route pavée de 85 km reliant les villes de Pweto et Kasenga, sur les rives du lac Tanganyika. Ce projet désenclavera les communautés riveraines et facilitera le commerce transfrontalier avec la Tanzanie et la Zambie.',
      category: 'route',
      location: 'Pweto - Kasenga',
      image: '/images/Gallery/gallery-11.jpg',
      status: 'ongoing',
      progress: 20,
      contractor: 'China Harbour Engineering Company',
      startDate: '2025-10-01',
      endDate: '2028-09-30',
    },
    {
      id: 'proj-10',
      title: 'Éclairage Public de Kambove',
      slug: 'eclairage-kambove',
      excerpt: 'Installation de 500 lampadaires LED pour la sécurisation de la ville de Kambove.',
      description: 'Installation de 500 lampadaires solaires LED à travers la ville de Kambove. Ce projet d\'éclairage public vise à améliorer la sécurité nocturne, réduire les accidents de la voie publique et dynamiser l\'activité économique nocturne dans les principaux quartiers commerciaux.',
      category: 'energie',
      location: 'Kambove',
      image: '/images/Gallery/gallery-13.jpg',
      status: 'completed',
      progress: 100,
      contractor: 'Philips Lighting RDC',
      startDate: '2024-01-15',
      endDate: '2025-06-30',
    },
  ]

  for (const p of projectsData) {
    console.log(`  🏗️  Creating: ${p.title}...`)

    const imageRef = await uploadImage(p.image)
    if (!imageRef) {
      console.error(`   ❌ Failed to upload image for ${p.title}: ${p.image}`)
    } else {
      console.log(`   📷 Image uploaded: ${imageRef._ref}`)
    }

    const doc = {
      _type: 'project' as const,
      _id: p.id,
      title: p.title,
      slug: {current: p.slug},
      excerpt: p.excerpt,
      description: p.description,
      category: p.category,
      location: p.location,
      mainImage: imageRef ? {_type: 'image' as const, asset: {_type: 'reference' as const, _ref: imageRef._ref}} : undefined,
      status: p.status,
      progress: p.progress,
      contractor: p.contractor || undefined,
      startDate: p.startDate || undefined,
      endDate: p.endDate || undefined,
      publishedAt: new Date(p.startDate || '2025-01-01').toISOString(),
    }

    await client.createOrReplace(doc)
  }

  console.log(`\n✅ Seeded ${projectsData.length} projets into Sanity!`)
}

async function seed() {
  console.log('🌱 Seeding actualités into Sanity...')

  // Check if posts already exist
  const existing = await client.fetch(`count(*[_type == "post"])`)
  if (existing > 0) {
    console.log(`⚠️  ${existing} posts already exist. Skipping seed.`)
    console.log('   Delete existing posts in Sanity Studio first, or run with --force to overwrite.')
    if (!process.argv.includes('--force')) {
      return
    }
    console.log('   --force flag detected, clearing existing posts...')
    const existingPosts = await client.fetch<{_id: string}[]>(`*[_type == "post"]{_id}`)
    for (const post of existingPosts) {
      await client.delete(post._id)
    }
    // Also delete any drafts
    const existingDrafts = await client.fetch<{_id: string}[]>(`*[_id in path("drafts.post-*")]{_id}`)
    for (const draft of existingDrafts) {
      await client.delete(draft._id)
    }
    console.log(`   Deleted ${existingPosts.length} posts and ${existingDrafts.length} drafts.`)
  }

  for (const item of newsItems) {
    console.log(`  📰 Creating: ${item.title.substring(0, 60)}...`)

    // Upload image
    const imageRef = await uploadImage(item.image)
    if (!imageRef) {
      console.error(`   ❌ Failed to upload image for post ${item.id}: ${item.image}`)
    } else {
      console.log(`   📷 Image uploaded: ${imageRef._ref}`)
    }

    const doc = {
      _type: 'post',
      _id: `post-${item.id}`,
      title: item.title,
      slug: {current: `actualite-${item.id}`},
      excerpt: item.excerpt,
      category: item.category,
      type: item.type,
      mainImage: imageRef ? {_type: 'image' as const, asset: {_type: 'reference' as const, _ref: imageRef._ref}} : undefined,
      videoUrl: item.videoUrl || undefined,
      publishedAt: parseDate(item.date),
      readTime: item.readTime,
      isFeatured: item.isFeatured || false,
      body: [
        {
          _type: 'block',
          _key: `block-${item.id}`,
          style: 'normal',
          children: [
            {
              _type: 'span',
              _key: `span-${item.id}`,
              text: item.excerpt,
            },
          ],
        },
      ],
    }

    await client.createOrReplace(doc)
  }

  console.log(`\n✅ Seeded ${newsItems.length} actualités into Sanity!`)

  // ── Seed Settings ──
  await seedSettings()

  // ── Seed Ministers ──
  await seedMinisters()

  // ── Seed Cabinet Members ──
  await seedCabinetMembers()

  // ── Seed Projects ──
  await seedProjects()

  console.log('   You can view them in Sanity Studio at /studio')
}

seed().catch((err) => {
  console.error('❌ Seed failed:', err)
  process.exit(1)
})
