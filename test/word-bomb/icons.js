const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const names=['ソル','セレナ'],colors=['#57f3ee','#ff8eb9'];
const icons={
bookmark:'<path d="M7 4h18v24l-9-6-9 6Z" stroke="currentColor" stroke-width="2.5"/><path d="m11 13 3 3 7-7" stroke="currentColor" stroke-width="2.5"/>',
slow:'<g stroke="#102b41" stroke-width="1.4"><path d="M5 19l-4-3 1 5 4 1q-1 6 4 5l2-4h4l1 4q5 1 5-5c9 0 10-6 8-10-3-5-10-3-11 2Z" fill="#a1ffba"/><path d="M3 20C3 5 21 4 22 20Z" fill="#37b797"/><path d="M6 12l4 2 3-5 3 5 4-1m-10 1-1 5m7-5 2 5" stroke="#156674"/><path d="M3 19h19q3 4-10 4T3 19Z" fill="#ffe174"/></g><circle cx="26" cy="14" r="1.6" fill="#152942"/><path d="M27 18q1 1 3-.5" stroke="#152942" stroke-width="1.2"/>',
magnify:'<g stroke="currentColor" stroke-width="3"><circle cx="13" cy="13" r="10"/><path d="M21 21l8 8M8 13h10M13 8v10"/></g>',
overview:'<g stroke="currentColor" stroke-width="3"><circle cx="13" cy="13" r="10"/><path d="M21 21l8 8M8 13h10"/></g>',
battle:'<g fill="#ecfbff" stroke="#633051" stroke-width="1.2"><path d="M4 3l6 2 16 17-4 4L5 9Z"/><path d="M28 3l-6 2L6 22l4 4L27 9Z"/></g><path d="M6 6l17 18M26 6L9 24" stroke="#73c7ff" stroke-width="2"/><path d="M5 19l8 8m6 0 8-8M8 24l-5 5m21-5 5 5" stroke="#74374e" stroke-width="6"/><path d="M8 24l-5 5m21-5 5 5" stroke="#efac59" stroke-width="3"/><path d="M5 19l8 8m6 0 8-8" stroke="#ffea81" stroke-width="3.5"/>',
team:'<path fill="#ff668c" stroke="#682754" stroke-width="1.5" d="M13 27 3.7 17Q-3 9 4 5.5q5-3 9 2 5-6 10-2 6 5-1 13Z"/><path fill="#ffe284" stroke="#76425c" stroke-width="1.5" d="M21 29 12 20C6 13 15 6 21 13 29 5 35 15 29 21Z"/><path d="M4 11q0-3 3-3m6 9q0-3 3-3" stroke="white" stroke-width="2.3"/>',
play:'<path d="M8 4 26 16 8 28Z" stroke="currentColor" stroke-width="3" fill="currentColor"/>',
help:'<circle cx="16" cy="16" r="13" stroke="currentColor" stroke-width="3"/><path d="M11.4 12c0-6 10-6 10 0 0 3-5.4 3-5.4 7M16 24v.2" stroke="currentColor" stroke-width="3.6"/>',
book:'<path d="M2 6q9-2 14 2 6-4 14-2v21q-8-2-14 1-5-3-14-1ZM16 8v19" stroke="currentColor" stroke-width="2.7"/><path d="m6 12 6 1m-6 4 6 1m8-5 6-1m-6 6 6-1" stroke="currentColor" stroke-width="2"/>',
full:'<path d="M5 12V5h7m8 0h7v7M5 20v7h7m8 0h7v-7" stroke="currentColor" stroke-width="3.3"/>',
sound:'<path d="M3 12h5l8-7v22l-8-7H3Z" stroke="currentColor" stroke-width="2.2" fill="currentColor"/><path d="M21 11q5 5 0 10m4-15q9 10 0 20" stroke="currentColor" stroke-width="2.6"/>',
mute:'<path d="M3 12h5l8-7v22l-8-7H3Z" stroke="currentColor" stroke-width="2" fill="currentColor"/><path d="m21 12 8 8m-8 0 8-8" stroke="currentColor" stroke-width="3"/>',
back:'<path d="M15 6 5 16l10 10M6 16h21" stroke="currentColor" stroke-width="3.8"/>',
x:'<path d="m8 8 16 16M8 24 24 8" stroke="currentColor" stroke-width="4"/>',
pause:'<path d="M11 7v18M21 7v18" stroke="currentColor" stroke-width="6"/>',
left:'<path d="M26 13H15V6L4 16l11 10v-7h11Z" stroke="currentColor" fill="currentColor" stroke-width="2"/>',
jump:'<path d="M16 25V6M6 15 16 5l10 10M5 28h22" stroke="currentColor" stroke-width="3"/>',
bulb:'<path d="M12 23h8c0-6 6-6 6-12a10 10 0 0 0-20 0c0 6 6 6 6 12" fill="#ffde64" stroke="#fff2b0" stroke-width="1.6"/><path d="M13 27h6m-5 3h4M10 11q0-4 5-5" stroke="#fff" stroke-width="2"/>',
star:'<path d="m16 2 4.5 9 10 1.4-7.2 7 1.7 10-9-4.8-9 4.8 1.7-10-7.2-7L11.5 11Z" stroke="currentColor" fill="currentColor" stroke-width="2"/>',
paw:'<g fill="currentColor"><ellipse cx="5" cy="14" rx="3.4" ry="4.6" transform="rotate(-24 5 14)"/><ellipse cx="12" cy="8" rx="3.4" ry="4.9"/><ellipse cx="21" cy="8" rx="3.4" ry="4.9"/><ellipse cx="28" cy="14" rx="3.4" ry="4.6" transform="rotate(24 28 14)"/><path d="M7 22q9-16 18 0 5 10-7 6h-4Q2 32 7 22Z"/></g>',
swap:'<path d="M4 10h23l-6-6M28 22H5l6 6" stroke="currentColor" stroke-width="3"/>',
check:'<path d="m4 16 8 8L28 7" stroke="currentColor" stroke-width="5"/>'};
icons.right='<g transform="translate(32) scale(-1 1)">'+icons.left+'</g>';
