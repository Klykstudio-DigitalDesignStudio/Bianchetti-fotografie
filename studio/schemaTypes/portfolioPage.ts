import { defineField, defineType } from 'sanity'
import { portfolioPageDefaults } from '../../src/lib/pageDefaults'
import { seoField } from './sharedFields'
export default defineType({
  name:'portfolioPage',title:'Portfolio',type:'document',initialValue:portfolioPageDefaults,
  fields:[
    defineField({name:'title',title:'Titolo principale',type:'text',rows:2,validation:rule=>rule.required()}),
    defineField({name:'description',title:'Introduzione',type:'text',rows:3}),
    defineField({name:'allLabel',title:'Etichetta filtro Tutti',type:'string'}),
    defineField({name:'filtersLabel',title:'Descrizione accessibile dei filtri',type:'string'}),
    defineField({name:'emptyMessage',title:'Messaggio categoria senza album',type:'text',rows:2}),
    seoField(),
  ],
  preview:{prepare:()=>({title:'Portfolio',subtitle:'Gli album e i filtri si gestiscono nelle rispettive voci'})},
})
