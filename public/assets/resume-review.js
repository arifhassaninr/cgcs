const form = document.querySelector('#resume-form');
const status = document.querySelector('#resume-status');
const results = document.querySelector('#resume-results');
const submit = form.querySelector('button');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const file = form.elements.resume.files[0];
  results.hidden = true;
  if (!file || file.size > 2 * 1024 * 1024 || !file.name.toLowerCase().endsWith('.pdf')) {
    status.textContent = 'Choose a PDF file up to 2 MB.';
    return;
  }
  if (!form.elements.consent.checked) return;

  submit.disabled = true;
  status.textContent = 'Reviewing your résumé…';
  try {
    const pdf = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result.split(',')[1]);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
    const response = await fetch('/api/resume-review', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pdf, consent: true }),
      signal: AbortSignal.timeout(51000),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || 'Online review is unavailable. Please try WhatsApp.');
    for (const key of ['summary', 'experience', 'careerGap']) {
      results.querySelector(`[data-review="${key}"]`).textContent = data[key];
    }
    const items = data.improvements.map((text) => {
      const item = document.createElement('li');
      item.textContent = text;
      return item;
    });
    results.querySelector('ul').replaceChildren(...items);
    results.hidden = false;
    status.textContent = 'Review ready.';
    form.reset();
  } catch (error) {
    status.textContent = error.name === 'TimeoutError'
      ? 'The review took too long. Please try again or contact CGC.'
      : (error.message || 'Could not read this file. Try another PDF or contact CGC.');
  } finally {
    submit.disabled = false;
  }
});
