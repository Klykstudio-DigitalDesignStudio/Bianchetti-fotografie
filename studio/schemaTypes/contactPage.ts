import { defineField, defineType } from 'sanity'
import { contactPageDefaults } from '../../src/lib/pageDefaults'
import { contactFields, seoField } from './sharedFields'
export default defineType({
  name:'contactPage',title:'Contatti',type:'document',initialValue:contactPageDefaults,
  fields:[
    defineField({name:'title',title:'Titolo principale',type:'text',rows:2,validation:rule=>rule.required()}),
    defineField({name:'description',title:'Introduzione',type:'text',rows:4}),
    defineField({name:'panelTitle',title:'Titolo del pannello contatti',type:'string'}),
    defineField({name:'panelDescription',title:'Descrizione del pannello contatti',type:'text',rows:3}),
    defineField({name:'whatsapp',title:'WhatsApp (anche nella Home)',type:'object',fields:contactFields}),
    defineField({name:'email',title:'Email (anche nella Home)',type:'object',fields:contactFields}),
    seoField(),
  ],
  preview:{prepare:()=>({title:'Contatti',subtitle:'WhatsApp ed email; i social sono nelle Impostazioni comuni'})},
})
