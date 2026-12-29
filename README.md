<div align="center">
  <img src="docs/images/studio.png" alt="NKP02 Studio 아이콘" width="96">

  <h1>NKP02 Studio</h1>
  <p><strong>NKP02 USB 보조 화면을 위한 Windows 앱</strong></p>
  <p>196가지 테마와 14가지 레이아웃으로 나만의 센서 화면을 만들고, 게임이나 작업에 맞춰 자동으로 전환하세요.</p>
  <p>
    <a href="https://github.com/jibong614/NKP02-Studio/releases/download/v1.0.7/NKP02-Studio-Setup.exe"><strong>Windows x64 설치 파일 받기 · v1.0.7</strong></a>
    &nbsp; · &nbsp; <a href="https://github.com/jibong614/NKP02-Studio/releases/tag/v1.0.7">릴리스 정보</a>
    &nbsp; · &nbsp; <a href="사용법.txt">한국어 사용법</a>
  </p>
  <p>Windows 10 / 11 x64 · 1920 × 462 가로 · 462 × 1920 세로</p>
  <img src="docs/images/home.png" alt="비 오는 창가 테마에 균형형 배치를 적용한 Studio 대시보드" width="100%">
  <sub>Studio v1.0.5의 PC 미리보기입니다. 화면 예시에는 샘플 센서값을 사용했습니다.</sub>
</div>

## 바로 시작하기

