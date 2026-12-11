import { createHmac } from 'node:crypto';
export const config={api:{bodyParser:false}};
export default async function handler(req,res){
 if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).json({error:'Method not allowed'})}
 const {ACRCLOUD_HOST,ACRCLOUD_ACCESS_KEY,ACRCLOUD_ACCESS_SECRET}=process.env;
 if(!ACRCLOUD_HOST||!ACRCLOUD_ACCESS_KEY||!ACRCLOUD_ACCESS_SECRET)return res.status(503).json({error:'ACRCloud not configured. Add ACRCLOUD_HOST, ACRCLOUD_ACCESS_KEY and ACRCLOUD_ACCESS_SECRET to Vercel environment variables.'});
 try{
  const chunks=[];let size=0;for await(const chunk of req){size+=chunk.length;if(size>5_000_000)return res.status(413).json({error:'Audio sample too large'});chunks.push(chunk)}
  if(size<1000)return res.status(400).json({error:'Audio sample is empty'});
  const timestamp=Math.floor(Date.now()/1000).toString(),dataType='audio';
  const toSign=['POST','/v1/identify',ACRCLOUD_ACCESS_KEY,dataType,'1',timestamp].join('\n');
  const signature=createHmac('sha1',ACRCLOUD_ACCESS_SECRET).update(toSign).digest('base64');
  const form=new FormData();
  form.append('sample',new Blob([Buffer.concat(chunks)],{type:req.headers['content-type']||'audio/webm'}),'concert-sample.webm');
  for(const [key,value] of Object.entries({access_key:ACRCLOUD_ACCESS_KEY,sample_bytes:String(size),timestamp,signature,data_type:dataType,signature_version:'1'}))form.append(key,value);
  const host=ACRCLOUD_HOST.replace(/^https?:\/\//,'').replace(/\/$/,'');
  const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),18000);
  let upstream;try{upstream=await fetch('https://'+host+'/v1/identify',{method:'POST',body:form,signal:controller.signal})}finally{clearTimeout(timeout)}
  const data=await upstream.json();
  if(!upstream.ok)return res.status(502).json({error:'ACRCloud rejected recognition request',details:data.status?.msg||upstream.status});
  const candidate=data.metadata?.music?.[0];
  return res.status(200).json({match:candidate?{title:candidate.title,artist:candidate.artists?.map(a=>a.name).join(', ')||'',score:candidate.score??null,acrId:candidate.acrid}:null,status:data.status?.msg||'No match'});
 }catch(e){return res.status(502).json({error:'Recognition request failed',details:String(e?.message||e)})}
}