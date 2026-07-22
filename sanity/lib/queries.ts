import { client } from './client'

export async function getHeroSlides() {
  try {
    return await client.fetch(`*[_type == "settings"][0].heroSlides[] {
      _key,
      title,
      subtitle,
      ctaLabel,
      ctaLink,
      "image": image{
        "url": asset->url,
        alt
      }
    }`)
  } catch {
    return []
  }
}

export async function getSettings() {
  try {
    return await client.fetch(`*[_type == "settings"][0]{
      editorialTitle,
      "editorialPortrait": editorialPortrait{
        "url": asset->url,
        alt
      },
      editorialQuote,
      editorialBody,
      editorialMinisterName,
      editorialMinisterTitle,
      editorialCtaLabel,
      editorialCtaLink
    }`)
  } catch {
    return null
  }
}

export async function getHeaderSettings() {
  try {
    return await client.fetch(`*[_type == "settings"][0]{
      headerProvince,
      headerTitle,
      headerDepartment1,
      headerDepartment2,
      "headerLogo": headerLogo{
        "url": asset->url,
        alt
      },
      "headerBackground": headerBackground{
        "url": asset->url,
        alt
      }
    }`)
  } catch {
    return null
  }
}

export async function getProjects() {
  try {
    return await client.fetch(`*[_type == "project"] | order(publishedAt desc) {
      _id,
      title,
      slug,
      excerpt,
      description,
      category,
      location,
      "image": mainImage.asset->url,
      status,
      progress,
      contractor,
      startDate,
      endDate
    }`)
  } catch {
    return []
  }
}

export async function getProjectBySlug(slug: string) {
  try {
    return await client.fetch(`*[_type == "project" && slug.current == $slug][0] {
      _id,
      title,
      slug,
      excerpt,
      description,
      category,
      location,
      "image": mainImage.asset->url,
      "gallery": gallery[]{
        "url": asset->url,
        alt
      },
      status,
      progress,
      contractor,
      startDate,
      endDate,
      publishedAt
    }`, { slug })
  } catch {
    return null
  }
}

export async function getRelatedProjects(slug: string, category?: string) {
  try {
    return await client.fetch(`*[_type == "project" && slug.current != $slug${category ? ' && category == $category' : ''}] | order(publishedAt desc)[0...4] {
      _id,
      title,
      slug,
      excerpt,
      category,
      location,
      "image": mainImage.asset->url,
      status,
      progress
    }`, { slug, category })
  } catch {
    return []
  }
}

export async function getNewsItems() {
  try {
    return await client.fetch(`*[_type == "post" && !(_id in path("drafts.*"))] | order(publishedAt desc) {
      _id,
      title,
      slug,
      excerpt,
      category,
      type,
      "image": mainImage.asset->url,
      publishedAt,
      readTime,
      isFeatured,
      videoUrl
    }`)
  } catch {
    return []
  }
}

export async function getNewsBySlug(slug: string) {
  try {
    const article = await client.fetch(`*[_type == "post" && !(_id in path("drafts.*")) && (slug.current == $slug || _id == $slug)][0] {
      _id,
      title,
      slug,
      excerpt,
      category,
      type,
      "image": mainImage.asset->url,
      "date": publishedAt,
      readTime,
      isFeatured,
      videoUrl,
      author->{
        name
      },
      body
    }`, { slug })

    if (!article) return null

    let relatedNews = []
    try {
      relatedNews = await client.fetch(`*[_type == "post" && !(_id in path("drafts.*")) && slug.current != $slug] | order(publishedAt desc)[0...5] {
        _id,
        title,
        slug,
        excerpt,
        category,
        "image": mainImage.asset->url,
        date: publishedAt
      }`, { slug })
    } catch {
      relatedNews = []
    }

    return { ...article, relatedNews }
  } catch {
    return null
  }
}

export async function getContactInfo() {
  try {
    return await client.fetch(`*[_type == "contactInfo"][0] {
      _id,
      address,
      phone,
      email,
      hours,
      facebookUrl,
      xUrl,
      instagramUrl,
      "mapImage": mapImage.asset->url
    }`)
  } catch {
    return null
  }
}

export async function getDocuments() {
  try {
    return await client.fetch(`*[_type == "document"] | order(_createdAt desc) {
      _id,
      title,
      description,
      type,
      category,
      fileUrl
    }`)
  } catch {
    return []
  }
}

export async function getEServices() {
  try {
    return await client.fetch(`*[_type == "eService"] | order(_createdAt asc) {
      _id,
      title,
      description,
      status,
      icon,
      link
    }`)
  } catch {
    return []
  }
}

export async function getCabinetMembers() {
  try {
    return await client.fetch(`*[_type == "cabinetMember"] | order(section asc, order asc) {
      _id,
      name,
      role,
      section,
      order,
      "image": image.asset->url
    }`)
  } catch {
    return []
  }
}

export async function getMinisters() {
  try {
    return await client.fetch(`*[_type == "minister"] | order(isCurrent desc, _createdAt asc) {
      _id,
      name,
      title,
      period,
      "image": image.asset->url,
      isCurrent,
      bio
    }`)
  } catch {
    return []
  }
}

export async function getPortefeuilles() {
  try {
    return await client.fetch(`*[_type == "portefeuille"] | order(_createdAt asc) {
      _id,
      title,
      subtitle,
      description,
      icon,
      keyPoints
    }`)
  } catch {
    return []
  }
}

export async function getTechnicalOrgs() {
  try {
    return await client.fetch(`*[_type == "technicalOrg"] | order(_createdAt asc) {
      _id,
      acronym,
      name,
      role,
      description,
      icon
    }`)
  } catch {
    return []
  }
}

export async function getProvincialDivisions() {
  try {
    return await client.fetch(`*[_type == "provincialDivision"] | order(_createdAt asc) {
      _id,
      acronym,
      name,
      description
    }`)
  } catch {
    return []
  }
}

export async function getCtiOffices() {
  try {
    return await client.fetch(`*[_type == "ctiOffice"] | order(_createdAt asc) {
      _id,
      name,
      location,
      jurisdiction
    }`)
  } catch {
    return []
  }
}

export async function getCadastreOffices() {
  try {
    return await client.fetch(`*[_type == "cadastreOffice"] | order(_createdAt asc) {
      _id,
      name,
      location,
      jurisdiction
    }`)
  } catch {
    return []
  }
}