1. NKP02를 USB 데이터 케이블로 연결합니다. NACODEX나 다른 NKP02 앱이 실행 중이라면 트레이에서 완전히 종료해 USB 포트를 비웁니다.
2. Windows에 .NET Framework 4.8과 [Microsoft Edge WebView2 런타임](https://developer.microsoft.com/microsoft-edge/webview2/)이 설치되어 있는지 확인합니다.
3. [설치 파일](https://github.com/jibong614/NKP02-Studio/releases/download/v1.0.7/NKP02-Studio-Setup.exe)을 실행하고 필요한 기능을 선택합니다. 선택 구성 요소를 내려받을 때 인터넷 연결이 필요합니다.
4. **설치하고 시작**을 누른 뒤 화면 방향을 맞춥니다. **테마**에서 원하는 테마의 미리보기를 누르거나, **디스플레이**에서 전송할 창이나 영역을 선택합니다.

| 설치 옵션 | 필요한 경우 |
| --- | --- |
| 로그인 시 트레이 시작 | Windows 로그인 후 마지막 화면과 설정을 자동으로 복원할 때 |
| 온도 · 팬 · FPS | CPU·GPU 온도, 팬 속도와 앱 FPS를 측정할 때. PawnIO와 측정 작업을 설치하며 관리자 승인이 필요합니다. |
| 내 동영상 재생 | PC에 저장한 동영상을 재생할 때. FFmpeg를 내려받습니다. |
| 확장 모니터 | 새 PC에 가상 모니터를 처음 설치할 때. 관리자 승인이 필요합니다. |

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

새로 설치하면 **비 오는 창가**에 **균형형** 배치가 적용됩니다. 시계와 함께 CPU, GPU, RAM, CPU 팬 속도를 표시합니다. **테마 → 레이아웃 템플릿**에서 원본을 포함해 14가지 구성을 고를 수 있습니다.

<img src="docs/images/layouts.png" alt="플립 시계와 CPU·GPU·RAM 게이지를 적용한 레이아웃 템플릿 14종" width="100%">

| 용도 | 배치 |
| --- | --- |
| 시간과 일상 | 원본 · 여백 시계 · 균형형 · 감성 시계 · 미니멀 · 플립 시계 |
| 게임과 시스템 상태 | 게이밍 · 모니터링 · 풀 대시보드 · 온도 집중 · 쿨링 · 네트워크 |
| 음악과 직접 편집 | 음악 감상 · 자유 배치 |

미리보기에서 센서를 눌러 항목과 표시 방식을 바꾸세요. 숫자, 막대, 게이지, 그래프, 회전 팬을 지원합니다. **미측정 숨김**을 켜면 값이 없는 항목의 자리가 정리됩니다. 배경별로 배치를 기억하며 **즐겨찾기 저장**으로 다른 배경에서도 같은 구성을 쓸 수 있습니다.

## 196가지 기본 테마

v1.0.5에서 테마 99종을 추가했습니다. 픽셀 아트와 사이버펑크부터 정원과 수중세계까지 16개 분류에 6종씩, 화면을 가득 채우는 귀여운 풍경 3종을 담았습니다.

- **테마 목록**에서 분류와 검색어로 후보를 좁힌 뒤 **배경만 보기**를 켜고 비교하세요. 별표를 누르면 **즐겨찾기**에 저장됩니다.
- **현재 테마 찾기**를 누르면 검색 조건이 초기화되고 사용 중인 테마로 이동합니다.
- **순환 설정**에서 표시할 테마와 시간을 고르세요. 예를 들어 계절 테마만 돌리려면 필터를 초기화하고 **결과 전체 제외**를 누른 뒤 **계절 → 결과 전체 포함 → 전체 순환**을 선택합니다.

<img src="docs/images/themes.png" alt="일러스트 분류에서 별빛 구름 마을을 즐겨찾기에 추가한 테마 목록" width="100%">

<details>
<summary><strong>계절 테마 12종을 순환하는 설정 화면 보기</strong></summary>

<img src="docs/images/rotation.png" alt="계절 테마만 순환하도록 설정한 화면" width="100%">

</details>

| 테마 모음 | 가로 | 세로 |
| --- | :---: | :---: |
| 우주 탐험·자동차·디저트·식물과 정원·추상 아트·레트로·여행과 교통·미니어처·기계와 공학·날씨 각 6종 | [가로 60종](docs/images/pan-wide.png) | [세로 60종](docs/images/pan-tall.png) |
| 픽셀 아트·판타지·아늑한 공간·사이버펑크·동양풍·수중세계 각 6종 | [가로 36종](docs/images/new-wide.png) | [세로 36종](docs/images/new-tall.png) |
| 귀여움 풍경 3종 · 별빛 구름 마을, 버섯집 숲길, 딸기 케이크 마을 | [미리보기](docs/images/story-wide.png) | [미리보기](docs/images/story-tall.png) |
| 귀여움 4종 · 버터 토스트, 딸기 생크림, 잘 자요 달님, 숲속 버섯집 | [미리보기](docs/images/cute-wide.png) | [미리보기](docs/images/cute-tall.png) |
| 감성 8종 · 비 오는 창가, 새벽의 LP, 노을빛 전차 | [미리보기](docs/images/moods-wide.jpg) | [미리보기](docs/images/moods-tall.jpg) |
| 계절 12종 · 봄, 여름, 가을, 겨울 | [미리보기](docs/images/seasons-wide.jpg) | [미리보기](docs/images/seasons-tall.jpg) |
| 기념일 15종 · 크리스마스, 할로윈, 새해, 밸런타인데이, 추석 | [미리보기](docs/images/occasions-wide.jpg) | [미리보기](docs/images/occasions-tall.jpg) |
| 풍경 16종 · 설산, 도시, 별과 오로라, 바다 | [미리보기](docs/images/scenery-wide.jpg) | [미리보기](docs/images/scenery-tall.jpg) |
| 동물 36종 · 고양이 11종, 개 11종, 야생동물 14종 | [6종](docs/images/wildlife-wide.jpg) · [30종](docs/images/animals-wide.jpg) | [6종](docs/images/wildlife-tall.jpg) · [30종](docs/images/animals-tall.jpg) |

나머지 6종은 시계, 게임 FPS, 온도, 음악 등 필요한 정보에 집중한 기본 테마입니다.

<details>
<summary><strong>귀여움 테마 4종을 가로와 세로로 보기</strong></summary>

| 가로 | 세로 |
| :---: | :---: |
| <img src="docs/images/cute-wide.png" width="480" alt="균형형 정보 배치가 왼쪽, 양모 소품이 오른쪽에 있는 가로 테마 4종"> | <img src="docs/images/cute-tall.png" width="480" alt="균형형 정보 배치가 위쪽, 양모 소품이 아래쪽에 있는 세로 테마 4종"> |

</details>

<details>
<summary><strong>감성·계절·기념일 테마를 펼쳐 보기</strong></summary>

| 감성 | 계절 |
| :---: | :---: |
| <img src="docs/images/moods-wide.jpg" width="460" alt="커피, 빗방울, 필름 카메라, 흰 꽃, LP, 랜턴, 전차, 책 테마"> | <img src="docs/images/seasons-wide.jpg" width="460" alt="벚꽃, 불꽃놀이, 단풍, 설경 등 사계절 테마"> |

<img src="docs/images/occasions-wide.jpg" width="100%" alt="크리스마스부터 추석까지 다섯 기념일의 가로 테마 15종">

</details>

## 원하는 화면을 만드는 방법

### 화면을 골라 전송하기

- **확장 모니터**를 선택하면 지원 환경에서 Windows가 자동으로 확장됩니다. 창을 옮기려면 `Win + Shift + ← / →`를 사용하세요. 트레이로 최소화해도 확장 상태가 유지됩니다.
- **영역 선택**은 패널 비율에 맞춘 드래그와 자유 드래그를 지원합니다. **창 캡처**는 원하는 프로그램의 창을 선택합니다.
- **영상**에서 로컬 파일과 YouTube 재생목록을 추가하고 반복·셔플을 설정할 수 있습니다. 영상마다 확대 배율과 표시 위치를 기억합니다.

### 위젯과 오버레이 배치하기

| 테마 편집기 | 실시간 오버레이 |
| :---: | :---: |
| <img src="docs/images/editor.png" width="480" alt="벚꽃 배경 위 시계 위젯을 선택한 테마 편집기"> | <img src="docs/images/overlay.png" width="480" alt="CPU와 GPU 온도, FPS, 팬 속도를 선택하는 오버레이 설정"> |

편집기에서 시계, 날짜, 센서, 그래프와 문구를 원하는 위치로 드래그하세요. 오버레이는 영상, 창 캡처, 영역 전송, 확장 화면 위에 표시할 수 있습니다. 위치와 크기, 배경 불투명도를 조절하고 테마 위에 표시할지도 선택합니다.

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
- [Lucide 아이콘 고지](Resources/Lucide-LICENSE.txt) · [Microsoft WebView2 고지](LICENSE.txt)
- 선택 기능은 [LibreHardwareMonitor](https://github.com/LibreHardwareMonitor/LibreHardwareMonitor), [PawnIO](https://github.com/namazso/PawnIO.Setup), [Virtual Display Driver](https://github.com/VirtualDrivers/Virtual-Display-Driver), [FFmpeg](https://ffmpeg.org/)를 사용합니다.
