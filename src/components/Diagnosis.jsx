'use client'

import {useEffect,useState} from 'react'
import Link from 'next/link'
import {useRouter} from 'next/navigation'
import {Heading,Art,Upload} from './ui'

const states={
  low:['판단이 어려워요','모델 확신도가 50% 미만이에요. 밝은 곳에서 잎 전체와 증상이 선명하게 보이도록 다시 촬영해 주세요.','다시 촬영하기',2],
  wrong:['식물 사진이 아니에요','사진에서 식물을 찾지 못했어요. 잎이 잘 보이는 사진을 다시 선택해 주세요.','사진 다시 선택',0],
  fail:['진단을 완료하지 못했어요','사진과 기록을 분석하던 중 문제가 생겼어요. 잠시 후 다시 시도해 주세요.','다시 시도',2],
  loading:['기록과 사진을 분석 중이에요','분석이 끝나면 결과를 보여 드릴게요.',null,3]
}
function Steps({items}){
  return <ol>{items.map((l,i)=><li className="flex items-center gap-6 border-b py-4 font-medium lg:py-5 lg:text-base" key={l}><span className="italic-type text-lg text-brass lg:text-[21px]">0{i+1}</span>{l}</li>)}</ol>
}

export function Diagnosis({p,page,remove,scenario}){
  const [photo,setPhoto]=useState()
  const [sample,choose]=useState('result')
  const router=useRouter()
  const back='/plant/'+p.id
  useEffect(()=>{
    if(page!=='loading')return
    const target=Object.hasOwn(states,scenario)&&scenario!=='loading'?scenario:'result'
    const timer=setTimeout(()=>router.replace('/plant/'+p.id+'/diagnose/'+target),1600)
    return ()=>clearTimeout(timer)
  },[page,p.id,scenario,router])
  if(page==='diagnose')return <div className="split">
    <section className="stack">
      <Heading tag="LEAF STUDY" sub="잎 사진과 최근 기록을 함께 살펴봐요.">AI 잎 진단</Heading>
      <Upload index={p.art} label="잎 사진 선택" photo={photo} onChange={setPhoto}/>
    </section>
    <section className="stack">
      <Heading tag="OBSERVATIONS">함께 분석할 정보</Heading>
      <Steps items={[p.name+'의 위치, 광량, 종','최근 14일 동안 작성한 일지 최대 5건','직전 진단 1건이 있다면 함께 분석해요.']}/>
      <p className="muted">변색이나 반점이 선명하게 보이도록 밝은 곳에서 잎 전체를 찍어 주세요.</p>
      <label>데모 화면 선택<select value={sample} onChange={e=>choose(e.target.value)}>
        <option value="result">진단 결과 예시 · 과습 의심</option>
        {['low','wrong','fail'].map(k=><option value={k} key={k}>{states[k][0]}</option>)}
      </select></label>
      <p className="text-brass">데모에서는 실제 분석을 하지 않으며 사진과 결과를 저장하지 않아요.</p>
      <div className="actions"><Link className="btn outline-btn" href={back}>취소</Link><Link className="btn" href={back+'/diagnose/loading?sample='+sample}>AI 진단 시작 (데모)</Link></div>
    </section>
  </div>
  if(page==='result')return <div className="split">
    <section className="stack">
      <Heading tag="LEAF STUDY　 /　 REPORT" sub="몬몬의 기록을 사용한 예시 보고서예요.">진단 결과</Heading>
      <div className="text-center"><Art image="yellow-leaf" alt="노랗게 변한 몬스테라 잎 세밀화" className="mx-auto w-[56%]"/><h2 className="my-4 text-3xl text-red">과습 의심</h2><p className="text-base text-brass">심각도 중간　 ·　 모델 확신도 62%</p></div>
      <p className="muted border-t pt-5 text-center">확신도는 실제 정답률을 보장하지 않아요.</p>
    </section>
    <section className="stack">
      <div className="border-b pb-6"><h2>관찰된 증상</h2><p className="muted mt-3">아랫잎이 노랗게 변하고 잎 색이 옅어졌어요.</p></div>
      <div className="border-b pb-6"><h2>기록에서 찾은 근거</h2><p className="my-4 flex flex-wrap gap-4 lg:text-base"><span>12.04　물주기 기록</span><span>12.06　아랫잎 하나가 노래짐</span></p><p className="muted">거실 남향 창가의 광량과 최근 물주기 기록을 함께 검토했어요.</p></div>
      <div><h2>관리 방법</h2><Steps items={['겉흙이 마를 때까지 물주기를 멈춰요.','화분의 물이 잘 빠지는지 확인해요.','잎의 변화를 관찰하고 일지에 남겨요.']}/></div>
      <p className="muted">참고용 예시예요. 증상이 악화되면 전문가와 상담하세요.</p>
      <Link className="btn" href={back}>{p.name} 타임라인으로</Link>
    </section>
  </div>
  const deleting=page==='remove'
  const [title,desc,action,index]=deleting?['‘'+p.name+'’ 삭제할까요?','이 식물의 일지, 진단 결과, 사진을 모두 삭제합니다.','식물 삭제',p.art]:states[page]
  return <div className="split items-center max-lg:text-center">
    <section className="flex h-full flex-col items-center justify-center">
      <Art className="w-[64%] max-w-[414px] lg:w-full" index={index} photo={deleting?p.photo:null}/>
      {deleting && <p className="italic-type mt-6 text-xl text-brass">{p.latin||p.kind}</p>}
    </section>
    <section className="flex flex-col gap-8 lg:gap-12" aria-live="polite">
      <Heading tag={deleting?'MY HERBARIUM':'LEAF STUDY　 /　 DEMO'}>{title}</Heading>
      <p className="text-base leading-relaxed text-muted lg:text-lg">{desc}</p>
      {page==='loading'?<Steps items={['사진 확인','최근 기록 불러오기','잎의 상태 분석 중…']}/>:<>
        <p className="border-t pt-6 font-medium text-red lg:text-base">{deleting?'한번 삭제하면 되돌릴 수 없어요.':'이번 진단은 저장하지 않았어요.'}</p>
        <div className="actions">
          <Link className="btn outline-btn" href={back}>{deleting?'취소':p.name+' 타임라인으로'}</Link>
          {deleting?<button className="btn danger" onClick={remove}>{action}</button>:<Link className="btn" href={back+'/diagnose'}>{action}</Link>}
        </div>
      </>}
    </section>
  </div>
}

