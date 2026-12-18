# AITECH Studyroom (Cisco 810-110)

Cisco 810-110 AITECH 10일 완성 스터디룸입니다. [CCNA_Studayroom](https://github.com/Benjamin5607/CCNA_Studayroom)과 같은 구조로, 일차별 교재·퀴즈·카드·진행률을 브라우저에서 봅니다.

지금은 **1~8일차**가 열려 있습니다.

- Day 1 (`/`): 생성형 AI, 토큰, 클라우드 vs 로컬
- Day 2 (`/day/2/`): RAG vs 파인튜닝
- Day 3 (`/day/3/`): 프롬프트 엔지니어링
- Day 4 (`/day/4/`): 프롬프트 인젝션과 4가지 방패
- Day 5 (`/day/5/`): 편향, 환각, PII, 거버넌스
- Day 6 (`/day/6/`): 데이터 정제, EDA, 집계 편향, 상관≠인과
- Day 7 (`/day/7/`): SDLC, 프로토타입, 스캐폴딩, 합성 데이터
- Day 8 (`/day/8/`): API, 디버깅 증거, CI/CD

인터페이스 언어(한국어/English)를 바꾸면 교재·그림 캡션·퀴즈·카드가 같은 언어로 바뀝니다. 그림 파일 자체에는 글자를 넣지 않았습니다. 9~10일차는 같은 형식으로 이어집니다.

## 실행

```bash
npm install
npm run dev
```

개발 서버는 `http://127.0.0.1:3461` 에서 엽니다.

GitHub Pages로 올릴 때는 저장소 이름이 `AITECH_Studyroom`이어야 합니다. `main`에 푸시하면 Actions가 정적 사이트를 빌드하고, 페이지 주소는 `https://benjamin5607.github.io/AITECH_Studyroom/` 입니다.

```bash
npm run build
npm start
```

읽은 절과 퀴즈 최고 점수는 브라우저 `localStorage`에만 남습니다.


## Vercel

`cisco_interview`(CCNA · AITECH Cert Lab)과 같이 Vercel에 올릴 수 있습니다.

```bash
npm install
npx vercel
```

Vercel 프로젝트에 아래 환경 변수를 `cisco_interview` / `ccna-study-lab` 프로젝트에서 그대로 옮겨 쓰면 됩니다.

| 이름 | 용도 |
| --- | --- |
| `GITHUB_TOKEN` | GitHub API (진행률 동기화 등) |
| `GITHUB_OWNER` | 예: `Benjamin5607` |
| `GITHUB_REPO` | 예: `AITECH_Studyroom` |
| `GITHUB_BRANCH` | 예: `main` |
| `STUDY_ACCESS_KEY` | 스터디 클라우드 동기화 접근 키 |
| `NVIDIA_API_KEY` | AI Coach (선택) |
| `NVIDIA_BASE_URL` | 기본 `https://integrate.api.nvidia.com/v1` |
| `NVIDIA_MODEL` | 예: `z-ai/glm-5.3-flash` |

GitHub Pages 워크플로(`.github/workflows/pages.yml`)도 유지합니다. 저장소 이름은 `AITECH_Studyroom`이어야 Pages 경로가 맞습니다.
