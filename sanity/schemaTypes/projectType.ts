import {Icon} from '@sanity/icons'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const projectType = defineType({
  name: 'project',
  title: 'Projet',
  type: 'document',
  icon: (props) => Icon({...props, symbol: 'document-text'}),
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'title'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'excerpt',
      type: 'text',
      rows: 2,
      title: 'Extrait',
      description: 'Résumé court pour les cartes et le slider',
    }),
    defineField({
      name: 'description',
      type: 'text',
      rows: 5,
      title: 'Description complète',
    }),
    defineField({
      name: 'category',
      type: 'string',
      options: {
        list: [
          {title: 'Route', value: 'route'},
          {title: 'Pont', value: 'pont'},
          {title: 'Bâtiment', value: 'batiment'},
          {title: 'Eau & Assainissement', value: 'eau'},
          {title: 'Énergie', value: 'energie'},
          {title: 'Urbanisme', value: 'urbanisme'},
        ],
      },
    }),
    defineField({
      name: 'location',
      type: 'string',
    }),
    defineField({
      name: 'mainImage',
      type: 'image',
      options: {hotspot: true},
      fields: [
        defineField({name: 'alt', type: 'string', title: 'Alternative text'}),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'gallery',
      type: 'array',
      title: 'Galerie photos',
      of: [
        defineArrayMember({
          type: 'image',
          options: {hotspot: true},
          fields: [
            defineField({name: 'alt', type: 'string', title: 'Alternative text'}),
          ],
        }),
      ],
    }),
    defineField({
      name: 'status',
      type: 'string',
      options: {
        list: [
          {title: 'En cours', value: 'ongoing'},
          {title: 'Terminé', value: 'completed'},
          {title: 'Planifié', value: 'planned'},
        ],
      },
      initialValue: 'ongoing',
    }),
    defineField({
      name: 'progress',
      type: 'number',
      title: 'Avancement (%)',
      description: 'Pourcentage d\'avancement (0-100)',
      validation: (rule) => rule.min(0).max(100),
      initialValue: 0,
    }),
    defineField({
      name: 'contractor',
      type: 'string',
      title: 'Entreprise responsable',
    }),
    defineField({
      name: 'startDate',
      type: 'date',
      title: 'Date de début',
    }),
    defineField({
      name: 'endDate',
      type: 'date',
      title: 'Date de fin prévue',
    }),
    defineField({
      name: 'publishedAt',
      type: 'datetime',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      category: 'category',
      media: 'mainImage',
      status: 'status',
      progress: 'progress',
    },
    prepare(selection) {
      const {title, category, status, progress} = selection
      const statusLabels: Record<string, string> = {
        ongoing: 'En cours',
        completed: 'Terminé',
        planned: 'Planifié',
      }
      const parts = [category, statusLabels[status as string] || '']
      if (status === 'ongoing' && progress != null) parts.push(`${progress}%`)
      return {
        title,
        subtitle: parts.filter(Boolean).join(' · '),
      }
    },
  },
})
