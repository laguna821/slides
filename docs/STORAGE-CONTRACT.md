# 웹 배포 용량 규약 · 6.0.0

2026-10-13 승인: PDF·ZIP은 웹에 게시하지 않는다. HTML·웹 읽기·Markdown은 유지하고 콘텐츠 이미지와 내장 폰트는 분리한다. 이 문서는 과거 규약의 PDF 필수 게시 및 웹 HTML 바이트 보존 조항을 대체한다. 발표 내용·기존 HTML 주소·엔진핀·노트 잠금·한영·게시 확인은 유지한다.

## 원본과 배포

`public/` 및 루트의 발표 원본은 보존·검증용 입력이다. Astro의 `dist/`도 중간 산출물이며 배포하지 않는다. Vercel Output Directory는 **web-dist**만 사용한다. 기존 원본과 과거 Git 이력을 삭제하거나 재작성하지 않는다. 원본 보관 해시 검사 뒤 웹 파생본을 별도로 만든다.

- PDF·ZIP 파일과 다운로드 버튼·공개 메타데이터는 제거한다. 이전 다운로드 URL은 대응 웹 읽기·포스터·발표로307연결한다.
- CMDS Eagle에 이미 설정된 R2 Worker 업로드를 재사용한다. 인증은 `CMDS_EAGLE_CONFIG` 또는 무시되는 `.local/asset-config.json`의 `cmdsEagleConfig` 경로에서 읽는다. 비밀 값은 복사·출력·커밋하지 않는다.
- 콘텐츠 이미지의 내용 해시, 공개 URL, 공개 응답 SHA256, 형식, 크기를 `content/web-assets.json`에 기록한다. 같은 파일은 여러 발표본이 공유한다. R2의 다른 자산을 삭제하거나 기존 키를 덮어쓰지 않는다.
- 내장 폰트는 동일 바이트의 공용 웹폰트로 분리한다. 이미지 모드 SVG는 외부 폰트를 읽지 못하므로 내장 폰트를 정확히 복원하여2배 PNG 파생본을 만든 뒤 R2에 저장한다. 원본 SVG는 남긴다. 글자·도표 시각 검증이 필수다.
- 기존 R2 공개 주소는 r2.dev이다. 이는 개발용·요청 제한이 있는 주소로, 이번 기존 경로 재사용이 운영 SLA를 보장하지 않는다. 새로운 공개 도메인 설정은 인증 확보 후 별도 진행한다. 오류를 숨기거나 내장형으로 자동 후퇴하지 않는다.

## 준비와 차단

`npm run upload:prepare`: 원본 빌드 → R2 자산 준비 → 웹 파생본/이전 URL 연결 갱신 → 기존 검증 및 게시 요청서. 자산 등록은 명시적으로 공개된 이 저장소의 dist만 대상으로 하며, Dropbox 전체나 다른 자료를 자동 업로드하지 않는다.

CI/Vercel의 `npm run build`는 자산 업로드를 하지 않는다. 미등록·변경된 이미지 또는 내장 자산을 만나면 실패한다. 원격 자산 업로드와 검증은 준비 단계에서 완료해야 한다.

`npm run storage:check`는 최종 결과의 PDF·ZIP, 내장 이미지·폰트, 콘텐츠 로컬 이미지, 깨진 로컬 링크, HTML2MiB/전체50MiB 초과를 차단한다. 작은 `brand/` SVG 아이콘·로고만 로컬 이미지로 허용한다. 신규 자산도 동일 규칙을 따른다. 저장 용량은 `validation/storage-report.json`에 보고한다.

미리보기는 `npm run preview`의4331포트에서 **실제 web-dist**를 제공한다. 원본 dist 화면을 검토한 것으로 웹 파생본 검증을 대신하지 않는다. 기존 UI·노트·독립 포스터 검토와 `release:verify`, 배포별 사용자 확인을 유지한다.

## Vercel 과거 배포

