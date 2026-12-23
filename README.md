# My Portfolio

## 1. 프로젝트 소개

HTML, CSS, JavaScript를 활용하여 제작한 반응형 개인 포트폴리오 웹사이트입니다.

자기소개, 기술 스택, GitHub 프로젝트 목록, 연락처 폼을 통해 개발자로서의 학습 과정과 프로젝트를 소개합니다.

## 2. 개발 목적

- HTML 시맨틱 태그를 활용한 웹페이지 구조 설계
- CSS를 활용한 반응형 웹 디자인 구현
- JavaScript DOM 조작 및 이벤트 처리
- GitHub API를 활용한 외부 데이터 연동
- localStorage를 활용한 다크 모드 설정 유지
- 폼 유효성 검사 및 사용자 입력 처리
- GitHub Pages를 통한 웹사이트 배포

## 3. 주요 기능

### 반응형 웹 디자인
- PC, 태블릿, 모바일 환경에 대응하는 레이아웃
- 화면 크기에 따른 메뉴 및 콘텐츠 배치 변경

### JavaScript 상호작용
- 모바일 햄버거 메뉴 열기 및 닫기
- 다크 모드 전환 및 설정 저장
- 스크롤 시 헤더 효과 적용
- TOP 버튼을 통한 페이지 최상단 이동

### GitHub API 연동
- GitHub 저장소 목록 자동 조회
- 프로젝트 이름, 설명, 사용 언어, Stars 정보 표시
- 데이터 로딩 상태 안내
- 프로젝트가 없는 경우 빈 목록 안내
- API 오류 발생 시 재시도 기능 제공

### 연락처 폼
- 이름, 이메일, 메시지 입력 검사
- 이메일 형식 검증
- 입력 오류 메시지 표시
- 입력 성공 시 결과 메시지 표시

### 스크롤 애니메이션
- Intersection Observer를 활용한 요소 등장 애니메이션
- 섹션 및 프로젝트 카드에 애니메이션 적용

## 4. 사용 기술

- HTML5
- CSS3
- JavaScript
- GitHub REST API
- localStorage
- Fetch API
- Intersection Observer
- GitHub Pages

## 5. 프로젝트 구조

```text
my-portfolio/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    └── profile.jpg
```

## 6. 실행 방법

1. 프로젝트 저장소를 다운로드하거나 Git으로 복제합니다.
2. `index.html` 파일을 브라우저에서 실행합니다.
3. VS Code의 Live Server 확장 프로그램을 이용하면 개발 중 편리하게 확인할 수 있습니다.

## 7. GitHub API 설정

JavaScript 파일에서 GitHub 사용자 이름을 설정합니다.

```javascript
const githubUsername = "본인GitHub아이디";
```

설정된 계정의 공개 저장소 목록을 GitHub API를 통해 불러옵니다.

## 8. 향후 개선 계획

- 연락처 폼의 실제 이메일 전송 기능 연동
- 프로젝트 검색 및 필터 기능 추가
- 포트폴리오 콘텐츠 확장
- 디자인 및 접근성 개선
