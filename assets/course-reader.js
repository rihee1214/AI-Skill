(() => {
  const main = document.querySelector('main');
  const chapter = location.pathname.split('/').pop();
  const isLesson = location.pathname.includes('/lessons/');
  const courseId = chapter.includes('mattpocock') ? 'mattpocock' : chapter.includes('superpowers') ? 'superpowers' : 'pstack';
  const isIndex = chapter === courseId + '-course.html';
  const course = '../reference/' + courseId + '-course.html';
  const brandName = { mattpocock: 'Matt Pocock Skills', superpowers: 'Superpowers', pstack: 'pstack' }[courseId];
  const courses = {};
  courses.mattpocock = [
    ['개관', [
      ['0016-mattpocock-philosophy', '개관', 'Pocock이 본 문제'],
      ['0017-mattpocock-architecture', '구조', '구조와 흐름']
    ]],
    ['이해', [
      ['0018-mattpocock-grilling', '1장', '질문으로 생각 맞추기'],
      ['0019-mattpocock-shared-language', '2장', '공통 언어 정하기'],
      ['0020-mattpocock-beyond-talk', '3장', '대화로 풀리지 않는 질문'],
      ['0021-mattpocock-spec-and-tickets', '4장', '명세와 티켓'],
      ['0022-mattpocock-intake-and-big-work', '5장', '들어오는 일과 큰 일'],
      ['0023-mattpocock-implement-with-feedback', '6장', '피드백 루프로 구현하기'],
      ['0024-mattpocock-diagnosing-bugs', '7장', '어려운 버그 진단'],
      ['0025-mattpocock-review-and-pr', '8장', '리뷰와 PR'],
      ['0026-mattpocock-design-daily', '9장', '설계를 날마다 챙기기'],
      ['0027-mattpocock-environment-and-handoff', '10장', '환경을 고치고 일을 넘기기'],
      ['0028-mattpocock-writing-and-teaching', '11장', '에이전트를 위한 글쓰기와 배우기']
    ]]
  ];
  courses.superpowers = [
    ['개관', [
      ['0029-superpowers-philosophy', '개관', 'Vincent가 본 문제'],
      ['0030-superpowers-architecture', '구조', '구조와 흐름']
    ]],
    ['이해', [
      ['0031-superpowers-using-superpowers', '1장', '스킬부터 확인하기'],
      ['0032-superpowers-brainstorming', '2장', '만들기 전에 의도 끌어내기'],
      ['0033-superpowers-writing-plans', '3장', '구현 계획 쓰기'],
      ['0034-superpowers-worktrees-and-finishing', '4장', '작업 공간을 나누고 마무리하기'],
      ['0035-superpowers-executing', '5장', '계획을 실행하기'],
      ['0036-superpowers-tdd', '6장', '테스트 먼저 쓰기'],
      ['0037-superpowers-debugging', '7장', '원인부터 찾는 디버깅'],
      ['0038-superpowers-verify-and-review', '8장', '증거로 끝내고 리뷰 주고받기'],
      ['0039-superpowers-skills-and-diagnosis', '9장', '스킬을 만들고 세션을 진단하기']
    ]]
  ];
  courses.pstack = [
    ['개관', [
      ['0001-pstack-philosophy', '개관', 'Tan의 개발관'],
      ['0002-pstack-architecture', '구조', '구조와 사용 흐름']
    ]],
    ['이해 · 원칙 편', [
      ['0003-pstack-how-much-to-build', '1장', '얼마나 만들 것인가'],
      ['0004-pstack-when-to-redesign', '2장', '언제 설계를 다시 볼 것인가'],
      ['0005-pstack-where-state-lives', '3장', '상태·검사·호환성의 자리'],
      ['0006-pstack-what-counts-as-proof', '4장', '무엇을 증거로 삼을 것인가'],
      ['0007-pstack-delegation-and-lessons', '5장', '위임과 교훈 남기기']
    ]],
    ['이해 · 도구 편', [
      ['0008-pstack-entry-and-playbooks', '6장', '입구와 플레이북'],
      ['0009-pstack-understand-first', '7장', '고치기 전에 이해하기'],
      ['0010-pstack-design-before-code', '8장', '코드보다 먼저 설계하기'],
      ['0011-pstack-build-and-clean', '9장', '만들고 다듬기'],
      ['0012-pstack-prove-and-ship', '10장', '증명하고 내보내기'],
      ['0013-pstack-run-unattended', '11장', '맡겨 두고 자리 비우기'],
      ['0014-pstack-make-it-yours', '12장', '내 것으로 만들기']
    ]],
    ['판단', [
      ['0015-pstack-judgment-overview', '개관', '판단의 틀과 판단 지도']
    ]]
  ];
  const stages = courses[courseId];

  function element(tag, content, className) {
    const node = document.createElement(tag);
    if (content) node.textContent = content;
    if (className) node.className = className;
    return node;
  }
  function link(href, label, className) {
    const anchor = element('a', label, className);
    anchor.href = href;
    return anchor;
  }
  const shell = element('div', '', 'reader-shell');
  main.before(shell);
  const rail = element('aside', '', 'course-rail');
  shell.append(rail, main);
  main.id ||= 'course-main';
  main.tabIndex = -1;
  shell.before(link('#' + main.id, '본문으로 건너뛰기', 'skip-reader'));
  const brand = link(course, brandName, 'course-brand');
  if (!brandName.includes(' ') && brandName.length > 9) brand.classList.add('brand-long');
  brand.append(element('span', '자습 강의 노트'));
  const menu = element('details');
  const nav = element('nav');
  nav.setAttribute('aria-label', '강의 목차');
  rail.append(brand, menu);
  menu.append(element('summary', '강의 목차'), nav);
  for (const [stage, entries] of stages) {
    nav.append(element('p', stage, 'rail-stage'));
    for (const [slug, number, name] of entries) {
      const item = slug ? link('../lessons/' + slug + '.html', '') : element('span', '', 'planned');
      item.append(element('span', number, 'chapter-number'), element('span', slug ? name : name + ' (준비 중)'));
      if (slug && isLesson && chapter === slug + '.html') item.setAttribute('aria-current', 'page');
      nav.append(item);
    }
  }
  const desktop = matchMedia('(min-width: 861px)');
  const setMenu = () => { menu.open = desktop.matches; };
  setMenu();
  desktop.addEventListener('change', setMenu);

  // 좁은 화면에서 표를 행 단위로 쌓아 읽도록 열 이름을 칸마다 붙인다. 글은 바꾸지 않는다.
  for (const table of main.querySelectorAll('table')) {
    const wrap = element('div', '', 'table-wrap');
    table.before(wrap);
    wrap.append(table);
    if (table.querySelector('[rowspan], [colspan], .cell-label')) continue;
    const heads = [...table.querySelectorAll('thead th')].map(th => th.textContent.trim());
    table.classList.add('stack');
    if (heads.length < 3) continue;
    for (const row of table.querySelectorAll('tbody tr')) {
      [...row.children].forEach((cell, i) => {
        if (i > 0 && heads[i]) cell.dataset.label = heads[i];
      });
    }
  }

  if (isIndex) return;

  const bottomNav = main.querySelector(':scope > nav');
  if (bottomNav) {
    const tools = element('nav', '', 'study-tools');
    tools.setAttribute('aria-label', '관련 자료');
    bottomNav.classList.add('chapter-nav');
    bottomNav.setAttribute('aria-label', '강의 이동');
    for (const item of [...bottomNav.querySelectorAll('a')]) {
      if (item.textContent.startsWith('다음')) item.className = 'forward';
      else if (!/(이전|전체 목차|질문)/.test(item.textContent)) tools.append(item);
    }
    if (tools.childElementCount) bottomNav.before(tools);
    // 목차 순서를 따라 이전 장과 다음 장으로 가는 큰 버튼을 붙인다.
    const order = stages.flatMap(([, entries]) => entries.filter(([slug]) => slug));
    const here = order.findIndex(([slug]) => chapter === slug + '.html');
    const forward = bottomNav.querySelector('.forward');
    if (isLesson && here >= 0) {
      if (forward && order[here + 1]) forward.hidden = true;
      if (order[here - 1]) {
        for (const item of bottomNav.querySelectorAll('a')) {
          if (item.textContent.startsWith('이전')) item.hidden = true;
        }
      }
      const pager = element('div', '', 'chapter-pager');
      const step = (entry, label, className) => {
        const anchor = link('../lessons/' + entry[0] + '.html', '', className);
        anchor.append(element('span', label, 'pager-label'), element('span', entry[1] + ' · ' + entry[2], 'pager-title'));
        return anchor;
      };
      if (order[here - 1]) pager.append(step(order[here - 1], '이전', 'pager-prev'));
      if (order[here + 1]) pager.append(step(order[here + 1], '다음', 'pager-next'));
      else if (forward) {
        const last = link(forward.getAttribute('href'), '', 'pager-next');
        last.append(element('span', '다음', 'pager-label'), element('span', forward.textContent.replace(/^다음\s*·\s*/, ''), 'pager-title'));
        pager.append(last);
        forward.hidden = true;
      }
      if (pager.childElementCount) bottomNav.before(pager);
    }
  }
  if (!isLesson) return;
  const recall = main.querySelector('.recall');
  if (!recall) return;
  shell.classList.add('with-review');
  const original = document.createComment('복습 질문 위치');
  recall.before(original);
  const pane = element('aside', '', 'review-pane');
  pane.setAttribute('aria-label', '이 장의 복습');
  const title = recall.querySelector('h2');
  title.id ||= 'review-heading';
  const dialog = element('dialog', '', 'review-dialog');
  dialog.setAttribute('aria-labelledby', title.id);
  const close = element('button', '닫기', 'review-close');
  const open = element('button', '복습 열기', 'review-open');
  open.setAttribute('aria-haspopup', 'dialog');
  dialog.append(close);
  document.body.append(dialog);
  menu.before(open);
  shell.append(pane);
  const wide = matchMedia('(min-width: 1240px)');
  function placeReview() {
    if (wide.matches) pane.append(recall);
    else original.after(recall);
  }
  function layout() {
    if (dialog.open) dialog.close();
    placeReview();
  }
  layout();
  wide.addEventListener('change', layout);
  open.addEventListener('click', () => {
    dialog.append(recall);
    dialog.showModal();
    close.focus();
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', placeReview);
  dialog.addEventListener('click', event => {
    if (event.target.closest('a[href^="#"]')) {
      dialog.close();
      placeReview();
    }
  });
  window.addEventListener('beforeprint', () => {
    if (dialog.open) dialog.close();
    original.after(recall);
  });
  window.addEventListener('afterprint', placeReview);
})();
