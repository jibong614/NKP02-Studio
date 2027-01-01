<div align="center">
  <img src="docs/images/studio.png" alt="NKP02 Studio 아이콘" width="96">

  <h1>NKP02 Studio</h1>
  <p><strong>NKP02 USB 보조 화면을 위한 Windows 앱</strong></p>
  <p>258가지 테마와 14가지 레이아웃으로 나만의 센서 화면을 만들고, 게임이나 작업에 맞춰 자동으로 전환하세요.</p>
  <p>
    <a href="https://github.com/jibong614/NKP02-Studio/releases/latest/download/NKP02-Studio-Setup.exe"><strong>Windows x64 설치 파일 받기</strong></a>
    &nbsp; · &nbsp; <a href="https://github.com/jibong614/NKP02-Studio/releases/latest">릴리스 정보</a>
    &nbsp; · &nbsp; <a href="https://jibong614.github.io/NKP02-Studio/">홈페이지</a> · <a href="사용법.txt">한국어 사용법</a>
  </p>
  <p>Windows 10 / 11 x64 · 1920 × 462 가로 · 462 × 1920 세로</p>
  <img src="docs/images/home.png" alt="안개 능선 원본 배치를 적용한 Studio 대시보드" width="100%">
  <sub>Studio v1.0.23의 PC 미리보기입니다. 화면 예시에는 샘플 센서값을 사용했습니다.</sub>
</div>

![튤립 풍차 마을과 자정의 대관람차의 움직임](docs/images/live.gif)