새 배포 경량화는 과거 배포 저장 공간을 즉시 회수하지 않는다. 2026-10-14 Edge에서 과거/미리보기 60개 삭제를 확인했고 현재 운영본 1개를 보존했다. 모든 보관 기간은 1일이다. 자동 보관 정책의 예외와 수동 정리는 구분한다. 교체 시 기존 운영본은 새 운영 검증이 끝날 때까지 유지하고, 성공 후 이전 운영본과 검토 미리보기를 정리한다. 다른 프로젝트는 변경하지 않는다. 삭제 및 집계 지연을 반영해 동일 기간 Usage를 비교한다.

근거: 사용자 승인 계획 및 R-006 research:rr-34960557942b56ef5bc205fefd4b3eec:0a7dbe3d64206dd6aba6d4558acf4f0bbe8389757f17aba7143ad9149cbbdb68.

로컬 이미지 예외는 brand의 favicon, achmage-wordmark, achmage-symbol, ach-frame 및 mono/reversed SVG 10개로 제한한다. 외부 로고 예외는 기존 CMDS 로고 https://labs.cmdspace.work/assets/cmds-logo-round.png 하나다. 사진·도표·슬라이드 이미지는 예외가 아니다. SVG 변환은 내장 글꼴의 실제 family 이름을 연결하고 사용 굵기의 정적 인스턴스를 만든 뒤 2배로 렌더링한다. 변환 버전을 등록해 이전 변환의 캐시를 무조건 재사용하지 않는다.

## 배포 실행

모든 push/PR에서 CI 검증은 유지한다. git.deploymentEnabled는 **:false, main:true로 일반 브랜치 자동 배포를 차단한다. Vercel 프로젝트의 Ignored Build Step도 Only build production으로 설정한다. 필요한 미리보기만 대시보드에서 검토 커밋으로 수동 생성하고, 무시된 빌드 단계는 해당 수동 실행에서만 건너뛴다. 검토 결과와 일치하는 현재 사용자 승인 이후에만 main에 통합한다.

PR #19 설문척도 강의는 경량화와 함께 통합한다. 기존 원본과 설명·실험실·퀴즈·노트 잠금은 보존하며 강의 PDF도 배포에서 제외한다. R2 URL 검증은 공개 요청에 한정하고 키는 로컬 CMDS 설정에만 둔다.

SVG 글꼴 검증: 변수 글꼴의 750 등 비표준 굵기는 정확한 정적 인스턴스와 전용 family로 렌더링한다. 영문 그림의 `font-family:...!important`도 해당 인스턴스를 가리키도록 인라인 우선순위를 보존한다. SameTone 표본의 U+2014(—) 한 글자는 원본 글꼴에 없어 브라우저가 사용하던 Times New Roman 기호 대체를 동일하게 유지한다. 이 처리는 원본 SHA256 `97a39d48cc53cdd6117a0d082f822524866ab3764e8a5ea77e8fdd78be91f6f0`에만 적용하며 본문 글꼴은 교체하지 않는다. glyph coverage와 원본/파생본 화면을 함께 확인한다.

최종 통합 검증 근거: R-006 `research:rr-34960557942b56ef5bc205fefd4b3eec:103a136dd5141458b95d11ed65825d7e691a15f117f7c88c9f93af9fbf39d822`.

## 6.0.1 · 수업용 외부 패키지 링크
2026-10-19 요청에 따라 Socratic Advisor 0.1.0의 스킬과 학생용 빈 볼트 두 개만 GitHub Release의 버전 고정 ZIP 링크로 제공한다. scripts/web-assets.ts의 정확한 두 URL만 허용한다. ZIP 파일은 web-dist에 넣지 않으며 일반 PDF·ZIP 제외와 용량 검사는 유지한다. 외부 패키지의 HTTP·SHA256을 따로 확인한다.

## 6.1.0 · 반복 코드 공유와 더 작은 배포 한도

2026-10-19 추가 다이어트 요청을 반영한다. 실제 배포 전체는 **20MiB**, 개별 HTML은 **1MiB** 이하로 제한한다. 검사기는 정책의 수치를 직접 사용한다. PDF·ZIP·내장 이미지/폰트·로컬 콘텐츠 이미지 금지는 그대로다.

