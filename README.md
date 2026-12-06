# YTK Online Judge
> 생성형 AI가 생성하는 여러 알고리즘 문제들을 풀어볼 수 있는 온라인 코드 채점 서비스.

## 사이트 주소
https://ac.ytkoj.org

## 주요 기능
### AI 문제 자동 생성
- Celery Beat가 **1시간마다** 문제 생성 작업을 실행합니다.
- Google Gemini가 알고리즘 문제와 테스트케이스 생성 코드를 작성하고, 생성된 문제는 API 서버로 전송되어 저장됩니다.

### Docker 격리 채점
- 제출된 코드는 채점 서버가 **언어별 Docker 컨테이너**에서 격리하여 실행합니다.
- 테스트케이스마다 시간 제한과 메모리 제한을 적용하며, 정답 / 오답 / 시간 초과 / 메모리 초과 / 런타임 에러로 결과를 구분해 API 서버에 전달합니다.
- 지원 언어: **Java 17 이상**, **Python 3**

## 시스템 구성
```text
[기본 요청]
User --> Web (React) --> API Server (Spring Boot) --> MySQL

[채점]
API Server --> Redis (Celery Broker) --> Grading Server --> Docker Container (Java / Python)
Grading Server --> API Server      (채점 결과 전송)

[문제 생성]
Celery Beat (1시간 주기) --> Redis (Celery Broker) --> Problem Generator --> Google Gemini
Problem Generator --> API Server   (생성된 문제 전송)
```

## 사용한 기술
### Front-End
> 프론트엔드(`web`)는 바이브 코딩(AI 코딩 도구를 활용한 개발)으로 제작되었습니다.

