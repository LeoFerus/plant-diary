import {Screen} from '../../../../components/Screen'

export default async function Page({params}){
  const {id}=await params
  return <Screen page="diagnose" id={id}/>
}
