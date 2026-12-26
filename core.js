'use strict'
function reader(zone){
  const fmt=new Intl.DateTimeFormat('en-GB',{timeZone:zone,hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'})
  return t=>{
    const {year,month,day,hour,minute}=Object.fromEntries(fmt.formatToParts(t).map(p=>[p.type,p.value]))
    return {date:year+'-'+month+'-'+day,time:hour+':'+minute}
  }
}
function overlap(date,minutes,cities){
  const base=Date.parse(date+'T00:00Z')
  if(!Number.isFinite(base)||!cities.length||![30,60,90].includes(minutes))throw Error('Revisa la fecha y duración.')
  if(cities.some(c=>!c.start||!c.end||c.start>=c.end))throw Error('Cada jornada debe empezar y terminar en el mismo día, en ese orden.')
  const get=cities.map(c=>reader(c.zone)), slots=[]
  const step=15*60000
  for(let t=base-14*3600000;t<base+36*3600000;t+=step){
    if(get[0](t).date!==date)continue
    const local=get.map(read=>Array.from({length:1+minutes/15},(_,i)=>read(t+i*step)))
    if(local.every((parts,i)=>parts.every((p,j)=>p.date===parts[0].date && p.time>=cities[i].start &&
      (j===parts.length-1?p.time<=cities[i].end:p.time<cities[i].end)))){
      slots.push({utc:new Date(t).toISOString(),local:local.map(p=>({date:p[0].date,start:p[0].time,end:p.at(-1).time}))})
    }
  }
  return slots
}
if(typeof module!=='undefined')module.exports={overlap}
