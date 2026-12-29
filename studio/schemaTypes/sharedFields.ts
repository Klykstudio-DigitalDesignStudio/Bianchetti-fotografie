import { defineField } from 'sanity'

export const linkFields = [
  defineField({name:'label',title:'Testo del pulsante o link',type:'string',validation:rule=>rule.required()}),
  defineField({name:'href',title:'Destinazione',type:'string',description:'Percorso del sito (/portfolio), URL https://, mailto: o tel:.',validation:rule=>rule.required().custom(value=> !value || /^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i.test(value) ? true : 'Inserisci un percorso /pagina o un link https://, mailto: o tel:.')}),
]
export function ctaField(name: string, title: string) {
  return defineField({name,title,type:'object',fields:linkFields})
}
export function photoField(name: string, title: string) {
  return defineField({name,title,type:'image',options:{hotspot:true},description:'Carica la foto. Il sito adatta automaticamente il formato al layout.'})
}
export function seoField() {
  return defineField({name:'seo',title:'Anteprima nei motori di ricerca e sui social',type:'object',fields:[
    defineField({name:'title',title:'Titolo SEO (facoltativo)',type:'string'}),
    defineField({name:'description',title:'Descrizione SEO (facoltativa)',type:'text',rows:3}),
    photoField('image','Immagine di condivisione (facoltativa)'),
  ]})
}
export const contactFields = [
  defineField({name:'eyebrow',title:'Piccola intestazione',type:'string'}),
  defineField({name:'title',title:'Titolo',type:'string',validation:rule=>rule.required()}),
  defineField({name:'description',title:'Descrizione',type:'text',rows:2}),
  defineField({name:'label',title:'Etichetta breve',type:'string'}),
  defineField({name:'href',title:'Recapito o link',type:'string',description:'Email: indirizzo o mailto:. WhatsApp: numero internazionale o https://wa.me/numero.',validation:rule=>rule.required().custom(value=>!value || /^(https?:\/\/|mailto:|tel:)/i.test(value) || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || /^[+\d\s()-]+$/.test(value) ? true : 'Inserisci un indirizzo email, un numero internazionale o un URL completo.')}),
  defineField({name:'actionLabel',title:'Testo dell’azione',type:'string',validation:rule=>rule.required()}),
]
export const socialFields = [
  defineField({name:'eyebrow',title:'Piccola intestazione',type:'string'}),
  defineField({name:'title',title:'Titolo sezione',type:'string'}),
  defineField({name:'description',title:'Descrizione',type:'text',rows:3}),
  defineField({name:'cards',title:'Profili social',type:'array',of:[{type:'object',fields:[
    defineField({name:'enabled',title:'Mostra questo social sul sito',type:'boolean',initialValue:true,description:'Disattiva per nascondere il profilo nella Home e nei Contatti.'}),
    defineField({name:'label',title:'Etichetta',type:'string'}),
    defineField({name:'title',title:'Nome del social',type:'string',validation:rule=>rule.required()}),
    defineField({name:'description',title:'Descrizione',type:'text',rows:2}),
    defineField({name:'href',title:'Link del profilo',type:'url',validation:rule=>rule.uri({scheme:['https']}).custom((value, context)=> (context.parent as {enabled?:boolean})?.enabled === false || value ? true : 'Inserisci il link del profilo o disattiva il social.')}),
  ]}]}),
]
