import type { StructureResolver } from 'sanity/structure'

export const singletonTypes = new Set(['siteSettings', 'heroSettings', 'aboutPage', 'portfolioPage', 'contactPage'])

export const deskStructure: StructureResolver = (S) =>
    S.list()
        .title('Contenuti')
        .items([
            ...[
                ['siteSettings', 'Impostazioni comuni'],
                ['heroSettings', 'Homepage'],
                ['aboutPage', 'Chi sono'],
                ['portfolioPage', 'Portfolio'],
                ['contactPage', 'Contatti'],
            ].map(([type, title]) => S.listItem().title(title).id(type).child(S.document().schemaType(type).documentId(type))),
            S.divider(),
            S.documentTypeListItem('albumCategory').title('Categorie album'),
            S.documentTypeListItem('photoAlbum').title('Album fotografici'),
        ])