웹 파생본에서 내용이 정확히 같은 익명 CSS·일반 JavaScript가 두 번 이상 나오면 해시가 붙은 공용 파일로 한 번만 저장한다. 코드 바이트, CSS 적용 순서, 스크립트 실행 순서는 보존한다. JSON·암호화 노트·이름 있는 스크립트·모듈·currentScript 의존 코드·상대 경로를 가진 CSS는 이 처리에서 제외한다. 원본 HTML과 엔진 핀은 보존한다.

바이트가 완전히 동일한 웹 HTML은 하나만 배포하고 나머지 주소를 307로 연결한다. 원본 파일은 보존한다. 내용·테마·노트가 다른 HTML을 비슷하다는 이유로 합치지 않는다. 연결은 한 번만 거치며 기존 문단 주소의 fragment는 브라우저가 유지한다. 복구는 원본에서 다시 빌드한다.

새 강의의 노트 암호화 전 원본은 `content/web-source-only.json`에 명시해 검증용 원본으로만 보관한다. 노트 원장에 등록된 source만 가능하며, 실제 공개 artifact·포스터 HTML을 이 목록에 넣으면 실패한다. 기존에 공개된 주소에는 이 제외를 소급 적용하지 않는다.

공용 폰트 7.8MiB의 R2 이전은 사용자 요청으로 다음 작업에 보류했다. 현재 글꼴 파일은 그대로 유지한다. 이전하려면 먼저 해당 공개 버킷의 CORS와 실제 브라우저 폰트 로딩을 확인해야 하며, 업로드 성공만으로 완료 처리하지 않는다.

## 6.2.0 · Pele 공개 예시 예산

2026-10-20 사용자가 “24MiB로 조정하고 구성 유지”를 선택했다. Pele 데모의 원본 장표와 18개 한영 코드 해설을 유지하며 전체 배포 한도를 24MiB로 조정한다. 개별 HTML 1MiB, PDF·ZIP 제외, 자산 분리 및 기존 검토·게시 확인 규약은 유지한다. 당시 측정 전체 24,838,220바이트(약23.7MiB)는 최종 검토 후 다시 산출한다.
# 공용 폰트 · 정책 6.6.0

이 절은 아래의 공용 폰트 이전 보류 결정을 대체한다. 8개 폰트 원본은 보관하고 `achmage-fonts` Workers Static Assets로 제공한다. 공용 주소는 `content/font-cdn.json`에 등록하며 파일 SHA256, 바이트 수, MIME, 원본 경로, 라이선스/NOTICE, 버전 고정 CSS를 함께 보존한다. 기존 발표의 엔진·서체 선택·가변 굵기를 바꾸지 않는다.

`npm run upload:prepare`는 수집/동일 해시 재사용 → 정적 묶음 준비 → 누락 자산만 배포 → 공개 응답 검증 → 웹 파생본 생성 순서다. 새 폰트는 재배포 라이선스/NOTICE를 `public/fonts/licenses/<sha256>.txt`에 등록해야 한다. 기존 해시는 추가 업로드 없이 재사용한다. `fonts:publish`는 로컬 준비 단계에서만 허용하며 CI/Vercel에서는 차단한다. 새 파일을 올릴 때 Wrangler의 계정 인증이 필요하다.

일반 `build`는 업로드하지 않고 원본·등록표·검증 영수증 불일치를 거부한다. `web-dist`에는 폰트 바이너리가 없어야 한다. CSS/preload/내장 폰트는 같은 공개 주소로 연결하고, 기존 폰트 URL은 공용 주소로 직접 한 번만 redirect한다. Pele 폰트도 동일 주소를 재사용하고 이미지/기타 R2 구성을 유지한다.

공용 배포는 전체 누적 등록표를 입력으로 사용한다. 이미 공개 검증한 파일·CSS·라이선스의 해시 주소를 삭제하거나 변경하면 준비 단계가 실패한다. 원본 글자 축소와 Lite 전환은 하지 않는다. `fonts:verify`는 모든 파일의 공개 SHA256·크기·MIME·CORS·캐시를 확인한다. 후속 사이트 검토·게시 확인 계약은 그대로 적용한다.

