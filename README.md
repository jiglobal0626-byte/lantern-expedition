# lantern-expedition

휴대폰 세로 화면용 웹 게임 프로토타입 두 개입니다. 빌드 없이 정적 파일만으로 실행됩니다.

- `farm/` — **구름밭**: 도트 그래픽 농장 시뮬레이션 1분 데모
- `lantern/` — **등불 원정대**: 로그라이트 액션 RPG 초반 데모 (1·2층)
- `index.html` — 두 게임으로 가는 시작 페이지

## 실행

GitHub Pages(Settings → Pages → Branch: `main`, 폴더 `/`)로 열거나, 이 폴더에서 아무 정적 서버를 띄우면 됩니다.

```bash
python3 -m http.server 8000
```

## 글꼴

한글 비트맵 글꼴 [갈무리(Galmuri)](https://github.com/quiple/galmuri)를 사용합니다. SIL Open Font License 1.1, 전문은 `FONT-LICENSE-Galmuri.md`.
