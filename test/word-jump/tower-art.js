// Original tower emblems and articulated creatures. Drawing only.
const towerPic=(w,h,body)=>'<svg viewBox="0 0 '+w+' '+h+'" fill="none" stroke="#301847" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+body+'</svg>'
const keepPic=towerPic(86,100,`
 <path d="M43 28V3l26 8-26 9" stroke="#6d2550" fill="#fe4672"/><path d="M22 86l4-51h34l4 51" fill="#ffeeae"/>
 <path d="M43 14 20 41h46Z" fill="#d93863"/><path d="M30 35l13-16 3 6-8 10" fill="#ffc180" stroke="none"/>
 <path d="M5 94V50h10v9h9v-9h9v15h20V50h9v9h9v-9h10v44Z" fill="#ffc555"/>
 <path d="M11 65h15m34 0h15M39 55v-4q4-8 8 0v4Z" stroke="#753c6e" fill="#492555"/>
 <path d="M33 94V80q10-15 20 0v14" fill="#3d2b65"/><path d="M4 94h78" stroke="#ffe59b"/>
 <path d="M14 76h5m46 0h4" stroke="#c46e52"/>`)
const wingPic=`<g class="wing"><path fill="#8655de" d="M56 36Q35 6 4 10q17 14 12 37 17-7 22 12 9-10 20 0Z"/>
 <path fill="#ff71b5" stroke-width="2.7" d="M51 42Q30 18 16 17q8 10 6 22 14-2 18 10Z"/><path d="M22 21q9 5 12 19" stroke-width="2"/></g>`
const batPic=towerPic(140,84,`${wingPic}<g transform="translate(140 0) scale(-1 1)">${wingPic}</g>
 <path fill="#6a41bb" d="M46 40 43 5 63 21Q70 17 78 21L98 5 94 38Q112 68 79 73L70 81 60 73Q29 69 46 40Z"/>
 <path fill="#ff7fbe" stroke="none" d="m49 16 3 17 8-9Zm42 0-3 17-8-9Z"/>
 <ellipse fill="#392568" cx="70" cy="49" rx="27" ry="20"/>
 <g class="tMobEyes" fill="#ffed8a" stroke-width="2"><path d="M49 38 66 45Q51 56 49 38ZM91 38 74 45Q89 56 91 38Z"/></g>
 <path fill="white" stroke-width="2" d="M58 55h24l-6 10-5-9h-3l-5 9Z"/>
 <path fill="#ffce45" stroke-width="2" d="m70 17 6 10-6 6-6-6Z"/><path d="M49 52l4 2m34 0 4-2" stroke="#ff799e" stroke-width="3"/>`)
const frostPic=towerPic(94,98,`
 <path fill="#87dbff" d="M20 63 5 33l26 10L29 8l20 20L68 4l-2 35 24-10-13 37Z"/>
 <path fill="#fff" stroke="none" d="m15 42 11 6 3 9Zm20-20 12 13-6 9Zm28-4-1 15-10 5Z"/>
 <path fill="#b0f5ff" d="M16 62C20 26 74 21 78 61Q81 76 91 78 83 97 61 90L48 96 34 90Q8 97 3 77q8 0 13-15Z"/>
 <path fill="#4c97e7" stroke="none" d="M9 80q14-4 18-19 22 26 43-2 5 15 14 21-11 12-24 6L48 93 35 86Q17 92 9 80"/>
 <ellipse fill="#263a75" cx="47" cy="63" rx="25" ry="18"/><path class="tMobEyes" d="M36 56v8m22-8v8" stroke="#b6fff9" stroke-width="7"/>
 <path stroke="#ff9ac2" d="M27 68h5m30 0h5"/><path stroke="#b6fff9" stroke-width="3" d="M42 72q5-7 10 0"/>
 <path fill="white" stroke="none" d="M43 37q-14 1-17 13 9-7 16-7Z"/>`)
const chestPic=towerPic(98,80,`
 <g class="lid"><path fill="#ff5863" d="M6 38V26Q6 7 23 7h52q17 0 17 19v12Z"/>
 <path fill="#ffcc51" d="M13 37V20Q13 7 25 7h7Q24 12 24 24v13Zm72 0V20Q85 7 73 7h-7q8 5 8 17v13Z"/>
 <path stroke="#ffded7" d="M34 15h29"/></g>
 <path fill="#b83458" d="M7 34h84v37H7Z"/><path fill="#ffbf47" d="M6 31h86v11H6Zm3 12h12v23h56V43h12v30H9Z"/>
 <path fill="#ffe58b" d="M36 29h26v22L49 59l-13-8Z"/><path d="M49 40v8"/><path d="M11 35h19m38 0h19" stroke="#fff6c2" stroke-width="3"/>`)
const springPic=towerPic(90,56,`
 <path d="M17 13 65 27 24 35 67 44" stroke-width="9"/><path d="M17 13 65 27 24 35 67 44" stroke="#fff49e" stroke-width="4"/>
 <rect x="7" y="41" width="76" height="11" rx="5" fill="#ca4672"/><rect x="4" y="3" width="82" height="17" rx="8" fill="#ff507d"/>
 <path d="M14 8h60" stroke="#fff496"/><path d="M33 16 45 6l12 10" stroke="#fff" stroke-width="5"/>`)
