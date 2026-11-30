import { list } from '@vercel/blob';
export default async function handler(req,res){
 try{
  const {blobs}=await list({prefix:'calendar-data.json'});
  if(!blobs.length)return res.status(200).json({});
  const response=await fetch(blobs[0].url,{cache:'no-store'});
  if(!response.ok)return res.status(200).json({});
  return res.status(200).json(await response.json());
 }catch(e){return res.status(500).json({error:e.message});}
}