**튤립 풍차 마을 · 자정의 대관람차** — Studio에서 시계와 센서를 숨기고 배경만 6초간 담았습니다. [움직이는 테마 보기](#테마-258종-중-244종이-움직입니다)

## 바로 시작하기

1. NKP02를 USB 데이터 케이블로 연결합니다. NACODEX나 다른 NKP02 앱이 실행 중이라면 트레이에서 완전히 종료해 USB 포트를 비웁니다.
2. Windows에 .NET Framework 4.8과 [Microsoft Edge WebView2 런타임](https://developer.microsoft.com/microsoft-edge/webview2/)이 설치되어 있는지 확인합니다.
3. [설치 파일](https://github.com/jibong614/NKP02-Studio/releases/latest/download/NKP02-Studio-Setup.exe)을 실행한 뒤 **설치 시작**을 누르세요. 인터넷 연결이 필요하며 같은 Windows 관리자 계정으로 설치를 승인하세요.
4. 완료되면 **Studio 시작**을 누르세요. 바탕화면과 시작 메뉴에서도 실행할 수 있습니다.

설치 시 로그인 자동 시작을 설정하고 센서·FPS 측정 도구, FFmpeg와 확장 모니터 드라이버를 준비합니다. 로그인 시 트레이 시작은 설정에서 변경할 수 있습니다. 앱 내부 업데이트는 기존 설정을 유지합니다.

**제거**는 Windows 설정 → 앱 → 설치된 앱(Windows 10은 앱 및 기능) → NKP02 Studio에서 진행합니다. 실행 중인 Studio를 종료한 후 바로가기, 자동 시작 등록, 측정 작업과 앱 파일을 삭제합니다. 개인 설정은 유지합니다. PawnIO와 가상 디스플레이 드라이버는 각각 선택한 경우에만 제거합니다. 다른 앱에서도 쓴다면 선택하지 마세요.

Studio와 설치 파일에는 배포자 전자 서명이 없습니다. v1.0.4부터 Studio 창과 내장 영상 플레이어는 WebView2 소프트웨어 렌더링을 사용해 검은 화면이 나타나는 문제를 줄입니다.

### 자동 업데이트

**v1.0.6 이하**를 사용 중이라면 트레이 아이콘을 우클릭해 **종료**를 선택하고 위 설치 파일을 실행하세요. v1.0.7부터는 Studio를 시작할 때 GitHub에서 최신 정식 릴리스를 확인합니다.

새 버전이 있으면 Studio 창에 알림이 뜹니다. 트레이로 시작한 경우 Windows 알림을 눌러 Studio를 열 수 있습니다.

- **지금 업데이트**를 누르면 설치 파일을 내려받아 SHA-256 해시와 버전을 검증합니다. 검증이 끝나면 Studio를 종료하고 업데이트한 뒤 다시 실행합니다. 이때 화면 전송이 잠시 중단되며 기존 설정과 재생목록은 유지됩니다.
- **나중에**를 누르면 알림을 닫습니다. **설정 → 앱 설정 → 업데이트 확인**에서 다시 확인할 수 있습니다.

### 트레이와 진단 로그

창의 **X**를 누르면 Studio가 트레이로 숨겨지고 NKP02 전송과 확장 모니터 상태가 유지됩니다. 트레이 아이콘을 더블클릭하면 창이 다시 열립니다. 프로그램을 완전히 종료하려면 아이콘을 우클릭해 **종료**를 선택하세요.

갑자기 꺼졌다면 Studio를 다시 실행하고 트레이 메뉴에서 **진단 로그 열기**를 선택하세요. 시작 시각, 화면 소스, 트레이 이동, 종료 사유, WebView2 오류와 예외 호출 경로를 확인할 수 있습니다. 강제 종료로 마지막 기록이 누락되면 다음 실행 시 표시되며, 종료 원인까지 기록되지 않을 수 있습니다.

로그 위치는 `%LOCALAPPDATA%\NKP02 Studio\logs\studio.log`입니다. 파일이 1MB에 도달하면 다음 기록부터 새 파일을 사용하고 직전 로그는 `studio.log.1`에 보관합니다.

### 언어 설정

처음 실행하면 Windows 표시 언어에 따라 한국어, English, 日本語, 简体中文 중 하나를 선택합니다. 다른 언어에서는 영어로 시작합니다. **설정 → 언어**에서 직접 선택하면 즉시 반영되고 다음 실행에도 유지됩니다. **Windows와 동일**을 선택하면 자동으로 돌아갑니다.

## 가로와 세로, 같은 테마의 두 가지 배치

화면 방향을 바꾸면 사진 속 피사체와 시계, 센서가 새 비율에 맞춰 재배치됩니다. 아래는 비 오는 창가, 벚꽃이 내리는 길, 트리 아래의 불빛, 설산의 아침을 두 방향으로 표시한 예시입니다.

| 가로 · 1920 × 462 | 세로 · 462 × 1920 |
| :---: | :---: |
| <img src="docs/images/panel-wide.jpg" alt="가로 화면에서 시계와 센서를 풍경 옆에 배치한 테마 네 가지" width="480"> | <img src="docs/images/panel-tall.jpg" alt="세로 화면에서 풍경 위아래에 시계와 센서를 배치한 테마 네 가지" width="480"> |

## 레이아웃 템플릿 14종

새로 설치하면 **안개 능선**의 원본 배치로 시작합니다. 시계와 날짜, CPU·GPU 온도가 표시됩니다. **테마 → 레이아웃 템플릿**에서 원본을 포함해 14가지 구성을 고를 수 있습니다.

<img src="docs/images/layouts.png" alt="안개 능선에 적용할 수 있는 레이아웃 템플릿 14종" width="100%">

| 용도 | 배치 |
| --- | --- |
| 시간과 일상 | 원본 · 여백 시계 · 균형형 · 감성 시계 · 미니멀 · 플립 시계 |
| 게임과 시스템 상태 | 게이밍 · 모니터링 · 풀 대시보드 · 온도 집중 · 쿨링 · 네트워크 |
| 음악과 직접 편집 | 음악 감상 · 자유 배치 |

미리보기에서 센서를 눌러 항목과 표시 방식을 바꾸세요. 숫자, 막대, 게이지, 그래프, 회전 팬을 지원합니다. **미측정 숨김**을 켜면 값이 없는 항목의 자리가 정리됩니다. 배경별로 배치를 기억하며 **즐겨찾기 저장**으로 다른 배경에서도 같은 구성을 쓸 수 있습니다.

## 테마 258종 중 244종이 움직입니다

썸네일의 **GIF** 표시를 찾거나 **움직이는 테마만**을 켜세요. **픽셀 아트만**을 함께 선택하면 픽셀 스타일 62종 중 움직이는 장면만 모아 볼 수 있습니다. 배경을 멈추려면 **테마 옵션 → 움직임 활성화**를 해제하세요. 시계와 센서 값은 계속 갱신됩니다.

![두 필터를 함께 적용한 테마 보관함](docs/images/themes.png)

### 황금 시계 속으로

가로와 세로 화면을 각각 확대했습니다. 금속 지지대가 제자리에 고정된 채 안쪽 부품이 왕복합니다.

![가로와 세로의 기계식 시계 모션 확대 비교](docs/images/watch.gif)

### 장면별로 둘러보기

| 분류 | 수 | 분류 | 수 |
| --- | ---: | --- | ---: |
| 자연 | 37 | 동물 | 36 |
| 계절 | 24 | 기념일 | 30 |
| 도시·여행 | 25 | 감성·일상 | 20 |
| 상상·예술 | 31 | 픽셀 게임 | 24 |
| SF·기술 | 19 | 기본·내 테마 | 12 |

마음에 드는 테마는 별표로 저장하세요. **순환 설정**에서는 계절처럼 한 분류를 골라 여러 배경을 번갈아 표시하고 테마마다 유지 시간을 다르게 지정할 수 있습니다.

![계절 테마의 순환 설정](docs/images/rotation.png)

<details>
<summary>가로·세로 테마 사진 모음 펼치기</summary>

| 예시 | 가로 | 세로 |
| --- | --- | --- |
| 풍경 | [가로 보기](docs/images/scenery-wide.jpg) | [세로 보기](docs/images/scenery-tall.jpg) |
| 감성·일상 | [가로 보기](docs/images/moods-wide.jpg) | [세로 보기](docs/images/moods-tall.jpg) |
| 계절 | [가로 보기](docs/images/seasons-wide.jpg) | [세로 보기](docs/images/seasons-tall.jpg) |
| 기념일 | [가로 보기](docs/images/occasions-wide.jpg) | [세로 보기](docs/images/occasions-tall.jpg) |
| 동물 | [가로 보기](docs/images/animals-wide.jpg) | [세로 보기](docs/images/animals-tall.jpg) |
| 야생동물 | [가로 보기](docs/images/wildlife-wide.jpg) | [세로 보기](docs/images/wildlife-tall.jpg) |
| 동화 | [가로 보기](docs/images/풍경-wide.jpg) | [세로 보기](docs/images/풍경-tall.jpg) |
| 여행·우주·기계 | [가로 보기](docs/images/등-wide.jpg) | [세로 보기](docs/images/등-tall.jpg) |
| 판타지·수중세계 | [가로 보기](docs/images/등-wide.jpg) | [세로 보기](docs/images/등-tall.jpg) |

</details>

## 화면 색상과 오버레이

실행 파일과 트레이, 왼쪽 메뉴에 새 아이콘을 적용했습니다. **설정 → 포인트 색상**에서 기본 색상 8개 중 하나를 고르거나 **사용자 지정**으로 색을 직접 선택하세요. 3자리 또는 6자리 HEX 코드도 입력할 수 있습니다.

![포인트 색상과 사용자 지정 색상 선택이 있는 설정 화면](docs/images/settings.png)

오버레이에는 **카드형**, **컴팩트**, **캡슐형**이 있습니다. 표시할 센서를 체크한 뒤 미리보기에서 원하는 위치로 드래그하세요.

## 원하는 화면을 만드는 방법

### 화면을 골라 전송하기

- **확장 모니터**를 선택하면 지원 환경에서 Windows가 자동으로 확장됩니다. 창을 옮기려면 `Win + Shift + ← / →`를 사용하세요. 트레이로 최소화해도 확장 상태가 유지됩니다.
- **영역 선택**은 패널 비율에 맞춘 드래그와 자유 드래그를 지원합니다. **창 캡처**는 원하는 프로그램의 창을 선택합니다.
- **영상**에서 로컬 파일과 YouTube 재생목록을 추가하고 반복·셔플을 설정할 수 있습니다. 영상마다 확대 배율과 표시 위치를 기억합니다.

### 위젯과 오버레이 배치하기

| 테마 편집기 | 실시간 오버레이 |
| :---: | :---: |
| <img src="docs/images/editor.png" width="480" alt="오로라 배경 위 문구 위젯을 선택한 테마 편집기"> | <img src="docs/images/overlay.png" width="480" alt="CPU와 GPU 온도, FPS, 팬 속도를 선택하는 오버레이 설정"> |

편집기에서 시계, 날짜, 센서, 그래프와 문구를 원하는 위치로 드래그하세요. 오버레이는 영상, 창 캡처, 영역 전송, 확장 화면 위에 표시할 수 있습니다. **오버레이**와 **테마 → 레이아웃 템플릿**에서 같은 표시 설정을 바꿀 수 있습니다. 기본값인 **테마 제외**는 투명도와 관계없이 테마를 적용하면 오버레이를 숨깁니다. **테마 포함**은 원본 화면과 테마에 모두 표시합니다. **끄기**를 선택해도 테마 자체의 시계와 센서는 유지됩니다.

### 게임과 작업에 맞춰 자동 전환하기

| 하드웨어 모니터 | 화면 프리셋 |
| :---: | :---: |
| <img src="docs/images/hardware.png" width="480" alt="CPU, GPU, RAM, 온도와 전력의 최근 60초 그래프"> | <img src="docs/images/presets.png" width="480" alt="현재 화면 저장, 앱별 전환, 시간 예약을 설정하는 프리셋 화면"> |

- **하드웨어**에서 최근 60초의 사용률·온도·전력 그래프를 확인하고 온도 경고를 설정합니다. 센서값은 PC가 제공하는 항목에 따라 달라집니다.
- **프리셋**에 화면 소스, 테마, 밝기, 영상 배치와 오버레이를 함께 저장합니다. 최대 9개를 등록하고 앱 실행, 요일·시간 예약 또는 단축키로 전환합니다.
- **화면 분할**로 시계, 센서, 음악 정보를 함께 표시합니다. **집중 타이머**와 **음악·음량**에서 집중·휴식 시간을 설정하고 앱별 소리를 조절할 수 있습니다.

## 단축키

| 키 | 동작 |
| --- | --- |
| `F8` | 패널 전송 시작 / 중지 |
| `F9` | 화면 영역 선택 |
| `Space` | 영상 재생 / 일시정지 |
| `Ctrl + Alt + 1~9` | 저장된 화면 프리셋 적용 |

## 개발 및 빌드

Windows 10/11 x64, .NET Framework 4.8 개발자 팩, Visual Studio의 .NET 데스크톱 개발 워크로드와 WebView2 런타임이 필요합니다.

```powershell
git clone https://github.com/jibong614/NKP02-Studio.git
cd NKP02-Studio
.\restore.ps1
```

`NKP02-Studio.sln`을 열고 `Debug | x64`에서 **NKP02-Studio**를 시작 프로젝트로 선택하세요. 복원 스크립트는 지정된 WebView2, TraceEvent, LibreHardwareMonitor 패키지의 SHA-256을 확인한 뒤 필요한 DLL을 추출합니다.

```powershell
.\build.ps1
node test-studio.cjs
node test-language.cjs
node test-hud.cjs
node test-presets.cjs
```

설치 파일은 `dist/NKP02-Studio-Setup.exe`에 생성됩니다. Visual Studio에서 **SetupBuilder**를 실행해 **설치 파일 만들기**를 눌러도 됩니다. 테스트에는 Node.js가 필요하며, 실제 화면 전송을 확인하려면 NKP02와 사용 가능한 USB 포트가 필요합니다.

## 사진과 구성 요소

- [테마 사진 출처](ui/scenery/credits.txt) · 풍경과 동물 원본 사진은 [Pexels 라이선스](https://www.pexels.com/license/)에 따라 사용했습니다. 수중세계에는 Unsplash와 Pexels 사진을 사용했습니다. 감성·계절·기념일·귀여움 배경은 Studio를 위해 제작했습니다.
- [Pretendard Variable 글꼴 라이선스](ui/Pretendard-LICENSE.txt)
- [Lucide 아이콘 고지](Resources/Lucide-LICENSE.txt) · [Microsoft WebView2 고지](LICENSE.txt)
- 추가 기능은 [LibreHardwareMonitor](https://github.com/LibreHardwareMonitor/LibreHardwareMonitor), [PawnIO](https://github.com/namazso/PawnIO.Setup), [Virtual Display Driver](https://github.com/VirtualDrivers/Virtual-Display-Driver), [FFmpeg](https://ffmpeg.org/)를 사용합니다.