검증 이력: [FONT-CDN-MIGRATION.md](FONT-CDN-MIGRATION.md). 초기 근거는 R-006 revision `103a136dd5141458b95d11ed65825d7e691a15f117f7c88c9f93af9fbf39d822`이다.

## R2 이미지 대조 시점 · 2026-11-09

소유자 지시(2026-11-09, 세션 d84382cc-a386-4a0d-a01c-033cca6a0604): “야 그걸 왜 일일히 또 대조해 패스하고 빨리 등록해”. `assets:sync`는 이미지를 올리거나 처음 등록할 때 공개 주소에서 받아 SHA256·크기·형식을 대조하고 `verifiedAt`을 남긴다. 이후 실행에서는 `verifiedAt`이 있는 이미지를 다시 내려받지 않고 그 대조를 이어받으며, `validation/asset-verification.json`에 새로 받은 수와 이어받은 수를 구분해 기록한다. 전체 재대조가 필요하면 `npx tsx scripts/assets-sync.ts --full`을 쓴다. r2.dev가 한 요청을 오래 붙잡는 경우가 있어 공개 주소 GET은 시간 초과·네트워크 오류에 한해 두 번 더 시도한다(HTTP 오류는 재시도하지 않음).

같은 지시를 공용 폰트에도 적용한다. `fonts:publish`는 `validation/font-cdn-verification.json`이 지금 등록부(`content/font-cdn.json`)를 그대로 덮을 때(등록부 해시 일치·누락 0·모든 폰트와 CSS/라이선스 파일 기록, 즉 `fonts:check`의 영수증 검사 통과) 공개 폰트를 다시 내려받지 않고 그 확인을 이어받는다. 같은 날 바뀌지 않은 폰트 8개를 매번 전부 받다가 workers.dev 응답 한 건이 60초를 넘겨 업로드 준비 전체가 멈췄다(2MB 한 개에 약 9초). 새 폰트나 바뀐 등록부는 지금처럼 누락분 배포 뒤 전체 공개 응답을 확인하고, `npx tsx scripts/fonts-cli.ts publish --full`이나 `npm run fonts:verify`는 언제나 전체를 다시 받는다. 업로드와 자산 등록 규칙은 바뀌지 않는다.

## 6.7.1 · 상관과 인과 강의의 외부 학술 출처 링크

2026-11-30 게시 요청은 `correlation-vs-causation-2026-12-01` 강의의 모든 장에서 클릭할 수 있는 원본 출처를 보존한다는 사용자 지시를 이어받는다. 웹 파생본의 PDF 링크 제거가 장별 출처 줄에서 ASA 성명과 Collier 논문의 링크까지 지우지 않도록, 다음 두 **정확한 외부 URL**만 `scripts/web-assets.ts`의 `externalScholarlySources`에 등록한다.

- ASA 성명 원문: https://www.amstat.org/asa/files/pdfs/p-valuestatement.pdf
- Collier 논문과 보충판 원문: https://polisci.berkeley.edu/sites/default/files/people/u3827/2011%20Collier-Understanding%20Process%20Tracing%20with%20Addendum.pdf

이 결정은 원문을 다른 문서나 소개 페이지로 바꾸지 않고, 장별 출처 줄과 출처 대화창에서 같은 원문 주소를 여는 데 한정한다. 원본 HTML과 공개 입력 HTML의 바이트 및 출처 데이터는 그대로 보존한다. 호스트 전체, 경로 접두사, 쿼리 문자열·fragment가 덧붙은 변형 URL은 허용하지 않는다.

PDF·ZIP 파일 자체를 `web-dist`에 넣거나 새 다운로드 산출물로 등록하는 것은 계속 금지한다. 로컬 PDF·ZIP 링크와 일반 외부 PDF·ZIP 링크의 제거, PDF 산출물 메타데이터 제외, 기존 용량·자산·게시 검사는 유지한다. 기존 학생용 ZIP 링크 두 개의 허용 범위도 바꾸지 않는다. `tests/web-assets.test.ts`에서 두 학술 원문 링크의 HTML 보존과 그 밖의 PDF·ZIP 제거를 함께 검사한다.


