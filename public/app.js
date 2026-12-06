const $ = (id) => document.getElementById(id);
const show = (id) => { document.querySelectorAll('.screen:not(#splash)').forEach(s => s.classList.remove('active')); $(id).classList.add('active'); };

// Splash → main
setTimeout(() => { $('splash').style.display = 'none'; show('app'); }, 3000);

// Countries
COUNTRIES.forEach(([n, c]) => { const o = new Option(n, c); $('country').add(o); });
$('country').value = '242';
$('country').addEventListener('change', e => { $('dial').textContent = e.target.value; });

// API base: leave empty when served by the Node server.
// For the APK, set this to your hosted backend, e.g. 'https://your-server.com'
const API_BASE = '';

const steps = ['Connecting…', 'Looking up number…', 'Reading status…'];
$('form').addEventListener('submit', async (e) => {
  e.preventDefault();
  $('error').textContent = '';
  const phone = $('dial').textContent + $('number').value.replace(/\D/g, '').replace(/^0+/, '');
  show('checking');
  let i = 0; $('steps').textContent = steps[0];
  const t = setInterval(() => { i = (i + 1) % steps.length; $('steps').textContent = steps[i]; }, 900);
  const minWait = new Promise(r => setTimeout(r, 2600));
  try {
    const [res] = await Promise.all([
      fetch(API_BASE + '/api/check', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ phone }) }),
      minWait
    ]);
    const data = await res.json();
    clearInterval(t);
    if (!res.ok) throw new Error(data.error || 'Something went wrong.');
    $('icon').textContent = data.banned ? '' : '✅';
    $('msg').textContent = data.message;
    show('result');
  } catch (err) {
    clearInterval(t);
    show('app');
    $('error').textContent = err.message;
  }
});
$('again').addEventListener('click', () => { $('number').value = ''; show('app'); });
