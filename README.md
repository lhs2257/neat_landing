# NEAT — 위스키 테이스팅 노트 랜딩 페이지

스프린트 미션 5 제출물입니다.

## 배포 URL

https://neat-landing-ten.vercel.app/

## 프로젝트 소개

**NEAT**는 위스키 한 잔의 향과 맛을 기록하고, 아름다운 카드로 공유하는 모바일 앱입니다.
본 랜딩 페이지는 해당 앱을 홍보하기 위해 제작된 정적 웹 페이지입니다.

## 기획 요약

| 항목 | 내용 |
|------|------|
| 문제 | 위스키를 마실 때는 감동이지만, 다음 날 향과 맛을 기억하지 못한다 |
| 해결 | 사후 정리형 테이스팅 노트 + SNS 공유용 카드 자동 생성 |
| 기대 효과 | 나만의 위스키 컬렉션이 아름다운 비주얼 아카이브로 쌓인다 |
| 타깃 | 위스키를 즐기며 SNS에 공유하고 싶은 20~40대 애호가 |
| CTA | 베타 신청 이메일 등록 모달 |

## 구현 내용

### 기본 요구사항

- 시맨틱 태그 사용 (`header`, `main`, `section`, `footer` 등)
- 필수 섹션: Hero / Problem / Features / How-to / CTA / Footer
- CSS Flex & Grid 레이아웃
- 브랜드 컬러 팔레트 일관 적용 (다크 앰버 테마)
- Vercel 배포

### 심화 요구사항

- 반응형 레이아웃: 모바일(480px) / 태블릿(768px) / 데스크탑
- JavaScript 인터랙션
  - 스크롤 reveal 애니메이션 (IntersectionObserver)
  - 모바일 햄버거 메뉴 토글
  - CTA 클릭 시 이메일 등록 모달
  - 활성 섹션 내비 링크 하이라이트
  - 위스키 카드 이미지 랜덤 슬라이드 (3초 간격, 페이드 전환)
- 접근성: `alt` 속성, `aria-label`, `aria-expanded`, `role`, 키보드 탐색

## 파일 구조

```
landing/
├── index.html      # 시맨틱 HTML 구조
├── style.css       # CSS 스타일 (Flex/Grid + 반응형)
├── main.js         # JavaScript 인터랙션
├── vercel.json     # Vercel 배포 설정
└── imgs/           # 위스키 사진 (6장, 랜덤 슬라이드용)
```
