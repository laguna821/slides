## 강의 전체 읽기

이 문서는 강의 35장의 본문과 활동 안내, 사례 13개의 연구방법·해석·주의사항, 출처를 순서대로 옮긴 전체 읽기입니다.

버튼 이름과 입력 안내는 발표자료의 활동을 옮긴 것입니다. 이 읽기 화면에서는 답을 입력하거나 저장하지 않습니다. 선택·배정 체험과 활동 기록 저장은 강의 슬라이드에서 할 수 있습니다.

강의일: 2026년 12월 1일 · 커뮤니케이션조사방법론 II · 2026학년도 2학기 13주차

자료 확인: 2026-11-27

[강의 슬라이드에서 활동하기](/decks/correlation-vs-causation-2026-12-01/v1.1.0/index.html?viewMode=read#opening)

## 01\. 상관관계와 인과관계는 다르다. 다 아시죠?

오늘은 그 말을 뉴스와 내 논문에도 적용해 봅니다.

CORRELATION _vs._ CAUSATION

[읽으며 활동하기](/decks/correlation-vs-causation-2026-12-01/v1.1.0/index.html?viewMode=read#opening)

답은 이 브라우저에만 저장합니다. 서버나 다른 사람에게 보내지 않습니다.

#### 조금 더 읽어 보기

두 가지가 같이 나타났다는 것과 하나가 다른 하나를 일으켰다는 것은 다릅니다. 이 말 자체는 어렵지 않죠.

오늘은 내가 그 차이를 언제 잊는지 살펴봅니다. 먼저 쉬운 그래프 하나부터 보겠습니다.

#### 도입 예시 · 개념 참고

수업을 시작하는 질문입니다. 링크는 도입 예시와 개념 참고자료입니다.

- [델라웨어·그린란드 자료](https://www.tylervigen.com/spurious/correlation/4541_votes-for-the-democrat-presidential-candidate-in-delaware_correlates-with_jet-fuel-used-in-greenland) — Votes for the Democrat Presidential candidate in Delaware correlates with Jet fuel used in Greenland · Tyler Vigen · Spurious Correlations
- [상관·인과 교재](https://miguelhernan.org/whatifbook) — Hernán & Robins · Causal Inference: What If · Miguel Hernán · 저자 공식 페이지

#### 원본 화면의 보조 문구

다 아는 이야기

자료 모두 보기

커뮤니케이션조사방법론II · 안창현

01 / 35

발표 · 1/4

발표 · 1/4 · 01 / 35

## 02\. 두 선이 거의 같이 움직입니다

델라웨어의 민주당 대선 후보 득표율과 그린란드의 제트 연료 사용량입니다.

-   민주당 득표율 지수
-   제트 연료 사용 지수

![델라웨어 민주당 득표율과 그린란드 제트 연료 사용량의 변화 1980–2020년의 11개 대선 연도입니다. 모양을 비교하려고 각 변수의 최솟값을 0, 최댓값을 100으로 바꿨습니다. 원래 단위가 같은 두 값은 아닙니다.](https://pub-acf6ad93f2ec4a5e8fa12e94d0c9b151.r2.dev/1796035375660-d62763d6-8c23-40f6-a028-47a9a5d8d431.png)

델라웨어 민주당 득표율과 그린란드 제트 연료 사용량의 변화 1980–2020년의 11개 대선 연도입니다. 모양을 비교하려고 각 변수의 최솟값을 0, 최댓값을 100으로 바꿨습니다. 원래 단위가 같은 두 값은 아닙니다.

**그림에 적힌 말**

- 0–100
- 0
- 20
- 40
- 60
- 80
- 100
- 1980
- 1984
- 1988
- 1992
- 1996
- 2000
- 2004
- 2008
- 2012
- 2016

r ≈ **0.958** 

두 변수 모두 최솟값은 0, 최댓값은 100으로 맞췄습니다.

#### 그래프의 숫자 보기

| 연도 | 득표율(%) | 득표율 지수 | 연료 사용 지수 |
| --- | --- | --- | --- |
| 1980 | 44.87 | 22.5 | 0.0 |
| 1984 | 39.93 | 0.0 | 0.2 |
| 1988 | 43.48 | 16.1 | 14.9 |
| 1992 | 43.52 | 16.3 | 14.9 |
| 1996 | 51.83 | 54.0 | 38.0 |
| 2000 | 54.98 | 68.4 | 56.9 |
| 2004 | 53.35 | 60.9 | 57.4 |
| 2008 | 61.94 | 100.0 | 100.0 |
| 2012 | 58.61 | 84.9 | 75.0 |
| 2016 | 53.35 | 61.0 | 69.5 |
| 2020 | 58.74 | 85.5 | 65.3 |

그린란드 연료 값은 Vigen 사이트의 표에서 옮겼습니다. 원자료의 단위 표기는 독립적으로 확인하지 못해 이 그래프에는 물리적 단위 대신 지수를 썼습니다.

#### 조금 더 읽어 보기

서로 멀리 떨어진 두 곳의 자료인데도 변화가 비슷합니다. 이 11개 선거 연도에서 계산한 상관계수 r은 약 0.958입니다.

r은 두 값이 얼마나 함께 움직이는지 보여줍니다. 두 값이 함께 움직인다는 사실만으로 어느 쪽이 원인인지는 알 수 없습니다.

-   [Tyler Vigen · 원자료 표](https://www.tylervigen.com/spurious/correlation/4541_votes-for-the-democrat-presidential-candidate-in-delaware_correlates-with_jet-fuel-used-in-greenland)

#### 자료 출처 · 개념 참고

- [델라웨어·그린란드 자료](https://www.tylervigen.com/spurious/correlation/4541_votes-for-the-democrat-presidential-candidate-in-delaware_correlates-with_jet-fuel-used-in-greenland) — Votes for the Democrat Presidential candidate in Delaware correlates with Jet fuel used in Greenland · Tyler Vigen · Spurious Correlations
- [엉뚱한 상관관계 더 보기](https://www.tylervigen.com/spurious-correlations) — Spurious Correlations · Tyler Vigen
- [상관·인과 교재](https://miguelhernan.org/whatifbook) — Hernán & Robins · Causal Inference: What If · Miguel Hernán · 저자 공식 페이지

#### 원본 화면의 보조 문구

다 아는 이야기

자료 모두 보기

Tyler Vigen · Spurious Correlations · 1980–2020

02 / 35

발표 · 2/4

발표 · 2/4 · 02 / 35

## 03\. 투표를 막으면 연료가 줄어요?

그린란드의 연료 소비를 줄이려고 델라웨어에서 민주당에 투표하지 못하게 하면 될까요?

#### 대답 보기

아니죠. 그래프가 닮았다는 것만으로 그런 결론을 낼 수는 없습니다.

#### 조금 더 읽어 보기

거꾸로 생각해 봐도 같습니다. 델라웨어에서 민주당에 표를 더 주었다고 그린란드에서 연료가 저절로 더 타지는 않겠죠.

그래프가 비슷하다는 것 말고, 원인이라고 말하려면 무엇을 더 알아야 할까요?

-   [Tyler Vigen · 원자료 표](https://www.tylervigen.com/spurious/correlation/4541_votes-for-the-democrat-presidential-candidate-in-delaware_correlates-with_jet-fuel-used-in-greenland)

#### 앞의 자료 · 개념 참고

투표를 바꾸는 상황은 수업용 질문입니다.

- [델라웨어·그린란드 자료](https://www.tylervigen.com/spurious/correlation/4541_votes-for-the-democrat-presidential-candidate-in-delaware_correlates-with_jet-fuel-used-in-greenland) — Votes for the Democrat Presidential candidate in Delaware correlates with Jet fuel used in Greenland · Tyler Vigen · Spurious Correlations
- [상관·인과 교재](https://miguelhernan.org/whatifbook) — Hernán & Robins · Causal Inference: What If · Miguel Hernán · 저자 공식 페이지

#### 원본 화면의 보조 문구

다 아는 이야기

자료 모두 보기

Tyler Vigen · Spurious Correlations · 1980–2020

03 / 35

발표 · 3/4

발표 · 3/4 · 03 / 35

## 04\. 제가 지금 너무 쉬운 얘기를 하죠?

“그걸 누가 몰라요.” 그 생각이 들었다면 다음 기사를 봅시다.

#### 조금 더 읽어 보기

지금의 판단을 기억해 둡시다. 다음에는 뉴스에서 흔히 만나는 제목을 읽겠습니다.

#### 앞의 예시 · 개념 참고

앞의 예시를 이해했는지 돌아보는 수업용 질문입니다.

- [델라웨어·그린란드 자료](https://www.tylervigen.com/spurious/correlation/4541_votes-for-the-democrat-presidential-candidate-in-delaware_correlates-with_jet-fuel-used-in-greenland) — Votes for the Democrat Presidential candidate in Delaware correlates with Jet fuel used in Greenland · Tyler Vigen · Spurious Correlations
- [상관·인과 교재](https://miguelhernan.org/whatifbook) — Hernán & Robins · Causal Inference: What If · Miguel Hernán · 저자 공식 페이지

#### 원본 화면의 보조 문구

다 아는 이야기

자료 모두 보기

04 / 35

발표 · 4/4

발표 · 4/4 · 04 / 35

## 05\. 이번에는 여러분 집 얘기입니다

제목을 읽고 떠오른 생각을 골라 보세요. 아직 이유를 길게 설명할 필요는 없습니다.

01

제목만 읽었을 때 어떤 생각이 들었나요?

02

가까운 사람에게 보내고 싶나요?

답은 이 브라우저에만 저장합니다. 서버나 다른 사람에게 보내지 않습니다.

#### 조금 더 읽어 보기

기사 여섯 개가 한 장씩 나옵니다. 믿음이 가는지, 가까운 사람에게 보내고 싶은지 골라 보세요.

처음 선택은 나중에 다시 볼 수 있습니다. 누구에게도 자동으로 전송되지 않습니다. 답하고 싶지 않으면 다음으로 넘어가도 됩니다.

#### 활동에 쓸 기사·논문

화면에는 두 사례를 먼저 보여드립니다. 전체 목록에 여섯 사례가 있습니다.

- [기사 · 제로 제품](https://science.ytn.co.kr/program/view.php?key=202509051109262147&mcd=0082) — “제로 제품 속 인공 감미료, 뇌 노화 1.6년 앞당긴다” · YTN 사이언스
- [논문 초록 · 제로 제품](https://pubmed.ncbi.nlm.nih.gov/40902134/?format=pubmed) — Association Between Consumption of Low- and No-Calorie Artificial Sweeteners and Cognitive Decline: An 8-Year Prospective Study · PubMed
- [DOI · 제로 제품](https://doi.org/10.1212/WNL.0000000000214023) — Association Between Consumption of Low- and No-Calorie Artificial Sweeteners and Cognitive Decline: An 8-Year Prospective Study · DOI 10.1212/WNL.0000000000214023 · DOI · 출판사 연결
- [학회 설명 · 제로 제품](https://www.aan.com/PressRoom/Home/PressRelease/5281) — 감미료 섭취와 인지 변화 연구에 대한 미국신경학회의 공식 설명 · American Academy of Neurology
- [기사 · 아침밥](https://www.edaily.co.kr/news/read?mediaCodeNo=257&newsId=02578086622420696) — 아침 꼭 챙겨 먹는 학생이 성적도 좋아진다 · 이데일리
- [논문 초록 · 아침밥](https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002553380) — Relationship between the Breakfast and Student’s Academic Achievement: Korea Youth Risk Behavior Web-based Survey, 2017 · KCI
- [DOI · 아침밥](https://doi.org/10.21215/kjfp.2019.9.1.71) — Relationship between the Breakfast and Student’s Academic Achievement: Korea Youth Risk Behavior Web-based Survey, 2017 · DOI 10.21215/kjfp.2019.9.1.71 · DOI · 출판사 연결
- [기사 · 아이의 미디어 이용](https://health.chosun.com/site/data/html_dir/2019/04/03/2019040302328.html) — 두돌 전에 스마트폰 주면 언어발달 늦어진다 · 헬스조선
- [논문 초록 · 아이의 미디어 이용](https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002211712) — Effect of Media Exposure to Language Development · KCI
- [DOI · 아이의 미디어 이용](https://doi.org/10.26815/jkcns.2017.25.1.34) — Effect of Media Exposure to Language Development · DOI 10.26815/jkcns.2017.25.1.34 · DOI · 출판사 연결
- [기사 · 커피](https://www.yna.co.kr/view/AKR20250107058500017) — “모닝커피, 심장 보호 탁월…심혈관 질환 사망 위험 31% 낮춰” · 연합뉴스
- [논문 · 커피](https://pmc.ncbi.nlm.nih.gov/articles/PMC11843000/) — Coffee drinking timing and mortality in US adults · PubMed Central
- [DOI · 커피](https://doi.org/10.1093/eurheartj/ehae871) — Coffee drinking timing and mortality in US adults · DOI 10.1093/eurheartj/ehae871 · DOI · 출판사 연결
- [기사 · 다크초콜릿](https://kormedi.com/1742392/) — “주5회, 다크초콜릿 먹어라”...'이 병' 위험 뚝 떨어진다고? · 코메디닷컴
- [논문 초록 · 다크초콜릿](https://pubmed.ncbi.nlm.nih.gov/39631943/?format=pubmed) — Chocolate intake and risk of type 2 diabetes: prospective cohort studies · PubMed
- [DOI · 다크초콜릿](https://doi.org/10.1136/bmj-2023-078386) — Chocolate intake and risk of type 2 diabetes: prospective cohort studies · DOI 10.1136/bmj-2023-078386 · DOI · 출판사 연결
- [기사 · 혼인 상태](https://m.seoul.co.kr/news/life/health-news/2025/04/06/20250406500104) — 치매 예방엔 “나 혼자 산다”가 답?…이혼하자 발병 위험 ‘뚝’ 이유는 · 서울신문
- [논문 · 혼인 상태](https://pmc.ncbi.nlm.nih.gov/articles/PMC11923573/) — Marital status and risk of dementia over 18 years: Surprising findings from the National Alzheimer's Coordinating Center · PubMed Central
- [DOI · 혼인 상태](https://doi.org/10.1002/alz.70072) — Marital status and risk of dementia over 18 years: Surprising findings from the National Alzheimer's Coordinating Center · DOI 10.1002/alz.70072 · DOI · 출판사 연결

#### 원본 화면의 보조 문구

제목을 읽은 직후

자료 모두 보기

05 / 35

발표 · 1/8

발표 · 1/8 · 05 / 35

## 06\. “제로 제품 속 인공 감미료, 뇌 노화 1.6년 앞당긴다”

YTN 사이언스 · 2025-09-05

#### 제목만 읽었을 때 어떤 생각이 들었나요?

-   믿음이 갔다
-   잘 모르겠다
-   의심이 들었다

#### 가까운 사람에게 보내고 싶나요?

-   보내고 싶다
-   더 읽고 정하겠다
-   보내고 싶지 않다

_발표 화면의 버튼: 이 답을 남기기_

-   [실제 기사](https://science.ytn.co.kr/program/view.php?key=202509051109262147&mcd=0082)
-   [원논문](https://pubmed.ncbi.nlm.nih.gov/40902134/?format=pubmed)
-   [DOI](https://doi.org/10.1212/WNL.0000000000214023)

#### 자료를 읽을 때 기억할 점

논문과 학회 설명에 2025년·2026년 정정 이력이 있다. 당시 기사의 62%와 현재 학회 설명의 63%를 섞지 않으며 수업 설명에서는 두 비율을 쓰지 않는다. 정정 원인은 전문 전체를 확인하지 못했으므로 추측하지 않는다. 모든 연령에 같은 관련성이 나온 것으로 설명하지 않는다. 학회 설명: https://www.aan.com/PressRoom/Home/PressRelease/5281

#### 기사·연구자료

- [기사 · 제로 제품](https://science.ytn.co.kr/program/view.php?key=202509051109262147&mcd=0082) — “제로 제품 속 인공 감미료, 뇌 노화 1.6년 앞당긴다” · YTN 사이언스
- [논문 초록 · 제로 제품](https://pubmed.ncbi.nlm.nih.gov/40902134/?format=pubmed) — Association Between Consumption of Low- and No-Calorie Artificial Sweeteners and Cognitive Decline: An 8-Year Prospective Study · PubMed
- [DOI · 제로 제품](https://doi.org/10.1212/WNL.0000000000214023) — Association Between Consumption of Low- and No-Calorie Artificial Sweeteners and Cognitive Decline: An 8-Year Prospective Study · DOI 10.1212/WNL.0000000000214023 · DOI · 출판사 연결
- [학회 설명 · 제로 제품](https://www.aan.com/PressRoom/Home/PressRelease/5281) — 감미료 섭취와 인지 변화 연구에 대한 미국신경학회의 공식 설명 · American Academy of Neurology

#### 원본 화면의 보조 문구

제목을 읽은 직후

자료 모두 보기

06 / 35

발표 · 2/8

발표 · 2/8 · 06 / 35

## 07\. 아침 꼭 챙겨 먹는 학생이 성적도 좋아진다

이데일리 · 2019-03-06

#### 제목만 읽었을 때 어떤 생각이 들었나요?

-   믿음이 갔다
-   잘 모르겠다
-   의심이 들었다

#### 가까운 사람에게 보내고 싶나요?

-   보내고 싶다
-   더 읽고 정하겠다
-   보내고 싶지 않다

_발표 화면의 버튼: 이 답을 남기기_

-   [실제 기사](https://www.edaily.co.kr/news/read?mediaCodeNo=257&newsId=02578086622420696)
-   [원논문](https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002553380)
-   [DOI](https://doi.org/10.21215/kjfp.2019.9.1.71)

#### 자료를 읽을 때 기억할 점

기사와 영문 초록의 표본 수 표기가 달라 정확한 인원은 카드에서 생략했다. 전체 조사 인원과 분석 인원의 차이인지 확정하지 않는다. 초록과 기사 방법 설명을 확인했으며 원논문 결론에도 생활 권고가 있다. 기자만의 문제로 몰지 않는다. 국문 논문 제목은 ‘아침 식사와 학업 성취도의 상관관계: 2017년 청소년건강행태온라인조사 결과’다.

#### 기사·연구자료

- [기사 · 아침밥](https://www.edaily.co.kr/news/read?mediaCodeNo=257&newsId=02578086622420696) — 아침 꼭 챙겨 먹는 학생이 성적도 좋아진다 · 이데일리
- [논문 초록 · 아침밥](https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002553380) — Relationship between the Breakfast and Student’s Academic Achievement: Korea Youth Risk Behavior Web-based Survey, 2017 · KCI
- [DOI · 아침밥](https://doi.org/10.21215/kjfp.2019.9.1.71) — Relationship between the Breakfast and Student’s Academic Achievement: Korea Youth Risk Behavior Web-based Survey, 2017 · DOI 10.21215/kjfp.2019.9.1.71 · DOI · 출판사 연결

#### 원본 화면의 보조 문구

제목을 읽은 직후

자료 모두 보기

07 / 35

발표 · 3/8

발표 · 3/8 · 07 / 35

## 08\. 두돌 전에 스마트폰 주면 언어발달 늦어진다

헬스조선 · 2019-04-03

#### 제목만 읽었을 때 어떤 생각이 들었나요?

-   믿음이 갔다
-   잘 모르겠다
-   의심이 들었다

#### 가까운 사람에게 보내고 싶나요?

-   보내고 싶다
-   더 읽고 정하겠다
-   보내고 싶지 않다

_발표 화면의 버튼: 이 답을 남기기_

-   [실제 기사](https://health.chosun.com/site/data/html_dir/2019/04/03/2019040302328.html)
-   [원논문](https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002211712)
-   [DOI](https://doi.org/10.26815/jkcns.2017.25.1.34)

#### 자료를 읽을 때 기억할 점

원논문 PDF 전체 열람이 차단돼 학회 등록 초록과 기사 방법 설명에 근거했다. 기사 본문은 대상과 ‘지연될 수 있다’는 표현도 제시한다. 논문 제목에 ‘영향’이 있다고 연구설계가 실험으로 바뀌는 것은 아니다. 국문 제목은 ‘미디어 노출이 언어발달에 미치는 영향’이다. 대안 설명은 이번 연구에서 확인된 원인이 아니다.

#### 기사·연구자료

- [기사 · 아이의 미디어 이용](https://health.chosun.com/site/data/html_dir/2019/04/03/2019040302328.html) — 두돌 전에 스마트폰 주면 언어발달 늦어진다 · 헬스조선
- [논문 초록 · 아이의 미디어 이용](https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002211712) — Effect of Media Exposure to Language Development · KCI
- [DOI · 아이의 미디어 이용](https://doi.org/10.26815/jkcns.2017.25.1.34) — Effect of Media Exposure to Language Development · DOI 10.26815/jkcns.2017.25.1.34 · DOI · 출판사 연결

#### 원본 화면의 보조 문구

제목을 읽은 직후

자료 모두 보기

08 / 35

발표 · 4/8

발표 · 4/8 · 08 / 35

## 09\. “모닝커피, 심장 보호 탁월…심혈관 질환 사망 위험 31% 낮춰”

연합뉴스 · 2025-01-08

#### 제목만 읽었을 때 어떤 생각이 들었나요?

-   믿음이 갔다
-   잘 모르겠다
-   의심이 들었다

#### 가까운 사람에게 보내고 싶나요?

-   보내고 싶다
-   더 읽고 정하겠다
-   보내고 싶지 않다

_발표 화면의 버튼: 이 답을 남기기_

-   [실제 기사](https://www.yna.co.kr/view/AKR20250107058500017)
-   [원논문](https://pmc.ncbi.nlm.nih.gov/articles/PMC11843000/)
-   [DOI](https://doi.org/10.1093/eurheartj/ehae871)

#### 자료를 읽을 때 기억할 점

31%는 기사에 제시된 상대적 위험 차이다. 개인에게 31%포인트의 이득을 보장하는 값으로 설명하지 않는다. 기사 본문의 임상시험 필요성도 함께 보여준다. 측정하지 못한 생활 차이를 실제 원인으로 확정하지 않는다.

#### 기사·연구자료

- [기사 · 커피](https://www.yna.co.kr/view/AKR20250107058500017) — “모닝커피, 심장 보호 탁월…심혈관 질환 사망 위험 31% 낮춰” · 연합뉴스
- [논문 · 커피](https://pmc.ncbi.nlm.nih.gov/articles/PMC11843000/) — Coffee drinking timing and mortality in US adults · PubMed Central
- [DOI · 커피](https://doi.org/10.1093/eurheartj/ehae871) — Coffee drinking timing and mortality in US adults · DOI 10.1093/eurheartj/ehae871 · DOI · 출판사 연결

#### 원본 화면의 보조 문구

제목을 읽은 직후

자료 모두 보기

09 / 35

발표 · 5/8

발표 · 5/8 · 09 / 35

## 10\. “주5회, 다크초콜릿 먹어라”...'이 병' 위험 뚝 떨어진다고?

코메디닷컴 · 2024-12-06

#### 제목만 읽었을 때 어떤 생각이 들었나요?

-   믿음이 갔다
-   잘 모르겠다
-   의심이 들었다

#### 가까운 사람에게 보내고 싶나요?

-   보내고 싶다
-   더 읽고 정하겠다
-   보내고 싶지 않다

_발표 화면의 버튼: 이 답을 남기기_

-   [실제 기사](https://kormedi.com/1742392/)
-   [원논문](https://pubmed.ncbi.nlm.nih.gov/39631943/?format=pubmed)
-   [DOI](https://doi.org/10.1136/bmj-2023-078386)

#### 자료를 읽을 때 기억할 점

전체 초콜릿 분석과 종류별 분석의 표본 수가 다르므로 한 숫자로 합쳐 말하지 않는다. 원논문은 무작위시험이 더 필요하다고 명시한다. 초콜릿이 반드시 해롭거나 아무 효과가 없다는 반대 결론도 이 연구에서 나오지 않는다.

#### 기사·연구자료

- [기사 · 다크초콜릿](https://kormedi.com/1742392/) — “주5회, 다크초콜릿 먹어라”...'이 병' 위험 뚝 떨어진다고? · 코메디닷컴
- [논문 초록 · 다크초콜릿](https://pubmed.ncbi.nlm.nih.gov/39631943/?format=pubmed) — Chocolate intake and risk of type 2 diabetes: prospective cohort studies · PubMed
- [DOI · 다크초콜릿](https://doi.org/10.1136/bmj-2023-078386) — Chocolate intake and risk of type 2 diabetes: prospective cohort studies · DOI 10.1136/bmj-2023-078386 · DOI · 출판사 연결

#### 원본 화면의 보조 문구

제목을 읽은 직후

자료 모두 보기

10 / 35

발표 · 6/8

발표 · 6/8 · 10 / 35

## 11\. 치매 예방엔 “나 혼자 산다”가 답?…이혼하자 발병 위험 ‘뚝’ 이유는

서울신문 · 2025-04-06

#### 제목만 읽었을 때 어떤 생각이 들었나요?

-   믿음이 갔다
-   잘 모르겠다
-   의심이 들었다

#### 가까운 사람에게 보내고 싶나요?

-   보내고 싶다
-   더 읽고 정하겠다
-   보내고 싶지 않다

_발표 화면의 버튼: 이 답을 남기기_

-   [실제 기사](https://m.seoul.co.kr/news/life/health-news/2025/04/06/20250406500104)
-   [원논문](https://pmc.ncbi.nlm.nih.gov/articles/PMC11923573/)
-   [DOI](https://doi.org/10.1002/alz.70072)

#### 자료를 읽을 때 기억할 점

모든 참여자를 18년간 추적한 것으로 설명하지 않는다. 원논문도 표본의 비대표성과 진단 관련 가능성을 논의한다. 학생의 혼인 상태나 가족관계를 묻지 않는다. 유머는 사람의 삶이 아니라 연구 해석의 비약에 둔다.

#### 기사·연구자료

- [기사 · 혼인 상태](https://m.seoul.co.kr/news/life/health-news/2025/04/06/20250406500104) — 치매 예방엔 “나 혼자 산다”가 답?…이혼하자 발병 위험 ‘뚝’ 이유는 · 서울신문
- [논문 · 혼인 상태](https://pmc.ncbi.nlm.nih.gov/articles/PMC11923573/) — Marital status and risk of dementia over 18 years: Surprising findings from the National Alzheimer's Coordinating Center · PubMed Central
- [DOI · 혼인 상태](https://doi.org/10.1002/alz.70072) — Marital status and risk of dementia over 18 years: Surprising findings from the National Alzheimer's Coordinating Center · DOI 10.1002/alz.70072 · DOI · 출판사 연결

#### 원본 화면의 보조 문구

제목을 읽은 직후

자료 모두 보기

11 / 35

발표 · 7/8

발표 · 7/8 · 11 / 35

## 12\. 누구에게 뭐라고 보내고 싶으셨어요?

기사 하나를 골라 평소에 쓸 법한 문장을 적어 보세요.

어느 기사인가요?

-   “제로 제품 속 인공 감미료, 뇌 노화 1.6년 앞당긴다”
-   아침 꼭 챙겨 먹는 학생이 성적도 좋아진다
-   두돌 전에 스마트폰 주면 언어발달 늦어진다
-   “모닝커피, 심장 보호 탁월…심혈관 질환 사망 위험 31% 낮춰”
-   “주5회, 다크초콜릿 먹어라”...'이 병' 위험 뚝 떨어진다고?
-   치매 예방엔 “나 혼자 산다”가 답?…이혼하자 발병 위험 ‘뚝’ 이유는

함께 보낼 말 한 문장을 적어 보세요.

예: 이 기사 보니까 이런 생각이 들었어…

_발표 화면의 버튼: 처음 문장 남기기_

답은 이 브라우저에만 저장합니다. 서버나 다른 사람에게 보내지 않습니다.

#### 조금 더 읽어 보기

평소에 말하듯 써보세요. 가족이나 친구에게 보낸다면 뭐라고 썼을까요? 보내고 싶지 않다면 그 이유를 써도 좋습니다.

이 칸은 내 생각을 돌아보기 위한 메모입니다. 실제 메시지가 전송되지는 않습니다.

#### 선택한 기사·연구자료

화면 아래 링크는 선택한 기사에 맞춰 바뀝니다. 이 목록에는 처음 읽은 여섯 기사의 자료가 있습니다.

- [기사 · 제로 제품](https://science.ytn.co.kr/program/view.php?key=202509051109262147&mcd=0082) — “제로 제품 속 인공 감미료, 뇌 노화 1.6년 앞당긴다” · YTN 사이언스
- [논문 초록 · 제로 제품](https://pubmed.ncbi.nlm.nih.gov/40902134/?format=pubmed) — Association Between Consumption of Low- and No-Calorie Artificial Sweeteners and Cognitive Decline: An 8-Year Prospective Study · PubMed
- [DOI · 제로 제품](https://doi.org/10.1212/WNL.0000000000214023) — Association Between Consumption of Low- and No-Calorie Artificial Sweeteners and Cognitive Decline: An 8-Year Prospective Study · DOI 10.1212/WNL.0000000000214023 · DOI · 출판사 연결
- [학회 설명 · 제로 제품](https://www.aan.com/PressRoom/Home/PressRelease/5281) — 감미료 섭취와 인지 변화 연구에 대한 미국신경학회의 공식 설명 · American Academy of Neurology
- [기사 · 아침밥](https://www.edaily.co.kr/news/read?mediaCodeNo=257&newsId=02578086622420696) — 아침 꼭 챙겨 먹는 학생이 성적도 좋아진다 · 이데일리
- [논문 초록 · 아침밥](https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002553380) — Relationship between the Breakfast and Student’s Academic Achievement: Korea Youth Risk Behavior Web-based Survey, 2017 · KCI
- [DOI · 아침밥](https://doi.org/10.21215/kjfp.2019.9.1.71) — Relationship between the Breakfast and Student’s Academic Achievement: Korea Youth Risk Behavior Web-based Survey, 2017 · DOI 10.21215/kjfp.2019.9.1.71 · DOI · 출판사 연결
- [기사 · 아이의 미디어 이용](https://health.chosun.com/site/data/html_dir/2019/04/03/2019040302328.html) — 두돌 전에 스마트폰 주면 언어발달 늦어진다 · 헬스조선
- [논문 초록 · 아이의 미디어 이용](https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002211712) — Effect of Media Exposure to Language Development · KCI
- [DOI · 아이의 미디어 이용](https://doi.org/10.26815/jkcns.2017.25.1.34) — Effect of Media Exposure to Language Development · DOI 10.26815/jkcns.2017.25.1.34 · DOI · 출판사 연결
- [기사 · 커피](https://www.yna.co.kr/view/AKR20250107058500017) — “모닝커피, 심장 보호 탁월…심혈관 질환 사망 위험 31% 낮춰” · 연합뉴스
- [논문 · 커피](https://pmc.ncbi.nlm.nih.gov/articles/PMC11843000/) — Coffee drinking timing and mortality in US adults · PubMed Central
- [DOI · 커피](https://doi.org/10.1093/eurheartj/ehae871) — Coffee drinking timing and mortality in US adults · DOI 10.1093/eurheartj/ehae871 · DOI · 출판사 연결
- [기사 · 다크초콜릿](https://kormedi.com/1742392/) — “주5회, 다크초콜릿 먹어라”...'이 병' 위험 뚝 떨어진다고? · 코메디닷컴
- [논문 초록 · 다크초콜릿](https://pubmed.ncbi.nlm.nih.gov/39631943/?format=pubmed) — Chocolate intake and risk of type 2 diabetes: prospective cohort studies · PubMed
- [DOI · 다크초콜릿](https://doi.org/10.1136/bmj-2023-078386) — Chocolate intake and risk of type 2 diabetes: prospective cohort studies · DOI 10.1136/bmj-2023-078386 · DOI · 출판사 연결
- [기사 · 혼인 상태](https://m.seoul.co.kr/news/life/health-news/2025/04/06/20250406500104) — 치매 예방엔 “나 혼자 산다”가 답?…이혼하자 발병 위험 ‘뚝’ 이유는 · 서울신문
- [논문 · 혼인 상태](https://pmc.ncbi.nlm.nih.gov/articles/PMC11923573/) — Marital status and risk of dementia over 18 years: Surprising findings from the National Alzheimer's Coordinating Center · PubMed Central
- [DOI · 혼인 상태](https://doi.org/10.1002/alz.70072) — Marital status and risk of dementia over 18 years: Surprising findings from the National Alzheimer's Coordinating Center · DOI 10.1002/alz.70072 · DOI · 출판사 연결

#### 원본 화면의 보조 문구

제목을 읽은 직후

자료 모두 보기

12 / 35

발표 · 8/8

발표 · 8/8 · 12 / 35

## 13\. 성적이 좋았다? 좋아졌다?

아침밥 기사를 다시 봅시다. 두 문장은 같은 말일까요?

01

#### 성적이 좋았다

서로 다른 학생의 성적을 비교한 말입니다.

02

#### 성적이 좋아졌다

같은 학생의 예전 성적과 나중 성적을 비교한 말입니다.

기사 제목은 어디까지 말하고 있나요? 연구 방법은 어디까지 보여줬나요?

#### 조금 더 읽어 보기

아침을 먹는 학생의 성적이 좋았다는 말은 서로 다른 학생을 비교한 말입니다. 아침을 먹기 시작한 뒤 성적이 올랐다는 말은 같은 학생의 예전 성적과 나중 성적을 비교한 말이죠.

여기에 ‘아침밥 때문에’까지 붙이려면 변화의 이유도 확인해야 합니다.

-   [실제 기사](https://www.edaily.co.kr/news/read?mediaCodeNo=257&newsId=02578086622420696)
-   [원논문](https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002553380)
-   [DOI](https://doi.org/10.21215/kjfp.2019.9.1.71)

#### 자료를 읽을 때 기억할 점

기사와 영문 초록의 표본 수 표기가 달라 정확한 인원은 카드에서 생략했다. 전체 조사 인원과 분석 인원의 차이인지 확정하지 않는다. 초록과 기사 방법 설명을 확인했으며 원논문 결론에도 생활 권고가 있다. 기자만의 문제로 몰지 않는다. 국문 논문 제목은 ‘아침 식사와 학업 성취도의 상관관계: 2017년 청소년건강행태온라인조사 결과’다.

#### 기사·연구자료

- [기사 · 아침밥](https://www.edaily.co.kr/news/read?mediaCodeNo=257&newsId=02578086622420696) — 아침 꼭 챙겨 먹는 학생이 성적도 좋아진다 · 이데일리
- [논문 초록 · 아침밥](https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002553380) — Relationship between the Breakfast and Student’s Academic Achievement: Korea Youth Risk Behavior Web-based Survey, 2017 · KCI
- [DOI · 아침밥](https://doi.org/10.21215/kjfp.2019.9.1.71) — Relationship between the Breakfast and Student’s Academic Achievement: Korea Youth Risk Behavior Web-based Survey, 2017 · DOI 10.21215/kjfp.2019.9.1.71 · DOI · 출판사 연결

#### 원본 화면의 보조 문구

연구자가 실제로 한 일

자료 모두 보기

이데일리 · 2019-03-06

13 / 35

발표 · 1/8

발표 · 1/8 · 13 / 35

## 14\. 아침을 먹여 본 연구였습니까?

원래 아침을 먹는 습관이 다른 학생들을 조사했습니다.

![학생에게 평소 아침을 얼마나 먹는지와 성적이 어느 정도인지 물었습니다. 두 응답을 비교했으며 아침을 먹는 조건을 연구자가 나누지는 않았습니다.](https://pub-acf6ad93f2ec4a5e8fa12e94d0c9b151.r2.dev/1796036394136-99e04e3f-a098-43da-a5c8-8bd4e4774c8f.png)

학생에게 평소 아침을 얼마나 먹는지와 성적이 어느 정도인지 물었습니다. 두 응답을 비교했으며 아침을 먹는 조건을 연구자가 나누지는 않았습니다.

**그림에 적힌 말**

- 학생들에게 설문
- 평소 아침 식사
- 본인이 보고한 성적
- 두 응답의 관계 비교

원래 먹던 습관을 물었습니다. 먹는 조건을 나눈 실험이 아닙니다.

2017년 청소년건강행태온라인조사의 응답을 분석했습니다.

평소 아침을 먹는 횟수와 학생이 보고한 학업성취도를 비교했습니다.

아침을 먹도록 조건을 나누거나 먹기 전후의 성적 향상을 확인한 연구는 아닙니다.

#### 이 자료로 말할 수 있는 것

조사에서 아침을 자주 먹는다고 답한 학생은 학업성취도도 높게 보고했습니다. 아침을 새로 먹기 시작했을 때 성적이 오르는지는 이 비교만으로 확정할 수 없습니다.

이 비교만으로 아침을 챙겨 먹게 하면 그 학생의 성적이 올라간다고 말할 수 없습니다.

-   [실제 기사](https://www.edaily.co.kr/news/read?mediaCodeNo=257&newsId=02578086622420696)
-   [원논문](https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002553380)
-   [DOI](https://doi.org/10.21215/kjfp.2019.9.1.71)

#### 조금 더 읽어 보기

학생에게 평소 아침을 얼마나 먹는지, 성적은 어느 정도인지 물었습니다. 연구자가 아침을 먹는 조건과 먹지 않는 조건을 나눈 것은 아닙니다.

규칙적인 생활이나 이전 성적은 어땠을까요? ‘다른 조건도 고려했다’고 쓰여 있다면 무엇을 측정했고 어떻게 비교했는지도 확인해야 합니다.

-   [실제 기사](https://www.edaily.co.kr/news/read?mediaCodeNo=257&newsId=02578086622420696)
-   [원논문](https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002553380)
-   [DOI](https://doi.org/10.21215/kjfp.2019.9.1.71)

#### 자료를 읽을 때 기억할 점

기사와 영문 초록의 표본 수 표기가 달라 정확한 인원은 카드에서 생략했다. 전체 조사 인원과 분석 인원의 차이인지 확정하지 않는다. 초록과 기사 방법 설명을 확인했으며 원논문 결론에도 생활 권고가 있다. 기자만의 문제로 몰지 않는다. 국문 논문 제목은 ‘아침 식사와 학업 성취도의 상관관계: 2017년 청소년건강행태온라인조사 결과’다.

#### 기사·연구자료

- [기사 · 아침밥](https://www.edaily.co.kr/news/read?mediaCodeNo=257&newsId=02578086622420696) — 아침 꼭 챙겨 먹는 학생이 성적도 좋아진다 · 이데일리
- [논문 초록 · 아침밥](https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002553380) — Relationship between the Breakfast and Student’s Academic Achievement: Korea Youth Risk Behavior Web-based Survey, 2017 · KCI
- [DOI · 아침밥](https://doi.org/10.21215/kjfp.2019.9.1.71) — Relationship between the Breakfast and Student’s Academic Achievement: Korea Youth Risk Behavior Web-based Survey, 2017 · DOI 10.21215/kjfp.2019.9.1.71 · DOI · 출판사 연결

#### 원본 화면의 보조 문구

연구자가 실제로 한 일

자료 모두 보기

이데일리 · 2019-03-06

14 / 35

발표 · 2/8

발표 · 2/8 · 14 / 35

## 15\. 그 ‘때문에’는 어디서 나온 말이죠?

기사에 적힌 말과 내가 덧붙인 말을 나누어 봅시다.

연구 방법을 본 뒤에는 어떻게 말하겠어요?

[읽으며 활동하기](/decks/correlation-vs-causation-2026-12-01/v1.1.0/index.html?viewMode=read#because)

#### 아침 꼭 챙겨 먹는 학생이 성적도 좋아진다

##### 처음에 고른 답

아직 고른 답이 없습니다. 지금 판단부터 적어도 됩니다.

#### 연구 방법을 본 뒤에는 어떻게 말하겠어요?

-   처음 판단을 유지한다
-   문장을 고친다
-   더 확인할 때까지 보류한다

어떤 비교를 보고 그렇게 생각했나요?

연구자가 실제로 한 일과 아직 확인하지 못한 일을 구분해 써보세요.

지금 다시 보낸다면 쓸 문장

처음 문장을 유지해도 됩니다. 그 판단을 뒷받침하는 연구 방법을 떠올려 보세요.

_발표 화면의 버튼: 지금 생각 남기기_

답을 바꿨다고 더 잘한 것은 아닙니다. 무엇을 근거로 판단했는지 설명해 주세요.

#### 조금 더 읽어 보기

기사 제목이 연구 결과보다 강하게 말할 수도 있습니다. 논문의 결론에 방법으로 확인하지 못한 말이 들어갈 수도 있죠. 독자가 신중한 문장을 더 단정적으로 받아들이는 경우도 있습니다.

누가 잘못했는지 먼저 정하지 말고 어느 단계에서 말이 강해졌는지 확인해 봅시다.

-   [실제 기사](https://www.edaily.co.kr/news/read?mediaCodeNo=257&newsId=02578086622420696)
-   [원논문](https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002553380)
-   [DOI](https://doi.org/10.21215/kjfp.2019.9.1.71)

#### 자료를 읽을 때 기억할 점

기사와 영문 초록의 표본 수 표기가 달라 정확한 인원은 카드에서 생략했다. 전체 조사 인원과 분석 인원의 차이인지 확정하지 않는다. 초록과 기사 방법 설명을 확인했으며 원논문 결론에도 생활 권고가 있다. 기자만의 문제로 몰지 않는다. 국문 논문 제목은 ‘아침 식사와 학업 성취도의 상관관계: 2017년 청소년건강행태온라인조사 결과’다.

#### 기사·연구자료

- [기사 · 아침밥](https://www.edaily.co.kr/news/read?mediaCodeNo=257&newsId=02578086622420696) — 아침 꼭 챙겨 먹는 학생이 성적도 좋아진다 · 이데일리
- [논문 초록 · 아침밥](https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002553380) — Relationship between the Breakfast and Student’s Academic Achievement: Korea Youth Risk Behavior Web-based Survey, 2017 · KCI
- [DOI · 아침밥](https://doi.org/10.21215/kjfp.2019.9.1.71) — Relationship between the Breakfast and Student’s Academic Achievement: Korea Youth Risk Behavior Web-based Survey, 2017 · DOI 10.21215/kjfp.2019.9.1.71 · DOI · 출판사 연결

#### 원본 화면의 보조 문구

자료 모두 보기

이데일리 · 2019-03-06

15 / 35

발표 · 3/8

발표 · 3/8 · 15 / 35

## 16\. 제로 음료, 실제로 먹여 봤대요?

‘뇌 노화 1.6년’이라는 말을 보고 벌써 그만 마시라고 하려던 건 아니에요?

> “제로 제품 속 인공 감미료, 뇌 노화 1.6년 앞당긴다”

#### 연구자가 한 일 보기

#### 연구자가 실제로 한 일

1.  브라질 성인 12,772명에게 평소 먹는 음식을 물었습니다.
2.  약 8년에 걸친 인지검사 결과와 감미료 섭취량을 비교했습니다.
3.  연구자가 감미료를 먹을 사람과 먹지 않을 사람을 나눈 것은 아닙니다.

#### 이 자료로 말할 수 있는 것

이 연구에서는 감미료 섭취량과 이후 인지검사 변화 사이에 관련성이 관찰됐습니다. 어떤 음료 한 제품을 끊었을 때 생기는 변화까지 확인한 결과는 아닙니다.

#### 이 자료만으로는 말하기 어려운 것

이 자료만으로는 우리 가족이 특정 제로 음료를 끊으면 인지저하를 그만큼 막을 수 있다고 말할 수 없습니다.

#### 다른 설명과 남는 질문

원래의 건강 상태가 감미료를 고르는 습관과 이후 인지검사 결과에 함께 연결됐을 수 있지 않을까요?

감미료 섭취량과 함께 달랐던 다른 식생활이나 건강행동은 충분히 살폈을까요?

제목을 읽고 제로 음료를 끊으라고 말하고 싶어질 수 있습니다. 연구자는 평소 여러 식품에서 섭취한 감미료 양을 조사하고 인지검사 결과를 오래 지켜봤습니다. 특정 음료를 먹였다가 끊어 본 연구는 아닙니다. 제목의 ‘1.6년’도 뇌 사진으로 노화 정도를 직접 잰 값이 아니라 인지검사 변화와 연결해 나이 차이로 환산한 표현입니다. 내 가족에게 권하려던 행동까지 이 자료가 뒷받침하는지 확인해 봅시다.

-   [실제 기사](https://science.ytn.co.kr/program/view.php?key=202509051109262147&mcd=0082)
-   [원논문](https://pubmed.ncbi.nlm.nih.gov/40902134/?format=pubmed)
-   [DOI](https://doi.org/10.1212/WNL.0000000000214023)

#### 조금 더 읽어 보기

연구자가 먹는 조건을 바꿨는지, 평소 먹던 양을 물었는지 봅시다. 그다음에는 다른 이유로 차이가 생겼을 가능성을 어떻게 살폈는지 확인해야 합니다.

직접 먹여 보는 것만이 원인을 연구하는 방법은 아닙니다. 어떤 사람끼리 왜 비교했는지 설명할 수 있어야 합니다.

-   [실제 기사](https://science.ytn.co.kr/program/view.php?key=202509051109262147&mcd=0082)
-   [원논문](https://pubmed.ncbi.nlm.nih.gov/40902134/?format=pubmed)
-   [DOI](https://doi.org/10.1212/WNL.0000000000214023)

#### 자료를 읽을 때 기억할 점

논문과 학회 설명에 2025년·2026년 정정 이력이 있다. 당시 기사의 62%와 현재 학회 설명의 63%를 섞지 않으며 수업 설명에서는 두 비율을 쓰지 않는다. 정정 원인은 전문 전체를 확인하지 못했으므로 추측하지 않는다. 모든 연령에 같은 관련성이 나온 것으로 설명하지 않는다. 학회 설명: https://www.aan.com/PressRoom/Home/PressRelease/5281

#### 기사·연구자료

- [기사 · 제로 제품](https://science.ytn.co.kr/program/view.php?key=202509051109262147&mcd=0082) — “제로 제품 속 인공 감미료, 뇌 노화 1.6년 앞당긴다” · YTN 사이언스
- [논문 초록 · 제로 제품](https://pubmed.ncbi.nlm.nih.gov/40902134/?format=pubmed) — Association Between Consumption of Low- and No-Calorie Artificial Sweeteners and Cognitive Decline: An 8-Year Prospective Study · PubMed
- [DOI · 제로 제품](https://doi.org/10.1212/WNL.0000000000214023) — Association Between Consumption of Low- and No-Calorie Artificial Sweeteners and Cognitive Decline: An 8-Year Prospective Study · DOI 10.1212/WNL.0000000000214023 · DOI · 출판사 연결
- [학회 설명 · 제로 제품](https://www.aan.com/PressRoom/Home/PressRelease/5281) — 감미료 섭취와 인지 변화 연구에 대한 미국신경학회의 공식 설명 · American Academy of Neurology

#### 원본 화면의 보조 문구

자료 모두 보기

YTN 사이언스 · 2025-09-05

16 / 35

발표 · 4/8

발표 · 4/8 · 16 / 35

## 17\. 먹던 양을 조사하고 오래 지켜봤습니다

평소 먹던 음식에 대한 응답과 여러 차례의 인지검사 결과를 비교했습니다.

![평소 먹는 음식을 물어 감미료 섭취량을 조사했습니다. 약 8년 동안 인지검사를 반복해 먹던 양과 검사 결과의 변화가 어떻게 연결되는지 살폈습니다. 특정 제로 음료를 먹이거나 끊게 한 실험은 아닙니다.](https://pub-acf6ad93f2ec4a5e8fa12e94d0c9b151.r2.dev/1796036583226-01bfe65f-cc94-4551-a967-345b9cd8f21b.png)

평소 먹는 음식을 물어 감미료 섭취량을 조사했습니다. 약 8년 동안 인지검사를 반복해 먹던 양과 검사 결과의 변화가 어떻게 연결되는지 살폈습니다. 특정 제로 음료를 먹이거나 끊게 한 실험은 아닙니다.

**그림에 적힌 말**

- 평소 감미료 섭취량 식사 설문
- 인지검사 반복 약 8년 추적
- 섭취량에 따른 인지 변화 비교

여러 해 지켜본 연구입니다. 섭취량을 연구자가 배정하지는 않았습니다.

브라질 성인 12,772명에게 평소 먹는 음식을 물었습니다.

약 8년에 걸친 인지검사 결과와 감미료 섭취량을 비교했습니다.

연구자가 감미료를 먹을 사람과 먹지 않을 사람을 나눈 것은 아닙니다.

#### 이 자료로 말할 수 있는 것

이 연구에서는 감미료 섭취량과 이후 인지검사 변화 사이에 관련성이 관찰됐습니다. 어떤 음료 한 제품을 끊었을 때 생기는 변화까지 확인한 결과는 아닙니다.

이 자료만으로는 우리 가족이 특정 제로 음료를 끊으면 인지저하를 그만큼 막을 수 있다고 말할 수 없습니다.

-   [실제 기사](https://science.ytn.co.kr/program/view.php?key=202509051109262147&mcd=0082)
-   [원논문](https://pubmed.ncbi.nlm.nih.gov/40902134/?format=pubmed)
-   [DOI](https://doi.org/10.1212/WNL.0000000000214023)

#### 조금 더 읽어 보기

오래 지켜봤다는 것은 한 번만 조사한 것보다 더 많은 정보를 줍니다. 그래도 감미료를 먹는 사람과 덜 먹는 사람이 처음부터 어떻게 달랐는지는 살펴야 합니다.

이 연구에서는 섭취를 배정하지 않았습니다. 이후에 차이가 나타났다는 사실과 그 차이를 감미료가 일으켰다는 주장은 구분해야 합니다.

-   [실제 기사](https://science.ytn.co.kr/program/view.php?key=202509051109262147&mcd=0082)
-   [원논문](https://pubmed.ncbi.nlm.nih.gov/40902134/?format=pubmed)
-   [DOI](https://doi.org/10.1212/WNL.0000000000214023)

#### 자료를 읽을 때 기억할 점

논문과 학회 설명에 2025년·2026년 정정 이력이 있다. 당시 기사의 62%와 현재 학회 설명의 63%를 섞지 않으며 수업 설명에서는 두 비율을 쓰지 않는다. 정정 원인은 전문 전체를 확인하지 못했으므로 추측하지 않는다. 모든 연령에 같은 관련성이 나온 것으로 설명하지 않는다. 학회 설명: https://www.aan.com/PressRoom/Home/PressRelease/5281

#### 기사·연구자료

- [기사 · 제로 제품](https://science.ytn.co.kr/program/view.php?key=202509051109262147&mcd=0082) — “제로 제품 속 인공 감미료, 뇌 노화 1.6년 앞당긴다” · YTN 사이언스
- [논문 초록 · 제로 제품](https://pubmed.ncbi.nlm.nih.gov/40902134/?format=pubmed) — Association Between Consumption of Low- and No-Calorie Artificial Sweeteners and Cognitive Decline: An 8-Year Prospective Study · PubMed
- [DOI · 제로 제품](https://doi.org/10.1212/WNL.0000000000214023) — Association Between Consumption of Low- and No-Calorie Artificial Sweeteners and Cognitive Decline: An 8-Year Prospective Study · DOI 10.1212/WNL.0000000000214023 · DOI · 출판사 연결
- [학회 설명 · 제로 제품](https://www.aan.com/PressRoom/Home/PressRelease/5281) — 감미료 섭취와 인지 변화 연구에 대한 미국신경학회의 공식 설명 · American Academy of Neurology

#### 원본 화면의 보조 문구

연구자가 실제로 한 일

자료 모두 보기

YTN 사이언스 · 2025-09-05

17 / 35

발표 · 5/8

발표 · 5/8 · 17 / 35

## 18\. 우리 집 그 음료를 연구한 건가요?

연구에서 측정한 것과 내가 바꾸라고 하는 행동이 같은지 봅시다.

01

#### 여러 식품에서 먹은 감미료

02

#### 특정 제로 음료 한 제품

01

#### 관찰된 인지검사 변화

02

#### 내 가족이 음료를 끊었을 때의 변화

여러 식품에서 먹은 양과 인지검사 변화를 조사했습니다. 우리 가족이 특정 음료를 끊었을 때의 변화까지 확인한 것은 아닙니다.

#### 조금 더 읽어 보기

연구는 여러 식품에서 섭취한 감미료를 살폈습니다. 특정 제로 음료 한 제품을 끊게 한 연구는 아니에요.

인지검사 변화를 나이 차이로 환산한 표현입니다. 뇌가 그만큼 늙었다고 사진으로 직접 잰 값은 아니에요. 숫자가 무엇을 가리키는지 함께 읽어야 합니다.

#### 기사·연구자료

- [기사 · 제로 제품](https://science.ytn.co.kr/program/view.php?key=202509051109262147&mcd=0082) — “제로 제품 속 인공 감미료, 뇌 노화 1.6년 앞당긴다” · YTN 사이언스
- [논문 초록 · 제로 제품](https://pubmed.ncbi.nlm.nih.gov/40902134/?format=pubmed) — Association Between Consumption of Low- and No-Calorie Artificial Sweeteners and Cognitive Decline: An 8-Year Prospective Study · PubMed
- [DOI · 제로 제품](https://doi.org/10.1212/WNL.0000000000214023) — Association Between Consumption of Low- and No-Calorie Artificial Sweeteners and Cognitive Decline: An 8-Year Prospective Study · DOI 10.1212/WNL.0000000000214023 · DOI · 출판사 연결
- [학회 설명 · 제로 제품](https://www.aan.com/PressRoom/Home/PressRelease/5281) — 감미료 섭취와 인지 변화 연구에 대한 미국신경학회의 공식 설명 · American Academy of Neurology

#### 원본 화면의 보조 문구

연구자가 실제로 한 일

자료 모두 보기

18 / 35

발표 · 6/8

발표 · 6/8 · 18 / 35

## 19\. 폰을 줬더니 말이 늦어졌대요?

아이들 얘기가 나오면 아까보다 더 빨리 믿게 되지는 않습니까?

> 두돌 전에 스마트폰 주면 언어발달 늦어진다

#### 연구자가 한 일 보기

#### 연구자가 실제로 한 일

1.  언어발달 지연으로 병원에 온 아동 40명과 다른 질환으로 온 아동 66명을 비교했습니다.
2.  보호자 설문으로 미디어를 언제부터 얼마나 접했는지 물었습니다.
3.  아이에게 미디어를 보여줄 조건을 연구자가 나누지는 않았습니다.

#### 이 자료로 말할 수 있는 것

병원에 온 두 집단을 비교했을 때 언어발달 지연 집단은 미디어 노출 양상이 달랐습니다. 미디어를 일찍 접하는 것 자체가 언어발달 지연을 일으켰는지는 더 확인해야 합니다.

#### 이 자료만으로는 말하기 어려운 것

이 연구만으로 스마트폰을 두 돌 전에 주면 아이의 언어발달이 늦어진다고 확정할 수 없습니다.

#### 다른 설명과 남는 질문

원래 있던 발달상의 어려움 때문에 미디어를 더 보여주게 됐을 가능성은 없을까요?

돌봄 여건이나 병원을 찾게 된 사정이 두 집단에서 달랐을 수 있지 않을까요?

제목의 ‘주면 늦어진다’를 읽으면 아이에게 폰을 주기 전과 준 뒤를 비교한 장면이 떠오릅니다. 실제로는 언어발달 상태가 다른 내원 아동을 찾아 보호자에게 미디어 이용을 물었습니다. 아이의 기존 어려움이나 돌봄 사정도 살펴야겠죠. 연구에서 조사한 미디어는 스마트폰 하나만을 뜻하지도 않습니다. 제목에 있는 ‘스마트폰’과 논문에서 잰 대상이 같은지까지 확인해야 우리가 어디까지 말할 수 있는지 알 수 있습니다.

-   [실제 기사](https://health.chosun.com/site/data/html_dir/2019/04/03/2019040302328.html)
-   [원논문](https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002211712)
-   [DOI](https://doi.org/10.26815/jkcns.2017.25.1.34)

#### 조금 더 읽어 보기

내 아이에게 해가 될 수 있다는 제목을 보면 조심하고 싶은 마음이 들 수 있습니다. 그렇더라도 연구방법을 확인하는 순서는 같습니다.

아이에게 해가 된다고 말하기 전에 누구를 어떻게 비교한 연구인지 봅시다.

-   [실제 기사](https://health.chosun.com/site/data/html_dir/2019/04/03/2019040302328.html)
-   [원논문](https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002211712)
-   [DOI](https://doi.org/10.26815/jkcns.2017.25.1.34)

#### 자료를 읽을 때 기억할 점

원논문 PDF 전체 열람이 차단돼 학회 등록 초록과 기사 방법 설명에 근거했다. 기사 본문은 대상과 ‘지연될 수 있다’는 표현도 제시한다. 논문 제목에 ‘영향’이 있다고 연구설계가 실험으로 바뀌는 것은 아니다. 국문 제목은 ‘미디어 노출이 언어발달에 미치는 영향’이다. 대안 설명은 이번 연구에서 확인된 원인이 아니다.

#### 기사·연구자료

- [기사 · 아이의 미디어 이용](https://health.chosun.com/site/data/html_dir/2019/04/03/2019040302328.html) — 두돌 전에 스마트폰 주면 언어발달 늦어진다 · 헬스조선
- [논문 초록 · 아이의 미디어 이용](https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002211712) — Effect of Media Exposure to Language Development · KCI
- [DOI · 아이의 미디어 이용](https://doi.org/10.26815/jkcns.2017.25.1.34) — Effect of Media Exposure to Language Development · DOI 10.26815/jkcns.2017.25.1.34 · DOI · 출판사 연결

#### 원본 화면의 보조 문구

자료 모두 보기

헬스조선 · 2019-04-03

19 / 35

발표 · 7/8

발표 · 7/8 · 19 / 35

## 20\. 언어발달 상태가 다른 아이들의 생활을 물었습니다

병원에 온 두 집단을 비교했습니다. 미디어를 볼 조건을 연구자가 정하지는 않았습니다.

![언어발달 지연으로 병원에 온 아동 40명과 다른 질환으로 온 아동 66명을 비교했습니다. 보호자에게 미디어 사용을 물었으며 스마트폰만 조사한 것은 아닙니다.](https://pub-acf6ad93f2ec4a5e8fa12e94d0c9b151.r2.dev/1796036556577-3a44f230-bd11-42ae-b5a5-49c281eb6250.png)

언어발달 지연으로 병원에 온 아동 40명과 다른 질환으로 온 아동 66명을 비교했습니다. 보호자에게 미디어 사용을 물었으며 스마트폰만 조사한 것은 아닙니다.

**그림에 적힌 말**

- 언어발달 지연 내원 아동 40명
- 보호자에게 미디어 사용 설문
- 다른 질환 내원 아동 66명
- 두 집단의 사용 양상 비교

언어발달 지연으로 병원에 온 아이와 다른 질환으로 온 아이를 비교했습니다.

언어발달 지연으로 병원에 온 아동 40명과 다른 질환으로 온 아동 66명을 비교했습니다.

보호자 설문으로 미디어를 언제부터 얼마나 접했는지 물었습니다.

아이에게 미디어를 보여줄 조건을 연구자가 나누지는 않았습니다.

#### 이 자료로 말할 수 있는 것

병원에 온 두 집단을 비교했을 때 언어발달 지연 집단은 미디어 노출 양상이 달랐습니다. 미디어를 일찍 접하는 것 자체가 언어발달 지연을 일으켰는지는 더 확인해야 합니다.

이 연구만으로 스마트폰을 두 돌 전에 주면 아이의 언어발달이 늦어진다고 확정할 수 없습니다.

-   [실제 기사](https://health.chosun.com/site/data/html_dir/2019/04/03/2019040302328.html)
-   [원논문](https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002211712)
-   [DOI](https://doi.org/10.26815/jkcns.2017.25.1.34)

#### 조금 더 읽어 보기

언어발달 지연으로 병원에 온 아이와 다른 질환으로 온 아이의 미디어 노출을 보호자에게 물었습니다.

기존 발달 특성이나 돌봄 여건은 어땠을까요? 이런 차이가 결과에 함께 연결됐을 가능성을 확인해 보자는 겁니다. 그중 하나가 실제 원인이라고 밝혀졌다는 뜻은 아닙니다.

-   [실제 기사](https://health.chosun.com/site/data/html_dir/2019/04/03/2019040302328.html)
-   [원논문](https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002211712)
-   [DOI](https://doi.org/10.26815/jkcns.2017.25.1.34)

#### 자료를 읽을 때 기억할 점

원논문 PDF 전체 열람이 차단돼 학회 등록 초록과 기사 방법 설명에 근거했다. 기사 본문은 대상과 ‘지연될 수 있다’는 표현도 제시한다. 논문 제목에 ‘영향’이 있다고 연구설계가 실험으로 바뀌는 것은 아니다. 국문 제목은 ‘미디어 노출이 언어발달에 미치는 영향’이다. 대안 설명은 이번 연구에서 확인된 원인이 아니다.

#### 기사·연구자료

- [기사 · 아이의 미디어 이용](https://health.chosun.com/site/data/html_dir/2019/04/03/2019040302328.html) — 두돌 전에 스마트폰 주면 언어발달 늦어진다 · 헬스조선
- [논문 초록 · 아이의 미디어 이용](https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002211712) — Effect of Media Exposure to Language Development · KCI
- [DOI · 아이의 미디어 이용](https://doi.org/10.26815/jkcns.2017.25.1.34) — Effect of Media Exposure to Language Development · DOI 10.26815/jkcns.2017.25.1.34 · DOI · 출판사 연결

#### 원본 화면의 보조 문구

연구자가 실제로 한 일

자료 모두 보기

헬스조선 · 2019-04-03

20 / 35

발표 · 8/8

발표 · 8/8 · 20 / 35

## 21\. 내 아이 얘기에서도 아까 그 기준을 썼습니까?

처음 고른 답을 다시 봅시다. 바꾸어도 좋고, 이유가 있다면 그대로여도 좋습니다.

답을 바꿨다고 더 잘한 것은 아닙니다. 무엇을 근거로 판단했는지 설명해 주세요.

[읽으며 활동하기](/decks/correlation-vs-causation-2026-12-01/v1.1.0/index.html?viewMode=read#revisit)

#### 처음에 쓰려던 말

아직 남긴 문장이 없습니다. 지금 생각을 적어도 됩니다.

#### “제로 제품 속 인공 감미료, 뇌 노화 1.6년 앞당긴다”

#### “제로 제품 속 인공 감미료, 뇌 노화 1.6년 앞당긴다”

##### 처음에 고른 답

아직 고른 답이 없습니다. 지금 판단부터 적어도 됩니다.

#### 연구 방법을 본 뒤에는 어떻게 말하겠어요?

-   처음 판단을 유지한다
-   문장을 고친다
-   더 확인할 때까지 보류한다

어떤 비교를 보고 그렇게 생각했나요?

연구자가 실제로 한 일과 아직 확인하지 못한 일을 구분해 써보세요.

지금 다시 보낸다면 쓸 문장

처음 문장을 유지해도 됩니다. 그 판단을 뒷받침하는 연구 방법을 떠올려 보세요.

_발표 화면의 버튼: 지금 생각 남기기_

#### 아침 꼭 챙겨 먹는 학생이 성적도 좋아진다

#### 아침 꼭 챙겨 먹는 학생이 성적도 좋아진다

##### 처음에 고른 답

아직 고른 답이 없습니다. 지금 판단부터 적어도 됩니다.

#### 연구 방법을 본 뒤에는 어떻게 말하겠어요?

-   처음 판단을 유지한다
-   문장을 고친다
-   더 확인할 때까지 보류한다

어떤 비교를 보고 그렇게 생각했나요?

연구자가 실제로 한 일과 아직 확인하지 못한 일을 구분해 써보세요.

지금 다시 보낸다면 쓸 문장

처음 문장을 유지해도 됩니다. 그 판단을 뒷받침하는 연구 방법을 떠올려 보세요.

_발표 화면의 버튼: 지금 생각 남기기_

#### 두돌 전에 스마트폰 주면 언어발달 늦어진다

#### 두돌 전에 스마트폰 주면 언어발달 늦어진다

##### 처음에 고른 답

아직 고른 답이 없습니다. 지금 판단부터 적어도 됩니다.

#### 연구 방법을 본 뒤에는 어떻게 말하겠어요?

-   처음 판단을 유지한다
-   문장을 고친다
-   더 확인할 때까지 보류한다

어떤 비교를 보고 그렇게 생각했나요?

연구자가 실제로 한 일과 아직 확인하지 못한 일을 구분해 써보세요.

지금 다시 보낸다면 쓸 문장

처음 문장을 유지해도 됩니다. 그 판단을 뒷받침하는 연구 방법을 떠올려 보세요.

_발표 화면의 버튼: 지금 생각 남기기_

#### “모닝커피, 심장 보호 탁월…심혈관 질환 사망 위험 31% 낮춰”

#### 연구자가 한 일 보기

#### 연구자가 실제로 한 일

1.  미국 성인 40,725명의 커피 섭취 시각과 이후 사망 자료를 연결했습니다.
2.  기사 수치의 핵심 비교는 아침형 커피 섭취자와 커피를 마시지 않는 사람입니다.
3.  같은 사람에게 커피 마시는 시간을 바꾸게 한 실험은 아닙니다.

#### 이 자료로 말할 수 있는 것

이 관찰자료에서는 아침형 커피 섭취자가 비섭취자보다 심혈관질환 사망 위험이 낮았습니다. 커피를 마시는 시간을 바꿨을 때도 같은 효과가 생기는지는 따로 확인해야 합니다.

#### 이 자료만으로는 말하기 어려운 것

이 연구만으로 오후에 마시던 커피를 아침으로 옮기면 개인의 심혈관질환 사망 위험이 31% 줄어든다고 말할 수 없습니다.

#### 다른 설명과 남는 질문

교대근무나 기상시간이 커피를 마시는 시간과 건강에 함께 연결됐을 수 있지 않을까요?

원래의 건강 상태 때문에 커피를 줄이거나 끊은 사람이 있었을까요?

이 기사를 보고 오후 커피를 오전으로 옮겨야겠다고 생각했다면 비교 대상을 먼저 보세요. 기사 수치가 가리키는 핵심 비교는 아침형 커피 섭취자와 비섭취자입니다. 같은 사람이 커피 시간만 바꾼 결과가 아니죠. 원래 건강이나 생활시간이 다른 사람을 비교했다면 그 차이도 살펴야 합니다. 기사 본문에도 섭취 시간을 바꾸는 임상시험이 필요하다는 설명이 있습니다. 제목을 읽고 세운 행동 계획을 본문과 나란히 놓아봅시다.

-   [실제 기사](https://www.yna.co.kr/view/AKR20250107058500017)
-   [원논문](https://pmc.ncbi.nlm.nih.gov/articles/PMC11843000/)
-   [DOI](https://doi.org/10.1093/eurheartj/ehae871)

#### “모닝커피, 심장 보호 탁월…심혈관 질환 사망 위험 31% 낮춰”

##### 처음에 고른 답

아직 고른 답이 없습니다. 지금 판단부터 적어도 됩니다.

#### 연구 방법을 본 뒤에는 어떻게 말하겠어요?

-   처음 판단을 유지한다
-   문장을 고친다
-   더 확인할 때까지 보류한다

어떤 비교를 보고 그렇게 생각했나요?

연구자가 실제로 한 일과 아직 확인하지 못한 일을 구분해 써보세요.

지금 다시 보낸다면 쓸 문장

처음 문장을 유지해도 됩니다. 그 판단을 뒷받침하는 연구 방법을 떠올려 보세요.

_발표 화면의 버튼: 지금 생각 남기기_

#### “주5회, 다크초콜릿 먹어라”...'이 병' 위험 뚝 떨어진다고?

#### 연구자가 한 일 보기

#### 연구자가 실제로 한 일

1.  미국 보건의료 종사자 등이 포함된 세 코호트의 자료를 분석했습니다.
2.  평소 초콜릿 섭취와 이후 제2형 당뇨병 발생을 연결했습니다.
3.  연구자가 다크초콜릿을 주 5회 먹도록 나눈 연구는 아닙니다.

#### 이 자료로 말할 수 있는 것

관찰자료에서 다크초콜릿 섭취가 많은 사람은 제2형 당뇨병 발생 위험이 낮았습니다. 새로 다크초콜릿을 먹기 시작했을 때 예방효과가 있는지는 이 연구만으로 확정할 수 없습니다.

#### 이 자료만으로는 말하기 어려운 것

이 연구만으로 당뇨병을 예방하려면 다크초콜릿을 주 5회 먹으라고 권할 수 없습니다.

#### 다른 설명과 남는 질문

다크초콜릿을 고르는 사람은 다른 식생활이나 건강행동도 달랐을 수 있지 않을까요?

조사에 참여한 사람의 직업과 생활 여건을 다른 집단에도 그대로 적용할 수 있을까요?

좋아하는 음식이 몸에도 좋다는 제목은 반갑습니다. 그래서 다른 기사보다 빨리 믿을 수도 있겠죠. 연구자는 다크초콜릿을 먹던 사람을 지켜봤고, 새로 주 5회 먹도록 정해 주지는 않았습니다. 초콜릿을 고르는 사람의 다른 생활도 비교해야 합니다. 그렇다고 초콜릿이 해롭다는 결론이 나오는 것은 아닙니다. 나쁜 소식을 봤을 때와 좋은 소식을 봤을 때 ‘어떻게 알아냈대?’라는 질문을 똑같이 했는지 돌아봅시다.

-   [실제 기사](https://kormedi.com/1742392/)
-   [원논문](https://pubmed.ncbi.nlm.nih.gov/39631943/?format=pubmed)
-   [DOI](https://doi.org/10.1136/bmj-2023-078386)

#### “주5회, 다크초콜릿 먹어라”...'이 병' 위험 뚝 떨어진다고?

##### 처음에 고른 답

아직 고른 답이 없습니다. 지금 판단부터 적어도 됩니다.

#### 연구 방법을 본 뒤에는 어떻게 말하겠어요?

-   처음 판단을 유지한다
-   문장을 고친다
-   더 확인할 때까지 보류한다

어떤 비교를 보고 그렇게 생각했나요?

연구자가 실제로 한 일과 아직 확인하지 못한 일을 구분해 써보세요.

지금 다시 보낸다면 쓸 문장

처음 문장을 유지해도 됩니다. 그 판단을 뒷받침하는 연구 방법을 떠올려 보세요.

_발표 화면의 버튼: 지금 생각 남기기_

#### 치매 예방엔 “나 혼자 산다”가 답?…이혼하자 발병 위험 ‘뚝’ 이유는

#### 연구자가 한 일 보기

#### 연구자가 실제로 한 일

1.  미국 알츠하이머병 연구센터 자료의 고령자 24,107명을 혼인 상태에 따라 비교했습니다.
2.  최대 18년 동안 치매 진단을 추적했습니다.
3.  연구자가 혼인 상태를 나누거나 이혼 전후의 예방효과를 시험한 것은 아닙니다.

#### 이 자료로 말할 수 있는 것

이 연구에 참여한 고령자에게서는 혼인 상태에 따라 치매 진단 위험에 차이가 있었습니다. 이혼이라는 행동이 치매를 예방한다는 결과로 읽을 수는 없습니다.

#### 이 자료만으로는 말하기 어려운 것

이 자료만으로 치매를 예방하려면 이혼하거나 혼자 살아야 한다고 말할 수 없습니다.

#### 다른 설명과 남는 질문

배우자가 증상을 알아채고 진료를 돕는 차이가 치매 진단 시점에 영향을 주었을 수 있지 않을까요?

연구에 자원하거나 의뢰된 사람이 모든 고령자를 잘 대표하는지 살펴야 하지 않을까요?

혼인 상태가 다른 집단에서 치매 진단 위험이 달랐습니다. 그렇다고 이혼이라는 행동이 같은 사람의 위험을 낮췄다는 뜻은 아닙니다. 배우자가 변화를 먼저 알아채거나 병원에 가도록 도왔다면 진단 시점도 달라질 수 있겠죠. 연구에 누가 들어왔는지도 살펴야 합니다. 이런 설명은 확인할 가능성이지 우리가 찾아낸 정답이 아닙니다. 다른 건강 기사에서 쉽게 받아들인 행동 권고를 이 사례에도 그대로 적용할 수 있는지 생각해 봅시다.

-   [실제 기사](https://m.seoul.co.kr/news/life/health-news/2025/04/06/20250406500104)
-   [원논문](https://pmc.ncbi.nlm.nih.gov/articles/PMC11923573/)
-   [DOI](https://doi.org/10.1002/alz.70072)

#### 치매 예방엔 “나 혼자 산다”가 답?…이혼하자 발병 위험 ‘뚝’ 이유는

##### 처음에 고른 답

아직 고른 답이 없습니다. 지금 판단부터 적어도 됩니다.

#### 연구 방법을 본 뒤에는 어떻게 말하겠어요?

-   처음 판단을 유지한다
-   문장을 고친다
-   더 확인할 때까지 보류한다

어떤 비교를 보고 그렇게 생각했나요?

연구자가 실제로 한 일과 아직 확인하지 못한 일을 구분해 써보세요.

지금 다시 보낸다면 쓸 문장

처음 문장을 유지해도 됩니다. 그 판단을 뒷받침하는 연구 방법을 떠올려 보세요.

_발표 화면의 버튼: 지금 생각 남기기_

답을 바꿨다고 더 잘한 것은 아닙니다. 무엇을 근거로 판단했는지 설명해 주세요.

#### 조금 더 읽어 보기

판단을 바꿨다는 이유로 더 잘한 것은 아닙니다. 처음부터 신중했다면 왜 그랬는지 말하면 됩니다.

방법을 읽고 무엇을 새로 알았는지, 그래서 어떤 말을 고칠지 생각해 보세요.

#### 다시 볼 기사·논문

화면에는 두 사례를 먼저 보여드립니다. 전체 목록에서 처음 고른 기사를 찾을 수 있습니다.

- [기사 · 제로 제품](https://science.ytn.co.kr/program/view.php?key=202509051109262147&mcd=0082) — “제로 제품 속 인공 감미료, 뇌 노화 1.6년 앞당긴다” · YTN 사이언스
- [논문 초록 · 제로 제품](https://pubmed.ncbi.nlm.nih.gov/40902134/?format=pubmed) — Association Between Consumption of Low- and No-Calorie Artificial Sweeteners and Cognitive Decline: An 8-Year Prospective Study · PubMed
- [DOI · 제로 제품](https://doi.org/10.1212/WNL.0000000000214023) — Association Between Consumption of Low- and No-Calorie Artificial Sweeteners and Cognitive Decline: An 8-Year Prospective Study · DOI 10.1212/WNL.0000000000214023 · DOI · 출판사 연결
- [학회 설명 · 제로 제품](https://www.aan.com/PressRoom/Home/PressRelease/5281) — 감미료 섭취와 인지 변화 연구에 대한 미국신경학회의 공식 설명 · American Academy of Neurology
- [기사 · 아침밥](https://www.edaily.co.kr/news/read?mediaCodeNo=257&newsId=02578086622420696) — 아침 꼭 챙겨 먹는 학생이 성적도 좋아진다 · 이데일리
- [논문 초록 · 아침밥](https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002553380) — Relationship between the Breakfast and Student’s Academic Achievement: Korea Youth Risk Behavior Web-based Survey, 2017 · KCI
- [DOI · 아침밥](https://doi.org/10.21215/kjfp.2019.9.1.71) — Relationship between the Breakfast and Student’s Academic Achievement: Korea Youth Risk Behavior Web-based Survey, 2017 · DOI 10.21215/kjfp.2019.9.1.71 · DOI · 출판사 연결
- [기사 · 아이의 미디어 이용](https://health.chosun.com/site/data/html_dir/2019/04/03/2019040302328.html) — 두돌 전에 스마트폰 주면 언어발달 늦어진다 · 헬스조선
- [논문 초록 · 아이의 미디어 이용](https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002211712) — Effect of Media Exposure to Language Development · KCI
- [DOI · 아이의 미디어 이용](https://doi.org/10.26815/jkcns.2017.25.1.34) — Effect of Media Exposure to Language Development · DOI 10.26815/jkcns.2017.25.1.34 · DOI · 출판사 연결
- [기사 · 커피](https://www.yna.co.kr/view/AKR20250107058500017) — “모닝커피, 심장 보호 탁월…심혈관 질환 사망 위험 31% 낮춰” · 연합뉴스
- [논문 · 커피](https://pmc.ncbi.nlm.nih.gov/articles/PMC11843000/) — Coffee drinking timing and mortality in US adults · PubMed Central
- [DOI · 커피](https://doi.org/10.1093/eurheartj/ehae871) — Coffee drinking timing and mortality in US adults · DOI 10.1093/eurheartj/ehae871 · DOI · 출판사 연결
- [기사 · 다크초콜릿](https://kormedi.com/1742392/) — “주5회, 다크초콜릿 먹어라”...'이 병' 위험 뚝 떨어진다고? · 코메디닷컴
- [논문 초록 · 다크초콜릿](https://pubmed.ncbi.nlm.nih.gov/39631943/?format=pubmed) — Chocolate intake and risk of type 2 diabetes: prospective cohort studies · PubMed
- [DOI · 다크초콜릿](https://doi.org/10.1136/bmj-2023-078386) — Chocolate intake and risk of type 2 diabetes: prospective cohort studies · DOI 10.1136/bmj-2023-078386 · DOI · 출판사 연결
- [기사 · 혼인 상태](https://m.seoul.co.kr/news/life/health-news/2025/04/06/20250406500104) — 치매 예방엔 “나 혼자 산다”가 답?…이혼하자 발병 위험 ‘뚝’ 이유는 · 서울신문
- [논문 · 혼인 상태](https://pmc.ncbi.nlm.nih.gov/articles/PMC11923573/) — Marital status and risk of dementia over 18 years: Surprising findings from the National Alzheimer's Coordinating Center · PubMed Central
- [DOI · 혼인 상태](https://doi.org/10.1002/alz.70072) — Marital status and risk of dementia over 18 years: Surprising findings from the National Alzheimer's Coordinating Center · DOI 10.1002/alz.70072 · DOI · 출판사 연결

#### 원본 화면의 보조 문구

내 판단 다시 보기

자료 모두 보기

21 / 35

발표 · 1/3

발표 · 1/3 · 21 / 35

## 22\. 유의하대요. 그래서 원인이래요?

p값은 원인 여부를 판정해 주지 않습니다.

유의하다 ≠ 원인이다

p값이 작다고 두 집단의 차이가 왜 생겼는지까지 밝혀지는 것은 아닙니다.

#### 조금 더 읽어 보기

귀무가설과 분석에 쓰인 가정이 모두 맞다고 놓고 생각해 봅시다. 그때 지금 관측한 것만큼 또는 더 극단적인 결과가 나올 확률이 p값입니다. 내 주장이 틀릴 확률은 아닙니다.

p값이 작아도 두 집단이 처음부터 달랐던 이유까지 없어지지는 않습니다. 분석표에서 독립변수라고 이름 붙였다고 현실에서도 원인이 되는 것은 아닙니다.

-   [ASA · p값 성명](https://www.amstat.org/asa/files/pdfs/p-valuestatement.pdf)

#### 개념 참고

- [ASA · p값 설명](https://www.amstat.org/asa/files/pdfs/p-valuestatement.pdf) — The ASA’s Statement on p-Values: Context, Process, and Purpose (2016) · American Statistical Association · 공식 PDF
- [ASA 성명 · DOI](https://doi.org/10.1080/00031305.2016.1154108) — Wasserstein & Lazar · The ASA’s Statement on p-Values: Context, Process, and Purpose · The American Statistician
- [상관·인과 교재](https://miguelhernan.org/whatifbook) — Hernán & Robins · Causal Inference: What If · Miguel Hernán · 저자 공식 페이지

#### 원본 화면의 보조 문구

내 판단 다시 보기

자료 모두 보기

American Statistical Association · 2016

22 / 35

발표 · 2/3

발표 · 2/3 · 22 / 35

## 23\. 좋았다. 좋아졌다. 그것 때문에 좋아졌다.

지금 읽은 연구는 어디까지 보여줬습니까?

01

#### 성적이 좋았다

서로 다른 학생의 성적을 비교한 말입니다.

02

#### 성적이 좋아졌다

같은 학생의 예전 성적과 나중 성적을 비교한 말입니다.

03

#### 아침밥 때문에 좋아졌다

무엇 때문에 달라졌는지까지 말하고 있습니다.

#### 조금 더 읽어 보기

다른 사람끼리 차이가 있었는지, 같은 사람이 나중에 달라졌는지, 무엇이 그 변화를 일으켰는지를 구분해 봅시다.

잠깐 쉬었다가 같은 그래프에 어떤 다른 설명이 가능한지 직접 바꿔 보겠습니다.

#### 비교할 연구 · 개념 참고

세 문장은 자료로 무엇을 말할 수 있는지 구분하기 위한 수업용 표현입니다.

- [논문 초록 · 아침밥](https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002553380) — Relationship between the Breakfast and Student’s Academic Achievement: Korea Youth Risk Behavior Web-based Survey, 2017 · KCI
- [논문 초록 · 제로 제품](https://pubmed.ncbi.nlm.nih.gov/40902134/?format=pubmed) — Association Between Consumption of Low- and No-Calorie Artificial Sweeteners and Cognitive Decline: An 8-Year Prospective Study · PubMed
- [논문 · 혼합근무](https://pmc.ncbi.nlm.nih.gov/articles/PMC11208135/) — Hybrid working from home improves retention without damaging performance · PubMed Central
- [상관·인과 교재](https://miguelhernan.org/whatifbook) — Hernán & Robins · Causal Inference: What If · Miguel Hernán · 저자 공식 페이지

#### 원본 화면의 보조 문구

내 판단 다시 보기

자료 모두 보기

23 / 35

발표 · 3/3

발표 · 3/3 · 23 / 35

## 24\. 점들은 같은데, 이야기는 왜 세 개나 됩니까?

설명을 하나씩 눌러보세요. 그래프의 점들은 그대로입니다.

수업용 가상자료 · 실제 스마트폰 연구 결과가 아닙니다

_발표 화면의 버튼: 폰 이용 때문에?_

_발표 화면의 버튼: 원래 읽기가 어려워서?_

_발표 화면의 버튼: 다른 조건이 달라서?_

![점들은 같은데 이야기는 세 가지입니다 가상 학생 30명의 스마트폰 이용시간과 문해력 점수입니다. 이용시간이 길수록 점수가 낮아 보이지만 점들만 봐서는 무엇이 원인인지 알 수 없습니다.](https://pub-acf6ad93f2ec4a5e8fa12e94d0c9b151.r2.dev/1796035364633-18fcdbaf-8868-4a7b-84cb-ff95881988a4.png)

점들은 같은데 이야기는 세 가지입니다 가상 학생 30명의 스마트폰 이용시간과 문해력 점수입니다. 이용시간이 길수록 점수가 낮아 보이지만 점들만 봐서는 무엇이 원인인지 알 수 없습니다.

**그림에 적힌 말**

- 문해력 점수
- 50
- 60
- 70
- 80
- 90
- 1
- 2
- 3
- 4
- 5

하루 스마트폰 이용(시간)

![폰 이용이 늘면서 이후 문해력 점수가 낮아졌을 수 있다는 설명입니다. 수업을 위해 만든 가설이며 이 화살표가 실제로 확인된 원인을 뜻하지는 않습니다.](https://pub-acf6ad93f2ec4a5e8fa12e94d0c9b151.r2.dev/1796036505084-2f9fa628-9855-4fb3-91a0-510b836ddfed.png)

폰 이용이 늘면서 이후 문해력 점수가 낮아졌을 수 있다는 설명입니다. 수업을 위해 만든 가설이며 이 화살표가 실제로 확인된 원인을 뜻하지는 않습니다.

**그림에 적힌 말**

- 가능한 설명 1
- 폰 사용이 늘어남
- 이후 문해력 점수 저하

가능한 설명입니다. 이 그림이 원인을 입증한 것은 아닙니다.

![원래 읽기가 어려워 문해력 점수가 낮았던 아이가 이후 폰을 더 사용했을 수 있다는 설명입니다. 수업을 위해 만든 가설이며 이 화살표가 실제로 확인된 원인을 뜻하지는 않습니다.](https://pub-acf6ad93f2ec4a5e8fa12e94d0c9b151.r2.dev/1796036530549-6b5b4f45-e488-4d47-b8e9-04d36b7d89a7.png)

원래 읽기가 어려워 문해력 점수가 낮았던 아이가 이후 폰을 더 사용했을 수 있다는 설명입니다. 수업을 위해 만든 가설이며 이 화살표가 실제로 확인된 원인을 뜻하지는 않습니다.

**그림에 적힌 말**

- 가능한 설명 2
- 원래 문해력 점수가 낮음
- 이후 폰 사용 증가

가능한 설명입니다. 이 그림이 원인을 입증한 것은 아닙니다.

![돌봄을 받거나 책을 접할 여건이 폰 이용과 문해력 점수에 함께 영향을 주었을 수 있다는 설명입니다. 이 여건을 실제 원인으로 확인했다는 뜻은 아닙니다.](https://pub-acf6ad93f2ec4a5e8fa12e94d0c9b151.r2.dev/1796036477462-5c5cb456-c9b8-455b-a158-936d632b99aa.png)

돌봄을 받거나 책을 접할 여건이 폰 이용과 문해력 점수에 함께 영향을 주었을 수 있다는 설명입니다. 이 여건을 실제 원인으로 확인했다는 뜻은 아닙니다.

**그림에 적힌 말**

- 가능한 설명 3
- 돌봄·책 접근 여건
- 폰 사용
- 문해력 점수

가능한 설명입니다. 돌봄이나 책을 접할 여건을 원인으로 확인한 것은 아닙니다.

폰 이용이 늘면서 이후 문해력 점수가 낮아졌을 수 있습니다. 가능한 설명이며 이 점들만 보고 확인한 원인은 아닙니다.

버튼을 눌러도 점의 위치와 축은 바뀌지 않습니다. 바뀌는 것은 우리가 붙인 설명입니다.

[읽으며 활동하기](/decks/correlation-vs-causation-2026-12-01/v1.1.0/index.html?viewMode=read#same-points)

#### 폰 이용 때문에?

폰 이용이 늘면서 이후 문해력 점수가 낮아졌을 수 있습니다. 가능한 설명이며 이 점들만 보고 확인한 원인은 아닙니다.

#### 원래 읽기가 어려워서?

원래 읽기가 어려웠던 아이가 이후 폰을 더 사용했을 수 있습니다. 이것도 가능한 설명이지 확인된 원인은 아닙니다.

#### 다른 조건이 달라서?

돌봄을 받거나 책을 접할 여건이 폰 이용과 문해력 점수에 함께 영향을 주었을 수 있습니다. 이 예시에서 확인한 원인은 아닙니다.

#### 조금 더 읽어 보기

아래 점은 설명을 위해 만든 가상자료입니다. 실제 학생의 기록이나 스마트폰 효과를 측정한 결과가 아닙니다.

폰 이용이 늘어서 이후 문해력 점수가 낮아졌을 수 있고, 원래 읽기가 어려웠던 아이가 이후 폰을 더 찾았을 수도 있습니다. 다른 생활 여건이 폰 이용과 문해력 점수에 함께 영향을 주었을 가능성도 있죠.

이런 일이 함께 생길 수도 있습니다. 그럴듯한 설명을 떠올렸다면 한 번 더 물어봅시다. 어떤 설명이 맞는지 구별하려면 무슨 자료가 필요할까요?

#### 수업용 가상자료 · 개념 참고

점과 점수는 수업용 가상자료입니다. 아래 링크는 개념 참고용입니다.

- [상관·인과 교재](https://miguelhernan.org/whatifbook) — Hernán & Robins · Causal Inference: What If · Miguel Hernán · 저자 공식 페이지
- [무작위 배정](https://www.povertyactionlab.org/resource/randomization) — Randomization · Sarah Kopper & Anja Sautmann · J-PAL · 공식 연구방법 자료

#### 원본 화면의 보조 문구

어떤 비교가 필요한가

자료 모두 보기

24 / 35

발표 · 1/3

발표 · 1/3 · 24 / 35

## 25\. 원래 쓰던 사람을 봤어요? 쓸 사람을 정해 봤어요?

같은 가상 학생을 다른 방식으로 나누어 봅시다.

수업용 모의실험 · 실제 학생 자료가 아닙니다

_발표 화면의 버튼: 준비가 잘된 학생이 주로 사용_

_발표 화면의 버튼: 무작위로 30명에게 배정_

_발표 화면의 버튼: 무작위로 다시 나누기_

![현재 두 집단의 평균 불릿 차트. 앱 사용 72.4점, 앱 미사용 57.1점.](https://pub-acf6ad93f2ec4a5e8fa12e94d0c9b151.r2.dev/1796035353781-505a618c-ff9a-4e33-af1f-deaee130b9a3.png)

현재 두 집단의 평균 불릿 차트. 앱 사용 72.4점, 앱 미사용 57.1점.

**그림에 적힌 말**

- 앱 사용
- 72.4
- 앱 미사용
- 57.1
- 0
- 20
- 40
- 60
- 80
- 100

두 집단의 시험 점수 차이 **+15.3 점** 

처음 준비 정도의 차이 **+11.4 점** 

처음 준비가 잘된 학생이 앱 사용 집단에 더 많이 들어갔습니다. 지금 보이는 점수 차이를 전부 앱의 효과라고 해도 될까요?

[읽으며 활동하기](/decks/correlation-vs-causation-2026-12-01/v1.1.0/index.html?viewMode=read#compare-conditions)

같은 가상 학생 60명에게 학습 앱을 배정해 봅니다. 처음의 준비 정도와 개인차는 고정하고 누가 앱을 쓰는지만 바꿉니다.

현재 두 집단의 평균

| 집단 | 인원 | 처음 준비 정도 | 시험 점수 |
| --- | --- | --- | --- |
| 앱 사용 | 30 | 67.9 | 72.4 |
| 앱 미사용 | 30 | 56.5 | 57.1 |

#### 이 가상자료는 어떻게 만들었나요?

이 가상 세계에서는 앱의 효과를 모든 학생에게 +5점으로 정했습니다. 시험 점수는 처음의 준비 정도와 고정된 개인차에 앱을 썼을 때의 +5점을 더해 만듭니다. 무작위 배정에서는 매번 60명 중 30명을 같은 확률로 고릅니다. 다시 눌러도 학생과 준비 정도, 개인차는 그대로입니다. 누가 앱을 쓰는지가 바뀌면 그 조건에 맞춰 점수를 다시 계산합니다. 한 학생이 현실에서 시험을 두 번 치른 결과가 아닙니다. 다른 방식으로 나뉘었다면 어땠을지 컴퓨터 안에서 비교합니다.

이 가상 세계에서 정한 앱의 효과: +5점

#### 무작위 배정 때마다 나온 시험 점수 차이

같은 가상 학생을 여러 방식으로 나눠 본 기록입니다. 여러 독립 연구의 결과를 모은 자료는 아닙니다.

_발표 화면의 버튼: 처음 조건으로_

#### 조금 더 읽어 보기

이 활동에는 가상 학생 60명이 나옵니다. 준비가 잘된 학생이 앱을 쓰는 쪽에 더 많이 모이도록 만들었습니다. 앱을 쓰면 점수가 5점 높아진다는 규칙도 정해 두었어요.

같은 학생의 준비 정도와 점수 규칙은 유지하고, 사용 조건을 정하는 방식만 바꿉니다. 시험을 치른 뒤 같은 시험을 다시 보는 상황은 아닙니다.

무작위로 나누면 원래 준비가 잘된 사람이 사용 집단에 몰리는 문제를 줄일 수 있습니다. 그래도 우연히 한쪽에 더 모일 수는 있죠. 두 집단의 평균 차이가 매번 정확히 5점으로 나오는 것은 아닙니다.

#### 무작위 배정 뒤의 안내

조건을 무작위로 나눠 앱의 효과를 비교할 근거를 만들었습니다. 그래도 우연한 집단 차이는 남을 수 있습니다. 다시 나눠 보면 평균 차이가 어떻게 달라지나요?

무작위 배정을 누르면 비교 기록이 쌓입니다.

#### 수업용 모의실험 · 개념 참고

학생 60명과 +5점 효과는 수업에서 정한 설정입니다. 아래는 개념 참고자료입니다.

- [무작위 배정](https://www.povertyactionlab.org/resource/randomization) — Randomization · Sarah Kopper & Anja Sautmann · J-PAL · 공식 연구방법 자료
- [상관·인과 교재](https://miguelhernan.org/whatifbook) — Hernán & Robins · Causal Inference: What If · Miguel Hernán · 저자 공식 페이지

#### 원본 화면의 보조 문구

어떤 비교가 필요한가

자료 모두 보기

25 / 35

발표 · 2/3

발표 · 2/3 · 25 / 35

## 26\. 사람을 뽑는 것과 조건을 나누는 것은 다릅니다

누굴 조사할지 뽑았다고 그 사람이 먹던 아침밥까지 무작위가 되지는 않죠.

![무작위 표집은 전체 집단에서 참여할 사람을 뽑는 일입니다. 무작위 배정은 참여자가 어느 조건에 들어갈지 정하는 일입니다. 실험을 하려면 반드시 먼저 무작위 표집을 해야 한다는 뜻은 아닙니다.](https://pub-acf6ad93f2ec4a5e8fa12e94d0c9b151.r2.dev/1796036450141-c3234182-7d6e-4d97-92b2-ec43f0f1a8b3.png)

무작위 표집은 전체 집단에서 참여할 사람을 뽑는 일입니다. 무작위 배정은 참여자가 어느 조건에 들어갈지 정하는 일입니다. 실험을 하려면 반드시 먼저 무작위 표집을 해야 한다는 뜻은 아닙니다.

**그림에 적힌 말**

- 무작위 배정 · 어느 조건에 둘까?
- 무작위 표집 · 누굴 조사할까?
- 무작위로 뽑기
- 무작위로 나누기
- 전체 집단
- 표본
- 참여자
- 조건 A
- 조건 B

누굴 데려올지 뽑는 것과 데려온 사람을 어느 쪽에 둘지 나누는 것은 다릅니다.

01

#### 누구를 연구에 뽑았나요?

표집은 연구에 들어올 사람을 고르는 일입니다.

02

#### 뽑힌 사람에게 어떤 조건을 주었나요?

배정은 들어온 사람이 어느 조건에 속할지 정하는 일입니다.

#### 조금 더 읽어 보기

무작위 표집은 더 큰 집단에서 조사할 사람을 뽑는 일입니다. 뽑은 사람이 그 집단을 얼마나 잘 대표하는지가 질문입니다.

무작위 배정은 연구에 참여한 사람이 어느 조건에 들어갈지 정하는 일입니다. 원래 특정한 사람이 한쪽으로 몰리는 문제를 줄이려는 방법이죠.

둘 다 ‘무작위’라는 말이 들어가지만 하는 일이 다릅니다.

#### 개념 참고

사람을 뽑는 절차와 조건을 나누는 절차를 각각 확인할 수 있습니다.

- [표집과 대표성](https://www.povertyactionlab.org/resource/sampling?lang=en) — Sampling · Sarah Kopper & Michala Riis-Vestergaard · J-PAL · 공식 연구방법 자료
- [무작위 배정](https://www.povertyactionlab.org/resource/randomization) — Randomization · Sarah Kopper & Anja Sautmann · J-PAL · 공식 연구방법 자료

#### 원본 화면의 보조 문구

어떤 비교가 필요한가

자료 모두 보기

26 / 35

발표 · 3/3

발표 · 3/3 · 26 / 35

## 27\. 이번에는 실제로 근무 방식을 나눴습니다

주 5일 사무실 근무와 주 2일 재택을 포함한 혼합근무를 비교했습니다.

![Trip.com 직원 1,612명을 무작위로 주 2일 재택·3일 사무실 근무 또는 주 5일 사무실 근무 조건에 배정하고 6개월 동안 퇴사를 비교했다. 화살표는 이 연구의 절차를 표시한다.](https://pub-acf6ad93f2ec4a5e8fa12e94d0c9b151.r2.dev/1796036422361-8d2c7adf-bac3-4e0f-9aac-2e51ec23bd83.png)

Trip.com 직원 1,612명을 무작위로 주 2일 재택·3일 사무실 근무 또는 주 5일 사무실 근무 조건에 배정하고 6개월 동안 퇴사를 비교했다. 화살표는 이 연구의 절차를 표시한다.

**그림에 적힌 말**

- 직원 1,612명
- 무작위 배정
- 주 2일 재택 주 3일 사무실
- 주 5일 사무실
- 6개월 동안 퇴사 비교

이 기업의 이 근무 조건에서 비교한 현장 무작위시험입니다.

![6개월 동안의 퇴사율(%) 한 기업에서 1,612명을 무작위 배정한 6개월 실험입니다. 재택근무는 주 2일이었습니다.](https://pub-acf6ad93f2ec4a5e8fa12e94d0c9b151.r2.dev/1796035342808-bdcec24b-032a-4ba1-a749-bc754b69d06e.png)

6개월 동안의 퇴사율(%) 한 기업에서 1,612명을 무작위 배정한 6개월 실험입니다. 재택근무는 주 2일이었습니다.

**그림에 적힌 말**

- 0
- 2
- 4
- 6
- 7.2
- 4.8
- 사무실 근무
- 주 2일 재택

사무실 7.2% · 혼합근무 4.8% · 차이 2.4%포인트

한 기업에서 1,612명을 무작위 배정한 6개월 실험입니다. 재택근무는 주 2일이었습니다.

#### 조금 더 읽어 보기

이 회사의 직원 1,612명을 두 근무 조건에 나누어 6개월 동안 비교했습니다. 퇴사율은 사무실 조건 7.2%, 혼합근무 조건 4.8%였습니다.

원래 재택근무를 좋아하는 사람과 싫어하는 사람을 그대로 비교한 것과 무엇이 다른지 설명해 보세요.

-   [실제 기사](https://www.donga.com/news/It/article/all/20240614/125422800/2)
-   [원논문](https://pmc.ncbi.nlm.nih.gov/articles/PMC11208135/)
-   [DOI](https://doi.org/10.1038/s41586-024-07500-2)

#### 자료를 읽을 때 기억할 점

무작위 배정은 생일의 홀짝을 이용했다. 모든 산업·직무·재택 일수로 넓히지 않는다. 7.2%와 4.8%는 집계값이며 확인하지 않은 개인별 자료를 만들지 않는다. 절대 차이 2.4%포인트와 상대 감소 약 3분의 1을 구분한다. 같은 연구의 읽기 가능한 관련 보도: https://v.daum.net/v/WYriTYaVZf

#### 기사·연구자료

- [기사 · 혼합근무](https://www.donga.com/news/It/article/all/20240614/125422800/2) — 재택+출퇴근=퇴사율 감소 · 동아일보
- [논문 · 혼합근무](https://pmc.ncbi.nlm.nih.gov/articles/PMC11208135/) — Hybrid working from home improves retention without damaging performance · PubMed Central
- [DOI · 혼합근무](https://doi.org/10.1038/s41586-024-07500-2) — Hybrid working from home improves retention without damaging performance · DOI 10.1038/s41586-024-07500-2 · DOI · 출판사 연결

#### 원본 화면의 보조 문구

더 말할 수 있는 연구

자료 모두 보기

Bloom, Han & Liang · Nature · 2024

27 / 35

발표 · 1/4

발표 · 1/4 · 27 / 35

## 28\. 이제 어디까지 말할 수 있습니까?

이 회사의 이 실험에서 주 2일 재택을 포함한 근무 배정은 퇴사율을 낮췄습니다.

이 조건의 혼합근무가 퇴사율을 낮췄다는 근거입니다. 모든 직장과 모든 재택근무 방식에 그대로 적용되는 결과는 아닙니다.

01

#### 실험

연구자가 조건을 나누고 비교합니다. 무작위 배정은 원래 특정한 사람이 한쪽으로 몰리는 문제를 줄입니다.

02

#### 자연실험

정책이나 서비스 도입 시점처럼 연구자가 만들지 않은 변화를 이용합니다. 그 변화로 나뉜 집단을 믿고 비교할 수 있는지 따져야 합니다.

03

#### 관찰연구

원래 생활과 차이를 살핍니다. 시간 순서와 다른 설명을 확인하고 믿을 만한 비교를 만들면 원인을 연구하는 데도 쓸 수 있습니다.

#### 조금 더 읽어 보기

근거가 더 강해지면 그만큼 더 말할 수 있습니다. ‘인과’라는 말을 무조건 지우자는 수업은 아니에요.

모든 업종과 모든 직무에서 효과가 똑같이 난다고 넓히지는 맙시다. 연구에서 바꾼 조건과 조사한 대상을 문장에 남겨야 합니다.

-   [Bloom et al. · Nature (2024)](https://pmc.ncbi.nlm.nih.gov/articles/PMC11208135/)

#### 연구 출처 · 적용 범위 참고

- [기사 · 혼합근무](https://www.donga.com/news/It/article/all/20240614/125422800/2) — 재택+출퇴근=퇴사율 감소 · 동아일보
- [논문 · 혼합근무](https://pmc.ncbi.nlm.nih.gov/articles/PMC11208135/) — Hybrid working from home improves retention without damaging performance · PubMed Central
- [DOI · 혼합근무](https://doi.org/10.1038/s41586-024-07500-2) — Hybrid working from home improves retention without damaging performance · DOI 10.1038/s41586-024-07500-2 · DOI · 출판사 연결
- [표집과 대표성](https://www.povertyactionlab.org/resource/sampling?lang=en) — Sampling · Sarah Kopper & Michala Riis-Vestergaard · J-PAL · 공식 연구방법 자료

#### 원본 화면의 보조 문구

더 말할 수 있는 연구

자료 모두 보기

Bloom, Han & Liang · Nature · 2024

28 / 35

발표 · 2/4

발표 · 2/4 · 28 / 35

## 29\. 이번에는 진짜 먹였습니다. 그런데 생쥐입니다.

아스파탐을 준 조건과 주지 않은 조건을 비교한 동물실험입니다.

> \[사이테크+\] “인공 감미료도 인슐린 급증 유발…생쥐 혈관 염증 촉진 확인”

#### 연구자가 한 일 보기

#### 연구자가 실제로 한 일

1.  연구자가 아스파탐에 노출되는 조건을 바꾼 동물실험과 작동 과정 연구입니다.
2.  죽상동맥경화에 취약하도록 유전적으로 변형된 생쥐가 고지방·고콜레스테롤 먹이를 먹는 조건 등을 포함합니다.
3.  혈관의 변화와 인슐린을 거치는 염증 과정을 살폈습니다.

#### 이 자료로 말할 수 있는 것

이 실험은 연구에 사용한 생쥐와 노출 조건에서 아스파탐이 혈관 변화에 미치는 영향을 뒷받침합니다. 사람의 일상적 섭취에서도 같은 크기의 효과가 생기는지는 별도로 확인해야 합니다.

#### 이 자료만으로는 말하기 어려운 것

이 생쥐 실험만으로 사람이 일상적으로 마시는 모든 제로 음료가 같은 혈관 손상을 일으킨다고 말할 수 없습니다.

#### 다른 설명과 남는 질문

생쥐의 유전적 특성과 함께 준 먹이 조건이 달라도 같은 결과가 나올까요?

사람이 일상에서 먹는 양과 방식에도 같은 과정과 효과가 나타나는지 무엇으로 확인할까요?

앞의 사례를 보고 이번에도 ‘상관관계일 뿐’이라고 답하면 연구를 잘못 읽는 겁니다. 연구자가 실제로 아스파탐 노출 조건을 바꾸었습니다. 이제는 누구에게 어떤 조건으로 줬는지가 질문이 됩니다. 이 연구에는 특정한 유전적 특성과 먹이 조건의 생쥐가 포함됐습니다. 그 결과를 사람의 일상적인 음료 섭취에 옮기려면 추가 근거가 필요합니다. 기사 제목도 생쥐라고 밝혔으니, 그 범위를 넓힌 사람이 누구인지 돌아봅시다.

-   [실제 기사](https://www.yna.co.kr/view/AKR20250220000300017)
-   [원논문](https://pubmed.ncbi.nlm.nih.gov/39978336/)
-   [DOI](https://doi.org/10.1016/j.cmet.2025.01.006)

#### 조금 더 읽어 보기

이번에는 실제로 먹는 조건을 바꾸었습니다. 그러니 앞의 관찰연구와 똑같다고 말하면 안 됩니다.

생쥐에게서 나온 결과를 사람에게도 적용할 수 있는지는 따로 봐야 합니다. 어떤 생쥐에게 얼마나 줬고 무엇이 달라졌는지 확인합시다.

-   [실제 기사](https://www.yna.co.kr/view/AKR20250220000300017)
-   [원논문](https://pubmed.ncbi.nlm.nih.gov/39978336/)
-   [DOI](https://doi.org/10.1016/j.cmet.2025.01.006)

#### 자료를 읽을 때 기억할 점

제목부터 생쥐라고 밝힌 보도다. 사람 관찰연구로 잘못 분류하지 않는다. 인과적 근거의 존재와 사람에게 적용할 수 있는 범위를 구분한다. 이 사례로 감미료 안전성 전체를 판정하지 않는다. 연구기관 설명: https://news.ki.se/how-aspartame-affects-blood-vessels-in-mice

#### 기사·연구자료

- [기사 · 생쥐 실험](https://www.yna.co.kr/view/AKR20250220000300017) — \[사이테크+\] “인공 감미료도 인슐린 급증 유발…생쥐 혈관 염증 촉진 확인” · 연합뉴스
- [논문 초록 · 생쥐 실험](https://pubmed.ncbi.nlm.nih.gov/39978336/) — Sweetener aspartame aggravates atherosclerosis through insulin-triggered inflammation · PubMed
- [DOI · 생쥐 실험](https://doi.org/10.1016/j.cmet.2025.01.006) — Sweetener aspartame aggravates atherosclerosis through insulin-triggered inflammation · DOI 10.1016/j.cmet.2025.01.006 · DOI · 출판사 연결
- [연구기관 설명 · 생쥐](https://news.ki.se/how-aspartame-affects-blood-vessels-in-mice) — How aspartame affects blood vessels in mice · Karolinska Institutet

#### 원본 화면의 보조 문구

더 말할 수 있는 연구

자료 모두 보기

연합뉴스 · 2025-02-20

29 / 35

발표 · 3/4

발표 · 3/4 · 29 / 35

## 30\. 우리 가족에게 그대로 옮겨도 됩니까?

누구에게, 무엇을, 얼마나 바꿨는지 문장에서 빼지 맙시다.

01

#### 이 실험 조건의 쥐

02

#### 내가 마시는 음료와 내 몸

01

#### 한 기업의 혼합근무

02

#### 모든 직장의 모든 재택근무

실험이라는 이름만으로 대상과 조건이 같아지지는 않습니다.

#### 조금 더 읽어 보기

실험이라는 이름만 보고 모든 상황에 적용할 수는 없습니다. 반대로 직접 실험하지 않았다고 원인을 전혀 연구할 수 없는 것도 아닙니다.

제도나 환경이 바뀌면서 생긴 비교를 이용하는 연구도 있습니다. 대학별 Facebook 도입 시차를 이용한 연구가 한 예입니다.

다른 이유로 생긴 차이는 어떻게 살폈을까요? 그 비교가 믿을 만하려면 어떤 조건이 맞아야 하는지도 따져봐야 합니다.

-   [Wu et al. · Cell Metabolism (2025)](https://pubmed.ncbi.nlm.nih.gov/39978336/)
-   [Braghieri et al. · Social Media and Mental Health (2022)](https://www.aeaweb.org/articles?id=10.1257/aer.20211218)

#### 비교한 연구 · 개념 참고

- [기사 · 생쥐 실험](https://www.yna.co.kr/view/AKR20250220000300017) — \[사이테크+\] “인공 감미료도 인슐린 급증 유발…생쥐 혈관 염증 촉진 확인” · 연합뉴스
- [논문 초록 · 생쥐 실험](https://pubmed.ncbi.nlm.nih.gov/39978336/) — Sweetener aspartame aggravates atherosclerosis through insulin-triggered inflammation · PubMed
- [DOI · 생쥐 실험](https://doi.org/10.1016/j.cmet.2025.01.006) — Sweetener aspartame aggravates atherosclerosis through insulin-triggered inflammation · DOI 10.1016/j.cmet.2025.01.006 · DOI · 출판사 연결
- [연구기관 설명 · 생쥐](https://news.ki.se/how-aspartame-affects-blood-vessels-in-mice) — How aspartame affects blood vessels in mice · Karolinska Institutet
- [논문 · Facebook 도입](https://www.aeaweb.org/articles?id=10.1257/aer.20211218) — Braghieri, Levy & Makarin · Social Media and Mental Health (2022) · American Economic Review · American Economic Association
- [Facebook 연구 · DOI](https://doi.org/10.1257/aer.20211218) — Social Media and Mental Health · DOI 10.1257/aer.20211218 · American Economic Review
- [표집과 대표성](https://www.povertyactionlab.org/resource/sampling?lang=en) — Sampling · Sarah Kopper & Michala Riis-Vestergaard · J-PAL · 공식 연구방법 자료
- [상관·인과 교재](https://miguelhernan.org/whatifbook) — Hernán & Robins · Causal Inference: What If · Miguel Hernán · 저자 공식 페이지

#### 원본 화면의 보조 문구

더 말할 수 있는 연구

자료 모두 보기

Wu et al. · Cell Metabolism · 2025 / Braghieri et al. · AER · 2022

30 / 35

발표 · 4/4

발표 · 4/4 · 30 / 35

## 31\. 제목에서 딱 한 군데만 고쳐봅시다

둘이 기사 하나를 고르세요. 연구방법을 읽고 어떤 말을 바꿀지 의논해 봅시다.

건강, 교육, 가족, 일. 걱정되거나 반가운 제목일수록 한 번 더 물어봅시다.

[13개 사례를 읽으며 비교하기](/decks/correlation-vs-causation-2026-12-01/v1.1.0/index.html?viewMode=read#case-library)

기사 제목과 연구방법을 나란히 읽어 보세요. 연구자가 실제로 한 일이 기사마다 다릅니다.

_발표 화면의 버튼: 전체_

_발표 화면의 버튼: 건강_

_발표 화면의 버튼: 교육_

_발표 화면의 버튼: 생활_

_발표 화면의 버튼: 일과 조직_

01 / 건강

#### “제로 제품 속 인공 감미료, 뇌 노화 1.6년 앞당긴다”

#### 연구 방법 펼치기

YTN 사이언스 · 2025-09-05

벌써 ‘그만 마셔’라고 쓰고 계셨어요? 어떻게 알아냈대요?

#### 연구자가 실제로 한 일

1.  브라질 성인 12,772명에게 평소 먹는 음식을 물었습니다.
2.  약 8년에 걸친 인지검사 결과와 감미료 섭취량을 비교했습니다.
3.  연구자가 감미료를 먹을 사람과 먹지 않을 사람을 나눈 것은 아닙니다.

#### 이 자료로 말할 수 있는 것

이 연구에서는 감미료 섭취량과 이후 인지검사 변화 사이에 관련성이 관찰됐습니다. 어떤 음료 한 제품을 끊었을 때 생기는 변화까지 확인한 결과는 아닙니다.

#### 이 자료만으로는 말하기 어려운 것

이 자료만으로는 우리 가족이 특정 제로 음료를 끊으면 인지저하를 그만큼 막을 수 있다고 말할 수 없습니다.

#### 다른 설명과 남는 질문

원래의 건강 상태가 감미료를 고르는 습관과 이후 인지검사 결과에 함께 연결됐을 수 있지 않을까요?

감미료 섭취량과 함께 달랐던 다른 식생활이나 건강행동은 충분히 살폈을까요?

제목을 읽고 제로 음료를 끊으라고 말하고 싶어질 수 있습니다. 연구자는 평소 여러 식품에서 섭취한 감미료 양을 조사하고 인지검사 결과를 오래 지켜봤습니다. 특정 음료를 먹였다가 끊어 본 연구는 아닙니다. 제목의 ‘1.6년’도 뇌 사진으로 노화 정도를 직접 잰 값이 아니라 인지검사 변화와 연결해 나이 차이로 환산한 표현입니다. 내 가족에게 권하려던 행동까지 이 자료가 뒷받침하는지 확인해 봅시다.

-   [실제 기사](https://science.ytn.co.kr/program/view.php?key=202509051109262147&mcd=0082)
-   [원논문](https://pubmed.ncbi.nlm.nih.gov/40902134/?format=pubmed)
-   [DOI](https://doi.org/10.1212/WNL.0000000000214023)

#### 자료를 읽을 때 기억할 점

논문과 학회 설명에 2025년·2026년 정정 이력이 있다. 당시 기사의 62%와 현재 학회 설명의 63%를 섞지 않으며 수업 설명에서는 두 비율을 쓰지 않는다. 정정 원인은 전문 전체를 확인하지 못했으므로 추측하지 않는다. 모든 연령에 같은 관련성이 나온 것으로 설명하지 않는다. 학회 설명: https://www.aan.com/PressRoom/Home/PressRelease/5281

02 / 교육

#### 아침 꼭 챙겨 먹는 학생이 성적도 좋아진다

#### 연구 방법 펼치기

이데일리 · 2019-03-06

성적이 좋았다는 거예요, 좋아졌다는 거예요?

#### 연구자가 실제로 한 일

1.  2017년 청소년건강행태온라인조사의 응답을 분석했습니다.
2.  평소 아침을 먹는 횟수와 학생이 보고한 학업성취도를 비교했습니다.
3.  아침을 먹도록 조건을 나누거나 먹기 전후의 성적 향상을 확인한 연구는 아닙니다.

#### 이 자료로 말할 수 있는 것

조사에서 아침을 자주 먹는다고 답한 학생은 학업성취도도 높게 보고했습니다. 아침을 새로 먹기 시작했을 때 성적이 오르는지는 이 비교만으로 확정할 수 없습니다.

#### 이 자료만으로는 말하기 어려운 것

이 비교만으로 아침을 챙겨 먹게 하면 그 학생의 성적이 올라간다고 말할 수 없습니다.

#### 다른 설명과 남는 질문

규칙적인 수면과 생활이 아침 식사와 학업성취도에 함께 연결됐을 수 있지 않을까요?

가정의 여건이나 이전 성취도가 달랐던 점은 어떻게 살폈을까요?

아침을 먹는 학생의 성적이 좋았다는 말과 아침을 먹게 했더니 성적이 좋아졌다는 말은 다릅니다. 연구자는 학생에게 아침을 먹도록 배정하지 않았습니다. 같은 조사에서 식사 습관과 학업성취도 응답을 비교했죠. 생활이 규칙적인 학생이 밥도 잘 챙기고 공부도 꾸준히 했을 가능성은 어떻게 살폈을까요? 이 설명이 정답이라는 뜻은 아닙니다. 연구자가 어떤 비교로 다른 설명을 가렸는지 물어보자는 겁니다.

-   [실제 기사](https://www.edaily.co.kr/news/read?mediaCodeNo=257&newsId=02578086622420696)
-   [원논문](https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002553380)
-   [DOI](https://doi.org/10.21215/kjfp.2019.9.1.71)

#### 자료를 읽을 때 기억할 점

기사와 영문 초록의 표본 수 표기가 달라 정확한 인원은 카드에서 생략했다. 전체 조사 인원과 분석 인원의 차이인지 확정하지 않는다. 초록과 기사 방법 설명을 확인했으며 원논문 결론에도 생활 권고가 있다. 기자만의 문제로 몰지 않는다. 국문 논문 제목은 ‘아침 식사와 학업 성취도의 상관관계: 2017년 청소년건강행태온라인조사 결과’다.

03 / 교육

#### 두돌 전에 스마트폰 주면 언어발달 늦어진다

#### 연구 방법 펼치기

헬스조선 · 2019-04-03

폰을 줬더니 늦어졌대요? 이미 말이 늦던 아이의 생활을 물었대요?

#### 연구자가 실제로 한 일

1.  언어발달 지연으로 병원에 온 아동 40명과 다른 질환으로 온 아동 66명을 비교했습니다.
2.  보호자 설문으로 미디어를 언제부터 얼마나 접했는지 물었습니다.
3.  아이에게 미디어를 보여줄 조건을 연구자가 나누지는 않았습니다.

#### 이 자료로 말할 수 있는 것

병원에 온 두 집단을 비교했을 때 언어발달 지연 집단은 미디어 노출 양상이 달랐습니다. 미디어를 일찍 접하는 것 자체가 언어발달 지연을 일으켰는지는 더 확인해야 합니다.

#### 이 자료만으로는 말하기 어려운 것

이 연구만으로 스마트폰을 두 돌 전에 주면 아이의 언어발달이 늦어진다고 확정할 수 없습니다.

#### 다른 설명과 남는 질문

원래 있던 발달상의 어려움 때문에 미디어를 더 보여주게 됐을 가능성은 없을까요?

돌봄 여건이나 병원을 찾게 된 사정이 두 집단에서 달랐을 수 있지 않을까요?

제목의 ‘주면 늦어진다’를 읽으면 아이에게 폰을 주기 전과 준 뒤를 비교한 장면이 떠오릅니다. 실제로는 언어발달 상태가 다른 내원 아동을 찾아 보호자에게 미디어 이용을 물었습니다. 아이의 기존 어려움이나 돌봄 사정도 살펴야겠죠. 연구에서 조사한 미디어는 스마트폰 하나만을 뜻하지도 않습니다. 제목에 있는 ‘스마트폰’과 논문에서 잰 대상이 같은지까지 확인해야 우리가 어디까지 말할 수 있는지 알 수 있습니다.

-   [실제 기사](https://health.chosun.com/site/data/html_dir/2019/04/03/2019040302328.html)
-   [원논문](https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002211712)
-   [DOI](https://doi.org/10.26815/jkcns.2017.25.1.34)

#### 자료를 읽을 때 기억할 점

원논문 PDF 전체 열람이 차단돼 학회 등록 초록과 기사 방법 설명에 근거했다. 기사 본문은 대상과 ‘지연될 수 있다’는 표현도 제시한다. 논문 제목에 ‘영향’이 있다고 연구설계가 실험으로 바뀌는 것은 아니다. 국문 제목은 ‘미디어 노출이 언어발달에 미치는 영향’이다. 대안 설명은 이번 연구에서 확인된 원인이 아니다.

04 / 건강

#### “모닝커피, 심장 보호 탁월…심혈관 질환 사망 위험 31% 낮춰”

#### 연구 방법 펼치기

연합뉴스 · 2025-01-08

오후 커피를 아침으로 옮기면 내 위험이 31% 줄어요?

#### 연구자가 실제로 한 일

1.  미국 성인 40,725명의 커피 섭취 시각과 이후 사망 자료를 연결했습니다.
2.  기사 수치의 핵심 비교는 아침형 커피 섭취자와 커피를 마시지 않는 사람입니다.
3.  같은 사람에게 커피 마시는 시간을 바꾸게 한 실험은 아닙니다.

#### 이 자료로 말할 수 있는 것

이 관찰자료에서는 아침형 커피 섭취자가 비섭취자보다 심혈관질환 사망 위험이 낮았습니다. 커피를 마시는 시간을 바꿨을 때도 같은 효과가 생기는지는 따로 확인해야 합니다.

#### 이 자료만으로는 말하기 어려운 것

이 연구만으로 오후에 마시던 커피를 아침으로 옮기면 개인의 심혈관질환 사망 위험이 31% 줄어든다고 말할 수 없습니다.

#### 다른 설명과 남는 질문

교대근무나 기상시간이 커피를 마시는 시간과 건강에 함께 연결됐을 수 있지 않을까요?

원래의 건강 상태 때문에 커피를 줄이거나 끊은 사람이 있었을까요?

이 기사를 보고 오후 커피를 오전으로 옮겨야겠다고 생각했다면 비교 대상을 먼저 보세요. 기사 수치가 가리키는 핵심 비교는 아침형 커피 섭취자와 비섭취자입니다. 같은 사람이 커피 시간만 바꾼 결과가 아니죠. 원래 건강이나 생활시간이 다른 사람을 비교했다면 그 차이도 살펴야 합니다. 기사 본문에도 섭취 시간을 바꾸는 임상시험이 필요하다는 설명이 있습니다. 제목을 읽고 세운 행동 계획을 본문과 나란히 놓아봅시다.

-   [실제 기사](https://www.yna.co.kr/view/AKR20250107058500017)
-   [원논문](https://pmc.ncbi.nlm.nih.gov/articles/PMC11843000/)
-   [DOI](https://doi.org/10.1093/eurheartj/ehae871)

#### 자료를 읽을 때 기억할 점

31%는 기사에 제시된 상대적 위험 차이다. 개인에게 31%포인트의 이득을 보장하는 값으로 설명하지 않는다. 기사 본문의 임상시험 필요성도 함께 보여준다. 측정하지 못한 생활 차이를 실제 원인으로 확정하지 않는다.

05 / 건강

#### “주5회, 다크초콜릿 먹어라”...'이 병' 위험 뚝 떨어진다고?

#### 연구 방법 펼치기

코메디닷컴 · 2024-12-06

제로 음료에는 ‘거봐’, 초콜릿에는 ‘역시’. 같은 질문을 했어요?

#### 연구자가 실제로 한 일

1.  미국 보건의료 종사자 등이 포함된 세 코호트의 자료를 분석했습니다.
2.  평소 초콜릿 섭취와 이후 제2형 당뇨병 발생을 연결했습니다.
3.  연구자가 다크초콜릿을 주 5회 먹도록 나눈 연구는 아닙니다.

#### 이 자료로 말할 수 있는 것

관찰자료에서 다크초콜릿 섭취가 많은 사람은 제2형 당뇨병 발생 위험이 낮았습니다. 새로 다크초콜릿을 먹기 시작했을 때 예방효과가 있는지는 이 연구만으로 확정할 수 없습니다.

#### 이 자료만으로는 말하기 어려운 것

이 연구만으로 당뇨병을 예방하려면 다크초콜릿을 주 5회 먹으라고 권할 수 없습니다.

#### 다른 설명과 남는 질문

다크초콜릿을 고르는 사람은 다른 식생활이나 건강행동도 달랐을 수 있지 않을까요?

조사에 참여한 사람의 직업과 생활 여건을 다른 집단에도 그대로 적용할 수 있을까요?

좋아하는 음식이 몸에도 좋다는 제목은 반갑습니다. 그래서 다른 기사보다 빨리 믿을 수도 있겠죠. 연구자는 다크초콜릿을 먹던 사람을 지켜봤고, 새로 주 5회 먹도록 정해 주지는 않았습니다. 초콜릿을 고르는 사람의 다른 생활도 비교해야 합니다. 그렇다고 초콜릿이 해롭다는 결론이 나오는 것은 아닙니다. 나쁜 소식을 봤을 때와 좋은 소식을 봤을 때 ‘어떻게 알아냈대?’라는 질문을 똑같이 했는지 돌아봅시다.

-   [실제 기사](https://kormedi.com/1742392/)
-   [원논문](https://pubmed.ncbi.nlm.nih.gov/39631943/?format=pubmed)
-   [DOI](https://doi.org/10.1136/bmj-2023-078386)

#### 자료를 읽을 때 기억할 점

전체 초콜릿 분석과 종류별 분석의 표본 수가 다르므로 한 숫자로 합쳐 말하지 않는다. 원논문은 무작위시험이 더 필요하다고 명시한다. 초콜릿이 반드시 해롭거나 아무 효과가 없다는 반대 결론도 이 연구에서 나오지 않는다.

06 / 생활

#### 치매 예방엔 “나 혼자 산다”가 답?…이혼하자 발병 위험 ‘뚝’ 이유는

#### 연구 방법 펼치기

서울신문 · 2025-04-06

그럼 치매 예방을 위해 이혼을 권하면 됩니까?

#### 연구자가 실제로 한 일

1.  미국 알츠하이머병 연구센터 자료의 고령자 24,107명을 혼인 상태에 따라 비교했습니다.
2.  최대 18년 동안 치매 진단을 추적했습니다.
3.  연구자가 혼인 상태를 나누거나 이혼 전후의 예방효과를 시험한 것은 아닙니다.

#### 이 자료로 말할 수 있는 것

이 연구에 참여한 고령자에게서는 혼인 상태에 따라 치매 진단 위험에 차이가 있었습니다. 이혼이라는 행동이 치매를 예방한다는 결과로 읽을 수는 없습니다.

#### 이 자료만으로는 말하기 어려운 것

이 자료만으로 치매를 예방하려면 이혼하거나 혼자 살아야 한다고 말할 수 없습니다.

#### 다른 설명과 남는 질문

배우자가 증상을 알아채고 진료를 돕는 차이가 치매 진단 시점에 영향을 주었을 수 있지 않을까요?

연구에 자원하거나 의뢰된 사람이 모든 고령자를 잘 대표하는지 살펴야 하지 않을까요?

혼인 상태가 다른 집단에서 치매 진단 위험이 달랐습니다. 그렇다고 이혼이라는 행동이 같은 사람의 위험을 낮췄다는 뜻은 아닙니다. 배우자가 변화를 먼저 알아채거나 병원에 가도록 도왔다면 진단 시점도 달라질 수 있겠죠. 연구에 누가 들어왔는지도 살펴야 합니다. 이런 설명은 확인할 가능성이지 우리가 찾아낸 정답이 아닙니다. 다른 건강 기사에서 쉽게 받아들인 행동 권고를 이 사례에도 그대로 적용할 수 있는지 생각해 봅시다.

-   [실제 기사](https://m.seoul.co.kr/news/life/health-news/2025/04/06/20250406500104)
-   [원논문](https://pmc.ncbi.nlm.nih.gov/articles/PMC11923573/)
-   [DOI](https://doi.org/10.1002/alz.70072)

#### 자료를 읽을 때 기억할 점

모든 참여자를 18년간 추적한 것으로 설명하지 않는다. 원논문도 표본의 비대표성과 진단 관련 가능성을 논의한다. 학생의 혼인 상태나 가족관계를 묻지 않는다. 유머는 사람의 삶이 아니라 연구 해석의 비약에 둔다.

07 / 교육

#### “비디오게임 하는 아이들 더 똑똑해질 수 있다” \[연구+\]

#### 연구 방법 펼치기

세계일보 · 2022-10-26

게임을 시켰더니 똑똑해졌대요? ‘똑똑하다’는 뭘 쟀대요?

#### 연구자가 실제로 한 일

1.  ABCD 프로젝트에 등록한 9~10세 아이의 한 시점 자료를 분석했습니다.
2.  이미 게임을 하던 아이와 하지 않던 아이의 특정 인지과제 수행을 비교했습니다.
3.  게임을 시작할 조건을 연구자가 나눈 것은 아닙니다.

#### 이 자료로 말할 수 있는 것

이미 게임을 하던 아이와 하지 않던 아이 사이에 특정 인지과제 수행 차이가 관찰됐습니다. 게임을 시작하게 했을 때 지능이나 성적이 어떻게 바뀌는지까지 확인한 비교는 아닙니다.

#### 이 자료만으로는 말하기 어려운 것

이 비교만으로 아이에게 게임을 시키면 전반적인 지능이나 학업 능력이 좋아진다고 말할 수 없습니다.

#### 다른 설명과 남는 질문

원래 특정 인지과제를 잘하는 아이가 게임도 더 즐겼을 수 있지 않을까요?

게임 이용과 과제 수행에 함께 연결된 가정환경이나 다른 활동은 어떻게 다뤘을까요?

장기 추적 프로젝트의 자료를 썼다고 모든 논문이 시간에 따른 변화를 분석하는 것은 아닙니다. 이 분석은 등록 시점의 게임 이용과 인지과제 수행을 비교했습니다. ‘똑똑하다’는 넓은 말도 실제로 잰 억제 조절과 작업기억 과제로 좁혀 읽어야 하죠. 이 논문은 이후 철회·교체와 추가 정정을 거쳤습니다. 오래된 기사에 있는 숫자를 바로 옮기기보다 현재 논문이 무엇을 보고하는지 확인하는 연습에 써봅시다.

-   [실제 기사](https://www.segye.com/newsView/20221025515384)
-   [원논문](https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2797596)
-   [DOI](https://doi.org/10.1001/jamanetworkopen.2022.35721)

#### 자료를 읽을 때 기억할 점

논문은 2023년 철회 후 교체됐고 추가 정정도 있었다. 당시 기사와 현재판의 인원·일부 결과가 달라 옛 수치를 재사용하지 않는다. 기사 후반에도 인과관계를 판단할 수 없다는 설명이 있다. 철회·교체: https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2803642 추가 정정: https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2808061

08 / 교육

#### 유튜브 오래 보는 1살 아기…사회성 저하 뚜렷했다

#### 연구 방법 펼치기

아시아경제 · 2023-08-22

먼저 화면을 봤고 나중에 달라졌으면, 원인까지 확인한 겁니까?

#### 연구자가 실제로 한 일

1.  일본의 모자 7,097쌍을 대상으로 자료를 모았습니다.
2.  1세의 화면 이용시간과 2·4세의 발달 평가를 연결했습니다.
3.  화면을 보는 조건을 무작위로 나눈 것은 아닙니다.

#### 이 자료로 말할 수 있는 것

1세의 화면 이용시간과 이후 일부 발달 영역의 지연 사이에 관련성이 관찰됐습니다. 기존 발달 차이와 화면을 이용하게 된 사정도 더 살펴야 합니다.

#### 이 자료만으로는 말하기 어려운 것

이 연구만으로 유튜브를 오래 보게 하면 아이의 사회성이나 장기 문해력이 낮아진다고 확정할 수 없습니다.

#### 다른 설명과 남는 질문

화면을 보기 전의 발달 차이가 이후 이용시간과 발달 평가에 함께 연결됐을 수 있지 않을까요?

돌봄 여건이나 함께 화면을 보는 방식은 아이들 사이에서 어떻게 달랐을까요?

한 살 때 화면 이용을 묻고 두 살과 네 살 때 발달을 확인했다는 점은 한 번의 비교보다 더 많은 정보를 줍니다. 시간 순서를 본 것이니까요. 그래도 화면을 보기 전의 아이들이 모두 같았다고 말할 수는 없습니다. 연구에서 조사한 대상은 유튜브만이 아니라 화면 이용입니다. 발달 평가에서 확인한 영역도 장기 문해력 전체와 같지 않습니다. 먼저 측정했다는 점은 인정하면서, 아직 남은 설명이 무엇인지 함께 물어봅시다.

-   [실제 기사](https://view.asiae.co.kr/article/2023082208091300809)
-   [원논문](https://jamanetwork.com/journals/jamapediatrics/fullarticle/2808593)
-   [DOI](https://doi.org/10.1001/jamapediatrics.2023.3057)

#### 자료를 읽을 때 기억할 점

화면 이용을 유튜브만으로 좁히거나 발달 선별 점수를 모든 사회성·문해력·임상 진단과 섞지 않는다. 부모와의 대화는 이용 전의 차이일 수도 있고 이용 후 효과가 생기는 과정일 수도 있으므로 무조건 통제할 변수로 취급하지 않는다. 4세에 모든 차이가 해소됐다고 설명하지 않는다.

09 / 건강

#### 밤에 적게 자고, 낮잠 즐기는 습관… 뇌 노화 당긴다

#### 연구 방법 펼치기

헬스조선 · 2026-06-09

낮잠이 원인일까요, 건강이 달라져 낮잠이 늘어난 걸까요?

#### 연구자가 실제로 한 일

1.  UK Biobank 중·장년층 23,377명이 보고한 수면 행동을 분석했습니다.
2.  평균 8.8년 뒤 MRI에서 측정한 백질 고강도 신호 부피와 연결했습니다.
3.  낮잠을 자거나 줄이도록 조건을 나눈 연구는 아닙니다.

#### 이 자료로 말할 수 있는 것

일부 수면 행동은 나중에 측정한 뇌 MRI 지표와 관련됐습니다. 수면 행동 자체가 그 차이를 일으켰는지는 더 확인해야 합니다.

#### 이 자료만으로는 말하기 어려운 것

이 자료만으로 낮잠을 줄이면 뇌 노화를 늦추거나 치매를 예방할 수 있다고 말할 수 없습니다.

#### 다른 설명과 남는 질문

이미 진행 중이던 건강 변화가 수면 습관과 나중의 MRI 지표에 함께 연결됐을 수 있지 않을까요?

수면과 함께 달랐던 생활이나 건강 상태 가운데 충분히 측정하지 못한 것은 없었을까요?

먼저 수면을 물었고 평균 8.8년 뒤 뇌 영상을 확인했습니다. 시간 간격이 있다고 원인이 자동으로 밝혀지는 것은 아닙니다. 낮잠이 뇌의 변화를 일으켰을 수도 있지만, 이미 달라지던 건강 상태 때문에 낮잠이 늘었을 가능성도 살펴야 합니다. 실제로 분석한 결과는 MRI 지표입니다. 치매가 얼마나 생겼는지나 개인의 뇌가 얼마나 빨리 늙었는지를 직접 추적한 결과와 구분해야 제목을 어디까지 받아들일지 판단할 수 있습니다.

-   [실제 기사](https://health.chosun.com/site/data/html_dir/2026/06/09/2026060901785.html)
-   [원논문](https://alz-journals.onlinelibrary.wiley.com/doi/10.1002/alz.71457)
-   [DOI](https://doi.org/10.1002/alz.71457)

#### 자료를 읽을 때 기억할 점

백질 고강도 신호 부피와 실제 치매 발생, 개인별 뇌 노화 속도를 구분한다. 저자들은 관찰설계와 역인과, 남은 다른 요인의 가능성을 설명한다. 평균 8.8년을 모든 참여자의 동일한 추적 기간처럼 말하지 않는다. 낮잠의 건강상 효과 전체를 이 기사 하나로 판정하지 않는다.

10 / 건강

#### \[주말엔 운동\] 건강하려면 매일 운동? 주말에 몰아서 해도 사망 위험 '뚝'

#### 연구 방법 펼치기

아이뉴스24 · 2025-04-06

몰아서 운동하게 했대요, 원래 그렇게 움직이던 사람을 봤대요?

#### 연구자가 실제로 한 일

1.  UK Biobank 참여자의 신체활동을 일주일 동안 기기로 측정했습니다.
2.  활동을 1~2일에 집중한 집단 등의 이후 사망 자료를 비교했습니다.
3.  연구자가 운동 일정을 배정한 것은 아닙니다.

#### 이 자료로 말할 수 있는 것

이 관찰자료에서는 활동을 1~2일에 집중한 집단도 비활동 집단보다 사망 위험이 낮았습니다. 특정 운동 일정의 효과를 이 연구 하나로 모두 확정한 것은 아닙니다.

#### 이 자료만으로는 말하기 어려운 것

이 연구만으로 누구든 운동을 주말에 몰아서 하면 관찰된 만큼 사망 위험이 낮아진다고 보장할 수 없습니다.

#### 다른 설명과 남는 질문

원래 건강해서 운동할 수 있었던 사람이 비활동 집단과 달랐을 수 있지 않을까요?

기기로 측정한 일주일의 활동이 그 사람의 오랜 생활을 얼마나 잘 보여줄까요?

기기로 측정한 자료라면 기억에 의존한 응답보다 나은 점이 있습니다. 그래도 누가 어떤 운동을 할지는 연구자가 정하지 않았습니다. 원래 건강 상태나 운동할 여건이 다른 사람을 비교한 부분은 남아 있죠. 논문의 활동 집중 집단은 일주일 가운데 1~2일에 활동을 몰아서 한 사람을 뜻합니다. 반드시 토요일과 일요일에 운동했다는 말은 아닙니다. 측정이 더 정확해졌다는 점과 인과 주장의 범위는 따로 살펴야 합니다.

-   [실제 기사](https://inews24.com/view/tp/1830840)
-   [원논문](https://pmc.ncbi.nlm.nih.gov/articles/PMC12132846/)
-   [DOI](https://doi.org/10.1161/JAHA.124.039225)

#### 자료를 읽을 때 기억할 점

‘주말 전사’는 반드시 토요일·일요일 운동을 뜻하지 않는다. 기기로 측정했어도 조건을 배정한 실험으로 바뀌지 않는다. 이 연구의 한계를 운동 효과 전체의 부정으로 넓히지 않는다. 개인별 운동 처방을 제시하는 사례로 사용하지 않는다.

11 / 건강

#### “소셜미디어 많이 사용할수록 어린이 우울 증상도 증가”

#### 연구 방법 펼치기

연합뉴스 · 2025-05-22

늘어서 우울해졌는지, 우울해져 늘었는지 어떻게 더 살펴봤대요?

#### 연구자가 실제로 한 일

1.  9~10세에 등록한 아동 11,876명의 여러 시점 자료를 분석했습니다.
2.  한 아이 안에서 소셜미디어 이용이 변한 뒤 우울 증상이 어떻게 달라지는지 살폈습니다.
3.  우울 증상이 먼저 달라지고 이용이 변하는 반대 방향도 점검했습니다.

#### 이 자료로 말할 수 있는 것

이 종단 분석에서는 소셜미디어 이용 증가가 이후 우울 증상 증가에 앞서 나타났습니다. 시간과 방향을 더 살핀 결과이지만 측정하지 못한 다른 설명은 남아 있습니다.

#### 이 자료만으로는 말하기 어려운 것

이 연구만으로 모든 아동의 스마트폰 이용이 우울을 일으킨다거나 반대 방향의 영향은 어디에도 없다고 말할 수 없습니다.

#### 다른 설명과 남는 질문

같은 시기에 바뀐 생활환경이 소셜미디어 이용과 우울 증상에 함께 영향을 주었을 수 있지 않을까요?

이용시간과 증상을 보고하는 방식의 한계가 관계를 다르게 보이게 했을 가능성은 살폈을까요?

이번에는 원래 다른 아이들끼리 한 번 비교하는 데서 더 나아갔습니다. 같은 아이의 이용 변화와 이후 우울 증상을 여러 시점에서 살폈고 반대 방향도 점검했습니다. 이런 진전을 ‘어차피 상관관계’라는 말로 지워서는 안 됩니다. 그렇다고 측정하지 못한 다른 변화까지 모두 없어진 것도 아니죠. 소셜미디어 이용을 스마트폰 전체로 바꾸어 부르지 말고, 어떤 비교가 더해졌으며 무엇이 여전히 남는지 설명해 봅시다.

-   [실제 기사](https://www.yna.co.kr/view/AKR20250521072000017)
-   [원논문](https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2834349)
-   [DOI](https://doi.org/10.1001/jamanetworkopen.2025.11704)

#### 자료를 읽을 때 기억할 점

비교적 신중한 기사와 더 발전한 관찰설계를 보여주는 사례다. 이 분석에서 반대 방향이 뚜렷하지 않았다는 결과를 모든 경우에 역방향 영향이 없다는 주장으로 넓히지 않는다. 우울 증상을 우울증 진단·문해력과 섞지 않고 소셜미디어를 스마트폰 전체와 구분한다.

12 / 건강

#### \[사이테크+\] “인공 감미료도 인슐린 급증 유발…생쥐 혈관 염증 촉진 확인”

#### 연구 방법 펼치기

연합뉴스 · 2025-02-20

이번에는 실제로 먹였습니다. 그런데 생쥐입니다. 어디까지 말할까요?

#### 연구자가 실제로 한 일

1.  연구자가 아스파탐에 노출되는 조건을 바꾼 동물실험과 작동 과정 연구입니다.
2.  죽상동맥경화에 취약하도록 유전적으로 변형된 생쥐가 고지방·고콜레스테롤 먹이를 먹는 조건 등을 포함합니다.
3.  혈관의 변화와 인슐린을 거치는 염증 과정을 살폈습니다.

#### 이 자료로 말할 수 있는 것

이 실험은 연구에 사용한 생쥐와 노출 조건에서 아스파탐이 혈관 변화에 미치는 영향을 뒷받침합니다. 사람의 일상적 섭취에서도 같은 크기의 효과가 생기는지는 별도로 확인해야 합니다.

#### 이 자료만으로는 말하기 어려운 것

이 생쥐 실험만으로 사람이 일상적으로 마시는 모든 제로 음료가 같은 혈관 손상을 일으킨다고 말할 수 없습니다.

#### 다른 설명과 남는 질문

생쥐의 유전적 특성과 함께 준 먹이 조건이 달라도 같은 결과가 나올까요?

사람이 일상에서 먹는 양과 방식에도 같은 과정과 효과가 나타나는지 무엇으로 확인할까요?

앞의 사례를 보고 이번에도 ‘상관관계일 뿐’이라고 답하면 연구를 잘못 읽는 겁니다. 연구자가 실제로 아스파탐 노출 조건을 바꾸었습니다. 이제는 누구에게 어떤 조건으로 줬는지가 질문이 됩니다. 이 연구에는 특정한 유전적 특성과 먹이 조건의 생쥐가 포함됐습니다. 그 결과를 사람의 일상적인 음료 섭취에 옮기려면 추가 근거가 필요합니다. 기사 제목도 생쥐라고 밝혔으니, 그 범위를 넓힌 사람이 누구인지 돌아봅시다.

-   [실제 기사](https://www.yna.co.kr/view/AKR20250220000300017)
-   [원논문](https://pubmed.ncbi.nlm.nih.gov/39978336/)
-   [DOI](https://doi.org/10.1016/j.cmet.2025.01.006)

#### 자료를 읽을 때 기억할 점

제목부터 생쥐라고 밝힌 보도다. 사람 관찰연구로 잘못 분류하지 않는다. 인과적 근거의 존재와 사람에게 적용할 수 있는 범위를 구분한다. 이 사례로 감미료 안전성 전체를 판정하지 않는다. 연구기관 설명: https://news.ki.se/how-aspartame-affects-blood-vessels-in-mice

13 / 일과 조직

#### 재택+출퇴근=퇴사율 감소

#### 연구 방법 펼치기

동아일보 · 2024-06-14

이번에는 근무 방식을 나눴습니다. 이제 어떤 말을 더 할 수 있죠?

#### 연구자가 실제로 한 일

1.  Trip.com 직원 1,612명을 대상으로 6개월 동안 비교했습니다.
2.  생일의 홀짝으로 주 2일 재택을 포함한 혼합근무와 주 5일 사무실 근무 조건을 나눴습니다.
3.  퇴사율은 사무실 조건 7.2%, 혼합근무 조건 4.8%였습니다.

#### 이 자료로 말할 수 있는 것

이 기업의 실험에서는 주 2일 재택을 포함한 혼합근무 배정이 전면 사무실 근무 배정보다 퇴사율을 낮췄습니다. 관찰만 한 앞의 사례보다 원인을 말할 수 있는 근거가 강해졌습니다.

#### 이 자료만으로는 말하기 어려운 것

이 실험만으로 모든 산업과 직무에서 재택근무 일수를 늘리면 퇴사율이 같은 만큼 낮아진다고 말할 수 없습니다.

#### 다른 설명과 남는 질문

통근 부담이나 일하는 방식 가운데 어떤 변화가 퇴사를 줄이는 데 작용했는지는 어떻게 더 살펴볼까요?

다른 회사와 직무에서도 같은 근무 조건을 적용하면 비슷한 결과가 나올까요?

재택근무를 원래 좋아하던 사람과 그렇지 않은 사람을 골라 비교한 연구가 아닙니다. 직원의 근무 조건을 나누고 실제로 일하게 한 현장실험입니다. 그래서 이 회사의 이 조건에서는 혼합근무 배정이 퇴사율을 낮췄다고 말할 근거가 있습니다. 7.2%와 4.8%의 차이는 2.4%포인트입니다. 상대적으로 약 3분의 1 줄었다는 말과 구분해야 하죠. 근거가 더 강해졌으면 더 강하게 말하되, 다른 회사에도 같은 효과가 있다는 말까지 보태지는 맙시다.

-   [실제 기사](https://www.donga.com/news/It/article/all/20240614/125422800/2)
-   [원논문](https://pmc.ncbi.nlm.nih.gov/articles/PMC11208135/)
-   [DOI](https://doi.org/10.1038/s41586-024-07500-2)

#### 자료를 읽을 때 기억할 점

무작위 배정은 생일의 홀짝을 이용했다. 모든 산업·직무·재택 일수로 넓히지 않는다. 7.2%와 4.8%는 집계값이며 확인하지 않은 개인별 자료를 만들지 않는다. 절대 차이 2.4%포인트와 상대 감소 약 3분의 1을 구분한다. 같은 연구의 읽기 가능한 관련 보도: https://v.daum.net/v/WYriTYaVZf

#### 조금 더 읽어 보기

아래 사례 중 하나를 골라 기사와 논문의 방법 설명을 읽습니다. 기사 본문이 제목보다 신중하게 설명한 부분도 찾아보세요.

원래 제목, 실제로 한 비교, 고친 제목, 아직 남는 질문을 적습니다. 고칠 필요가 없다면 제목을 그대로 두고 이유를 설명하세요. ‘상관관계다’ 한마디로 끝내지 말고 연구자가 무엇을 했는지 말해 봅시다.

#### 활동 예시 · 전체 사례

화면에는 아침밥과 게임 예시를 보여드립니다. 전체 목록에 13개 사례와 정정 자료가 있습니다.

- [기사 · 제로 제품](https://science.ytn.co.kr/program/view.php?key=202509051109262147&mcd=0082) — “제로 제품 속 인공 감미료, 뇌 노화 1.6년 앞당긴다” · YTN 사이언스
- [논문 초록 · 제로 제품](https://pubmed.ncbi.nlm.nih.gov/40902134/?format=pubmed) — Association Between Consumption of Low- and No-Calorie Artificial Sweeteners and Cognitive Decline: An 8-Year Prospective Study · PubMed
- [DOI · 제로 제품](https://doi.org/10.1212/WNL.0000000000214023) — Association Between Consumption of Low- and No-Calorie Artificial Sweeteners and Cognitive Decline: An 8-Year Prospective Study · DOI 10.1212/WNL.0000000000214023 · DOI · 출판사 연결
- [학회 설명 · 제로 제품](https://www.aan.com/PressRoom/Home/PressRelease/5281) — 감미료 섭취와 인지 변화 연구에 대한 미국신경학회의 공식 설명 · American Academy of Neurology
- [기사 · 아침밥](https://www.edaily.co.kr/news/read?mediaCodeNo=257&newsId=02578086622420696) — 아침 꼭 챙겨 먹는 학생이 성적도 좋아진다 · 이데일리
- [논문 초록 · 아침밥](https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002553380) — Relationship between the Breakfast and Student’s Academic Achievement: Korea Youth Risk Behavior Web-based Survey, 2017 · KCI
- [DOI · 아침밥](https://doi.org/10.21215/kjfp.2019.9.1.71) — Relationship between the Breakfast and Student’s Academic Achievement: Korea Youth Risk Behavior Web-based Survey, 2017 · DOI 10.21215/kjfp.2019.9.1.71 · DOI · 출판사 연결
- [기사 · 아이의 미디어 이용](https://health.chosun.com/site/data/html_dir/2019/04/03/2019040302328.html) — 두돌 전에 스마트폰 주면 언어발달 늦어진다 · 헬스조선
- [논문 초록 · 아이의 미디어 이용](https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002211712) — Effect of Media Exposure to Language Development · KCI
- [DOI · 아이의 미디어 이용](https://doi.org/10.26815/jkcns.2017.25.1.34) — Effect of Media Exposure to Language Development · DOI 10.26815/jkcns.2017.25.1.34 · DOI · 출판사 연결
- [기사 · 커피](https://www.yna.co.kr/view/AKR20250107058500017) — “모닝커피, 심장 보호 탁월…심혈관 질환 사망 위험 31% 낮춰” · 연합뉴스
- [논문 · 커피](https://pmc.ncbi.nlm.nih.gov/articles/PMC11843000/) — Coffee drinking timing and mortality in US adults · PubMed Central
- [DOI · 커피](https://doi.org/10.1093/eurheartj/ehae871) — Coffee drinking timing and mortality in US adults · DOI 10.1093/eurheartj/ehae871 · DOI · 출판사 연결
- [기사 · 다크초콜릿](https://kormedi.com/1742392/) — “주5회, 다크초콜릿 먹어라”...'이 병' 위험 뚝 떨어진다고? · 코메디닷컴
- [논문 초록 · 다크초콜릿](https://pubmed.ncbi.nlm.nih.gov/39631943/?format=pubmed) — Chocolate intake and risk of type 2 diabetes: prospective cohort studies · PubMed
- [DOI · 다크초콜릿](https://doi.org/10.1136/bmj-2023-078386) — Chocolate intake and risk of type 2 diabetes: prospective cohort studies · DOI 10.1136/bmj-2023-078386 · DOI · 출판사 연결
- [기사 · 혼인 상태](https://m.seoul.co.kr/news/life/health-news/2025/04/06/20250406500104) — 치매 예방엔 “나 혼자 산다”가 답?…이혼하자 발병 위험 ‘뚝’ 이유는 · 서울신문
- [논문 · 혼인 상태](https://pmc.ncbi.nlm.nih.gov/articles/PMC11923573/) — Marital status and risk of dementia over 18 years: Surprising findings from the National Alzheimer's Coordinating Center · PubMed Central
- [DOI · 혼인 상태](https://doi.org/10.1002/alz.70072) — Marital status and risk of dementia over 18 years: Surprising findings from the National Alzheimer's Coordinating Center · DOI 10.1002/alz.70072 · DOI · 출판사 연결
- [기사 · 게임](https://www.segye.com/newsView/20221025515384) — “비디오게임 하는 아이들 더 똑똑해질 수 있다” \[연구+\] · 세계일보
- [논문 · 게임](https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2797596) — Association of Video Gaming With Cognitive Performance Among Children · JAMA Network
- [DOI · 게임](https://doi.org/10.1001/jamanetworkopen.2022.35721) — Association of Video Gaming With Cognitive Performance Among Children · DOI 10.1001/jamanetworkopen.2022.35721 · DOI · 출판사 연결
- [게임 연구 · 철회·교체](https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2803642) — 게임 연구의 철회·교체 공지 (2023) · JAMA Network Open
- [게임 연구 · 추가 정정](https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2808061) — 게임 연구의 추가 정정 공지 · JAMA Network Open
- [기사 · 영아 화면 이용](https://view.asiae.co.kr/article/2023082208091300809) — 유튜브 오래 보는 1살 아기…사회성 저하 뚜렷했다 · 아시아경제
- [논문 · 영아 화면 이용](https://jamanetwork.com/journals/jamapediatrics/fullarticle/2808593) — Screen Time at Age 1 Year and Communication and Problem-Solving Developmental Delay at 2 and 4 Years · JAMA Network
- [DOI · 영아 화면 이용](https://doi.org/10.1001/jamapediatrics.2023.3057) — Screen Time at Age 1 Year and Communication and Problem-Solving Developmental Delay at 2 and 4 Years · DOI 10.1001/jamapediatrics.2023.3057 · DOI · 출판사 연결
- [기사 · 수면](https://health.chosun.com/site/data/html_dir/2026/06/09/2026060901785.html) — 밤에 적게 자고, 낮잠 즐기는 습관… 뇌 노화 당긴다 · 헬스조선
- [논문 · 수면](https://alz-journals.onlinelibrary.wiley.com/doi/10.1002/alz.71457) — Associations of sleep behaviors with white matter hyperintensity volume in middle-aged to older adults · Alzheimer’s & Dementia · Wiley
- [DOI · 수면](https://doi.org/10.1002/alz.71457) — Associations of sleep behaviors with white matter hyperintensity volume in middle-aged to older adults · DOI 10.1002/alz.71457 · DOI · 출판사 연결
- [기사 · 운동](https://inews24.com/view/tp/1830840) — \[주말엔 운동\] 건강하려면 매일 운동? 주말에 몰아서 해도 사망 위험 '뚝' · 아이뉴스24
- [논문 · 운동](https://pmc.ncbi.nlm.nih.gov/articles/PMC12132846/) — Association of Accelerometer-Derived Physical Activity Pattern With the Risks of All-Cause, Cardiovascular Disease, and Cancer Death · PubMed Central
- [DOI · 운동](https://doi.org/10.1161/JAHA.124.039225) — Association of Accelerometer-Derived Physical Activity Pattern With the Risks of All-Cause, Cardiovascular Disease, and Cancer Death · DOI 10.1161/JAHA.124.039225 · DOI · 출판사 연결
- [기사 · 소셜미디어](https://www.yna.co.kr/view/AKR20250521072000017) — “소셜미디어 많이 사용할수록 어린이 우울 증상도 증가” · 연합뉴스
- [논문 · 소셜미디어](https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2834349) — Social Media Use and Depressive Symptoms During Early Adolescence · JAMA Network
- [DOI · 소셜미디어](https://doi.org/10.1001/jamanetworkopen.2025.11704) — Social Media Use and Depressive Symptoms During Early Adolescence · DOI 10.1001/jamanetworkopen.2025.11704 · DOI · 출판사 연결
- [기사 · 생쥐 실험](https://www.yna.co.kr/view/AKR20250220000300017) — \[사이테크+\] “인공 감미료도 인슐린 급증 유발…생쥐 혈관 염증 촉진 확인” · 연합뉴스
- [논문 초록 · 생쥐 실험](https://pubmed.ncbi.nlm.nih.gov/39978336/) — Sweetener aspartame aggravates atherosclerosis through insulin-triggered inflammation · PubMed
- [DOI · 생쥐 실험](https://doi.org/10.1016/j.cmet.2025.01.006) — Sweetener aspartame aggravates atherosclerosis through insulin-triggered inflammation · DOI 10.1016/j.cmet.2025.01.006 · DOI · 출판사 연결
- [연구기관 설명 · 생쥐](https://news.ki.se/how-aspartame-affects-blood-vessels-in-mice) — How aspartame affects blood vessels in mice · Karolinska Institutet
- [기사 · 혼합근무](https://www.donga.com/news/It/article/all/20240614/125422800/2) — 재택+출퇴근=퇴사율 감소 · 동아일보
- [논문 · 혼합근무](https://pmc.ncbi.nlm.nih.gov/articles/PMC11208135/) — Hybrid working from home improves retention without damaging performance · PubMed Central
- [DOI · 혼합근무](https://doi.org/10.1038/s41586-024-07500-2) — Hybrid working from home improves retention without damaging performance · DOI 10.1038/s41586-024-07500-2 · DOI · 출판사 연결

#### 원본 화면의 보조 문구

직접 읽고 고치기

자료 모두 보기

31 / 35

발표 · 1/1

발표 · 1/1 · 31 / 35

## 32\. A가 B에 미치는 영향.

내 연구계획서에도 이런 문장이 있지 않습니까?

#### 조금 더 읽어 보기

뉴스 제목을 고칠 때 썼던 기준을 자기 논문에도 적용해 봅시다. 무엇을 알고 싶은지와 자료로 무엇을 확인했는지부터 나눠 봅시다.

지금 가진 자료가 없다면 앞으로 모으려는 자료로 무엇까지 판단할 수 있을지 생각하면 됩니다.

#### 수업 질문 · 개념 참고

자기 연구의 주장을 돌아보기 위한 질문입니다.

- [상관·인과 교재](https://miguelhernan.org/whatifbook) — Hernán & Robins · Causal Inference: What If · Miguel Hernán · 저자 공식 페이지
- [질적 연구 · 과정추적](https://polisci.berkeley.edu/sites/default/files/people/u3827/2011%20Collier-Understanding%20Process%20Tracing%20with%20Addendum.pdf) — David Collier · Understanding Process Tracing (2011, 2019년 보충 설명 포함) · University of California, Berkeley · 저자 공개 PDF

#### 원본 화면의 보조 문구

내 논문으로 돌아오기

자료 모두 보기

32 / 35

발표 · 1/3

발표 · 1/3 · 32 / 35

## 33\. 알고 싶은 것과 알아낸 것은 구분합시다

설문이든 인터뷰든 자료가 보여준 것부터 말하면 됩니다.

01

#### 설문이나 실험을 한다면

누구와 누구를 비교했나요? 어느 쪽이 먼저였나요? 다른 설명은 어떻게 살폈나요?

02

#### 인터뷰나 관찰을 한다면

당사자는 무엇을 경험했다고 말했나요? 연구자인 나는 무엇을 확인했다고 말할 수 있나요? 다른 사례는 어떻게 설명하나요?

#### 조금 더 읽어 보기

한 번의 설문에서 SNS 이용과 외로움을 함께 물었다면 두 응답의 관계부터 설명할 수 있습니다. 그 자료만으로 이용이 외로움을 높였다고 단정하기는 어렵죠.

인터뷰 참여자가 커뮤니티를 경력 전환의 계기라고 설명했다면 그 경험을 정확하게 전할 수 있습니다. 커뮤니티가 전환을 일으켰다는 연구자의 주장에는 다른 근거가 더 필요할 수 있습니다.

모든 질적 연구를 실험으로 바꾸라는 뜻은 아닙니다. 자신이 하려는 주장이 무엇인지 먼저 분명히 합시다.

#### 수업용 예시 · 개념 참고

설문·인터뷰 예시는 수업용입니다. 아래는 연구방법 참고자료입니다.

- [상관·인과 교재](https://miguelhernan.org/whatifbook) — Hernán & Robins · Causal Inference: What If · Miguel Hernán · 저자 공식 페이지
- [질적 연구 · 과정추적](https://polisci.berkeley.edu/sites/default/files/people/u3827/2011%20Collier-Understanding%20Process%20Tracing%20with%20Addendum.pdf) — David Collier · Understanding Process Tracing (2011, 2019년 보충 설명 포함) · University of California, Berkeley · 저자 공개 PDF

#### 원본 화면의 보조 문구

내 논문으로 돌아오기

자료 모두 보기

33 / 35

발표 · 2/3

발표 · 2/3 · 33 / 35

## 34\. 내 주장을 여섯 줄로 다시 씁시다

더 약하게 쓰라는 뜻이 아닙니다. 자료가 받쳐 주는 만큼 정확하게 써보세요.

지금 하는 연구가 없으면 앞으로 해 보고 싶은 연구로 적어도 됩니다. 아직 자료를 모으지 않았다면 2번에는 모을 자료를, 3번에는 그 자료로 판단할 수 있을 범위를 적으세요. 확인하지 않은 결과를 이미 알아낸 것처럼 쓰지는 맙시다.

[읽으며 활동하기](/decks/correlation-vs-causation-2026-12-01/v1.1.0/index.html?viewMode=read#worksheet)

지금 하는 연구가 없으면 앞으로 해 보고 싶은 연구로 적어도 됩니다. 아직 자료를 모으지 않았다면 2번에는 모을 자료를, 3번에는 그 자료로 판단할 수 있을 범위를 적으세요. 확인하지 않은 결과를 이미 알아낸 것처럼 쓰지는 맙시다.

1\. 내가 원래 하려던 말은요?

‘A가 B에 영향을 미친다’처럼 원래 쓰려던 주장을 적어 보세요.

2\. 누구를, 언제, 어떻게 봤어요?

관찰·설문·실험·인터뷰에서 누굴 어떻게 살폈는지 적어 보세요. 자료가 없다면 계획을 쓰면 됩니다.

3\. 그 자료로 지금 어디까지 말할 수 있어요?

자료의 대상과 비교에 맞춰 주장을 써보세요. 고칠 필요가 없다면 유지해도 됩니다.

4\. 다른 이유로도 이렇게 나올 수 있나요?

가장 중요한 다른 설명 하나를 써보세요. 아직 확인된 원인처럼 단정하지는 맙시다.

5\. 그 다른 이유를 확인하려면 뭘 더 봐야 하죠?

4번에 적은 설명을 확인하려면 어떤 자료나 비교가 필요할까요?

6\. 그것까지 봐도 아직 못 하는 말은요?

그 자료까지 모아도 아직 확인하기 어려운 것은 무엇일까요?

쓴 내용은 이 브라우저에 자동으로 남습니다.

_발표 화면의 버튼: 여섯 문장 복사하기_

_발표 화면의 버튼: 활동 기록 내려받기_

교수님께 자동 제출되지는 않습니다. 과제로 낼 때는 저장한 파일을 수업에서 정한 방법으로 보내 주세요.

#### 조금 더 읽어 보기

가장 중요한 다른 설명 하나를 적고, 그 설명을 확인하려면 어떤 자료가 필요한지 연결해 보세요.

‘표본을 더 많이 모은다’고 썼다면 다시 물어봅시다. 사람 수가 늘면 방금 적은 다른 설명도 가릴 수 있나요?

#### 작성 활동 · 개념 참고

여섯 줄 양식은 이 수업의 활동지입니다. 링크는 주장과 근거를 점검하는 참고자료입니다.

- [상관·인과 교재](https://miguelhernan.org/whatifbook) — Hernán & Robins · Causal Inference: What If · Miguel Hernán · 저자 공식 페이지
- [질적 연구 · 과정추적](https://polisci.berkeley.edu/sites/default/files/people/u3827/2011%20Collier-Understanding%20Process%20Tracing%20with%20Addendum.pdf) — David Collier · Understanding Process Tracing (2011, 2019년 보충 설명 포함) · University of California, Berkeley · 저자 공개 PDF

#### 원본 화면의 보조 문구

내 논문으로 돌아오기

자료 모두 보기

34 / 35

발표 · 3/3

발표 · 3/3 · 34 / 35

## 35\. 그 뉴스, 보내기 전에

그래서, 어떻게 알아냈대?

다음에 보내려는 뉴스에도 지금 쓰는 논문에도 물어보세요.

_발표 화면의 버튼: 활동 기록 내려받기_

[읽으며 활동하기](/decks/correlation-vs-causation-2026-12-01/v1.1.0/index.html?viewMode=read#worksheet)

답은 이 브라우저에만 저장합니다. 서버나 다른 사람에게 보내지 않습니다.

_발표 화면의 버튼: 이 브라우저의 답 지우기_

제작: Achmage Presentation · Pele · ztd-charts / 문장 검수: Achmage OS humanizer

#### 조금 더 읽어 보기

남의 기사에 댔던 기준을 자기 연구에도 적용합시다. 방법을 읽고 누굴 비교했는지 확인하세요. 그 자료가 보여주는 만큼 말하면 됩니다.

이제 다음 기사에서 내가 먼저 확인할 질문 하나를 적어 보세요.

#### 마무리 질문 · 개념 참고

오늘의 기준을 다음 기사와 자기 연구에도 적용해 봅시다.

- [상관·인과 교재](https://miguelhernan.org/whatifbook) — Hernán & Robins · Causal Inference: What If · Miguel Hernán · 저자 공식 페이지
- [ASA · p값 설명](https://www.amstat.org/asa/files/pdfs/p-valuestatement.pdf) — The ASA’s Statement on p-Values: Context, Process, and Purpose (2016) · American Statistical Association · 공식 PDF
- [질적 연구 · 과정추적](https://polisci.berkeley.edu/sites/default/files/people/u3827/2011%20Collier-Understanding%20Process%20Tracing%20with%20Addendum.pdf) — David Collier · Understanding Process Tracing (2011, 2019년 보충 설명 포함) · University of California, Berkeley · 저자 공개 PDF

#### 원본 화면의 보조 문구

다음 뉴스에서

자료 모두 보기

커뮤니케이션조사방법론II · 안창현

35 / 35

발표 · 1/1

발표 · 1/1 · 35 / 35

