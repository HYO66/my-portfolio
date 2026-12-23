
/* =========================
   1. DOM 요소 선택 및 상태 관리
========================= */

const menuToggle = document.querySelector("#menu-toggle");
const navMenu = document.querySelector("nav ul");
const themeToggle = document.querySelector("#theme-toggle");
const scrollTopButton = document.querySelector("#scroll-top");
const header = document.querySelector("header");

const navLinks = document.querySelectorAll("nav ul a");

const projectList = document.querySelector("#project-list");
const projectStatus = document.querySelector("#project-status");

/*
   STATE 객체:
   웹사이트에서 사용하는 주요 상태를 한곳에서 관리합니다.
*/
const STATE = {
    theme: localStorage.getItem("theme") || "light",
    menuOpen: false,
    isScrolled: false,
    showScrollTop: false,
    projects: [],
    isLoading: false,
    hasError: false
};

// 저장된 테마 적용
document.documentElement.setAttribute("data-theme", STATE.theme);

/* =========================
   2. 햄버거 메뉴
========================= */

menuToggle.addEventListener("click", () => {

    STATE.menuOpen = !STATE.menuOpen;

    navMenu.classList.toggle("active", STATE.menuOpen);

});

/* 메뉴 링크 클릭 시 메뉴 닫기 */

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        STATE.menuOpen = false;

        navMenu.classList.remove("active");

    });

});

/* =========================
   3. 다크 모드
========================= */

themeToggle.addEventListener("click", () => {

    STATE.theme = STATE.theme === "dark" ? "light" : "dark";

    document.documentElement.setAttribute(
        "data-theme",
        STATE.theme
    );

    localStorage.setItem("theme", STATE.theme);

});

/* =========================
   4. 스크롤 상태 관리
========================= */

window.addEventListener("scroll", () => {

    // TOP 버튼 표시 상태
    STATE.showScrollTop = window.scrollY > 300;

    scrollTopButton.classList.toggle(
        "active",
        STATE.showScrollTop
    );

    // 헤더 스크롤 상태
    STATE.isScrolled = window.scrollY > 60;

    header.classList.toggle(
        "scrolled",
        STATE.isScrolled
    );

});

/* TOP 버튼 클릭 */

scrollTopButton.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

/* =========================
   5. 네비게이션 스크롤 효과
========================= */

window.addEventListener("scroll", () => {

    if (window.scrollY > 60) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

});

/* =========================
   6. GitHub API 요소 선택
========================= */

// projectList와 projectStatus는 1번에서 이미 선택함

/* =========================
   7. 로딩 상태
========================= */

const showLoading = () => {

    STATE.isLoading = true;
    STATE.hasError = false;

    projectStatus.textContent =
        "GitHub 프로젝트를 불러오는 중...";

    projectList.innerHTML = "";

};

/* =========================
   8. GitHub API 호출
========================= */

// 본인의 GitHub 아이디로 변경하세요.
const githubUsername = "HYO66";

// GitHub 저장소 API 주소
const githubAPI =
    `https://api.github.com/users/${githubUsername}/repos`;

// API 요청 함수
const fetchProjects = async () => {

    showLoading();

    try {

        const response = await fetch(githubAPI);

        if (!response.ok) {
            throw new Error("GitHub API 요청 실패");
        }

        const projects = await response.json();

        STATE.projects = projects;
        STATE.isLoading = false;
        STATE.hasError = false;

        renderProjects(STATE.projects);

    } catch (error) {

        console.error("API 오류:", error);

        STATE.isLoading = false;
        STATE.hasError = true;

        showError();

    }

};

/* =========================
   9. 프로젝트 카드 렌더링
========================= */

// HTML에 삽입할 문자열의 특수문자 처리
const escapeHTML = (value = "") => {

    return String(value).replace(/[&<>"']/g, (char) => {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[char];

    });

};

