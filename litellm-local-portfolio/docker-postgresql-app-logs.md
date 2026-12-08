---
title: "Docker·PostgreSQL·애플리케이션 로그 점검"
---

<link rel="stylesheet" href="../assets/portfolio-fonts.css">

# Docker·PostgreSQL·애플리케이션 로그 점검

## 목표

<div class="content-box" markdown="1">

로컬에서 컨테이너 문제가 생겼을 때 어느 로그를 확인할지 정리하고, PostgreSQL 로그와 모델 요청 로그의 역할을 구분하는 실습이에요.

</div>

## 핵심 용어

<div class="content-box" markdown="1">

| 용어 | 뜻 | 사례에서의 역할 |
|---|---|---|
| `docker logs` | 컨테이너가 출력한 로그를 조회하는 명령 | 실행 및 오류 로그 확인 |
| `docker exec` | 실행 중인 컨테이너 안에서 명령을 실행하는 도구 | 내부 네트워크와 실행 환경 점검 |
| PostgreSQL 체크포인트 | 변경된 데이터 페이지를 디스크에 기록하는 작업 | 제출된 DB 로그의 시작·완료 이벤트 해석 |
| 애플리케이션 로그 | 서비스가 요청, 응답, 오류 등을 기록한 로그 | 모델 호출과 채팅 본문 기록 설정 검토 |

</div>

## 문제와 해결 과정

<div class="content-box" markdown="1">

PostgreSQL 로그에서 `checkpoint starting`과 `checkpoint complete`를 발견해 AI에 공유했어요. 로그는 DB의 체크포인트 작업이 완료됐음을 보여줘요. 채팅 요청 파라미터와 응답 내용을 조사할 때는 LiteLLM의 요청 로그나 Open WebUI의 감사 로그를 확인하는 절차를 별도로 검토했어요.

대화에서 안내받은 Docker 점검 명령이에요. 컨테이너 이름은 예시예요.

```sh
docker ps -a
docker logs --tail 100 open-webui
docker exec -it open-webui sh
```

</div>

## 검증 결과

<div class="content-box" markdown="1">

- PostgreSQL 로그의 체크포인트 시작 및 완료 기록 확인

</div>

## 실습 중 추가 질문

<div class="content-box" markdown="1">

**컨테이너 내부 셸로 무엇을 확인할 수 있나요?** 실행 중인 서비스와 같은 네트워크 환경에서 연결 주소를 점검하고 설정 파일의 위치를 확인하는 방법을 검토했어요.

</div>
