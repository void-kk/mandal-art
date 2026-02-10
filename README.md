# Mandal-Art | 목표 달성을 위한 만다라트 계획표


> **"꿈을 현실로 만드는 9x9 목표 달성 도구"**  
> 오타니 쇼헤이가 사용하여 유명해진 만다라트 계획표(Mandal-Art)를 웹에서 쉽게 작성하고 관리하세요.

🔗 **배포 주소**: [https://mandal-art-eight.vercel.app/](https://mandal-art-eight.vercel.app/)

<br/>

## 📝 프로젝트 소개

**Mandal-Art**는 하나의 큰 핵심 목표를 달성하기 위해 8개의 세부 목표를 세우고, 다시 그 8개의 세부 목표를 달성하기 위한 구체적인 실천 방안을 작성하는 9x9 계획표입니다.

사용자는 직관적인 UI를 통해 목표를 입력하고, 시각적으로 정리된 계획표를 통해 목표 달성의 의지를 다질 수 있습니다.

### ✨ 주요 기능

- **9x9 그리드 시스템**: 핵심 목표를 중심으로 확산되는 만다라트 구조 완벽 구현
- **직관적인 UX**: 클릭하고 입력하는 단순한 상호작용
- **반응형 디자인**: PC 및 모바일 환경 최적화
- **이미지 저장**: 작성한 만다라트 계획표를 이미지로 다운로드 (구현 예정 또는 구현됨)

<br/>

## 🛠 기술 스택 (Tech Stack)

이 프로젝트는 다음의 최신 기술들을 사용하여 개발되었습니다.

- **Framework**: [Next.js 16](https://nextjs.org/) (App Directory)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Utilities**:
    - `html-to-image`: 만다라트 보드 이미지 저장 기능

<br/>

## 📂 프로젝트 구조

```text
mandal-art/
├── public/          # 정적 파일 (favicon, images 등)
├── src/
│   ├── app/         # Next.js App Router 페이지 및 레이아웃
│   ├── components/  # 재사용 가능한 UI 컴포넌트 (MandalartBoard 등)
│   ├── store/       # Zustand 상태 관리 스토어
│   └── ...
├── package.json     # 프로젝트 의존성 및 스크립트
└── README.md        # 프로젝트 문서
```