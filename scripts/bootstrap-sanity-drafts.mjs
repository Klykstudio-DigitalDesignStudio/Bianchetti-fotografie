import { getCliClient } from 'sanity/cli'
import { readFile, writeFile } from 'node:fs/promises'
import { basename } from 'node:path'

const client=getCliClient({apiVersion:'2025-02-19'}).withConfig({useCdn:false,perspective:'raw'})
if(client.config().projectId !== 'axuo70sl' || client.config().dataset !== 'production') throw new Error('Unexpected Sanity project or dataset.')
const plan=JSON.parse(await readFile('.verification.local/sanity-draft-plan.json','utf8'))
const uploaded=new Map()
const report={created:[],skipped:[]}
if(plan.some(document=>!document._id.startsWith('drafts.'))) throw new Error('Only draft documents are allowed.')

async function materialize(value) {
  if(Array.isArray(value)) {
    const items=[]
    for(const item of value) items.push(await materialize(item))
    return items
  }
  if(value && typeof value === 'object') {
    if(value._type === 'image' && (value._sourceFile || value._sourceUrl)) {
      const source=value._sourceFile || value._sourceUrl
      let asset=uploaded.get(source)
      if(!asset) {
        let bytes
        if(value._sourceFile) bytes=await readFile(value._sourceFile)
        else {
          const imageUrl=new URL(value._sourceUrl)
          if(imageUrl.hostname !== 'images.unsplash.com') throw new Error('Unexpected image host')
          imageUrl.searchParams.set('fm','webp')
          const response=await fetch(imageUrl,{signal:AbortSignal.timeout(30000)})
          if(!response.ok) throw new Error('Image fetch failed: '+response.status)
          if(!response.headers.get('content-type')?.includes('image/webp')) throw new Error('Expected WebP image')
          bytes=Buffer.from(await response.arrayBuffer())
        }
        asset=await client.assets.upload('image',bytes,{filename:value._sourceFile ? basename(value._sourceFile) : 'portfolio-reference.webp',contentType:'image/webp'})
        uploaded.set(source,asset)
      }
      return {_type:'image',asset:{_type:'reference',_ref:asset._id}}
    }
    const result={}
    for(const [key,item] of Object.entries(value)) result[key]=await materialize(item)
    return result
  }
  return value
}
for(const document of plan) {
  const canonical=document._id.replace(/^drafts\./,'')
  const existing=await client.getDocuments([canonical,document._id])
  if(existing.some(Boolean)) { report.skipped.push(document._id);console.log('Kept existing '+document._id);continue }
  const prepared=await materialize(document)
  await client.createIfNotExists(prepared)
  report.created.push(document._id)
  await writeFile('.verification.local/sanity-draft-result.json',JSON.stringify(report,null,2))
  console.log('Created draft '+document._id)
}
console.log('Completed: '+report.created.length+' drafts created, '+report.skipped.length+' existing documents preserved. Nothing published.')
