import { defineField, defineType } from 'sanity'
export default defineType({
  name:'albumCategory',title:'Categoria album',type:'document',
  fields:[
    defineField({name:'title',title:'Nome della categoria',type:'string',validation:rule=>rule.required()}),
    defineField({name:'slug',title:'Identificativo',type:'slug',options:{source:'title'},validation:rule=>rule.required()}),
    defineField({name:'orderRank',title:'Ordine dei filtri',type:'number'}),
  ],
  preview:{select:{title:'title'}},
})
