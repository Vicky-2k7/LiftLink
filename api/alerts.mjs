export default async function handler(req,res){
 if(req.method!=='GET')return res.status(405).end()
 try{
 const url='https://api-v3.mbta.com/alerts'
 const r=await fetch(url,{signal:AbortSignal.timeout(7500),headers:{Accept:'application/vnd.api+json'}})
 if(!r.ok)throw Error()
 const data=(await r.json()).data
 const notices=data.filter(item=>item.attributes.effect==='ELEVATOR_CLOSURE').map(({attributes:a,id})=>({id,header:a.header,updated:a.updated_at,link:a.url?.startsWith('https://www.mbta.com/')?a.url:'https://www.mbta.com/alerts'}))
 res.setHeader('Cache-Control','public, s-maxage=60')
 res.json({notices,at:new Date().toISOString()})
 }catch{res.status(503).end()}
}
