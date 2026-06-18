```markdown
# 📝 TIL Flow (웹시스템설계 기말 프로젝트)

본 프로젝트는 AI 코드 리뷰가 결합된 개발자용 블록 에디터입니다. 
보안 지침에 따라 API Key 및 Firebase 설정값이 포함된 `.env` 파일과 용량이 큰 `node_modules` 폴더는 제외하고 제출하였습니다.

---

## 🚀 1. 프로젝트 실행 방법

로컬 환경에서 프로젝트를 실행하기 위해 아래의 순서대로 진행해 주시기 바랍니다.

### Step 1. 패키지 설치
압축을 해제한 프로젝트 루트 폴더에서 터미널을 열고 필수 라이브러리를 설치합니다.
```bash
npm install

```

### Step 2. 환경변수(.env) 설정

프로젝트 최상위 경로에 `.env` 파일을 생성하고, 아래의 템플릿에 맞게 Firebase 및 API 설정값을 입력해야 정상적으로 통신이 가능합니다.

```env
# Firebase 설정
VITE_FIREBASE_API_KEY="발급받은_API_KEY"
VITE_FIREBASE_AUTH_DOMAIN="til-flow.firebaseapp.com"
VITE_FIREBASE_PROJECT_ID="til-flow"
VITE_FIREBASE_STORAGE_BUCKET="til-flow.firebasestorage.app"
VITE_FIREBASE_MESSAGING_SENDER_ID="발급받은_SENDER_ID"
VITE_FIREBASE_APP_ID="발급받은_APP_ID"

```

*(※ AI 코드 리뷰 기능을 위한 OpenAI API Key는 하드코딩하지 않고, 웹사이트 구동 후 '마이페이지' 화면에서 사용자가 직접 입력하여 로컬 스토리지에 저장하는 방식(BYOK)으로 구현하였습니다.)*

### Step 3. 개발 서버 실행

환경변수 세팅이 완료되면 아래 명령어로 로컬 개발 서버를 실행합니다.

```bash
npm run dev

```

이후 터미널에 안내되는 로컬 주소(예: `http://localhost:5173`)로 접속하여 프로젝트를 확인할 수 있습니다.

---

## 📂 2. 소스코드 구조 설명

본 프로젝트는 React(Vite)를 기반으로 작성되었으며, 주요 기능별로 디렉토리를 분리하여 컴포넌트의 재사용성과 유지보수성을 높였습니다. 전체 코드는 `src` 폴더 내에 위치합니다.

```text
📦 src
 ┣ 📂 components        # 화면을 구성하는 재사용 가능한 UI 컴포넌트
 ┃ ┣ 📂 common          # AIReviewPanel (AI 코드 리뷰 패널), GNB 등 공통 컴포넌트
 ┃ ┣ 📂 editor          # BlockEditor (드래그 앤 드롭 블록 에디터) 관련 컴포넌트
 ┃ ┗ 📂 post            # 게시글 목록 및 카드 뷰 컴포넌트
 ┃
 ┣ 📂 firebase          # Backend (Firebase) 통신 로직 분리
 ┃ ┣ 📜 config.js       # Firebase 초기화 및 환경변수 연동
 ┃ ┗ 📜 posts.js        # Firestore DB를 활용한 게시글 CRUD 비동기 함수 모음
 ┃
 ┣ 📂 pages             # 라우팅(URL) 단위의 최상위 페이지 컴포넌트
 ┃ ┣ 📜 Dashboard.jsx   # 메인 대시보드 화면
 ┃ ┣ 📜 EditorPage.jsx  # 새 글 작성 및 수정 화면 (에디터/미리보기 스플릿 뷰)
 ┃ ┗ 📜 MyPage.jsx      # 사용자 정보 및 OpenAI API Key 입력 화면
 ┃
 ┣ 📂 store             # Zustand를 활용한 전역 상태 관리 로직
 ┃ ┣ 📜 authStore.js    # 사용자 로그인 상태(유저 정보) 관리
 ┃ ┗ 📜 editorStore.js  # 에디터 내 블록(Text/Code) 데이터 및 순서 상태 관리
 ┃
 ┣ 📜 App.jsx           # 최상위 라우터(React Router) 및 앱 기본 레이아웃 설정
 ┣ 📜 main.jsx          # React 앱 엔트리 포인트 및 DOM 렌더링
 ┗ 📜 index.css         # Tailwind CSS 초기 설정 및 글로벌 스타일 속성

```

### 💡 주요 모듈 설명

* **`store/editorStore.js`**: 에디터에서 작성되는 여러 개의 텍스트/코드 블록 데이터를 중앙에서 관리합니다.
* **`components/common/AIReviewPanel.jsx`**: 에디터에서 작성한 코드를 추출하여 OpenAI API(gpt-4o-mini)로 전송하고, 반환된 피드백을 타이핑 애니메이션으로 렌더링하는 핵심 모듈입니다.

```
