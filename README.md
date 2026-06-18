# Developer Galaxy Portfolio

기술 스택과 프로젝트 경험을 3D 갤럭시와 책장 구조로 정리한 포트폴리오입니다.

이 프로젝트는 단순히 기술 이름을 나열하는 대신, 기술 간의 관계를 시각적으로 탐색할 수 있도록 만든 웹 포트폴리오입니다. 큰 기술 계열은 항성으로, 세부 기술은 그 항성을 공전하는 행성으로 표현했습니다. 사용자는 갤럭시를 둘러보다가 항성이나 행성을 선택하고, 해당 기술과 연결된 포트폴리오 책장으로 이동할 수 있습니다.

현재는 포트폴리오의 전체 구조와 주요 인터랙션을 잡아둔 상태입니다. 이후 각 기술 책에 실제 프로젝트 설명, 코드, 데모 링크, 회고 등을 추가하면서 확장할 수 있습니다.

## Concept

개발 포트폴리오는 보통 기술 목록, 프로젝트 카드, 링크 모음으로 구성됩니다. 이 프로젝트는 그 구성을 조금 다르게 풀어보려는 시도입니다.

- 기술 계열은 하나의 항성계처럼 묶었습니다.
- 세부 기술은 항성을 중심으로 공전하는 행성처럼 배치했습니다.
- 항성 또는 행성을 다시 선택하면 해당 기술의 포트폴리오 책장으로 들어갑니다.
- 책장은 프로젝트와 기술 경험을 하나씩 넘겨보는 공간입니다.
- C 책에는 예시로 실제 `main.c` 파일과 출력 결과를 연결했습니다.

즉, 이 프로젝트의 핵심은 "기술 스택을 탐색 가능한 구조로 보여주는 것"입니다.

## Main Features

### 3D Galaxy

Three.js를 사용해 기술 스택을 3D 우주 형태로 표현했습니다.

- 항성: 기술 계열
- 행성: 세부 기술
- 공전: 기술이 특정 계열에 속한다는 관계
- 카메라 이동: 선택한 항성계 중심으로 시점 이동
- Overview: 전체 기술 우주를 한눈에 보는 시점

### Technology Systems

현재 구성된 항성계는 다음과 같습니다.

| System | Role |
| --- | --- |
| Nexus | 전체 기술 스택을 묶는 중심 항성 |
| C Family | C, C++, C#, Java, Python 등 언어 계열 |
| JS Ecosystem | JavaScript, React.js, TypeScript, Node.js 등 |
| Web Platform | HTML, CSS, Canvas, WebGL, Accessibility 등 |
| Data Systems | SQL, MongoDB, REST API, PostgreSQL 등 |
| Backend Services | Express, NestJS, Spring, Django, Auth 등 |
| DevOps Pipeline | Linux, Git, Docker, CI/CD, AWS 등 |
| Mobile Experience | Mobile UX, React Native, Android, Swift 등 |
| AI / ML | Machine Learning, Pandas, PyTorch, OpenAI API 등 |
| Design System | UX Research, Figma, Motion, Typography 등 |

### Bookshelf View

항성 또는 행성을 선택한 뒤 다시 클릭하면 포트폴리오 책장으로 이동합니다.

책장에서는 다음 기능을 사용할 수 있습니다.

- 수평 책장 형태의 프로젝트 탐색
- 이전/다음 다이얼
- 마우스 또는 터치 스와이프
- 키보드 방향키 이동
- PageUp / PageDown으로 크게 이동
- Home / End로 처음과 끝 이동
- Esc로 갤럭시 복귀

항성을 선택하면 해당 계열 전체 책이 나타나고, 행성을 선택하면 해당 기술 하나에 집중한 책장이 나타납니다.

예시:

- Nexus: 전체 포트폴리오 책장
- C Family: C 계열 포트폴리오 책장
- C: C 언어 포트폴리오 책장
- React.js: React.js 중심 포트폴리오 책장

### Source Code Reader

현재 C 책에는 예시 소스 파일이 연결되어 있습니다.

책장에서 C 책을 클릭하면 코드 리더 화면으로 이동하고, 왼쪽에는 소스 코드, 오른쪽에는 출력 결과가 표시됩니다.

현재 연결된 파일:

```text
portfolio-lab/c/main.c
```

예시 코드:

```c
#include <stdio.h>

int main(void) {
    printf("Hello World!\n");
    return 0;
}
```

출력:

```text
Hello World!
```

## Controls

### Galaxy

| Action | Description |
| --- | --- |
| Drag | 갤럭시 회전 |
| Wheel | 줌 인 / 줌 아웃 |
| Click | 항성 또는 행성 설명 보기 |
| Same target click again | 포트폴리오 책장 열기 |
| Overview | 전체 갤럭시 시점으로 복귀 |

### Bookshelf

| Action | Description |
| --- | --- |
| Swipe | 책 넘기기 |
| Dial buttons | 이전/다음 책으로 이동 |
| ArrowLeft / ArrowRight | 이전/다음 책으로 이동 |
| PageUp / PageDown | 여러 권 단위로 이동 |
| Home / End | 처음/끝 책으로 이동 |
| Esc | 갤럭시로 돌아가기 |

### Code Reader

| Action | Description |
| --- | --- |
| C book click | C 코드 리더 열기 |
| Esc | 책장으로 돌아가기 |
| Bookshelf button | 책장으로 돌아가기 |

## Tech Stack

이 프로젝트는 별도의 프레임워크 없이 정적 웹으로 구성되어 있습니다.

- HTML
- CSS
- JavaScript
- Three.js

Three.js는 `vendor/three.min.js`로 프로젝트 내부에 포함되어 있습니다.

