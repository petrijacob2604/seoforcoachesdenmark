const form = document.querySelector('#seo-form');
const titleInput = document.querySelector('#title');
const descriptionInput = document.querySelector('#description');
const titleCount = document.querySelector('#title-count');
const descriptionCount = document.querySelector('#description-count');

titleInput.addEventListener('input', () => {
  titleCount.textContent = titleInput.value.length;
});

descriptionInput.addEventListener('input', () => {
  descriptionCount.textContent = descriptionInput.value.length;
});

function includesKeyword(text, keyword) {
  return keyword && text.toLocaleLowerCase('da-DK').includes(keyword.toLocaleLowerCase('da-DK'));
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const url = document.querySelector('#page-url').value.trim();
  const keyword = document.querySelector('#keyword').value.trim();
  const title = titleInput.value.trim();
  const description = descriptionInput.value.trim();
  const heading = document.querySelector('#heading').value.trim();

  const checks = [
    { pass: url.startsWith('https://'), text: 'Brug en sikker URL, der starter med https://.' },
    { pass: keyword.length >= 3, text: 'Vælg ét tydeligt primært søgeord.' },
    { pass: title.length >= 30 && title.length <= 60, text: 'Hold SEO-titlen mellem 30 og 60 tegn.' },
    { pass: includesKeyword(title, keyword), text: 'Brug det primære søgeord naturligt i SEO-titlen.' },
    { pass: description.length >= 120 && description.length <= 160, text: 'Hold meta description mellem 120 og 160 tegn.' },
    { pass: includesKeyword(description, keyword), text: 'Brug det primære søgeord naturligt i meta description.' },
    { pass: heading.length >= 10 && heading.length <= 70, text: 'Skriv én klar H1-overskrift på 10–70 tegn.' },
    { pass: includesKeyword(heading, keyword), text: 'Brug det primære søgeord naturligt i H1-overskriften.' }
  ];

  const passed = checks.filter((check) => check.pass).length;
  const score = Math.round((passed / checks.length) * 100);
  const list = document.querySelector('#checks');
  list.replaceChildren();

  checks.forEach((check) => {
    const item = document.createElement('li');
    item.className = check.pass ? 'pass' : 'improve';
    item.textContent = `${check.pass ? '✓ Godt' : '• Kan forbedres'}: ${check.text}`;
    list.appendChild(item);
  });

  document.querySelector('#score').textContent = `${score}/100`;
  const results = document.querySelector('#results');
  results.hidden = false;
  results.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
