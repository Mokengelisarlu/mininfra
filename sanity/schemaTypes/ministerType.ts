import {Icon} from '@sanity/icons'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const ministerType = defineType({
  name: 'minister',
  title: 'Ministre',
  type: 'document',
  icon: (props) => Icon({...props, symbol: 'user'}),
  fields: [
    defineField({
      name: 'name',
      type: 'string',
      title: 'Nom complet',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'title',
      type: 'string',
      title: 'Titre / Fonction',
      initialValue: 'Ministre Provincial',
    }),
    defineField({
      name: 'period',
      type: 'string',
      title: 'Période',
      description: 'Ex: Mars 2026 - Présent, ou Janvier 2019 - Février 2023',
    }),
    defineField({
      name: 'image',
      type: 'image',
      title: 'Portrait',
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
      name: 'isCurrent',
      type: 'boolean',
      title: 'Ministre en fonction',
      description: 'Activer pour le ministre actuel uniquement',
      initialValue: false,
    }),
    defineField({
      name: 'bio',
      type: 'array',
      title: 'Biographie',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            {title: 'Normal', value: 'normal'},
          ],
        }),
      ],
    }),
  ],
  orderings: [
    {
      title: 'Ministre actuel en premier',
      name: 'currentFirst',
      by: [
        {field: 'isCurrent', direction: 'desc'},
        {field: '_createdAt', direction: 'asc'},
      ],
    },
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'title',
      media: 'image',
      isCurrent: 'isCurrent',
    },
    prepare(select) {
      const {title, subtitle, media, isCurrent} = select
      return {
        title,
        subtitle: isCurrent ? `${subtitle} (Actuel)` : subtitle,
        media,
      }
    },
  },
})
