import {Screen} from '../../../../../components/Screen'

export default async function Page({params}){
  const {id,entryId}=await params
  return <Screen page="diary" id={id} entryId={entryId}/>
}
