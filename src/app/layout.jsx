import '@fontsource/noto-sans-kr/400.css'
import '@fontsource/noto-sans-kr/500.css'
import '@fontsource/noto-sans-kr/700.css'
import '@fontsource/dm-serif-display/latin-400.css'
import '@fontsource/fraunces/latin-400-italic.css'
import '@fontsource/manrope/latin-800.css'
import './globals.css'
import {PlantsProvider} from '../components/Plants'

export const metadata={title:'Plant Diary · 식물 기록장'}
export const viewport={themeColor:'#183b31'}

export default function RootLayout({children}){
  return <html lang="ko"><body><div id="root"><PlantsProvider>{children}</PlantsProvider></div></body></html>
}