![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white) ![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB) ![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white) ![Styled Components](https://img.shields.io/badge/styled--components-DB7093?style=for-the-badge&logo=styled-components&logoColor=white) ![MUI](https://img.shields.io/badge/MUI-%23007FFF.svg?style=for-the-badge&logo=mui&logoColor=white) ![React Query](https://img.shields.io/badge/React_Query-FF4154?style=for-the-badge&logo=reactquery&logoColor=white) ![Axios](https://img.shields.io/badge/axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white) ![Monaco Editor](https://img.shields.io/badge/Monaco_Editor-1E1E1E?style=for-the-badge) ![KaTeX](https://img.shields.io/badge/KaTeX-329894?style=for-the-badge&logo=katex&logoColor=white)

### Back-End
![Java](https://img.shields.io/badge/java-%23ED8B00.svg?style=for-the-badge&logo=openjdk&logoColor=white) ![Spring Boot](https://img.shields.io/badge/Spring_Boot-6DB33F?style=for-the-badge&logo=springboot&logoColor=white) ![Spring Security](https://img.shields.io/badge/Spring_Security-6DB33F?style=for-the-badge&logo=springsecurity&logoColor=white) ![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white) ![Hibernate](https://img.shields.io/badge/Hibernate-59666C?style=for-the-badge&logo=hibernate&logoColor=white) ![QueryDSL](https://img.shields.io/badge/QueryDSL-0769AD?style=for-the-badge) ![Swagger](https://img.shields.io/badge/Swagger-85EA2D?style=for-the-badge&logo=swagger&logoColor=black) ![Python](https://img.shields.io/badge/python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54) ![Celery](https://img.shields.io/badge/celery-%23a9cc54.svg?style=for-the-badge&logo=celery&logoColor=ddf4a4) ![Bash Script](https://img.shields.io/badge/bash_script-%23121011.svg?style=for-the-badge&logo=gnu-bash&logoColor=white)

### AI
![Gemini](https://img.shields.io/badge/Gemini-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white)

### Infrastructure
![Docker](https://img.shields.io/badge/docker-%230db7ed.svg?style=for-the-badge&logo=docker&logoColor=white) ![Docker Compose](https://img.shields.io/badge/docker_compose-2496ED?style=for-the-badge&logo=docker&logoColor=white) ![Redis](https://img.shields.io/badge/redis-%23DD0031.svg?style=for-the-badge&logo=redis&logoColor=white) ![MySQL](https://img.shields.io/badge/mysql-4479A1.svg?style=for-the-badge&logo=mysql&logoColor=white)

## 프로젝트 구조
```text
YTK-Online-Judge/
 ├── api/                  # API 서버 (Spring Boot)
 ├── web/                  # 웹 클라이언트 (React + Vite)
 ├── grading_server/       # 채점 서버 (Celery Worker + Docker)
 └── problem_generator/    # AI 문제 생성 (Celery Worker / Beat)
```

### api
```text
api/
 ├── src/
 │    ├── main/
 │    │    ├── java/com/ytk/ytkoj/
 │    │    │    ├── domain/               # 도메인별 비즈니스 로직
 │    │    │    │    ├── auth/            # 로그인/회원가입 (소셜 로그인)
 │    │    │    │    ├── problem/         # 문제 관리 및 문제 생성기로부터 데이터 수집
 │    │    │    │    ├── submission/      # 문제 제출 관리 및 채점 서버에 데이터 전송
 │    │    │    │    └── usr/             # 사용자 정보 관리
 │    │    │    ├── global/               # 공통 설정 (예외 처리, AOP, 보안, JWT, 토큰 관리 등)
 │    │    │    └── YtkojApplication.java
 │    │    └── resources/                 # application.properties (dev / prod 프로필)
 │    └── test/                           # 테스트 코드
 └── build.gradle
```

### web
```text
web/src/
 ├── apis/          # API 호출
 ├── components/    # 공통 컴포넌트
 ├── contexts/      # 전역 상태 (사용자 정보)
 ├── pages/         # 화면 (메인, 문제 상세, 코드 제출, 제출 현황, 로그인 등)
 ├── styles/        # 공통 스타일
 └── routes.ts      # 라우팅
```

### grading_server
```text
grading_server/
 ├── config/        # Celery 설정 및 채점 태스크
 ├── java/          # Docker 컨테이너 기반 채점 로직 (Java / Python)
 └── util/          # 채점 결과를 API 서버로 전송
```

### problem_generator
```text
problem_generator/
 ├── ai/                    # Gemini 호출
 ├── beat/                  # Celery Beat (1시간 주기 문제 생성 스케줄)
 ├── config/                # Celery 설정 및 문제 생성 태스크
 ├── problem_generator/     # AI 알고리즘 문제 생성
 ├── problem_inspector/     # 테스트케이스 입력 생성 코드 작성
 └── util/                  # 생성된 문제를 API 서버로 전송
```

## 실행 방법
### 사전 준비
- Java 17, Python 3.12, Node.js
- MySQL, Redis
- Docker (채점 서버가 채점용 컨테이너를 실행하는 데 필요합니다)

> 아래 `.env` 항목은 변수 이름만 정리한 것이며, 값은 사용자의 환경에 맞게 채워 넣습니다.

### api (Spring Boot)
#### 환경 설정
`api/.env`
```text
# 환경 설정 (개발: dev, 배포: prod)
PROFILE=

# DB 설정
DB_HOST=
DB_PORT=
DB_USER_NAME=
DB_PASSWORD=
DB_NAME=

# 소셜 로그인
KAKAO_REST_API_KEY=
KAKAO_CLIENT_SECRET=
NAVER_CLIENT_ID=
NAVER_CLIENT_SECRET=

# JWT
JWT_SECRET_KEY=

# 접속 허용 ORIGIN (쉼표로 구분, 공백 X)
ALLOWED_ORIGIN_DEV=
ALLOWED_ORIGIN_PROD=
```
- `dev` 프로필은 `localhost:6379`의 Redis에, `prod` 프로필은 `redis` 호스트(Docker Compose 서비스 이름)의 Redis에 연결합니다.

#### 실행
```bash
git clone https://github.com/YimTaeKeun/YTK-Online-Judge.git
cd YTK-Online-Judge/api
# .env 작성
vi .env
# 빌드 및 실행
./gradlew build
./gradlew bootRun
```

### web (React + Vite)
#### 환경 설정
`web/.env`
```text
VITE_SERVER_URL=
VITE_KAKAO_API_KEY=
VITE_KAKAO_REDIRECT_URI=
VITE_NAVER_CLIENT_ID=
VITE_NAVER_REDIRECT_URI=
```

#### 실행
```bash
cd web
npm install
# 개발 서버
npm run dev
# 배포용 빌드
npm run build:prod
```

### grading_server (채점 서버)
#### 환경 설정
`grading_server/.env`
```text
CELERY_BROKER_URL_DEV=
CELERY_RESULT_BACKEND_DEV=
DB_URL=
# 채점 결과를 전송할 API 서버 주소
API_HOST=
# (선택) 채점용 임시 파일을 만드는 호스트 경로. 기본값은 채점 모듈 폴더
HOST_GRADING_DIR=
```

#### 실행
```bash
cd grading_server
pip install -r requirements.txt
celery -A config worker -l INFO
```

### problem_generator (AI 문제 생성)
#### 환경 설정
`problem_generator/.env`
```text
# 환경 설정 (개발: dev, 배포: prod)
PROFILE=

# AI
GOOGLE_AI_API_KEY=
GEMINI_MODEL_NAME=

# Celery
CELERY_BROKER_HOST_DEV=
CELERY_BROKER_HOST_PROD=
CELERY_RESULT_BACKEND_HOST_DEV=
CELERY_RESULT_BACKEND_HOST_PROD=

# 생성된 문제를 전송할 API 서버 주소
API_HOST_DEV=
API_HOST_PROD=
```

`problem_generator/beat/.env`
```text
CELERY_BROKER_HOST=
CELERY_RESULT_BACKEND_HOST_DEV=
```

#### 실행
```bash
# 문제 생성 워커
cd problem_generator
pip install -r requirements.txt
celery -A config worker -l INFO

# 문제 생성 스케줄러 (1시간 주기)
cd beat
pip install celery redis python-dotenv
celery -A celery_beat beat -l INFO
```

## 배포
MySQL, Redis, Docker, Docker Compose를 사용하여 배포했습니다. 각 모듈은 아래와 같이 컨테이너로 구성됩니다.

| 서비스 | 설명 |
|---|---|
| `api` | Spring Boot API 서버 (`prod` 프로필) |
| `web` | React 정적 빌드 결과물 (`npm run build:prod`) |
| `mysql` | 서비스 데이터베이스 |
| `redis` | Celery 메시지 브로커 및 결과 저장소 |
| `grading-server` | 채점 Celery 워커 |
| `problem-generator` | 문제 생성 Celery 워커 (`problem_generator/Dockerfile`) |
| `problem-generator-beat` | 문제 생성 스케줄러 (`problem_generator/beat/Dockerfile`) |

- 채점 서버는 채점용 컨테이너를 실행해야 하므로 호스트의 Docker 데몬에 접근할 수 있어야 하며, 채점 임시 파일 경로(`HOST_GRADING_DIR`)는 호스트와 공유되는 경로여야 합니다.
- 배포용 Docker Compose 설정은 별도로 관리합니다.

## 개발
1인 개발 프로젝트입니다. ([YimTaeKeun](https://github.com/YimTaeKeun))
프론트엔드(`web`)는 바이브 코딩으로 제작되었습니다.
