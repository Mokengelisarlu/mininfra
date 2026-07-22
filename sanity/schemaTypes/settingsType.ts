import {Icon} from '@sanity/icons'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const settingsType = defineType({
  name: 'settings',
  title: 'Paramètres',
  type: 'document',
  icon: (props) => Icon({...props, symbol: 'cog'}),
  fields: [
    defineField({
      name: 'siteTitle',
      type: 'string',
      initialValue: 'Ministère des Infrastructures',
    }),
    defineField({
      name: 'headerLogo',
      type: 'image',
      title: 'Logo du header',
      description: 'Logo affiché dans le header (carré, fond transparent recommandé)',
      options: {hotspot: true},
      fields: [
        defineField({name: 'alt', type: 'string', title: 'Texte alternatif'}),
      ],
    }),
    defineField({
      name: 'headerBackground',
      type: 'image',
      title: 'Image de fond du header',
      description: 'Image en arrière-plan du header',
      options: {hotspot: true},
      fields: [
        defineField({name: 'alt', type: 'string', title: 'Texte alternatif'}),
      ],
    }),
    defineField({
      name: 'headerProvince',
      type: 'string',
      title: 'Province',
      initialValue: 'Province du Haut-Katanga',
    }),
    defineField({
      name: 'headerTitle',
      type: 'string',
      title: 'Titre principal',
      initialValue: 'Ministère des Infrastructures',
    }),
    defineField({
      name: 'headerDepartment1',
      type: 'string',
      title: 'Département (ligne 1)',
      initialValue: 'Urbanisme, Habitat, Aménagement du',
    }),
    defineField({
      name: 'headerDepartment2',
      type: 'string',
      title: 'Département (ligne 2)',
      initialValue: 'Territoire & Affaires Foncières',
    }),
    defineField({
      name: 'heroSlides',
      title: 'Diaporama Hero',
      description: 'Images du diaporama en arrière-plan du Hero. Si vide, les images par défaut sont utilisées.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({
              name: 'image',
              type: 'image',
              options: {hotspot: true},
              validation: (rule) => rule.required(),
              fields: [
                defineField({
                  name: 'alt',
                  type: 'string',
                  title: 'Texte alternatif',
                }),
              ],
            }),
            defineField({
              name: 'title',
              type: 'string',
              title: 'Titre (optionnel)',
            }),
            defineField({
              name: 'subtitle',
              type: 'string',
              title: 'Sous-titre (optionnel)',
            }),
            defineField({
              name: 'ctaLabel',
              type: 'string',
              title: 'Label du bouton CTA',
            }),
            defineField({
              name: 'ctaLink',
              type: 'string',
              title: 'Lien du bouton CTA',
              description: 'Chemin relatif ou URL complète (ex: /projets)',
            }),
          ],
          preview: {
            select: {
              title: 'title',
              subtitle: 'subtitle',
              media: 'image',
            },
          },
        }),
      ],
    }),
    defineField({
      name: 'editorialTitle',
      type: 'string',
      title: 'Titre éditorial',
      initialValue: 'Notre mission',
    }),
    defineField({
      name: 'editorialPortrait',
      type: 'image',
      title: 'Portrait du Ministre',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          type: 'string',
          title: 'Alternative text',
        }),
      ],
    }),
    defineField({
      name: 'editorialQuote',
      type: 'text',
      title: 'Citation du Ministre',
      rows: 3,
      initialValue: 'Transformer le Haut-Katanga n\'est pas une simple ambition, c\'est un devoir que nous portons avec rigueur et détermination pour le bien-être de nos concitoyens.',
    }),
    defineField({
      name: 'editorialBody',
      type: 'array',
      title: 'Contenu éditorial du Ministre',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            {title: 'Normal', value: 'normal'},
          ],
        }),
      ],
    }),
    defineField({
      name: 'editorialMinisterName',
      type: 'string',
      title: 'Nom du Ministre',
      initialValue: 'Jean-Claude SENGA KAFINDO',
    }),
    defineField({
      name: 'editorialMinisterTitle',
      type: 'string',
      title: 'Titre du Ministre',
      initialValue: 'Ministre Provincial',
    }),
    defineField({
      name: 'editorialCtaLabel',
      type: 'string',
      title: 'Texte du bouton CTA',
      initialValue: 'Découvrir notre vision',
    }),
    defineField({
      name: 'editorialCtaLink',
      type: 'url',
      title: 'Lien du bouton CTA',
    }),
    defineField({
      name: 'footerColumns',
      title: 'Colonnes du pied de page',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              type: 'string',
            }),
            defineField({
              name: 'links',
              type: 'array',
              of: [
                defineArrayMember({
                  type: 'object',
                  fields: [
                    defineField({name: 'label', type: 'string'}),
                    defineField({name: 'url', type: 'url'}),
                  ],
                }),
              ],
            }),
          ],
          preview: {
            select: {title: 'title'},
          },
        }),
      ],
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Paramètres du site'}
    },
  },
})
