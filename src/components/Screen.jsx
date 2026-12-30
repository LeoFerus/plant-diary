'use client'

import {usePlants} from './Plants'
import {Frame} from './ui'
import {Garden,Detail} from './Garden'
import {PlantForm,DiaryForm} from './Forms'
import {Diagnosis} from './Diagnosis'

// Records exist only in the browser, so an unknown plant falls back to the garden here.
export function Screen({page:requested,id,entryId,scenario}){
  const {plants,error,update,remove}=usePlants()
  if(!plants)return <p className="m-auto">{error||'기록을 불러오고 있어요.'}</p>
  const p=id&&plants.find(item=>item.id===id)
  const page=p||requested==='new'?requested:'garden'
  function render(){
    switch(page){
      case 'garden':return <Garden plants={plants}/>
      case 'new':case 'edit':return <PlantForm p={p} update={update}/>
      case 'plant':return <Detail p={p} update={update}/>
      case 'diary':return <DiaryForm p={p} update={update} entry={p.entries.find(e=>e.id===entryId&&!e.report)}/>
      default:return <Diagnosis p={p} page={page} scenario={scenario} remove={()=>remove(p.id)}/>
    }
  }
  return <Frame p={p} page={page}>
    {error&&<p role="alert" className="sticky top-0 z-10 bg-paper p-4">{error}</p>}
    {render()}
  </Frame>
}
