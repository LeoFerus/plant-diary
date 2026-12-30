'use client'

import {useState} from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {folio, titles, today} from '../lib/data'

// Existing diaries use 0 and 1 for plants. Slots 2 and 3 are book ornaments.
export const specimens = [
  [0,'몬스테라','Monstera deliciosa'], [1,'산세베리아','Dracaena trifasciata'],
  [4,'작약','Paeonia lactiflora'], [5,'아디안텀','Adiantum capillus-veneris'],
  [6,'인도고무나무','Ficus elastica'], [7,'라벤더','Lavandula angustifolia'],
  [8,'아이비','Hedera helix'], [9,'에케베리아','Echeveria elegans'],
  [10,'스킨답서스','Epipremnum aureum']
]

// Single-plant illustrations; other specimens are cropped from the herbs sheets.
const images = {0:'monstera', 1:'sansevieria', 10:'pothos'}

export function Art({index=0,photo,image=images[index],alt, className=''}) {
  const specimen=specimens.find(([id])=>id===index)
  const sheet=specimen ? (index<6?'herbs-a':'herbs-b') : 'prints'
  const slot=specimen && index>=4 ? (index-2)%4 : index
  return photo ? <img className={'aspect-square rounded-xl object-cover '+className} src={photo} alt="등록한 사진"/> :
    <div className={'relative aspect-square overflow-hidden '+(specimen?'herbarium ':'mix-blend-multiply ')+className}>
      {image ? <Image quality={90} width={1024} height={1024} sizes="(min-width:1024px) 540px, 72vw" alt={alt??specimen[1]+' 식물 세밀화'} className="size-full object-cover" src={'/images/'+image+'.png'}/> :
        <Image quality={90} width={1254} height={1254} sizes="(min-width:1024px) 1080px, 144vw" alt={specimen?specimen[1]+' 식물 세밀화':''} className="absolute size-[200%] max-w-none" src={'/'+sheet+'.png'}
          style={{left:slot%2?'-100%':0,top:slot>1?'-100%':0}}/>}
    </div>
}
export const Tag = ({children}) => <div className="font-tag text-[10px] tracking-[.16em] text-brass lg:text-xs">{children}</div>
export function Heading({tag,children,sub}){
  return <div><Tag>{tag}</Tag><h1 className="mt-1 text-[27px] font-bold tracking-tight lg:mt-3 lg:text-4xl lg:leading-relaxed">{children}</h1>
    {sub && <p className="mt-2 text-[13px] text-muted lg:text-base">{sub}</p>}</div>
}

export function Frame({page,p,children}){
  const date = new Date(today()+'T12:00:00')
  const garden=page==='garden'
  const hasParent=p && page!=='plant'
  const parent=hasParent?'/plant/'+p.id:'/'
  return <>
    <header className="book-header lg:bg-ink lg:text-paper">
      <div className="wrap flex items-center justify-between border-b py-5 lg:h-[90px] lg:border-0">
        <Link className={'font-display text-[34px] leading-[38px] lg:block lg:text-4xl '+(garden?'':'hidden')} href="/cover">Plant Diary</Link>
        {!garden && <Link href={parent} className="font-medium lg:hidden">‹　{hasParent?p.name:'내 식물'}</Link>}
        <nav className="mr-auto ml-14 hidden items-center gap-5 text-[15px] font-medium lg:flex">
          <Link href="/">나의 정원</Link>{p && <><span className="text-gold">/</span><Link href={'/plant/'+p.id}>{p.name}</Link></>}
          {!garden && page!=='plant' && <><span className="text-gold">/</span>{titles[page]}</>}
        </nav>
        <div className="italic-type text-[15px] text-brass lg:text-[21px] lg:text-gold">
          <span className="hidden lg:inline">{date.toLocaleDateString('en-US',{month:'long',year:'numeric',day:'2-digit'})}</span>
          <span className="lg:hidden">{date.toLocaleDateString('en-US',{month:'long',year:'numeric'})}</span>
        </div>
      </div>
    </header>
    <main className="wrap flex-1">{children}</main>
    <footer className="wrap flex h-[71px] items-center justify-between gap-6 lg:border-t">
      <span className="hidden lg:block"><Tag>PLANT DIARY　 /　 VOL. I</Tag></span>
      <hr className="grow lg:hidden"/><Link href="/cover" className="italic-type text-brass lg:text-[19px]">Book of Shadows</Link><hr className="grow lg:hidden"/>
      <span className="hidden lg:block"><Tag>FOLIO　{folio(page)}</Tag></span>
    </footer>
  </>
}

export function Cover(){
  return <Link href="/" className="book-cover grid min-h-dvh bg-ink text-paper" aria-label="식물 기록장 열기">
    <div className="flex flex-col items-center justify-center gap-10 rounded-lg border border-gold/60 text-center outline outline-offset-4 outline-gold/50 lg:flex-row lg:gap-[8vw] lg:text-left">
      <div><div className="font-tag text-[10px] tracking-[.33em] text-gold">THE BOTANICAL JOURNAL</div>
        <h1 className="font-display my-7 text-[53px] leading-none tracking-tight lg:text-[7vw]">Plant Diary</h1>
        <p className="tracking-[.22em] text-gold lg:text-2xl">마녀의 식물 기록장</p>
        <div className="mt-16 hidden lg:block"><hr className="mb-9 w-24 border-gold"/><span className="italic-type text-4xl">Book of Shadows</span></div>
      </div>
      <div className="w-[72vw] max-w-[522px] rounded-full bg-paper p-[6vw] lg:w-[36vw] lg:p-[3vw]"><Art index={3}/></div>
      <span className="italic-type text-2xl text-gold lg:hidden">Book of Shadows</span>
    </div></Link>
}

export function Upload({label,photo,onChange,index=0,compact=false,portrait=false}){
  const [error,setError]=useState('')
  async function choose(e){
    const file=e.target.files[0]
    if(!file)return
    e.target.value=''
    if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>5*1024*1024){
      setError('5MB 이하의 JPG, PNG, WEBP 파일을 선택해 주세요.')
      return
    }
    try{
      const img=await createImageBitmap(file)
      img.close()
      const reader=new FileReader()
      reader.onload=()=>{onChange(reader.result);setError('')}
      reader.onerror=()=>setError('파일을 읽지 못했어요.')
      reader.readAsDataURL(file)
    }catch{setError('사진을 열 수 없어요. 다른 사진을 선택해 주세요.')}
  }
  return <div>
    <label className={'flex cursor-pointer items-center justify-center gap-4 rounded-xl bg-tan p-4 focus-within:ring-2 hover:brightness-95 '+(compact?'lg:justify-start':portrait?'lg:flex-col lg:py-8':'flex-col lg:py-8')}>
      <input type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" onChange={choose}/>
      <Art index={index} photo={photo} className={compact?'w-20':(portrait?'w-[32%]':'w-32')+' lg:w-[55%] lg:max-w-64'}/>
      <span className="text-center"><strong className="lg:text-lg">{photo?'사진 변경':'+  '+label}</strong><small className="mt-2 block text-muted">JPG, PNG, WEBP · 최대 5MB</small></span>
    </label>
    {photo && <button type="button" className="mt-2 text-red" onClick={()=>onChange('')}>사진 제거</button>}
    {error && <p role="alert">{error}</p>}
  </div>
}

