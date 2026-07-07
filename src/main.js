import './style.css';
import { mark, lockup } from './logo.js';
import { palette } from './palette.js';

const heroLogo = document.querySelector('#logo-primary');
function renderHeroLogo() {
  const variant = document.body.classList.contains('theme-dark') ? 'dark' : 'light';
  heroLogo.innerHTML = lockup({ variant, size: 'lg' });
}
renderHeroLogo();
document.querySelector('#logo-lockup-light').innerHTML = lockup({ variant: 'light', size: 'md' });
document.querySelector('#logo-lockup-dark').innerHTML = lockup({ variant: 'dark', size: 'md' });
document.querySelector('#logo-mark').innerHTML = mark({ size: 56 });
document.querySelector('#logo-wordmark').innerHTML = lockup({ variant: 'light', size: 'sm' })
  .replace(/<svg[\s\S]*?<\/svg>/, ''); // wordmark-only card: strip the mark, keep the text lockup
document.querySelector('#logo-social').innerHTML = mark({ arcColor: '#F6EDE1', lineColor: '#F6EDE1', size: 32 });

const swatchGrid = document.querySelector('#swatch-grid');
swatchGrid.innerHTML = palette
  .map(
    (c) => `
      <div class="swatch">
        <div class="swatch-color" style="background:${c.hex}"></div>
        <div class="swatch-info">
          <strong>${c.name}</strong>
          <span class="mono">${c.hex}</span>
          <p>${c.usage}</p>
        </div>
      </div>
    `
  )
  .join('');

document.querySelector('.cup-sleeve-mark').innerHTML = mark({ arcColor: '#F6EDE1', lineColor: '#F6EDE1', size: 40 });
document.querySelector('.business-card-mark').innerHTML = mark({ size: 28 });

const toggle = document.querySelector('#theme-toggle');
toggle.addEventListener('click', () => {
  document.body.classList.toggle('theme-dark');
  renderHeroLogo();
});
