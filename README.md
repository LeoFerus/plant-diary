# Plant Diary

Next.js 16(App Router), React 19, Tailwind CSS 4로 구현한 반응형 식물 기록장입니다.

## 로컬 실행

Node.js 22.12 이상에서 `npm ci` 후 `npm run dev`를 실행합니다. 브라우저에서 터미널에 표시된 주소를 엽니다. 식물 목록이 첫 화면이며 Plant Diary 제목을 누르면 표지가 열립니다.

- `npm run build`로 배포용 .next 폴더를 만듭니다.
- `npm start`로 빌드를 실행합니다.
- 개발 서버와 빌드 모두 http://localhost:5173 을 사용합니다. 기록이 주소별로 저장되므로 포트를 바꾸면 기존 기록이 보이지 않습니다.
- Chrome이 설치된 환경에서 개발 서버를 켜고 `npm test`를 실행합니다. 테스트는 새 브라우저 컨텍스트를 사용합니다. 서버 주소가 다르면 APP_URL 환경 변수에 주소를 지정합니다.

## 구조

- `src/app`: 주소별 페이지. `/`(목록), `/cover`, `/new`, `/plant/[id]`와 그 아래 `edit`, `remove`, `diary`, `diagnose`
- `src/components`: 화면 컴포넌트. `Plants.jsx`가 기록을 불러오고 저장하며 `Screen.jsx`가 주소에 맞는 화면을 고릅니다.
- `src/lib/data.js`: 예시 데이터와 날짜 함수

## 데이터

식물, 일지와 첨부 사진은 현재 브라우저의 IndexedDB에 저장합니다. 기기나 사이트 주소가 바뀌면 별도 저장소를 사용합니다. 사이트 데이터를 삭제하면 사용자가 작성한 기록도 지워집니다.

몬몬과 초록이는 예시입니다. AI 잎 진단은 화면 흐름을 확인하기 위한 데모입니다. 진단 화면에서 결과, 판단 어려움, 식물 사진 아님, 실패를 선택할 수 있습니다. 이미지를 외부로 전송하거나 판정하지 않으며 데모 결과도 저장하지 않습니다.

## 디자인

Figma 모바일 390 및 데스크톱 1440 시안을 기반으로 합니다. public/images의 monstera.png, sansevieria.png, pothos.png는 몬스테라, 산세베리아, 스킨답서스 삽화, yellow-leaf.png는 진단 결과 삽화입니다. 나머지 식물 6종은 public/herbs-a.png와 herbs-b.png를 사용하며, prints.png의 아래쪽 두 칸과 pattern.png는 책 장식입니다. src/components/ui.jsx에서 각 영역을 잘라 표시합니다. 공통 색상과 레이아웃은 src/app/globals.css에서 관리합니다.

