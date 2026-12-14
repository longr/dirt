const categoryMenu = document.getElementById('categoryMenu');
const categoriesBtn = document.getElementById('categoriesBtn');
categoriesBtn.addEventListener('click', () => {
  const hidden = categoryMenu.classList.toggle('hidden');
  categoriesBtn.setAttribute('aria-expanded', String(!hidden));
});
// Close the dropdown after a category is selected.
categoryMenu.addEventListener('click', (event) => {
  if (event.target.closest('a[href]')) {
    categoryMenu.classList.add('hidden');
    categoriesBtn.setAttribute('aria-expanded', 'false');
  }
});
const flow = document.getElementById('flow');
if (flow) {
  const qs = JSON.parse(document.getElementById('categories-data').textContent);
  let answers = [];
  function render() {
    flow.replaceChildren();
    for (let i = 0; i < qs.length; i++) {
      const q = qs[i], answer = answers[i];
      const question = document.createElement('div');
      question.className = 'question'; question.textContent = q.question;
      flow.appendChild(question);
      const row = document.createElement('div'); row.className = 'row';
      const left = document.createElement('div');
      const centre = document.createElement('div'); centre.className = 'centre';
      for (const choice of ['yes', 'no']) {
        const button = document.createElement('button'); button.type = 'button';
        button.className = 'choice' + (answer === choice ? ' selected' : '');
        button.textContent = choice === 'yes' ? 'Yes' : 'No';
        button.setAttribute('aria-pressed', String(answer === choice));
        button.addEventListener('click', () => { answers = answers.slice(0, i); answers.push(choice); render(); });
        centre.appendChild(button);
      }
      const recommend = document.createElement('div'); recommend.className = 'recommend';
      if (answer !== undefined) {
        const arrow = document.createElement('span'); arrow.className = 'arrow'; arrow.textContent = '→'; arrow.setAttribute('aria-hidden', 'true');
        const link = document.createElement('a'); link.className = 'pill'; link.href = '#' + q.id;
        link.style.background = q.background; link.style.borderBottomColor = q.colour; link.textContent = q.title;
        recommend.append(arrow, link);
      }
      row.append(left, centre, recommend); flow.appendChild(row);
      if (answer === 'yes' && i < qs.length - 1) {
        const down = document.createElement('div'); down.className = 'down'; down.textContent = '↓'; down.setAttribute('aria-hidden', 'true'); flow.appendChild(down);
      }
      if (answer !== 'yes') break;
    }
  }
  render();
}
