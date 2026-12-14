# 1장 · 질문으로 생각 맞추기: grilling, grill-me, grill-with-docs

학습 기준 원본: Matt Pocock Skills · 플러그인 버전 `1.3.2` · 개별 버전 미표기 · 2026-12-02 수집 · `fe3b143d` · [원본 이력](수업별-원본-이력.md)

수업: [lessons/0018-mattpocock-grilling.html](../lessons/0018-mattpocock-grilling.html) · 복습 노트: [reference/0018-mattpocock-grilling.html](../reference/0018-mattpocock-grilling.html)

## 한 문단 요약

질문하는 방법은 모델 호출 스킬 grilling에 모아 두었습니다. grill-me와 grill-with-docs는 grilling을 부르는 한 줄짜리 사용자 호출 스킬입니다. grilling은 결정 사이의 관계를 설계 나무로 그립니다. 먼저 정할 사항이 모두 정해진 질문끼리 한 라운드로 묶고 각 질문에 번호와 추천 답변을 붙입니다. 코드에서 찾을 수 있는 사실은 하위 에이전트에게 알아보게 하고 결정은 사용자에게 묻습니다. 사용자가 확인하기 전에는 구현을 시작하지 않습니다. grill-me는 아무것도 남기지 않고 grill-with-docs는 domain-modeling을 함께 불러 용어와 일부 결정을 파일로 남깁니다. 질문 수에 상한을 두거나 하네스 고유의 질문 도구를 쓰자는 제안은 받아들이지 않습니다.

## 이 장에서 기억할 판단

