import {Icon} from '@sanity/icons'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const postType = defineType({
  name: 'post',
  title: 'Actualité',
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
      options: {
        source: 'title',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'excerpt',
      type: 'text',
      title: 'Extrait',
      rows: 3,
    }),
    defineField({
      name: 'category',
      type: 'string',
      title: 'Catégorie',
      options: {
        list: [
          {title: 'Routes', value: 'Routes'},
          {title: 'Ponts', value: 'Ponts'},
          {title: 'Bâtiments', value: 'Bâtiments'},
          {title: 'Infrastructures', value: 'Infrastructures'},
          {title: 'Vidéos', value: 'Vidéos'},
          {title: 'Communiqués', value: 'Communiqués'},
          {title: 'Télécoms', value: 'Télécoms'},
          {title: 'Énergie', value: 'Énergie'},
          {title: 'Urbanisme', value: 'Urbanisme'},
        ],
      },
    }),
    defineField({
      name: 'type',
      type: 'string',
      title: 'Type de contenu',
      options: {
        list: [
          {title: 'Image', value: 'image'},
          {title: 'Vidéo', value: 'video'},
        ],
      },
      initialValue: 'image',
    }),
    defineField({
      name: 'mainImage',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: 'alt',
          type: 'string',
          title: 'Alternative text',
        }),
      ],
    }),
    defineField({
      name: 'videoUrl',
      type: 'url',
      title: 'URL de la vidéo',
      description: 'Lien vers la vidéo (YouTube, Vimeo, ou fichier MP4)',
    }),
    defineField({
      name: 'publishedAt',
      type: 'datetime',
    }),
    defineField({
      name: 'readTime',
      type: 'string',
      title: 'Durée de lecture',
      initialValue: '3 min',
    }),
    defineField({
      name: 'isFeatured',
      type: 'boolean',
      title: 'À la une',
      initialValue: false,
    }),
    defineField({
      name: 'author',
      type: 'reference',
      to: {type: 'author'},
    }),
    defineField({
      name: 'body',
      type: 'blockContent',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      category: 'category',
      media: 'mainImage',
      publishedAt: 'publishedAt',
    },
    prepare(selection) {
      const {category, publishedAt} = selection
      const date = publishedAt ? new Date(publishedAt).toLocaleDateString('fr-FR') : ''
      return {...selection, subtitle: category ? `${category}${date ? ` · ${date}` : ''}` : date}
    },
  },
})
