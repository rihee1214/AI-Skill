(() => {
  const main = document.querySelector('main');
  const chapter = location.pathname.split('/').pop();
  const isIndex = chapter === 'pstack-course.html';
  const isLesson = location.pathname.includes('/lessons/');
  const course = '../reference/pstack-course.html';
  const stages = [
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
    ]]
  ];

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
  const brand = link(course, 'pstack', 'course-brand');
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
