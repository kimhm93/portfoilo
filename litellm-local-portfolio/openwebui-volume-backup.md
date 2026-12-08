---
title: "Open WebUI 데이터 볼륨 백업 및 컨테이너 재구성 검토"
---

<link rel="stylesheet" href="../assets/portfolio-fonts.css">

# Open WebUI 데이터 볼륨 백업 및 컨테이너 재구성 검토

## 목표

<div class="content-box" markdown="1">

Open WebUI 로그 설정을 바꾸기 전에 기존 채팅과 설정이 들어 있는 데이터 볼륨을 백업하고, 백업에 SQLite 파일이 포함됐는지 확인하는 실습이에요.

</div>

## 핵심 용어

<div class="content-box" markdown="1">

| 용어 | 뜻 | 사례에서의 역할 |
|---|---|---|
| Docker 볼륨 | 컨테이너의 수명과 별개로 데이터를 보존하는 저장소 | 기존 Open WebUI 데이터 보관 |
| 읽기 전용 마운트 | 연결한 저장소의 읽기만 허용하는 방식 | 백업 컨테이너에서 원본 볼륨 보호 |
| `webui.db` | 실습 구성의 Open WebUI SQLite 파일 | 백업 아카이브의 핵심 파일 포함 여부 확인 |
| 환경변수 | 컨테이너를 만들 때 애플리케이션에 전달하는 설정값 | 감사 로그 설정을 포함한 재구성 방안 검토 |

</div>

## 설치 과정 및 가이드

### 1. 데이터 볼륨 백업

<div class="content-box" markdown="1">

Open WebUI를 잠시 멈추고 임시 컨테이너에서 기존 볼륨을 읽기 전용으로 열어 `.tar.gz`로 저장하는 절차를 검토했어요. 압축 파일의 저장 위치는 명령을 실행한 폴더예요.

</div>

### 2. 압축 파일 안의 DB 확인

<div class="content-box" markdown="1">

압축을 풀기 전에 아래 명령으로 아카이브에 `./webui.db`가 있는지 확인했어요. `backup_file`은 실제 백업 파일명으로 설정해요.

```sh
tar -tzf "$backup_file" | grep -Fx './webui.db'
```

</div>

## 문제와 해결 과정

<div class="content-box" markdown="1">

기존 Open WebUI는 `docker run`으로 설치했어요. 감사 로그 환경변수를 추가하려고 실행 명령을 검토했는데, `-e` 옵션이 이미지 이름 뒤에 있었어요. Docker가 이 위치의 값을 컨테이너 명령과 인수로 해석하므로, 환경변수 옵션을 이미지 이름 앞에 두도록 명령을 수정하는 방안이 제시됐어요. 수정된 명령으로 컨테이너를 다시 만들었는지와 감사 로그가 기록됐는지는 대화에 남아 있지 않아요.

</div>

## 검증 결과

<div class="content-box" markdown="1">

- 백업 아카이브에 `./webui.db` 포함 확인

</div>
