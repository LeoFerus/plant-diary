'use client'

import {useState} from 'react'
import Link from 'next/link'
import {Art,Tag,Heading} from './ui'
import {today,lastWater,caption} from '../lib/data'

export function Garden({plants}){
  const count=String(plants.length).padStart(2,'0')
  return <>
    <div className="hero">
      <div className="max-lg:w-[60%]">
        <Tag><span className="lg:hidden">MY HERBARIUM</span><span className="hidden lg:inline">MY HERBARIUM　/　{count}</span></Tag>
        <h1 className="mt-2 text-[clamp(22px,7vw,30px)] leading-[1.46] font-bold tracking-tight lg:mt-3 lg:text-[clamp(32px,3vw,42px)]">초록을 기록하는 <br className="lg:hidden"/>하루</h1>
        <p className="mt-3 hidden text-base text-muted lg:block">{plants.length?'내 식물 '+plants.length+'개와 함께한 작은 변화를 기록해요.':'내 식물의 첫 기록을 시작해 보세요.'}</p>
      </div>
      <Art index={3} className="w-[40%] max-w-[186px] lg:absolute lg:left-[52%] lg:w-[15%] lg:-translate-x-1/2"/>
      <Link href="/new" className="btn hidden w-[220px] lg:flex">+ 식물 등록</Link>
    </div>
    <div className="mt-4 flex items-center gap-4 border-b pb-4 lg:hidden"><h2>내 식물</h2><span className="italic-type text-xl text-brass">{count}</span>
      <time className="ml-auto text-xs text-muted">{new Date(today()+'T12:00:00').toLocaleDateString('ko-KR',{month:'long',day:'numeric',weekday:'long'})}</time>
    </div>
    <div className="grid lg:my-12 lg:grid-cols-2">
      {plants.map((p,i)=><Link key={p.id} className="plate group hover:no-underline!" href={'/plant/'+p.id}>
        <Art photo={p.photo} index={p.art} className="w-full"/>
        <div className="relative min-w-0 max-lg:pr-3">
          <div className="italic-type text-brass lg:text-[21px]">Fig. {String(i+1).padStart(2,'0')}</div>
          <h2 className="mt-1 text-[22px] lg:mt-2 lg:text-[35px]">{p.name}</h2>
          <p className="mt-1 text-xs text-muted lg:mt-3 lg:text-base lg:font-medium lg:text-ink">{p.kind}</p>
          <p className="italic-type mt-1 hidden border-b pb-6 text-[17px] text-muted lg:block">{p.latin}</p>
          <p className="mt-4 text-xs font-medium lg:mt-5 lg:text-[15px]">마지막 물주기　{lastWater(p)}</p>
          <div className="mt-1 text-xs lg:mt-3 lg:text-[15px]">{p.entries.some(e=>e.report)?<strong className="text-red">과습 의심</strong>:<span className="text-muted">최근 진단 없음</span>}</div>
          <span className="absolute right-0 top-1/2 -translate-y-1/2 font-display text-2xl text-brass lg:hidden">›</span>
          <span className="btn soft mt-10 hidden group-hover:bg-[#d6dec2] lg:flex">식물 상세 보기</span>
        </div>
      </Link>)}
    </div>
    {!plants.length && <p className="py-16 text-center text-base">아직 등록된 식물이 없어요. 첫 식물을 등록해 보세요.</p>}
    <Link href="/new" className="btn mt-12 lg:hidden">+　식물 등록</Link>
  </>
}

export function Detail({p,update}){
  const [limit,show]=useState(3)
  const link=key=>'/plant/'+p.id+'/'+key
  function remove(e){
    if(window.confirm('이 일지와 첨부 사진을 삭제할까요?'))update({...p,entries:p.entries.filter(v=>e.id!==v.id)})
  }
  return <div className="split">
    <section className="stack max-lg:grid max-lg:grid-cols-[1fr_52%] max-lg:items-center max-lg:gap-x-2">
      <div className="flex justify-between gap-4 max-lg:flex-col lg:items-center">
        <Heading tag="MY HERBARIUM" sub={p.kind}>{p.name}</Heading>
        <div className="flex shrink-0 gap-5 text-brass"><Link href={link('edit')}>수정</Link><Link href={link('remove')}>삭제</Link></div>
      </div>
      <Art index={p.art} photo={p.photo} className="mx-auto w-full max-w-[282px] lg:w-[68%]"/>
      <dl className="col-span-full space-y-4 border-t pt-6 lg:space-y-6 lg:text-base">
        {Object.entries({'위치와 광량':[p.location,p.light].filter(Boolean).join(' · '),'함께한 날':p.since?.replaceAll('-','. ')||'기록 없음','마지막 물주기':lastWater(p)}).map(([l,v])=><div className="flex justify-between gap-4" key={l}><dt className="shrink-0 text-muted">{l}</dt><dd className="text-right font-medium">{v}</dd></div>)}
      </dl>
    </section>
    <section className="stack">
      <div className="max-lg:order-2"><Heading tag="FIELD NOTES">성장 타임라인</Heading></div>
      <div className="grid grid-cols-[1.4fr_1fr] gap-3 max-lg:order-1"><Link href={link('diary')} className="btn">+ 다이어리 작성</Link><Link href={link('diagnose')} className="btn soft">AI 잎 진단</Link></div>
      <div className="grow max-lg:order-3">
        {!p.entries.length && <p className="muted border-t py-6">첫 다이어리를 작성해 보세요.</p>}
        {p.entries.slice(0,limit).map(e=><article key={e.id} className="flex flex-wrap items-center gap-4 border-t py-5 lg:min-h-28 lg:gap-7">
          <time className="text-center text-brass" dateTime={e.day}><small>{e.day.slice(0,7).replace('-','.')}</small><span className="block font-display text-3xl">{e.day.slice(-2)}</span></time>
          <div className="min-w-[105px] flex-1"><p className="text-xs text-muted lg:text-sm">{e.report?'AI 잎 진단 · 예시':[e.water&&'물 줌',e.feed&&'비료 줌'].filter(Boolean).join(' · ')||'다이어리'}</p>
          <p className="mt-1 font-bold whitespace-pre-wrap lg:text-lg">{e.report?'과습 의심':caption(e)}</p>
          {e.report && <p className="text-xs text-red">심각도 중간 · 확신도 62%</p>}
          {e.photo && <img className="mt-3 max-h-48 rounded-lg" src={e.photo} alt="일지 사진"/>}</div>
          {e.report?<Link className="btn soft lg:w-44" href={link('diagnose/result')}>결과 보기</Link>:<div className="flex gap-3 text-brass"><Link href={link('diary')+'/'+e.id}>수정</Link><button onClick={()=>remove(e)}>삭제</button></div>}
        </article>)}
        {p.entries.length>limit && <button className="btn outline-btn mt-5 w-full" onClick={()=>show(limit+5)}>이전 기록 더 보기</button>}
      </div>
    </section>
  </div>
}

