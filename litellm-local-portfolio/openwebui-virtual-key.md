---
title: "Open WebUI 연동 및 Virtual Key 사용 확인"
---

<link rel="stylesheet" href="../assets/portfolio-fonts.css">

# Open WebUI 연동 및 Virtual Key 사용 확인

## 목표

<div class="content-box" markdown="1">

Open WebUI에서 직접 연결한 모델과 LiteLLM을 경유하는 모델을 구별하고, 선택한 경로에 설정한 Virtual Key가 실제 요청에 사용됐는지 확인하는 실습이에요.

</div>

## 핵심 용어

<div class="content-box" markdown="1">

| 용어 | 뜻 | 사례에서의 역할 |
|---|---|---|
| `host.docker.internal` | Docker 컨테이너가 호스트에 접근할 때 사용하는 이름 | Open WebUI 컨테이너에서 Mac의 LiteLLM에 연결 |
| Prefix ID | Open WebUI가 모델 ID에 붙이는 접두사 | 같은 이름의 직접 연결 모델과 LiteLLM 경유 모델 구분 |
| Virtual Key | LiteLLM이 클라이언트 요청을 인증하는 키 | Open WebUI 백엔드의 LiteLLM 요청 인증 |
| `user_api_key_alias` | 요청에 사용된 키의 별칭을 보여주는 로그 필드 | 설정한 키와 실제 요청의 연결 근거 |

</div>

## 설치 과정 및 가이드

### 1. Open WebUI에 LiteLLM 연결 추가

<div class="content-box" markdown="1">

Mac의 Docker 환경에서 Open WebUI 연결 설정에 `http://host.docker.internal:4000/v1`을 넣고 LiteLLM Virtual Key를 설정하는 방법을 검토했어요. 로컬 관리 화면 주소와 컨테이너에서 호출하는 API 주소는 용도가 달라요.

</div>

### 2. 모델 ID 구분 후 요청 확인

<div class="content-box" markdown="1">

LiteLLM 연결에 Prefix ID를 지정해 모델 목록에서 두 경로를 구분했어요. 이후 대화 요청을 보내고 LiteLLM 로그에서 설정한 Virtual Key의 별칭이 표시되는지 확인했어요.

</div>

## 문제와 해결 과정

<div class="content-box" markdown="1">

연결은 추가됐지만 기존 연결과 모델 ID가 같아 새 모델이 구분되어 보이지 않았어요. LiteLLM 연결에 Prefix ID를 추가해 요청 경로를 구분했어요. 키 확인 과정에서는 브라우저가 Open WebUI에 보내는 세션 인증과 Open WebUI 백엔드가 LiteLLM에 보내는 요청 인증을 나눠 살펴봤어요. LiteLLM 요청 로그의 별칭을 확인하는 방법으로 키 원문을 공개하지 않고도 어떤 연결이 사용됐는지 확인할 수 있었어요.

</div>

## 검증 결과

<div class="content-box" markdown="1">

- Prefix ID 적용 후 Open WebUI 대화 요청의 차이 관찰
- LiteLLM 요청 로그의 `user_api_key_alias`와 설정한 키 별칭 일치

</div>
