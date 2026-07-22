import type {StructureResolver} from 'sanity/structure'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Ministère des Infrastructures')
    .items([
      // ── Settings (singleton) ──
      S.listItem()
        .title('Paramètres du site')
        .child(
          S.document()
            .schemaType('settings')
            .documentId('settings')
            .title('Paramètres du site'),
        ),

      S.divider(),

      // ── Ministère section ──
      S.listItem()
        .title('Le Ministère')
        .child(
          S.list()
            .title('Le Ministère')
            .items([
              S.documentTypeListItem('minister').title('Ministres'),
              S.documentTypeListItem('cabinetMember').title('Membres du Cabinet'),
              S.divider(),
              S.documentTypeListItem('category').title('Catégories'),
            ]),
        ),

      // ── Contenus ──
      S.documentTypeListItem('post').title('Actualités'),
      S.documentTypeListItem('author').title('Auteurs'),
      S.documentTypeListItem('project').title('Projets'),

      S.divider(),

      // ── Any remaining types (filtered) ──
      ...S.documentTypeListItems().filter(
        (item) =>
          item.getId() &&
          !['post', 'category', 'author', 'project', 'settings', 'minister', 'cabinetMember'].includes(
            item.getId()!,
          ),
      ),
    ])