### 6.7.1 추가: SVG 색상 변수와 글꼴 크기 보존

상관관계·인과관계 강의의 Pele 그림을 PNG로 옮길 때, Resvg가 CSS 변수와 루트 글꼴 크기를 적용하지 않아 색과 글자가 달라지는 현상을 확인했다. 변환 직전에 SVG 루트에 선언된 변수와 대체값을 실제 값으로 풀고, 같은 글꼴 크기·family를 SVG 속성에도 명시한다. 원본 SVG와 독립 HTML의 바이트는 보존한다.

새 그림에는 이 변환을 적용한다. 이미 검토된 과거 그림은 자동으로 다시 올리지 않는다. 이번 강의의 기존 그림 16개만 `npm run assets:sync -- --refresh-svg-css-vars=validation/correlation-causation-raster-refresh.json`으로 갱신하며, 변환 기록에는 `css-vars-v1`을 붙인다. 갱신 뒤에는 원본에서 `source-web.html`과 읽기 자료의 이미지 주소를 다시 연결하고 실제 PNG의 색상·글자·크기를 확인한다.


### 6.7.1 추가: 검색 파일의 공통 정보 공유

검수용 `dist/search-index.json`과 `dist/en/search-index.json`은 기존 v1 형식으로 보존한다. 실제 배포용 `web-dist`의 두 검색 파일에서만 작품별로 반복되는 정보를 한 번 저장하는 v2 형식을 사용한다. 모든 문단 항목·본문·필드 값·항목 순서와 기존 검색 파일 주소는 유지한다.

검색 클라이언트는 v1과 v2를 모두 읽고, v2를 기존 `SearchEntry[]`와 같은 배열로 복원한 뒤 기존 검색 알고리즘을 실행한다. 빌드에서는 저장 후 복원한 모든 항목을 원본과 대조하며 값·필드·순서가 다르면 실패한다. 검색어·태그·복합 필터·정렬에 따른 결과 점수·발췌문·문단 주소·순서도 회귀검사한다.

작품 소개나 본문을 축약하거나 검색 대상에서 제외하는 방식으로 용량을 줄이지 않는다. 파일별 크기, 절감량, 입력·출력 해시는 `validation/storage-report.json`의 `searchIndexCompaction`에 기록한다.


### 6.7.1 추가: 읽기 복사용 전문과 웹 표시 보완

원본 `dist`의 읽기 HTML에는 일반 텍스트와 Markdown 전문을 계속 보존한다. `web-dist`에서는 중복 JSON 본문만 비우고, 복사 버튼이 이미 제공하던 `read.txt`·`read.md`의 같은 내용을 사용한다. 검증기는 원본 내장 값과 배포 파일을 대조하며, 본문이나 다운로드 주소가 달라지면 실패한다. 목차·본문·인쇄 스타일·기존 다운로드 주소는 바꾸지 않는다.

읽기 화면을 열 때 두 파일을 미리 받고 현재 페이지 메모리에 보관한다. 받은 뒤 연결이 끊겨도 그 페이지에서 복사할 수 있다. 처음부터 파일을 받지 못하면 연결 확인과 재시도 안내를 표시한다. 복사 권한이 없을 때는 기존 직접 선택 대화창을 사용한다.

배포 환경에서만 발생하거나 드러난 장표의 표시 문제는 `content/deck-web-styles.json`에 대상 HTML의 정확한 원본 해시와 별도 CSS를 등록하여 고친다. 원본 HTML·발표 엔진·문장·자료·링크는 보존하고, 원본 해시가 바뀌면 같은 CSS를 자동 적용하지 않는다. 이번 Vigen 장표의 16:9 그래프와 휴대폰 하단 출처 간격은 이 방식으로 검토한다.

## 6.8.0 · 전체 용량 상한 해제와 Slides Ultra 글꼴 예외 · 2026-12-16