// 프로젝트 목록 렌더링
const renderProjects = (projects) => {

    STATE.projects = projects || [];

    // 빈 데이터 상태
    if (STATE.projects.length === 0) {
        projectStatus.textContent = "표시할 프로젝트가 없습니다.";
        projectList.innerHTML = "";
        return;
    }

    const filteredProjects = STATE.projects.filter((project) => {
        return project.name && !project.fork;
    });

    if (filteredProjects.length === 0) {
        projectStatus.textContent = "표시할 프로젝트가 없습니다.";
        projectList.innerHTML = "";
        return;
    }

    // 성공 상태
    projectStatus.textContent = "";

    // GitHub 데이터를 HTML 카드로 변환
    const projectHTML = filteredProjects.map((project) => {

        const name = escapeHTML(project.name);

        const description = escapeHTML(
            project.description || "프로젝트 설명이 없습니다."
        );

        const language = escapeHTML(
            project.language || "언어 정보 없음"
        );

        const stars = project.stargazers_count;

        const url = escapeHTML(project.html_url);

        return `
            <article class="project-card">

                <h3>${name}</h3>

                <p>${description}</p>

                <p>사용 언어: ${language}</p>

                <p>⭐ Stars: ${stars}</p>

                <a href="${url}"
                   target="_blank"
                   rel="noopener noreferrer">
                    GitHub 저장소 보기
                </a>

            </article>
        `;

    }).join("");

    // HTML 카드 화면에 표시
    projectList.innerHTML = projectHTML;

    // 새로 생성된 프로젝트 카드에 애니메이션 적용
    observeProjectCards();

};


/* =========================
   10. 에러 상태
========================= */

const showError = () => {

    STATE.isLoading = false;
    STATE.hasError = true;

    projectStatus.textContent =
        "프로젝트를 불러올 수 없습니다.";

    projectList.innerHTML = `
        <button id="retry-button" type="button">
            다시 시도
        </button>
    `;

    const retryButton = document.querySelector("#retry-button");

    retryButton.addEventListener("click", () => {
        fetchProjects();
    });

};


/* =========================
   11. API 자동 실행
========================= */

/* =========================
   12. 연락처 폼 실시간 유효성 검사
========================= */

// HTML 요소 선택
const contactForm = document.querySelector("#contact-form");

const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const messageError = document.querySelector("#message-error");

const formStatus = document.querySelector("#form-status");

// 이메일 형식 검사 정규식
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


/* 이름 유효성 검사 */

const validateName = () => {

    const name = nameInput.value.trim();

    if (name === "") {
        nameError.textContent = "이름을 입력해 주세요.";
        return false;
    }

    nameError.textContent = "";
    return true;

};


/* 이메일 유효성 검사 */

const validateEmail = () => {

    const email = emailInput.value.trim();

    if (email === "") {
        emailError.textContent = "이메일을 입력해 주세요.";
        return false;
    }

    if (!emailPattern.test(email)) {
        emailError.textContent =
            "올바른 이메일 형식을 입력해 주세요.";
        return false;
    }

    emailError.textContent = "";
    return true;

};


/* 메시지 유효성 검사 */

const validateMessage = () => {

    const message = messageInput.value.trim();

    if (message === "") {
        messageError.textContent = "메시지를 입력해 주세요.";
        return false;
    }

    messageError.textContent = "";
    return true;

};


/* =========================
   실시간 입력 검사
========================= */

// 이름 입력 시 즉시 검사
nameInput.addEventListener("input", () => {

    validateName();
    formStatus.textContent = "";

});

// 이메일 입력 시 즉시 검사
emailInput.addEventListener("input", () => {

    validateEmail();
    formStatus.textContent = "";

});

// 메시지 입력 시 즉시 검사
messageInput.addEventListener("input", () => {

    validateMessage();
    formStatus.textContent = "";

});


/* =========================
   폼 제출 검사
========================= */

contactForm.addEventListener("submit", (event) => {

    // 페이지 새로고침 방지
    event.preventDefault();

    formStatus.textContent = "";

    // 모든 입력값 검사
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isMessageValid = validateMessage();

    // 하나라도 유효하지 않으면 제출 중단
    if (!isNameValid || !isEmailValid || !isMessageValid) {
        return;
    }

    // 모든 검사를 통과한 경우
    formStatus.textContent =
        "입력이 완료되었습니다! (테스트용 제출)";

    contactForm.reset();

});


/* =========================
   13. 스크롤 애니메이션
========================= */

// 화면에 나타나는 요소 감지
const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            // 한 번 나타난 요소는 다시 감지하지 않음
            revealObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.2
});

// 섹션 애니메이션 적용
document.querySelectorAll("main section").forEach((section) => {

    section.classList.add("reveal");

    revealObserver.observe(section);

});

// 프로젝트 카드 애니메이션 적용
function observeProjectCards() {

    document.querySelectorAll(".project-card").forEach((card) => {

        card.classList.add("reveal");

        revealObserver.observe(card);

    });

}

// GitHub 프로젝트가 이미 화면에 생성되었다면 적용
observeProjectCards();

// GitHub API 자동 실행
fetchProjects();
