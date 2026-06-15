# 카운터 빌드 마스터 (LoL Counter Build Quiz)

리그 오브 레전드 카운터 아이템을 **하위 재료로 조합**해서 맞히는 타임어택 퀴즈 게임.
데이터는 Riot **Data Dragon**의 실제 아이템/챔피언 데이터를 사용합니다.

**Vite + React** 단일 페이지 웹게임. 별도 백엔드 없이 동작하고, 랭킹은 `localStorage`에 저장됩니다.

## 폴더 구조

```
.
├─ index.html                 # Vite 엔트리 (#root + src/main.jsx)
├─ vite.config.js             # @vitejs/plugin-react, base:'./'
├─ scripts/
│  ├─ fetch-ddragon.mjs        # 패치별 최신 데이터·아이콘 다운로드
│  └─ build-game-data.mjs      # 원본 → 게임용 큐레이션 데이터 생성
├─ public/assets/
│  ├─ item/<itemId>.png        # 아이템 아이콘 (64x64)
│  └─ champion/<key>.png        # 챔피언 아이콘 (128x128)
└─ src/
   ├─ main.jsx                 # ReactDOM 진입점
   ├─ App.jsx                  # 화면 상태머신 (start | game | result)
   ├─ index.css                # 전역 스타일 (LoL 다크+골드 테마)
   ├─ data/items.json          # 게임이 실제 사용하는 큐레이션 데이터
   ├─ game/
   │  ├─ engine.js             # 질문 생성·조합 평가·점수/시간 계산 (순수 로직)
   │  └─ tiers.js              # 티어 테이블 (아이언→챌린저), tierOf
   ├─ lib/
   │  ├─ ranking.js            # 랭킹 localStorage 영속화 (상위 10)
   │  └─ img.js                # 아이콘 경로 + ddragon CDN 폴백
   ├─ hooks/useGame.js         # 게임 엔진 상태훅 (타이머·즉시판정·라운드)
   └─ components/              # StartScreen / GameScreen / ResultScreen 등
```

## 빠른 시작

```bash
npm install
npm run dev        # 개발 서버 (http://localhost:5173)
npm run build      # 프로덕션 빌드 → dist/
npm run preview    # 빌드 결과 미리보기
```

아이콘은 `public/assets` 로컬 파일을 우선 사용하고, 누락 시 ddragon CDN으로 자동 폴백합니다.

## 데이터 갱신 (패치 업데이트)

```bash
# 1) 최신 패치 데이터 + 아이콘 다운로드 (기본 ko_KR)
npm run fetch

# 2) 게임용 큐레이션 데이터 재생성
npm run build-data
```

> Data Dragon 도메인(`ddragon.leagueoflegends.com`)에 네트워크 접근이 막혀 있다면
> 환경의 egress/네트워크 설정에서 해당 호스트를 허용 목록에 추가하세요.

> 리팩토링 이전의 단일 파일 프로토타입은 `index.proto.html.bak`에 보존되어 있습니다.

## 확장하기 — 글로벌 랭킹 (Supabase)

이후 글로벌 랭킹이 필요하면 Supabase(무료)로 확장:

```
랭킹을 Supabase로 옮겨줘. scores 테이블(name, score, round, tier, created_at),
상위 100명 조회 + 신규 점수 insert만 필요해. 익명 키는 .env로 분리해줘.
```

## 데이터 / 저작권

- 데이터 출처: Riot Data Dragon (`src/data/version.json`에 패치 버전 기록)
- 카운터 관계(어떤 빌드에 어떤 아이템이 정답인지)는 `scripts/build-game-data.mjs`
  상단의 `COUNTER` / `STAGES` 테이블에서 직접 편집합니다. 게임 밸런스/난이도의 핵심이므로
  롤 도메인 지식으로 직접 관리하는 것을 권장합니다.
- 본 제품은 Riot Games가 보증하지 않으며, Riot Games 또는 League of Legends 제작/운영에
  공식적으로 관여한 이들의 견해를 대변하지 않습니다. League of Legends와 Riot Games는
  Riot Games, Inc.의 상표 또는 등록 상표입니다.
