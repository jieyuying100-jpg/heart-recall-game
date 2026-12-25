const shapes={
  heart:'<path d="M12 21C7 17 2 13 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 5-5 9-10 13" fill="#ff506f"/><path d="M5 8q.3-2 2-2" stroke="#fff" stroke-width="1.5"/>',
  play:'<path d="m6 3 15 9-15 9z" fill="#5ad5b5"/>',
  crown:'<path d="M4 17 2 5l5 5 5-8 5 8 5-5-2 12zM5 20h14" fill="#ffcb45"/><path d="m12 10-1.5 2 1.5 2 1.5-2z" fill="#fa5574" stroke-width="1"/>',
  book:'<path d="M2 4q5-2 10 2 5-4 10-2v15q-6-1-10 2-4-3-10-2Z" fill="#ffa079"/><path d="M12 6v15M5 8l4 1m-4 3 4 1m6-4 4-1m-4 5 4-1"/>',
  gear:'<path fill="#90d8ea" d="m10 2-1 3-2 1-3-1-2 4 2 2v2l-2 2 2 4 3-1 2 1 1 3h4l1-3 2-1 3 1 2-4-2-2v-2l2-2-2-4-3 1-2-1-1-3Z"/><circle fill="#fffaed" cx="12" cy="12" r="3.5"/>',
  star:'<path d="m12 1 3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill="#ffdc67"/>',
  sound:'<path fill="#ff9d7a" d="M3 9h4l6-5v16l-6-5H3Z"/><path d="M16 8q4 4 0 8m3-11q6 7 0 14"/>',
  muted:'<path d="M3 9h4l6-5v16l-6-5H3Z" fill="#fff"/><path d="m16 9 6 6m0-6-6 6"/>',
  ghost:'<path fill="#c19bff" d="M3 21V11a9 9 0 0 1 18 0v10l-5-3-4 3-4-3Z"/><path d="M8 10l1 1m7-1-1 1" stroke-width="2.7"/>',
  help:'<path d="M7 8C6 1 18 1 17 8c0 4-5 3-5 7" stroke-width="3"/><circle cx="12" cy="20" r="1" fill="currentColor"/>',
  full:'<path d="M3 9V4h6m6 0h6v5m0 6v5h-6m-6 0H3v-5" stroke-width="2.6"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16" stroke-width="3"/>',
  x:'<path d="m5 5 14 14M19 5 5 19" stroke-width="3"/>',
  home:'<path d="M2 11 12 2l10 9h-3v10h-5v-7h-4v7H5V11Z" fill="#ffa47d"/>',
  pin:'<path d="M12 22Q4 15 4 10a8 8 0 1 1 16 0q0 5-8 12z" fill="#ff7396"/><circle cx="12" cy="10" r="3" fill="#fff"/>',
  undo:'<path d="m8 3-6 6 6 6V11h6q7 0 4 6-1 2-5 2h-1q7 3 10-3 2-9-8-9H8Z" fill="#ff8aaa"/>',
  chat:'<path d="M3 3h18v15h-9l-6 4v-4H3z" fill="#fff6da"/><path d="M7 10h.1m4.8 0h.2m4.8 0h.2" stroke-width="2.8"/>',
  next:'<path d="m8 4 8 8-8 8" stroke-width="3"/>'
}
export const icon=key=>'<svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9" fill="none" aria-hidden="true">'+shapes[key]+'</svg>'
export function addIcons(){document.querySelectorAll('[data-i]').forEach(el=>el.innerHTML=icon(el.dataset.i))}