## Project Structure

```text
Developer-Galaxy-Portfolio/
|-- index.html
|-- style.css
|-- script.js
|-- README.md
|-- vendor/
|   `-- three.min.js
`-- portfolio-lab/
    `-- c/
        `-- main.c
```

### File Overview

| File | Description |
| --- | --- |
| `index.html` | 앱의 기본 HTML 구조와 주요 패널 |
| `style.css` | 갤럭시 UI, 책장 UI, 코드 리더, 반응형 스타일 |
| `script.js` | Three.js 장면 구성, 데이터, 인터랙션, 책장 로직 |
| `vendor/three.min.js` | Three.js 라이브러리 |
| `portfolio-lab/c/main.c` | C 책에서 보여주는 예시 소스 파일 |

## Run Locally

이 프로젝트는 정적 웹 프로젝트입니다. 단순히 `index.html`을 열 수도 있지만, C 책에서 소스 파일을 불러오는 기능이 있기 때문에 로컬 서버로 실행하는 것을 권장합니다.

```bash
python -m http.server 5174 --bind 127.0.0.1
```

브라우저에서 아래 주소를 엽니다.

```text
http://127.0.0.1:5174/index.html
```

## Why Use a Local Server?

코드 리더는 `fetch()`를 사용해 `portfolio-lab/c/main.c` 파일을 읽습니다. 브라우저에서 파일을 직접 열면 로컬 파일 보안 정책 때문에 소스 로딩이 제한될 수 있습니다.

로컬 서버로 실행하면 다음 기능을 정상적으로 확인할 수 있습니다.

- Three.js 장면 렌더링
- 책장 이동
- C 코드 리더
- `main.c` 소스 파일 로딩
- 출력 결과 표시

## Implementation Notes

### Data-Driven Galaxy

기술 스택 데이터는 `script.js`의 `systems` 배열을 중심으로 구성되어 있습니다.

각 시스템은 다음 정보를 가집니다.

- `id`
- `name`
- `type`
- `color`
- `position`
- `radius`
- `description`
- `satellites`

항성계와 행성은 이 데이터를 바탕으로 자동 생성됩니다.

### Portfolio Book Data

책장 데이터는 선택한 항성 또는 행성을 기준으로 생성됩니다.

- Nexus 선택: 전체 기술 책 표시
- 항성 선택: 해당 계열의 책 표시
- 행성 선택: 해당 기술 하나의 책 표시

특정 기술에 더 자세한 포트폴리오 정보를 넣고 싶다면 `projectPresets`에 데이터를 추가하면 됩니다.

### Source Code Linking

현재 C 책은 다음 값으로 실제 소스 파일과 연결되어 있습니다.

```js
sourceFile: "portfolio-lab/c/main.c"
```

다른 기술 책에도 코드 리더를 연결하려면 해당 기술의 preset에 `sourceFile`, `sourceLanguage` 등을 추가하면 됩니다.

## Accessibility

접근성을 위해 다음 요소들을 고려했습니다.

- 키보드 이동 지원
- Esc 기반 복귀 흐름
- 버튼 `aria-label`
- 현재 선택된 책의 포커스 이동
- 숨겨진 갤럭시/책장 UI의 `inert` 처리
- 코드 리더와 책장 간 포커스 흐름 분리

## Responsive Design

데스크톱과 모바일 모두 사용할 수 있도록 반응형 스타일을 적용했습니다.

- 모바일에서도 시스템 목록과 책장 접근 가능
- 책장 영역 가로 넘침 방지
- 코드 리더 화면 모바일 대응
- 터치 기반 스와이프 지원

## Current Status

현재 구현된 상태:

- 3D 갤럭시 렌더링
- 항성/행성 선택
- 항성계별 시스템 목록
- 기술 설명 패널
- 포트폴리오 책장
- 스와이프/키보드/다이얼 조작
- C 코드 리더
- 모바일 대응
- 기본 접근성 흐름

아직 채워 넣을 수 있는 부분:

- 각 기술 책의 실제 프로젝트 상세 내용
- 프로젝트별 GitHub 링크
- 프로젝트별 배포 링크
- 더 많은 코드 예시
- 기술별 회고 또는 문제 해결 기록
- README 이미지 또는 데모 GIF

## Future Improvements

앞으로 확장할 수 있는 방향입니다.

- 각 책에 실제 프로젝트 데이터 연결
- 코드 리더를 여러 언어로 확장
- 프로젝트 데모 링크 버튼 추가
- 기술별 난이도 또는 숙련도 표시
- 검색 또는 필터 기능 추가
- GitHub Pages 배포
- 스크린샷/GIF 기반 README 미리보기 추가

## Deployment

정적 웹 프로젝트이므로 GitHub Pages, Vercel, Netlify 같은 정적 호스팅에 배포할 수 있습니다.

GitHub Pages로 배포할 경우:

1. GitHub 저장소에 프로젝트 업로드
2. Repository Settings 이동
3. Pages 메뉴 선택
4. Branch를 `main`으로 설정
5. 루트 디렉터리에서 배포

## License

아직 라이선스를 정하지 않았다면, 공개 범위에 맞춰 라이선스를 추가하는 것을 권장합니다.

예시:

- 개인 포트폴리오로만 공개: `All rights reserved` 또는 라이선스 미지정
- 다른 사람이 참고해도 되는 공개 프로젝트: `MIT License`

## Author Note

이 프로젝트는 기술 스택을 단순 목록으로 보여주기보다, 관계와 흐름이 보이는 구조로 정리하기 위해 만들었습니다. 앞으로 실제 프로젝트 경험을 책장 안에 하나씩 채워 넣으면서 포트폴리오로 완성해갈 예정입니다.
