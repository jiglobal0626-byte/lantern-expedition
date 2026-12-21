# lantern-expedition

휴대폰 세로 화면용 웹 게임 프로토타입 두 개입니다. 빌드 없이 정적 파일만으로 실행됩니다.

- `farm/` — **구름밭**: 도트 그래픽 농장 시뮬레이션 1분 데모
- `lantern/` — **등불 원정대**: 로그라이트 액션 RPG 초반 데모 (1·2층)
- `index.html` — **게임 아케이드**: 모든 게임을 카드로 보여주는 목록 페이지
- `assets/` — 목록에 쓰는 게임 화면 이미지

## 실행

GitHub Pages(Settings → Pages → Branch: `main`, 폴더 `/`)로 열거나, 이 폴더에서 아무 정적 서버를 띄우면 됩니다.

```bash
python3 -m http.server 8000
```

## 새 게임 추가하기

1. 게임 폴더를 저장소에 추가합니다(예: `puzzle/index.html`).
2. 플레이 화면 이미지를 `assets/`에 넣습니다(세로 비율 권장).
3. `index.html`의 `GAMES` 목록에 한 항목을 추가합니다.

```js
{href:'puzzle/',thumb:'assets/puzzle.png',title:'게임 이름',genre:'퍼즐',time:'약 2분',added:'2027-01-05',
 desc:'한두 문장 소개',tags:['태그1','태그2']},
```

최근에 추가한 게임이 맨 앞에 나오고, 장르가 2개 이상이면 장르 필터가 자동으로 생깁니다.

## 글꼴

한글 비트맵 글꼴 [갈무리(Galmuri)](https://github.com/quiple/galmuri)를 사용합니다. SIL Open Font License 1.1, 전문은 `FONT-LICENSE-Galmuri.md`.
