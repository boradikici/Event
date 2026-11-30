import { list, put, del } from '@vercel/blob';
const DATA_PATH='calendar-data/aralik-2026.json';
async function readData(){
  const {blobs}=await list({prefix:DATA_PATH});
  const blob=blobs.find(b=>b.pathname===DATA_PATH);
  if(!blob)return {images:{}};
  const res=await fetch(blob.url,{cache:'no-store'}); if(!res.ok)throw new Error('Stored calendar could not be read');
  return await res.json();
}
async function writeData(data){await put(DATA_PATH,JSON.stringify(data),{access:'public',contentType:'application/json',addRandomSuffix:false,allowOverwrite:true});}
export default async function handler(req,res){
  try{
    if(req.method==='GET')return res.status(200).json(await readData());
    if(req.method==='POST'){
      const {day,url,pathname}=req.body||{};if(!Number.isInteger(day)||day<1||day>31||!url||!pathname)return res.status(400).send('Invalid input');
      const data=await readData();data.images=data.images||{};data.images[day]={url,path:pathname};await writeData(data);return res.status(200).json({ok:true});
    }
    if(req.method==='DELETE'){
      const {day}=req.body||{};if(!Number.isInteger(day)||day<1||day>31)return res.status(400).send('Invalid day');
      const data=await readData();const old=data.images?.[day];if(old?.pathname||old?.path){const path=old.pathname||old.path;const {blobs}=await list({prefix:path});const found=blobs.find(b=>b.pathname===path);if(found)await del(found.url);}
      delete data.images[day];await writeData(data);return res.status(200).json({ok:true});
    }
    return res.status(405).send('Method not allowed');
  }catch(e){console.error(e);return res.status(500).send(e.message||'Server error')}
}