사이트 소유자 지시(2026-12-16T03:38:45.209Z, 세션 9000becd-d26e-40dd-8660-a554df97d6d7): “예외를 붙여서 jet brains mono와 pretendard variable 로 올라가도록 하고, 24mb 제한 해제 (이거는 무료 vercel 용량 최대한 아끼면서 중복 버셀 백업 안만들면서 이미지류는 죄다 cloudflare r2링크로 따게 - cmds eagle 플러그인 cloudflare r2 업로드 기능 빌려서 그걸로 이미지 링크 딴거로 해서 - 한거였지, 하드 캡그런건 아니야)”.

**전체 배포 한도.** 24MiB(`storage.maxBytes`)는 하드 캡이 아니라 무료 Vercel 용량을 아끼려는 목표였다. `content/site-policy.json`에서 이 값을 지우고, `scripts/verify-web-output.ts`는 값이 다시 설정된 경우에만 전체 합계를 검사한다. 용량을 아끼는 실제 규칙은 그대로 강제한다: 이미지·SVG 래스터는 CMDS Eagle의 R2 업로드 설정으로 올린 해시 검증 URL만 쓰고, web-dist에 미디어·PDF·ZIP·내장 바이트를 넣지 않으며, 개별 HTML 1MiB(`maxHtmlBytes`), `web-source-only.json`의 보관 전용 원본, 검색·읽기 중복 제거를 유지한다. 전체 크기는 계속 `validation/storage-report.json`에 기록한다.

**글꼴 예외.** Achmage Slides Ultra 1920 5.1.0은 HTML마다 Pretendard Variable과 JetBrains Mono 부분 글꼴(36,980바이트, 플러그인 고정 파일 `src/assets/jbmono-subset.woff2`)을 내장한다. Pretendard Variable은 공용 글꼴 서비스에 이미 등록된 해시(`9599f12f…`)를 그대로 쓴다. JetBrains Mono 부분 글꼴은 공용 서비스에 새로 등록하려면 Wrangler 로그인이 필요해, 소유자 승인 예외로 같은 출처 파일을 사용한다.

- `storage.fontExceptions`에 SHA256 `5878f72241602cc11be03d8c62d59f4f553a052cc7f80618b4735aa00bf24eab`, MIME `font/woff2`, 주소 `/fonts/exceptions/<sha256>.woff2`, 보관 경로 `public/fonts/exceptions/<sha256>.woff2`, 라이선스 `public/fonts/licenses/<sha256>.txt`(SIL OFL 1.1 전문), 출처와 사용 작품을 적는다.
- `assets:sync`는 이 해시의 내장 글꼴을 R2나 공용 서비스에 올리지 않고 위 주소로 연결한다. `build-web`은 이 파일 하나만 web-dist에 복사하고, `verify-web-output`은 같은 해시일 때만 배포 파일과 글꼴 주소를 허용한다. 목록에 없는 글꼴 바이너리·내장 글꼴·미등록 글꼴 주소는 기존처럼 실패한다.
- 예외는 바이트 해시 단위다. 다른 해시나 다른 글꼴을 같은 방식으로 추가하려면 소유자 확인을 새로 받는다. 나중에 공용 서비스에 등록하면 이 예외를 지우고 공용 주소로 옮긴다.

**덱 자체 보안 정책.** Slides Ultra 내보내기는 HTML 안에 `img-src data:; font-src data:`인 Content-Security-Policy를 넣는다. 웹 빌드가 내장 바이트를 R2·글꼴 CDN·같은 출처 주소로 바꾸면 이 정책 때문에 이미지와 글꼴이 막힌다(2026-12-16 첫 게시에서 소유자가 발견). `transformText`는 웹 파생본에서만 `img-src`와 `font-src`에 문서가 실제로 참조하는 출처(`<img>`·`srcset`·CSS `url()`)를 더한다. 다른 지시어와 보관 원본 바이트는 바꾸지 않는다. 이런 덱은 게시 전에 web-dist 사본을 브라우저로 열어 이미지 디코딩·글꼴 로드·CSP 위반 0을 확인한다.
