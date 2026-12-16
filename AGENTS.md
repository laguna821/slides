> 정책 6.0.0 우선: [웹 배포 용량 규약](docs/STORAGE-CONTRACT.md)을 적용한다. PDF·ZIP은 보관용이며 웹 게시 필수 조건이 아니다. 웹 파생본은 R2 자산 링크를 사용하고 web-dist만 배포한다. 아래 기존 PDF·바이트 보존 규칙은 원본 보관·선택적 인쇄 작업에 한정한다.

# Achmage Studio 운영 규약

## 공용 폰트 자동 재사용 · 6.6.0 / 2026-11-02

모든 새 자료·HTML·수정 업로드는 `npm run upload:prepare`를 사용한다. 폰트 정본은 `content/font-cdn.json`이며 공개 주소는 `https://achmage-fonts.laguna821-c08.workers.dev`의 바이트 해시 고정 URL이다. 같은 해시는 재사용하고 새 폰트만 라이선스와 함께 등록·배포·응답 검증한다. 웹 CSS·preload·내장 폰트·상대 경로 모두 같은 공용 주소로 연결한다. 예외는 `storage.fontExceptions`에 해시로 고정한 소유자 승인 글꼴뿐이며(정책 6.8.0, Slides Ultra의 JetBrains Mono 부분 글꼴), 같은 출처 `/fonts/exceptions/` 파일로 연결한다.

일반 CI/Vercel의 `release:verify`는 업로드하지 않는다. 미등록 폰트, 검증 영수증 불일치, web-dist의 폰트 바이너리·내장 폰트는 실패해야 한다. `assets:sync`만 실행하고 게시하거나 검사를 건너뛰지 않는다. 원본 HTML·폰트 파일·엔진 pin·노트·기존 서체 선택은 보존한다. 사이트 UI의 SameTone Full 1.000 가변 굵기100–900도 유지한다.

이는 폰트 전달 기본값이다. 운영 게시는 docs/UPLOAD-CONTRACT.md의 상시 게시 위임(2026-11-02)을 따른다. 검토를 통과해 현재 digest/reviewHash에 결합된 버전은 사용자 확인을 묻지 않고 게시하고 결과를 보고한다.


정책5.2부터 [발표자 노트 계약](docs/PRESENTER-NOTES-CONTRACT.md)을 적용한다. 최근 Achmage Presentation HTML은 사이트의 비공개 기본 암호 프로필로 N 잠금을 검증한다. 노트 미작성과 잠금 설정은 구분하며, 공개 산출물에 비밀번호를 넣지 않는다.

정책 4.0.0부터 [웹 편집본 계약](docs/EDITORIAL-CONTRACT.md)을 우선 적용한다. 원문은 보관하고 웹·복사·Markdown·검색·HanMark PDF는 검토된 편집본으로 통일한다. 편집 대응표와 링크 영수증이 없거나 오래되면 게시를 차단한다.

새 자료·메뉴·화면 변경에는 [사이트 규약](docs/SITE-CONTRACT.md)을 적용한다. 사용자 지시가 우선한다.
읽기 등록·수정에는 [전체 원문 읽기 계약](docs/READER-CONTRACT.md)을 함께 적용한다. 요약을 전체 읽기로 대체하지 않는다. 기존 읽기 4건을 포함해 생성된 모든 화면을 소급 검사하고 reader 기능 영수증을 갱신한다.
정책3.2.0부터 읽기 목차와 테마 전환은 스크롤 중 같은 고정 도구줄에 유지한다. 모든 읽기의 처음·중간·끝 실측과 테마 동기화·위치 보존·키보드 검수를 readerNavigation에 기록한다. 새 게시물에도 동일하게 강제한다.

- 콘텐츠는 content/works.json, resources.json, media.json, usages.json에 명시적으로 등록한다. 폴더 전체 공개 금지. 타인 작품을 개인 포트폴리오로 자동 등록하지 않는다.
- 사용자에게 무엇인지·누구를 위한 것인지·무엇을 열어 볼 수 있는지 설명한다. 존재하지 않는 파일 버튼을 만들지 않는다.
- 업로드 전에 npm run content:check, build, check, test를 통과한다. 이어 모든 공개 상세 페이지와 공통 화면을 375/768/1440px, light/dark로 검토한다.
- validation/release-review.json은 실제 브라우저 결과로 작성한다. 검토하지 않은 결과를 passed로 만들지 않는다. 변경 후 digest를 다시 산출하고 npm run release:verify를 통과한다.
- 메뉴·컴포넌트·스키마 변경은 content/site-policy.json 버전을 올리고 기존 자료 전체를 소급 검사한다. 새 자료만 검사하고 끝내지 않는다.
- GitHub Actions와 Vercel buildCommand의 release:verify를 제거하거나 우회하지 않는다. 검토와 배포 버전이 같아야 한다.
- 포스터는 승인된 스킬/뷰어 버전과 packageSha256, 공개 파일별 해시를 기록한다. 이전 출력 버전을 보존한다.
- 기존 HTML/PDF의 본문·주소를 보존한다. 발표자 노트 평문·비밀번호·로컬 경로를 공개 데이터에 넣지 않는다.
- 게시 요청에는 [자동 감지·사용자 확인 규약](docs/UPLOAD-CONTRACT.md)을 자동 적용한다. SameTone 1.000과 한영 동시 준비·검토 후 현재 변경 내용을 사용자에게 보여주고 명시적 확인을 받는다. 과거 포괄 승인을 재사용하지 않는다. 확인 후 동일 digest/reviewHash만 자동 배포하고 원격 결과·복구 정보를 남긴다.

## 읽기용 PDF (사이트 정책 3.1.0)

[HanMark 읽기용 PDF 계약](docs/PRINT-CONTRACT.md)을 적용한다. 모든 공개 읽기에 첫 쪽 제목·본문 통합 A4 2단 PDF가 필수다. `npm run print:generate`로 생성하고 원문·자산·조판 입력 해시와 실제 PDF 검증을 통과해야 게시할 수 있다. 변경 시 기존 읽기 전체에 소급 적용하며 발표 PDF·A2 포스터는 별도로 보존한다.

## 정책 5.0.0 · SameTone 및 영문판

[한·영 운영 계약](docs/BILINGUAL-CONTRACT.md)의 전체 번역·웹폰트·언어별 산출물 검증을 적용한다.

정책 5.1.0부터 모든 업로드·수정 요청은 `npm run upload:prepare`와 [게시 확인 규약](docs/UPLOAD-CONTRACT.md)을 사용한다. 승인 전 준비·검사는 진행하되 main 반영/운영 배포는 하지 않는다. 사용자 실제 확인 원문·세션과 현재 해시를 기록한 후 `npm run approval:check`를 통과한다.
