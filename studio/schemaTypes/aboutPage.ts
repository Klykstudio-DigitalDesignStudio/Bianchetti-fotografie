import { defineField, defineType } from 'sanity'
import { aboutPageDefaults } from '../../src/lib/pageDefaults'
import { ctaField, photoField, seoField } from './sharedFields'
export default defineType({
  name:'aboutPage',title:'Chi sono',type:'document',initialValue:aboutPageDefaults,
  groups:[{name:'intro',title:'Presentazione',default:true},{name:'process',title:'Come lavoro'},{name:'portfolio',title:'Invito al portfolio'},{name:'seo',title:'SEO'}],
  fields:[
    defineField({name:'title',title:'Titolo principale',type:'text',rows:2,group:'intro',validation:rule=>rule.required()}),
    defineField({name:'subtitle',title:'Sottotitolo',type:'string',group:'intro'}),
    defineField({name:'description',title:'Biografia',type:'text',rows:6,group:'intro'}),
    {...photoField('image','Foto ritratto'),group:'intro'},
    defineField({name:'imageAlt',title:'Descrizione della foto ritratto',type:'string',group:'intro'}),
    {...ctaField('cta','Pulsante di contatto'),group:'intro'},
    defineField({name:'processTitle',title:'Titolo come lavoro',type:'text',rows:2,group:'process'}),
    defineField({name:'steps',title:'Fasi di lavoro (aggiungi, modifica o riordina)',type:'array',group:'process',of:[{type:'object',fields:[
      defineField({name:'number',title:'Numero o etichetta',type:'string'}),
      defineField({name:'title',title:'Titolo della fase',type:'string',validation:rule=>rule.required()}),
      defineField({name:'description',title:'Descrizione',type:'text',rows:3}),
    ]}]}),
    defineField({name:'portfolioTitle',title:'Titolo invito al portfolio',type:'text',rows:2,group:'portfolio'}),
    {...photoField('portfolioImage','Foto invito al portfolio'),group:'portfolio'},
    defineField({name:'portfolioImageAlt',title:'Descrizione della foto portfolio',type:'string',group:'portfolio'}),
    {...ctaField('portfolioCta','Pulsante portfolio'),group:'portfolio'},
    {...seoField(),group:'seo'},
  ],
  preview:{prepare:()=>({title:'Chi sono'})},
})
