export const seed = [
  {
    id: 'monmon', name: '몬몬', kind: '몬스테라 델리시오사', latin: 'Monstera deliciosa',
    location: '거실 남향 창가', light: '중간', since: '2026-09-14', art: 0,
    entries: [
      {id:'report', day:'2026-12-07', report:true},
      {id:'leaves', day:'2026-12-06', memo:'아랫잎 하나가 노래짐'},
      {id:'water', day:'2026-12-04', water:true}
    ]
  },
  {
    id:'green', name:'초록이', kind:'산세베리아', latin:'Dracaena trifasciata', art:1,
    light:'중간', entries:[{id:'water',day:'2026-12-01',water:true}]
  }
]
export function today(){
  const now = new Date()
  return new Date(now - now.getTimezoneOffset()*60000).toISOString().slice(0,10)
}
export function dateLabel(day){
  return day ? new Date(day+'T12:00:00').toLocaleDateString('ko-KR',{month:'long',day:'numeric'}) : '기록 없음'
}
export const lastWater = plant => dateLabel(plant.entries.find(e=>e.water)?.day)
export const caption = e => e.memo || [e.water && '물주기', e.feed && '비료 주기'].filter(Boolean).join(' · ') || '사진 기록'
export const titles = {
  garden:'내 식물 목록',new:'새 식물 등록',plant:'식물 상세',edit:'식물 수정',diary:'다이어리 작성',
  diagnose:'AI 잎 진단',result:'진단 결과',loading:'진단 진행 중',low:'판단 어려움',wrong:'식물 사진 아님',fail:'진단 실패',remove:'식물 삭제'
}
export const folio = page => String(page==='edit'?2:Object.keys(titles).filter(k=>k!=='edit').indexOf(page)+1).padStart(2,'0')

