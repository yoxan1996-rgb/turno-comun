'use strict'
const $=id=>document.getElementById(id)
const out=$('out')
function add(parent,tag,text,cls=''){
  const el=document.createElement(tag)
  el.textContent=text
  el.className=cls
  parent.append(el)
  return el
}
function reset(){
  out.replaceChildren()
  $('error').textContent=''
  $('copy').hidden=true
  $('copy').textContent='Copiar resumen'
}
$('copy').onclick=async()=>{
  try{
    await navigator.clipboard.writeText(out.innerText)
    $('copy').textContent='Copiado'
  }catch{
    const range=document.createRange()
    range.selectNodeContents(out)
    getSelection().removeAllRanges()
    getSelection().addRange(range)
    $('copy').textContent='Seleccionado · Ctrl/Cmd + C'
  }
}
const zones=['America/Mexico_City','America/Bogota','Europe/Madrid','America/Argentina/Buenos_Aires','America/Lima','America/Santiago','America/New_York','America/Los_Angeles','Europe/London','Asia/Tokyo','Asia/Kolkata','Australia/Sydney']
const all=[...new Set([...zones,...(Intl.supportedValuesOf?.('timeZone')||[])])]
const title=z=>z.split('/').at(-1).replaceAll('_',' ')
$('date').value=reader(zones[0])(Date.now()).date
function row(zone){
  const box=add($('cities'),'div','')
  add(box,'hr','')
  const label=add(box,'label','Ciudad o zona horaria')
  const select=add(label,'select','')
  for(const z of all)select.add(new Option(z.replaceAll('_',' '),z))
  select.value=zone
  const hours=add(box,'div','','row')
  for(const [name,value] of [['Desde','09:00'],['Hasta','18:00']]){
    const field=add(add(hours,'label',name),'input','')
    field.type='time'
    field.value=value
  }
  const remove=add(hours,'button','Quitar')
  remove.onclick=()=>{box.remove();refresh()}
}
function refresh(){
  const boxes=[...$('cities').children]
  boxes.forEach(box=>box.querySelector('button').disabled=boxes.length<=2)
  $('more').disabled=boxes.length>=6
  reset()
  try{
    const cities=boxes.map(box=>{
      const [a,b]=box.querySelectorAll('input')
      return {zone:box.querySelector('select').value,start:a.value,end:b.value}
    })
    const results=overlap($('date').value,parseInt($('length').value),cities)
    add(out,'strong',results.length+' opciones')
    add(out,'p','Inicios cada 15 minutos · '+$('length').value,'muted')
    if(!results.length)add(out,'div','Amplía la jornada o reduce la duración para encontrar un horario.','item')
    for(const r of results){
      const card=add(out,'div','','item')
      add(card,'b',r.utc.slice(11,16)+' UTC · '+r.utc.slice(0,10))
      r.local.forEach((v,i)=>{
        const line=add(card,'div','','line')
        add(line,'span',title(cities[i].zone)+(v.date===$('date').value?'':' · '+v.date))
        add(line,'span',v.start+' – '+v.end)
      })
    }
    $('copy').hidden=!results.length
  }catch(e){$('error').textContent=e.message}
}
zones.slice(0,3).forEach(row)
$('more').onclick=()=>{row(zones[$('cities').children.length]);refresh()}
$('go').onclick=refresh
document.querySelector('section').onchange=refresh
refresh()
