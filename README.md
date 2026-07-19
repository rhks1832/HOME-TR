# 하루 30분 최고의 홈트레이닝

## Vercel 배포 방법

### 1. GitHub 레포 생성
github.com → New repository → 이름 입력

### 2. 파일 구조 그대로 업로드
```
tls-hometraining-export/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.module.css
    ├── index.css
    └── data.js
```

### 3. Vercel 배포
vercel.com → New Project → GitHub 레포 선택
Framework: Vite (자동 감지)
→ Deploy

배포 완료 후 https://프로젝트명.vercel.app 으로 접근 가능합니다.
