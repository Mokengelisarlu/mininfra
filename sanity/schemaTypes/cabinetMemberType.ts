import {Icon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'

export const cabinetMemberType = defineType({
  name: 'cabinetMember',
  title: 'Membre du Cabinet',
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
      name: 'role',
      type: 'string',
      title: 'Fonction / Titre',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'section',
      type: 'string',
      title: 'Section',
      options: {
        list: [
          {title: 'Direction Politique', value: 'direction'},
          {title: 'Collège des Conseillers', value: 'conseillers'},
          {title: 'Administration du Cabinet', value: 'administration'},
          {title: 'Organisation et Coordination', value: 'coordination'},
        ],
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'order',
      type: 'number',
      title: 'Ordre d\'affichage',
      description: 'Numéro de position dans la section (1, 2, 3...)',
      initialValue: 1,
    }),
    defineField({
      name: 'image',
      type: 'image',
      title: 'Portrait',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          type: 'string',
          title: 'Texte alternatif',
        }),
      ],
    }),
  ],
  orderings: [
    {
      title: 'Par section puis ordre',
      name: 'sectionOrder',
      by: [
        {field: 'section', direction: 'asc'},
        {field: 'order', direction: 'asc'},
      ],
    },
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'role',
      media: 'image',
      section: 'section',
    },
    prepare(select) {
      const {title, subtitle, media, section} = select
      const sectionLabels: Record<string, string> = {
        direction: 'Direction',
        conseillers: 'Conseillers',
        administration: 'Administration',
        coordination: 'Coordination',
      }
      return {
        title,
        subtitle: `${subtitle} — ${sectionLabels[section] || section}`,
        media,
      }
    },
  },
})
