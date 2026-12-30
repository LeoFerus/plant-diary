'use client'

import {useState} from 'react'
import Link from 'next/link'
import {today} from '../lib/data'
import {Art,Heading,Upload,specimens} from './ui'

function Actions({href,children}){
  return <div className="actions"><Link className="btn outline-btn" href={href}>취소</Link><button className="btn">{children}</button></div>
}

export function PlantForm({p,update}){
  const [photo,setPhoto]=useState(p?.photo)
  const [art,setArt]=useState(p?.art??0)
  const [kind,setKind]=useState(p?.kind??'')
  const [light,setLight]=useState(p?.light||'중간')
  function submit(event){
    event.preventDefault()
    const fields=Object.fromEntries(new FormData(event.target))
    const plant=p||{id:crypto.randomUUID(),entries:[],art:0}
    const selected=specimens.find(([id])=>id===art)
    update({...plant,...fields,name:fields.name.trim(),light,photo,art,
      latin:kind===selected[1]?selected[2]:p?.kind===kind?p?.latin:''},'/plant/'+plant.id)
  }
  return <form className="split" onSubmit={submit}>
    <section className="stack">
      <Heading tag={p?'MY HERBARIUM':'NEW SPECIMEN'} sub={p?'식물 정보를 변경해 주세요.':'함께할 식물의 첫 페이지를 열어 보세요.'}>{p?'식물 수정':'새 식물 등록'}</Heading>
      <Upload portrait index={art} label="대표 사진 추가 (선택)" photo={photo} onChange={setPhoto}/>
      {!photo && <fieldset>
        <legend className="mb-3 font-medium">도감 삽화 선택</legend>
        <div className="grid grid-cols-4 gap-2">
          {specimens.map(([id,name])=><button type="button" key={id} aria-label={name} aria-pressed={art===id}
            className="rounded-md border border-transparent p-1 text-xs hover:bg-tan aria-pressed:border-ink aria-pressed:bg-sage"
            onClick={()=>{
              setArt(id)
              if(!kind||specimens.some(([n,label])=>n===art&&label===kind))setKind(name)
            }}>
            <Art index={id} className="mx-auto mb-1 w-full max-w-16"/>{name}
          </button>)}
        </div>
      </fieldset>}
    </section>
    <section className="stack">
      <label>이름 *<input required pattern=".*\S.*" title="공백을 제외한 이름을 입력해 주세요." maxLength={20} name="name" placeholder="1~20자" defaultValue={p?.name}/></label>
      <label>종<input name="kind" maxLength={60} placeholder="몬스테라 델리시오사" value={kind} onChange={e=>setKind(e.target.value)}/></label>
      <label>위치<input name="location" maxLength={60} placeholder="거실 남향 창가" defaultValue={p?.location}/></label>
      <fieldset><legend className="mb-3">광량 *</legend><div className="choices">{['낮음','중간','높음'].map(l=><button type="button" className={light===l?'btn':'btn outline-btn'} aria-pressed={light===l} key={l} onClick={()=>setLight(l)}>{l}</button>)}</div></fieldset>
      <label>들인 날짜<input type="date" name="since" max={today()} defaultValue={p?p.since:today()}/></label>
      <Actions href={p?'/plant/'+p.id:'/'}>{p?'수정 저장하기':'식물 등록하기'}</Actions>
    </section>
  </form>
}

export function DiaryForm({p,update,entry}){
  const [value,set]=useState(entry||{day:today()})
  const [error,warn]=useState(false)
  const change=fields=>{set({...value,...fields});warn(false)}
  function submit(event){
    event.preventDefault()
    if(!value.water&&!value.feed&&!value.memo?.trim()&&!value.photo)return warn(true)
    const record={id:crypto.randomUUID(),...value}
    const entries=[record,...p.entries.filter(e=>e.id!==record.id)].sort((a,b)=>b.day.localeCompare(a.day))
    update({...p,entries},'/plant/'+p.id)
  }
  return <form className="split" onSubmit={submit}>
    <section className="stack">
      <Heading tag="FIELD NOTES" sub={p.name+'의 작은 변화를 기록해 보세요.'}>{entry?'다이어리 수정':'오늘의 다이어리'}</Heading>
      <Art index={2} className="mx-auto hidden w-3/5 lg:block"/>
      <label>기록 날짜 *<input type="date" required max={today()} value={value.day} onChange={e=>change({day:e.target.value})}/></label>
    </section>
    <section className="stack">
      <fieldset><legend className="mb-4">오늘의 관리</legend><div className="choices">{['water','feed'].map(k=><button type="button" key={k} className={value[k]?'btn':'btn outline-btn'} aria-pressed={!!value[k]} onClick={()=>change({[k]:!value[k]})}>{k==='water'?'물 줌':'비료 줌'}</button>)}</div></fieldset>
      <label>메모 <span className="float-right text-muted">{value.memo?.length||0} / 1,000</span>
        <textarea className="mt-5 block h-44 w-full bg-[linear-gradient(transparent_43px,#d7cbb0_43px)] bg-size-[100%_44px] text-base leading-[44px] lg:text-lg" placeholder="오늘의 변화를 적어 주세요." maxLength={1000} value={value.memo||''} onChange={e=>change({memo:e.target.value})}/>
      </label>
      <Upload compact label="사진 추가 (선택)" index={2} photo={value.photo} onChange={photo=>change({photo})}/>
      <p role={error?'alert':undefined} className={error?'font-bold':'muted'}>물, 비료, 메모, 사진 중 하나 이상 기록해 주세요.</p>
      <Actions href={'/plant/'+p.id}>일지 저장하기</Actions>
    </section>
  </form>
}

