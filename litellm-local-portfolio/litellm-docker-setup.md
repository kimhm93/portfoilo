---
title: "Docker Compose 기반 LiteLLM 로컬 실행 및 모델 등록"
---

<link rel="stylesheet" href="../assets/portfolio-fonts.css">

# Docker Compose 기반 LiteLLM 로컬 실행 및 모델 등록

## 목표

<div class="content-box" markdown="1">

Mac에서 LiteLLM 관리 화면을 열고, 전달받은 모델 연결 정보로 모델을 등록해 로컬 프록시에서 호출할 준비를 하는 실습이에요.

</div>

## 핵심 용어

<div class="content-box" markdown="1">

| 용어 | 뜻 | 사례에서의 역할 |
|---|---|---|
| Docker Compose | 여러 컨테이너의 실행 설정을 한 파일로 관리하는 도구 | LiteLLM과 PostgreSQL 실행 |
| `.env` | 실행 환경에서 사용할 변수 값을 담은 파일 | LiteLLM 초기 키 설정 및 별도 호출 앱의 연결 정보 관리 |
| Provider | LiteLLM이 실제 모델을 호출하는 데 사용할 제공자 유형 | 모델 서버의 API 형식에 맞는 연결 방식 선택 |
| Playground | 관리 화면에서 모델에 시험 요청을 보내는 기능 | 등록한 모델의 응답 점검 절차 |

</div>

## 설치 과정 및 가이드

### 1. LiteLLM과 PostgreSQL 실행

<div class="content-box" markdown="1">

대화에서는 Quickstart Compose 파일과 LiteLLM용 `.env`를 같은 작업 폴더에 준비한 뒤 아래 명령으로 서비스를 실행하는 절차를 검토했어요.

```sh
docker compose -f docker-compose.quickstart.yml up -d
```

</div>

### 2. 관리 화면에서 모델 등록

<div class="content-box" markdown="1">

로컬 브라우저에서 `http://localhost:4000/ui`를 열고, 관리 화면의 모델 추가 메뉴에서 실제 공급자 유형, 모델 이름, 접속 주소와 인증 정보를 입력해요. 포트는 실습 구성 기준이에요.

</div>

### 3. 모델 응답 점검

<div class="content-box" markdown="1">

등록한 모델을 Playground에서 선택한 뒤 짧은 메시지를 보내 응답 여부를 확인하는 방법을 검토했어요.

</div>

## 문제와 해결 과정

<div class="content-box" markdown="1">

전달받은 `.env`에는 `LLM_BASE_URL`, `LLM_MODEL`, `OPENAI_API_KEY`가 빈 값으로 들어 있었어요. AI와 함께 이 변수들은 호출 앱의 연결 설정으로 해석하고, LiteLLM 자체를 시작하기 위한 초기 키 설정과 구분했어요. 모델 추가 화면의 Provider는 실제 모델 서버의 API 유형에 맞춰 선택하는 기준을 정리했어요.

</div>

## 검증 결과

<div class="content-box" markdown="1">

- LiteLLM 관리 화면의 모델 추가 메뉴 진입
- 전달받은 연결 정보를 사용한 모델 등록

</div>
