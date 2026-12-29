import { defineField, defineType } from 'sanity'
import { siteDefaults, uiDefaults } from '../../src/lib/pageDefaults'
import { linkFields, photoField, socialFields } from './sharedFields'

export default defineType({
  name:'siteSettings',title:'Impostazioni comuni',type:'document',
  groups:[{name:'brand',title:'Nome e logo',default:true},{name:'navigation',title:'Menu'},{name:'footer',title:'Footer'},{name:'social',title:'Social'},{name:'callout',title:'Invito al contatto'},{name:'labels',title:'Testi dell’interfaccia'}],
  initialValue:{...siteDefaults,labels:uiDefaults},
  fields:[
    defineField({name:'brandName',title:'Nome del brand',type:'string',group:'brand',validation:rule=>rule.required()}),
    defineField({name:'brandCaption',title:'Dicitura sotto il nome',type:'string',group:'brand'}),
    {...photoField('logoDark','Simbolo del logo su fondo chiaro (facoltativo)'),group:'brand'},
    {...photoField('logoLight','Simbolo del logo su fondo scuro (facoltativo)'),group:'brand'},
    defineField({name:'logoAlt',title:'Testo alternativo del logo',type:'string',group:'brand'}),
    defineField({name:'seoTitleSuffix',title:'Nome del sito nei titoli SEO',type:'string',group:'brand'}),
    defineField({name:'navigation',title:'Etichette delle pagine nel menu',type:'object',group:'navigation',fields:Object.entries(siteDefaults.navigation).map(([name,value])=>defineField({name,title:value,type:'string',validation:rule=>rule.required()}))}),
    defineField({name:'footer',title:'Footer',type:'object',group:'footer',fields:[
      defineField({name:'description',title:'Descrizione del brand',type:'text',rows:2}),
      defineField({name:'links',title:'Link del footer',type:'array',of:[{type:'object',fields:linkFields}]}),
      defineField({name:'backToTopLabel',title:'Testo torna su',type:'string'}),
      defineField({name:'backToTopHref',title:'Destinazione torna su',type:'string'}),
      defineField({name:'copyrightText',title:'Copyright',type:'string'}),
      defineField({name:'creditsPrefix',title:'Testo prima dei crediti',type:'string'}),
      defineField({name:'creditsSeparator',title:'Separatore dei crediti',type:'string'}),
      defineField({name:'credits',title:'Crediti',type:'array',of:[{type:'object',fields:linkFields}]}),
    ]}),
    defineField({name:'social',title:'Social (condivisi tra Home e Contatti)',type:'object',group:'social',fields:socialFields}),
    defineField({name:'callout',title:'Blocco finale delle pagine',type:'object',group:'callout',fields:[
      defineField({name:'title',title:'Titolo',type:'text',rows:2,validation:rule=>rule.required()}),
      defineField({name:'description',title:'Descrizione',type:'text',rows:3}),
      ...linkFields,
    ]}),
    defineField({name:'labels',title:'Etichette e messaggi',type:'object',group:'labels',description:'Questi testi sono condivisi nelle pagine. Mantieni i segnaposto tra parentesi graffe: {title}, {number}, {current}, {total}.',fields:Object.entries(uiDefaults).map(([name,value])=>defineField({name,title:value,type:value.length>90?'text':'string',hidden:['pauseSlideshow','resumeSlideshow','pauseMarquee','resumeMarquee','marqueeLabel'].includes(name)}))}),
  ],
  preview:{prepare:()=>({title:'Impostazioni comuni',subtitle:'Logo, menu, social, footer e testi dei comandi'})},
})
