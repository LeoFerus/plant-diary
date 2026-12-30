---
name: Plant Diary
description: 식물 세밀화를 담은 모바일 식물 기록장
colors:
  ink: "#183B31"
  paper: "#FAF5E7"
  gold: "#E6C689"
  muted: "#636353"
  brass: "#835A27"
  line: "#D7CBB0"
  sage: "#E5E9D8"
  danger: "#913E31"
  sand: "#F0E6D0"
typography:
  display:
    fontFamily: "DM Serif Display"
    fontSize: "34px"
    fontWeight: 400
    lineHeight: 1.176
  title:
    fontFamily: "Noto Sans KR"
    fontSize: "27px"
    fontWeight: 700
    lineHeight: 1.481
  body:
    fontFamily: "Noto Sans KR"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  caption:
    fontFamily: "Fraunces"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Manrope"
    fontSize: "10px"
    fontWeight: 800
    lineHeight: 1.5
rounded:
  button: "9px"
  panel: "12px"
  screen: "18px"
spacing:
  gutter: "24px"
  choice-gap: "9px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.button}"
    height: "52px"
  button-secondary:
    backgroundColor: "{colors.sage}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    height: "52px"
  button-cancel:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    height: "52px"
  button-danger:
    backgroundColor: "{colors.danger}"
    textColor: "{colors.paper}"
    rounded: "{rounded.button}"
    height: "52px"
  field:
    textColor: "{colors.ink}"
    height: "70px"
---

## Overview

**Creative North Star: "마녀의 식물 기록장"**

종이색 바탕에 뿌리까지 드러낸 식물 세밀화를 싣는다. 달과 나방을 그린 삽화가 표지와 내지를 잇는다.

기록과 진단은 날짜순으로 읽히도록 정렬한다. 삽화 옆에 식물의 이름과 상태를 두고, 경고는 문장으로 따로 표시한다.

**Key Characteristics:**

- 식물 세밀화와 달 장식
- 얇은 괘선과 넉넉한 여백

## Colors

짙은 녹색으로 본문과 주요 동작을 표시한다. 어두운 표지에는 금색, 내지의 분류와 날짜에는 황동색을 쓴다. 붉은 갈색은 증상과 경고, 삭제에 쓴다.

## Typography

한글 제목과 본문은 Noto Sans KR로 조판한다. 영문 제호는 DM Serif Display, 학명과 도판 번호는 Fraunces 기울임꼴, 분류명은 Manrope 대문자를 쓴다.

## Layout

[Figma 모바일 시안](https://www.figma.com/design/KfpskWAa6M0fCGjdVUEH3c/?node-id=10-29)은 폭 390px, 높이 844–1000px이다. 양쪽 여백을 제외한 342px 안에서 한 열로 읽는다.

## Elevation & Depth

얇은 괘선(1px)으로 기록을 나눈다. 사진 선택과 진단 요약에는 모래색 바탕을 깐다.

## Shapes

선택지는 버튼보다 모서리를 약간 작게 둔다(8px). 표지의 원형 삽화는 이중 테두리 안에 배치한다.

## Components

입력값 아래에 괘선을 긋고, 주 동작 아래에는 종이색 취소 버튼을 둔다. 진단을 완료하지 못하면 저장 여부와 재시도 방법을 함께 보여 준다.

## Do's and Don'ts

### Do

- 식물 이름과 최근 물주기를 함께 보여 준다.

### Don't

- 삽화 위에 본문을 겹치지 않는다.
