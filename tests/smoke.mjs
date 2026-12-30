import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
// `npm test` runs everything; `npm test -- layout` or `npm test -- flow` runs one part.
const part=process.argv[2]
const browser=await chromium.launch({channel:'chrome',args:['--disable-gpu']})
try{
  const page=await browser.newPage()
  const errors=[]
  page.on('pageerror',e=>errors.push(String(e)))
  page.setDefaultTimeout(6000)
  const url=process.env.APP_URL||'http://localhost:5173/'
  const click=text=>page.getByText(text,{exact:true}).filter({visible:true}).first().click()
  const path=key=>({garden:'',cover:'cover',new:'new',plant:'plant/monmon'})[key]??
    'plant/monmon/'+(['loading','result','low','wrong','fail'].includes(key)?'diagnose/':'')+key
  const routes=['garden','cover','new','plant','diary','diagnose','loading','result','low','wrong','fail','remove','edit']
  for(const width of part==='flow'?[]:[390,1440,320,1024]){
    await page.setViewportSize({width,height:width===1440?900:844})
    for(const key of routes){
      await page.goto(url+path(key))
      await page.waitForSelector('h1')
      await page.waitForTimeout(100)
      await page.evaluate(()=>document.fonts.ready)
      if(process.env.SHOTS && (width===390||width===1440)){
        await page.evaluate(()=>Promise.all(Array.from(document.images,img=>img.decode())))
        await page.screenshot({path:'.test-output/'+width+key+'.png',fullPage:true})
      }
      const overflow=await page.evaluate(()=>document.body.scrollWidth-innerWidth)
      if(overflow>0) errors.push([key,width,overflow])
    }
  }
  console.log('Layout',errors)
  if(part!=='layout'){
  await page.goto(url)
  await click('+ 식물 등록')
  await page.locator('[name=name]').fill('테스트화분')
  await page.locator('[type=file]').setInputFiles('public/botanical.png')
  await page.getByText('사진 제거').waitFor()
  await click('식물 등록하기')
  await click('+ 다이어리 작성')
  await click('일지 저장하기')
  await page.locator('main').getByRole('alert').waitFor()
  await click('물 줌')
  await page.locator('textarea').fill('새 잎 발견')
  await click('일지 저장하기')
  await page.waitForURL(/\/plant\/[^/]+$/)
  await page.locator('article').getByText('새 잎 발견').waitFor()
  await page.reload()
  await page.locator('article').getByText('새 잎 발견').waitFor()
  await click('AI 잎 진단')
  await page.locator('select').selectOption('low')
  await click('AI 진단 시작 (데모)')
  await click('다시 촬영하기')
  await click('취소')
  await click('삭제')
  await click('식물 삭제')
  await page.locator('.plate').first().waitFor()
  assert.equal(await page.locator('.plate').count(),2)
  await click('+ 식물 등록')
  await page.locator('[name=name]').fill('나의 허브')
  await page.getByRole('button',{name:'라벤더'}).click()
  await click('식물 등록하기')
  await page.getByText('성장 타임라인').waitFor()
  await page.getByAltText('라벤더 식물 세밀화').waitFor()
  await page.reload()
  await page.getByAltText('라벤더 식물 세밀화').waitFor()
  await click('수정')
  await page.getByRole('button',{name:'작약'}).click()
  await click('수정 저장하기')
  await page.getByText('성장 타임라인').waitFor()
  await page.reload()
  await page.getByAltText('작약 식물 세밀화').waitFor()
  }
  assert.deepEqual(errors,[])
  console.log('Passed')
}catch(error){
  const tab=browser.contexts()[0].pages()[0]
  console.error(tab.url(),(await tab.locator('body').innerText()).slice(-450))
  throw error
}finally{await browser.close()}

