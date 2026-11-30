import { put, list, del } from '@vercel/blob';
import formidable from 'formidable';
import fs from 'node:fs/promises';
export const config={api:{bodyParser:false}};
async function getData(){const {blobs}=await list({prefix:'calendar-data.json'});if(!blobs.length)return {};const r=await fetch(blobs[0].url,{cache:'no-store'});return r.ok?await r.json():{};}
async function saveData(data){await put('calendar-data.json',JSON.stringify(data),{access:'public',addRandomSuffix:false,allowOverwrite:true,contentType:'application/json'});}
export default async function handler(req,res){
 try{
  if(req.method==='POST'){
   const form=formidable({multiples:false});const [fields,files]=await new Promise((resolve,reject)=>form.parse(req,(err,f,fi)=>err?reject(err):resolve([f,fi])));
   const file=files.file?.[0]||files.file;if(!file)return res.status(400).json({error:'Dosya seçilmedi'});
   const day=String(fields.day?.[0]||fields.day||'');const data=await getData();
   const bytes=await fs.readFile(file.filepath||file.path);
   const blob=await put(`images/day-${day}/${file.originalFilename||file.name||'image'}`,bytes,{access:'public',addRandomSuffix:true});
   data[day]=data[day]||[];data[day].push({url:blob.url,name:file.originalFilename||file.name||'image'});
   await saveData(data);return res.status(200).json({ok:true});
  }
  if(req.method==='DELETE'){
   let body=req.body;if(typeof body==='string')body=JSON.parse(body);const {day,index}=body||{};
   const data=await getData();const item=data[day]?.[index];if(!item)return res.status(404).json({error:'Görsel bulunamadı'});
   await del(item.url);data[day].splice(index,1);if(!data[day].length)delete data[day];await saveData(data);return res.status(200).json({ok:true});
  }
  res.setHeader('Allow','POST, DELETE');return res.status(405).end();
 }catch(e){return res.status(500).json({error:e.message||'Sunucu hatası'});}
}