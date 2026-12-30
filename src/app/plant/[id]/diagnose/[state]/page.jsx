import {notFound} from 'next/navigation'
import {Screen} from '../../../../../components/Screen'

export default async function Page({params,searchParams}){
  const {id,state}=await params
  const {sample}=await searchParams
  if(!['loading','result','low','wrong','fail'].includes(state))notFound()
  return <Screen page={state} id={id} scenario={sample}/>
}