1. 하나씩 물으면 오래 걸리고 한꺼번에 물으면 앞선 답에 따라 달라질 질문까지 섞이므로 Pocock은 에이전트가 다른 답을 기다릴 필요가 없는 질문만 한 라운드로 묶어 번호와 권하는 답을 붙여 묻고 답을 받은 뒤에 다음 질문을 고르게 했습니다. [[#참고문헌 2|2)]]
2. 다른 스킬에서 호출된 에이전트가 사용자 몫의 결정까지 내리자 Pocock은 코드로 확인할 수 있는 사실은 하위 에이전트에게 맡기고 결정은 사용자에게 물어 서로 같은 뜻으로 이해했는지 확인할 때까지 구현을 미루도록 했습니다. [[#참고문헌 3|3)]]
3. 질문이 너무 많다며 질문 수를 제한하거나 하네스의 질문 창을 쓰자는 요청이 거듭 들어왔지만 Pocock은 두 제안을 모두 거절하고 사용자가 대화로 분량을 조절하도록 해 에이전트는 계획에 아직 정하지 않은 부분이 있으면 채팅으로 계속 묻습니다. [[#참고문헌 4|4)]] [[#참고문헌 5|5)]]

## 기억할 원문

**Skill 도구를 두 번 불러 grilling과 domain-modeling을 실행하라.** [[#참고문헌 1|1)]]

grill-with-docs의 본문 전체입니다. 방법은 grilling 한 곳에서 고치고, 사용자가 부르는 스킬은 그것을 불러오기만 합니다. 그래서 이 한 줄짜리 스킬만 설치하면 작동하지 않고, 불러오기에 실패하면 권하는 답 없이 모든 질문을 한꺼번에 던지는 인터뷰가 나옵니다.

**지금 물을 수 있는 질문 전체를 한 라운드에 물어라. 질문마다 번호를 붙이고 권하는 답을 주어라.** [[#참고문헌 2|2)]]

앞선 결정이 모두 정해진 질문만 한꺼번에 묻습니다. 다른 질문의 답에 기대는 질문은 다음 라운드로 미룹니다. 이 묶음은 계산이 아니라 에이전트의 판단이라 틀릴 수 있고, 사용자가 알려 주면 그 가지를 다시 묻습니다.

**결정은 사용자의 몫이다. 하나씩 묻고 기다려라.** [[#참고문헌 3|3)]]

사실은 에이전트가 하위 에이전트로 찾고 결정은 사람이 합니다. 티켓을 해결하려고 grilling을 실행한 에이전트가 결정까지 스스로 답한 실패에서 나온 구분입니다.

**그릴링은 일부러 끝을 열어 두었다.** [[#참고문헌 4|4)]]

어떤 계획은 질문 셋, 어떤 계획은 쉰 개가 필요하니 상한을 두지 않습니다. 계획이 덜 정해져 질문이 많은 것은 의도한 결과입니다. 길면 멈추거나 마무리하자고 말로 조절하고, 쓸모없는 질문은 숫자가 아니라 스킬 문장에서 고칩니다.

**선택 창은 모델이 답이 미리 정해진 객관식 질문을 쓰게 만든다.** [[#참고문헌 5|5)]]

스킬은 어느 하네스에서나 같은 글로 쓸 수 있어야 하고, 선택 창은 사용자가 자기 말로 답하는 열린 질문 대신 모델이 객관식 질문을 쓰게 만듭니다. 원하는 사람은 자기 CLAUDE.md에 한 줄로 적습니다.

## 배운 개념

- 설계 나무: 한 결정에 그 결정에 달린 결정들이 가지로 뻗는 그림.
- 지금 물을 수 있는 질문(frontier): 앞서 정할 결정이 모두 정해진 질문. 한 라운드는 이것을 전부 묻고 답을 기다립니다. 문서에 따르면 질문 13개가 세 라운드쯤에 끝납니다.
- 라운드 형식: `❓ **Q1** - **제목**: 본문`, 권하는 답은 `➡️` 줄. “예”가 권한 답을 받아들이는 뜻이 되게 씁니다(1.3.2, 이슈 #706). 하나씩 묻고 싶으면 전역 CLAUDE.md에 `When grilling, ask one question at a time.`
- 확인 절차: 물을 질문이 없으면 끝나지만 사용자가 같은 이해를 확인하기 전에는 행동하지 않습니다.
- 사용자가 부르는 두 스킬: grill-me는 상태가 없고(파일 없음, 새 대화, 플랜 모드 끄기) 사용자의 수동성을 가장 경계합니다. grill-with-docs는 용어를 즉시 GLOSSARY.md에, 세 조건을 넘는 결정만 ADR에 남기고 나머지는 대화에만 남습니다. 그래서 같은 대화를 to-spec에 넘깁니다.
- 말로 답할 수 없는 질문: “긴 폼 하나냐 세 페이지냐”처럼 봐야 아는 질문은 prototype으로 넘깁니다(3장).

## 판단의 근거

- 원문: 공용 부품을 한 곳에 두어 라운드 방식을 넣자 grill-me, grill-with-docs, triage, wayfinder가 한꺼번에 바뀌었습니다. [[#참고문헌 6|6)]]
- 원문: 아무도 답하지 않은 세션은 사용자의 결정이 아니라 에이전트의 의견을 만든다고 보아 비동기 모드를 두지 않습니다. [[#참고문헌 3|3)]]
- 해석: pstack never-block-on-the-human도 제품의 방향은 사람에게 남깁니다. grilling은 그 결정이 올 때까지 에이전트를 기다리게 합니다([pstack 5장](../lessons/0007-pstack-delegation-and-lessons.html#never-block)).
- 배경지식(Pocock이 참고했다는 뜻이 아닌 연관 개념): Python graphlib의 `get_ready()`는 앞선 작업이 모두 끝난 작업을 한꺼번에 돌려주고, `done()`으로 끝났다고 표시하면 뒤를 잇는 작업이 나옵니다. 라운드와 닮았지만 grilling은 그 묶음을 판단으로 고릅니다. [[#참고문헌 7|7)]]
- 비용: 작은 변경에서는 라운드가 변경보다 길 수 있습니다. 품질이 모델(가장 좋은 모델을 쓰라고 함)과 스킬 불러오기에 달렸고, 결정 대부분이 대화에만 남는 것을 문서도 가장 심각한 미해결 불만으로 꼽습니다. [[#참고문헌 8|8)]]
- 판단 단계에서 다룰 질문: 질문을 계속하는 비용이 잘못 구현할 비용보다 커지는 경우는 언제인가? 질문마다 붙는 권하는 답은 사용자의 판단을 도울까, 고개만 끄덕이게 만들까?

## 복습 질문

[수업의 질문](../lessons/0018-mattpocock-grilling.html#recall): 동료가 “/grill-with-docs를 실행했더니 질문 스무 개가 추천 답도 없이 한꺼번에 왔어. ‘orders 테이블에 status 컬럼이 있나요?’ 같은 것까지 나한테 묻더라”라고 합니다. 이 세션이 grilling의 지시대로 진행되었다고 볼 수 있을까요? (가) 원문의 어느 구절에 비춰 어디가 어긋났는지, 그 구절이 왜 근거가 되는지 쓰세요. (나) 원인으로 무엇을 의심하고, 결론을 내리기 전에 무엇을 확인하겠습니까?

답의 뼈대: 원문이 요구한 행동에 비추면 권하는 답이 없는 것(질문마다 번호와 권하는 답을 붙이라는 지시) [[#참고문헌 2|2)]]과 status 컬럼처럼 찾아볼 수 있는 사실을 사용자에게 물은 것 [[#참고문헌 3|3)]]이 어긋납니다. 스무 개라는 숫자만으로는 어긋났다고 말할 수 없습니다. 계획이 덜 정해져 질문이 많은 것은 의도한 결과이기 때문입니다. [[#참고문헌 4|4)]] 원문은 이 증상을 두 스킬을 불러오지 못한 경우로 설명하고 어떤 스킬을 불러왔는지 직접 물으라고 합니다. [[#참고문헌 1|1)]] 그것이 원인이라는 판단은 그 확인을 거친 뒤에 내립니다. 설치 여부와 GLOSSARY.md 변경 여부를 함께 보는 것은 독자가 덧붙인 점검입니다.

## 참고문헌

개별 버전 미표기 · Matt Pocock Skills 플러그인 버전 1.3.2 · 2026-12-02 수집 · 원본 이력 fe3b143d. 원본 링크는 고정 커밋 fe3b143d813e0d9f0b22531e4e4c5f239745d643을 가리킵니다.

### 참고문헌 1

**한 줄짜리 두 스킬과 불러오기 실패** · “Call the Skill tool twice, for "grilling" and "domain-modeling".” (grill-with-docs 7번째 줄, 본문 전체) · “Call the Skill tool with "grilling".” (grill-me 7번째 줄)  
불러오기 실패는 docs/engineering/grill-with-docs.md 51번째 줄부터 52번째 줄까지. [skills/engineering/grill-with-docs/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/grill-with-docs/SKILL.md) · [인용 위치](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/grill-with-docs/SKILL.md#L7)

### 참고문헌 2

**라운드** · “Ask the whole frontier in one round: number each question and give your recommended answer.” (grilling SKILL.md 8번째 줄의 셋째 문장)  
형식은 10번째 줄부터 24번째 줄까지, 다음 라운드로 미루는 규칙은 26번째 줄, 판단으로 고른다는 한계는 docs/productivity/grilling.md 31번째 줄. [skills/productivity/grilling/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/productivity/grilling/SKILL.md) · [인용 위치](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/productivity/grilling/SKILL.md#L6-L30)

### 참고문헌 3

**사실과 결정** · “The _decisions_ are the user's: put each to them and wait.” (grilling SKILL.md 28번째 줄의 마지막 문장)  
실패 사례는 CHANGELOG.md 275번째 줄(#464), 비동기 모드가 없는 이유는 docs/productivity/grilling.md 64번째 줄. [인용 위치](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/productivity/grilling/SKILL.md#L28)

### 참고문헌 4

**질문 수 상한** · “Grilling is intentionally open-ended.” (.out-of-scope/question-limits.md 7번째 줄 첫 문장)  
두 탈출구는 11번째 줄부터 12번째 줄까지, 두 실패를 뒤섞는다는 지적은 14번째 줄. [.out-of-scope/question-limits.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/.out-of-scope/question-limits.md) · [인용 위치](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/.out-of-scope/question-limits.md#L7-L14)

### 참고문헌 5

**하네스 고유 질문 도구** · “Structured pickers push the model towards multiple-choice questions with pre-baked answers” (.out-of-scope/native-question-tool.md 9번째 줄 둘째 문장 앞부분)  
하네스 중립은 7번째 줄, 개인 설정 한 줄은 11번째 줄. [.out-of-scope/native-question-tool.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/.out-of-scope/native-question-tool.md) · [인용 위치](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/.out-of-scope/native-question-tool.md#L7-L11)

### 참고문헌 6

**공용 부품** · docs/productivity/grilling.md 55번째 줄 둘째 문장, 87번째 줄 첫 문장. [docs/productivity/grilling.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/productivity/grilling.md) · [인용 위치](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/docs/productivity/grilling.md#L55-L87)

### 참고문헌 7

**[배경지식] Python graphlib 문서** · “The class is designed to easily support parallel processing of the nodes as they become ready.” · 이 클래스는 노드가 준비되는 대로 병렬 처리하기 쉽게 설계되었다. [docs.python.org/3/library/graphlib.html](https://docs.python.org/3/library/graphlib.html) · 2026-12-13 열람

### 참고문헌 8

**비용** · docs/productivity/grill-me.md 68번째 줄(가장 좋은 모델), docs/engineering/grill-with-docs.md 55번째 줄(가장 심각한 미해결 불만). [인용 위치](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/docs/engineering/grill-with-docs.md#L55)
