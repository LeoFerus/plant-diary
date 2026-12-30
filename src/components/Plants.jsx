'use client'

import {createContext,useContext,useEffect,useState} from 'react'
import {usePathname,useRouter} from 'next/navigation'
import {get,set} from 'idb-keyval'
import {seed} from '../lib/data'

const storage='plant-diary-v1'
const Plants=createContext(null)
export const usePlants=()=>useContext(Plants)

// Lives in the root layout so records stay loaded while moving between pages.
export function PlantsProvider({children}){
  const router=useRouter()
  const pathname=usePathname()
  const [plants,show]=useState(null)
  const [error,warn]=useState('')
  useEffect(()=>{
    get(storage).then(data=>show(data??seed)).catch(()=>warn('기록을 열 수 없어요. 브라우저 저장소 설정을 확인해 주세요.'))
  },[])
  useEffect(()=>()=>warn(''),[pathname])
  async function persist(next,to){
    try{
      await set(storage,next)
      show(next)
      warn('')
      if(to)router.push(to)
    }catch{warn('저장하지 못했어요. 브라우저 저장 공간을 확인해 주세요.')}
  }
  function update(item,to){
    return persist(plants.some(v=>v.id===item.id)?plants.map(v=>v.id===item.id?item:v):[...plants,item],to)
  }
  const remove=id=>persist(plants.filter(v=>v.id!==id),'/')
  return <Plants value={{plants,error,update,remove}}>{children}</Plants>
}
