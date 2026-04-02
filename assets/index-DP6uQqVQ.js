(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})(),document.addEventListener(`DOMContentLoaded`,()=>{let e=document.getElementById(`curated-scroll`),t=document.getElementById(`details-modal`),n=document.getElementById(`modal-content`),r=document.getElementById(`close-modal`),i=[],a=[],o=[],s={text:``,genre:null,tags_location:null,tags_other:null,tags_era:null,online:null},c={genre:``,location:``,era:``,tags:``,online:``,event_category:``,event_location:``,event_when:``},l={category:null,location:null,when:null};async function u(){try{let[e,t,n]=await Promise.all([fetch(`data.csv?t=`+Date.now()),fetch(`data-videos.csv?t=`+Date.now()),fetch(`data-events.csv?t=`+Date.now())]);if(!e.ok||!t.ok||!n.ok)throw Error(`Data files not found`);i=d(await e.text()),a=d(await t.text()),o=d(await n.text()),M(i),M(a),m(i),b(a),S(o),C(o),g(),h(),v()}catch(t){console.error(`Error loading library data:`,t),e.innerHTML=`<div class="text-prussian/50 font-serif p-8 text-center w-full">Failed to load the collection. Please check your data files.</div>`}}function d(e){let t=e.trim().split(`
`),n=t[0].split(`,`).map(e=>e.trim());return t.slice(1).map(e=>{let t=[],r=``,i=!1;for(let n=0;n<e.length;n++){let a=e[n];a===`"`?i=!i:a===`,`&&!i?(t.push(r.trim()),r=``):r+=a}t.push(r.trim());let a={};return n.forEach((e,n)=>{let r=t[n]||``;r.startsWith(`"`)&&r.endsWith(`"`)&&(r=r.substring(1,r.length-1)),a[e]=r.replace(/""/g,`"`).trim()}),a})}function f(){m(i.filter(e=>p(e,s)))}function p(e,t){let n=!t.text||[e.title,e.author,e.region,e.description,e.genre].some(e=>(e||``).toLowerCase().includes(t.text)),r=!t.genre||t.genre===`genre_fiction`&&(e.genre||``).includes(`📘`)||t.genre===`genre_nonfiction`&&(e.genre||``).includes(`📓`)||t.genre===`genre_primary`&&(e.genre||``).includes(`📝`)||e.genre&&e.genre.toLowerCase().includes(t.genre.toLowerCase()),i=!t.tags_location||t.tags_location.startsWith(`region_`)&&(e.region||``).toLowerCase()===t.tags_location.replace(`region_`,``).toLowerCase()||e.tags_location&&e.tags_location.toLowerCase().includes(t.tags_location.toLowerCase()),a=!t.tags_other||e.tags_other&&e.tags_other.toLowerCase().includes(t.tags_other.toLowerCase()),o=!t.tags_era||e.tags_other&&e.tags_other.toLowerCase().includes(t.tags_era.toLowerCase()),s=!t.online||t.online===`libby`&&(e.ext_link||``).startsWith(`https://share.libbyapp`)||t.online===`online`&&e.ext_link&&!(e.ext_link||``).startsWith(`https://share.libbyapp`);return n&&r&&i&&a&&o&&s}function m(t){if(t.length===0){e.innerHTML=`<div class="text-prussian/50 font-serif italic py-12 text-center w-full">No items found matching this journey...<BR>Where else would you like to go?</div>`;return}e.innerHTML=t.map(e=>`
        <article class="w-[240px] shrink-0 snap-start flex flex-col cursor-pointer group" onclick="openItemDetails('${e.id}')">
            <!-- Image Area: Standardized floating book shape -->
            <div class="w-full h-[260px] relative flex items-center justify-center pt-4 pb-6">
                <div class="w-[160px] h-[225px] relative shadow-[12px_12px_25px_rgba(0,0,0,0.15)] transition-all duration-500 group-hover:scale-[1.05] group-hover:shadow-[18px_18px_35px_rgba(0,0,0,0.2)]">
                    <img src="${e.imagePath}" alt="${e.title}" class="w-full h-full object-cover opacity-95 group-hover:opacity-100 transition-opacity bg-white border border-gray-100/50">
                    
                    <!-- Labels anchored to the book specifically -->
                    ${e.isPrimarySource===`true`?`<div class="absolute top-2 left-2 bg-prussian text-white text-[8px] uppercase tracking-widest px-2 py-0.5 font-bold shadow-sm">Hidden Gem</div>`:``}
                </div>
            </div>

            <!-- Text Area: Clean white card with border (Expanded Clamping) -->
            <div class="bg-white border border-gray-200 shadow-xl p-6 flex-grow flex flex-col transition-all duration-500 group-hover:border-cerulean/30">
                <div class="flex flex-wrap gap-2 mb-3">
                    <span class="text-[9px] uppercase font-bold tracking-[0.2em] text-prussian border border-prussian/20 px-2 py-1 bg-cerulean/10 inline-block opacity-90">${e.region}</span>
                    <span class="text-[9px] uppercase font-bold tracking-[0.2em] text-prussian border border-prussian/20 px-2 py-1 bg-cerulean/10 inline-block opacity-90">${e.format}</span>
                </div>
                <h4 class="text-xl font-serif text-prussian mb-2 leading-tight line-clamp-5">
                    <span class="group-hover:bg-cerulean/60 transition-all px-1 -mx-1">${e.title}</span>
                </h4>
                <p class="text-xs text-prussian font-medium tracking-wide mb-4 opacity-60 uppercase">${e.author}</p>
                <p class="text-sm text-gray-600 leading-relaxed font-light mb-6 line-clamp-4 opacity-90">${e.description}</p>
                <div class="mt-auto flex justify-between items-center">
                    <span class="text-cerulean font-bold text-[10px] uppercase tracking-widest underline decoration-cerulean/30 underline-offset-4">Read More &rarr;</span>
                    ${T(e.id)?`<svg class="w-4 h-4 text-prussian" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>`:``}
                </div>
            </div>
        </article>
    `).join(``)}function h(){document.addEventListener(`click`,e=>{e.target.closest(`.custom-dropdown`)||document.querySelectorAll(`.passport-dropdown-menu`).forEach(e=>e.classList.remove(`open`))}),window.toggleEventDropdown=e=>{let t=document.getElementById(`menu-event-${e}`),n=t.classList.contains(`open`);if(document.querySelectorAll(`.passport-dropdown-menu`).forEach(e=>e.classList.remove(`open`)),!n){t.classList.add(`open`),c[`event_${e}`]=``;let n=t.querySelector(`.dropdown-search`);n&&(n.value=``,setTimeout(()=>n.focus(),50)),C(o)}},window.onEventDropdownSearch=(e,t)=>{c[`event_${e}`]=t.toLowerCase(),C(o)},window.clearEventFilters=()=>{l.category=null,l.location=null,l.when=null,C(o),w()}}window.toggleDropdown=e=>{let t=document.getElementById(`menu-${e}`),n=t.classList.contains(`open`);if(document.querySelectorAll(`.passport-dropdown-menu`).forEach(e=>e.classList.remove(`open`)),!n){t.classList.add(`open`),c[e===`tags_location`?`location`:e===`tags_other`?`tags`:e===`tags_era`?`era`:e]=``;let n=t.querySelector(`.dropdown-search`);n&&(n.value=``,setTimeout(()=>n.focus(),50)),g()}},window.onDropdownSearch=(e,t)=>{c[e]=t.toLowerCase(),g()};function g(){let e=document.getElementById(`scroll-filter-genre`),t=document.getElementById(`scroll-filter-location`),n=document.getElementById(`scroll-filter-tags`),r=()=>s.genre===`genre_fiction`?`📘 All Fiction`:s.genre===`genre_nonfiction`?`📓 All Non-Fiction`:s.genre===`genre_primary`?`📝 All Primary Sources`:s.genre||`All Genres`,a=()=>{if(s.tags_location&&s.tags_location.startsWith(`region_`)){let e=s.tags_location.replace(`region_`,``);return`All ${e.charAt(0).toUpperCase()+e.slice(1)}`}return s.tags_location||`All Places`},o=(e,t)=>{let n=document.getElementById(e);n&&(n.textContent=t)};o(`current-genre`,r()),o(`current-location`,a()),o(`current-tags`,s.tags_other||`All Tags`),o(`current-era`,s.tags_era||`All Eras`);let l=(e,t,n)=>{let r=document.querySelector(e);r&&r.classList.toggle(t,n)};l(`#dropdown-genre button`,`active`,!!s.genre),l(`#dropdown-location button`,`active`,!!s.tags_location),l(`#dropdown-tags button`,`active`,!!s.tags_other),l(`#dropdown-era button`,`active`,!!s.tags_era);let u=e=>{let t=i.flatMap(t=>(t[e]||``).split(`|`).map(e=>e.trim())).filter(Boolean);return[...new Set(t)].sort((e,t)=>{let n=/^[⭐🌟✨⭐️]/,r=n.test(e),i=n.test(t);if(r&&!i)return-1;if(!r&&i)return 1;let a=!/^[a-zA-Z0-9]/.test(e),o=!/^[a-zA-Z0-9]/.test(t);return a&&!o?-1:!a&&o?1:e.localeCompare(t,void 0,{sensitivity:`base`,numeric:!0})})},d=u(`genre`),f=u(`tags_location`),m=u(`tags_other`),h=/\bera\b/i,g=m.filter(e=>h.test(e)),v=m.filter(e=>!h.test(e)),y=(e,t,n,r)=>{let a=c[r]||``,o=e.filter(e=>{if(s[t]===e)return!0;let n={...s,[t]:e};return i.some(e=>p(e,n))}).filter(e=>e.toLowerCase().includes(a)),l=`All ${n}`,u=l.toLowerCase().includes(a)?`<button class="scroll-filter-btn ${s[t]?``:`active`}" onclick="toggleScrollFilter('${t}', null)">${l}</button>`:``,d=``;if(t===`genre`){let e=i.some(e=>p(e,{...s,genre:`genre_fiction`})),t=i.some(e=>p(e,{...s,genre:`genre_nonfiction`})),n=i.some(e=>p(e,{...s,genre:`genre_primary`}));e&&`all fiction`.includes(a)&&(d+=`<button class="scroll-filter-btn btn-aggregate pl-6 ${s.genre===`genre_fiction`?`active`:``}" onclick="toggleScrollFilter('genre', 'genre_fiction')">📘 All Fiction</button>`),t&&`all non-fiction`.includes(a)&&(d+=`<button class="scroll-filter-btn btn-aggregate pl-6 ${s.genre===`genre_nonfiction`?`active`:``}" onclick="toggleScrollFilter('genre', 'genre_nonfiction')">📓 All Non-Fiction</button>`),n&&`all primary sources`.includes(a)&&(d+=`<button class="scroll-filter-btn btn-aggregate pl-6 ${s.genre===`genre_primary`?`active`:``}" onclick="toggleScrollFilter('genre', 'genre_primary')">📝 All Primary Sources</button>`),d&&=`<div class="mb-1 pb-1 border-b border-sage/10">${d}</div>`}return t===`tags_location`&&([...new Set(i.map(e=>e.region).filter(Boolean))].sort((e,t)=>e.toLowerCase()===`global`?-1:t.toLowerCase()===`global`?1:e.localeCompare(t)).forEach(e=>{let t=`region_${e}`,n=`all ${e}`;i.some(e=>p(e,{...s,tags_location:t}))&&n.toLowerCase().includes(a)&&(d+=`<button class="scroll-filter-btn btn-aggregate pl-6 ${s.tags_location===t?`active`:``}" onclick="toggleScrollFilter('tags_location', '${t}')">All ${e}</button>`)}),d&&=`<div class="mb-1 pb-1 border-b border-sage/10">${d}</div>`),o.length===0&&a?d+`<div class="px-3 py-4 text-[10px] text-prussian/30 italic font-serif">No ${n.toLowerCase()} found...</div>`:u+d+o.map(e=>`
        <button class="scroll-filter-btn ${s[t]===e?`active`:``}" 
                onclick="toggleScrollFilter('${t}', '${e.replace(/'/g,`\\'`)}')">
          ${e}
        </button>
      `).join(``)};e.innerHTML=y(d,`genre`,`Genres`,`genre`),t.innerHTML=y(f,`tags_location`,`Places`,`location`),n.innerHTML=y(v,`tags_other`,`Tags`,`tags`);let b=document.getElementById(`scroll-filter-era`);b&&(b.innerHTML=y(g,`tags_era`,`Eras`,`era`)),_()}window.setOnlineFilter=e=>{s.online=e===`all`?null:e,_(),f()};function _(){let e=s.online||`all`;document.querySelectorAll(`.nav-segment`).forEach(t=>{t.classList.toggle(`active`,t.id===`pill-${e}`)})}window.toggleScrollFilter=(e,t)=>{s[e]=t,document.querySelectorAll(`.passport-dropdown-menu`).forEach(e=>e.classList.remove(`open`)),g(),f()},window.clearAllFilters=()=>{s.genre=null,s.tags_location=null,s.tags_other=null,s.tags_era=null,s.online=null,_(),g(),f()};function v(){let t=document.getElementById(`scroll-left`),n=document.getElementById(`scroll-right`),r=document.getElementById(`video-scroll-left`),i=document.getElementById(`video-scroll-right`),a=document.getElementById(`video-scroll-container`);t&&n&&(t.onclick=()=>{e.scrollBy({left:-272,behavior:`smooth`})},n.onclick=()=>{e.scrollBy({left:272,behavior:`smooth`})}),r&&i&&a&&(r.onclick=()=>{a.scrollBy({left:-352,behavior:`smooth`})},i.onclick=()=>{a.scrollBy({left:352,behavior:`smooth`})});let o=document.getElementById(`event-scroll-left`),s=document.getElementById(`event-scroll-right`),c=document.getElementById(`events-grid`);o&&s&&c&&(o.onclick=()=>{c.scrollBy({left:-320,behavior:`smooth`})},s.onclick=()=>{c.scrollBy({left:320,behavior:`smooth`})})}function y(e){let t=new Date(e);return new Intl.DateTimeFormat(`en-GB`,{weekday:`short`,day:`numeric`,month:`long`}).format(t)}function b(e){let t=document.getElementById(`video-scroll-container`);if(t){if(e.length===0){t.innerHTML=`<div class="text-prussian/50 font-serif italic py-12 text-center w-full">No multimedia journeys found at this time...</div>`;return}t.innerHTML=e.map(e=>{let t=(e.tags_location||``).split(`|`).map(e=>e.trim()).filter(Boolean),n=(e.tags_other||``).split(`|`).map(e=>e.trim()).filter(Boolean),r=t.map(e=>`<span class="bg-ochre/10 text-ochre border border-ochre/20 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider transition-colors hover:bg-ochre/20">${e}</span>`).join(``),i=n.map(e=>`<span class="bg-dusk/10 text-dusk border border-dusk/20 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider transition-colors hover:bg-dusk/20">${e}</span>`).join(``);return`
        <article class="w-[320px] shrink-0 snap-start flex flex-col group">
            <div class="w-full aspect-video bg-offwhite relative border-[3px] border-white shadow-lg overflow-hidden portal-card mb-4">
                <iframe class="w-full h-full" src="https://www.youtube.com/embed/${e.youtube_id}" title="${e.title}" frameborder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            </div>
            <div class="h-[3rem] mb-2">
                <h4 class="text-lg font-serif text-prussian leading-tight line-clamp-2">${e.title}</h4>
            </div>
            <p class="text-xs text-prussian font-medium tracking-wide mb-4 opacity-60 uppercase">${e.author}</p>
            <div class="flex flex-wrap gap-2">
                ${r}
                ${i}
            </div>
        </article>
      `}).join(``)}}function x(e,t){let n=!t.category||e.category===t.category,r=!t.location||e.location===t.location,i=!0;if(t.when){let n=new Date(e.date);i=new Intl.DateTimeFormat(`en-GB`,{month:`long`,year:`numeric`}).format(n)===t.when}return n&&r&&i}function S(e){let t=document.getElementById(`events-grid`);if(t){if(e.length===0){t.innerHTML=`<div class="text-prussian/30 font-serif italic py-12 text-center w-full col-span-full">No events matching your search...</div>`;return}t.innerHTML=e.filter(e=>e.date).sort((e,t)=>new Date(e.date)-new Date(t.date)).slice(0,12).map(e=>{let t=y(e.date);return`
        <div class="event-card group shrink-0">
          <!-- Top zone -->
          <div class="event-card__top">
            <!-- Grid background SVG -->
            <svg class="event-card__grid" viewBox="0 0 320 155" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <!-- major lines -->
              <line x1="0" y1="31"  x2="320" y2="31"  stroke="rgba(42,157,197,0.18)" stroke-width="0.75"/>
              <line x1="0" y1="62"  x2="320" y2="62"  stroke="rgba(42,157,197,0.18)" stroke-width="0.75"/>
              <line x1="0" y1="93"  x2="320" y2="93"  stroke="rgba(42,157,197,0.18)" stroke-width="0.75"/>
              <line x1="0" y1="124" x2="320" y2="124" stroke="rgba(42,157,197,0.18)" stroke-width="0.75"/>
              <line x1="64"  y1="0" x2="64"  y2="155" stroke="rgba(42,157,197,0.18)" stroke-width="0.75"/>
              <line x1="128" y1="0" x2="128" y2="155" stroke="rgba(42,157,197,0.18)" stroke-width="0.75"/>
              <line x1="192" y1="0" x2="192"  y2="155" stroke="rgba(42,157,197,0.18)" stroke-width="0.75"/>
              <line x1="256" y1="0" x2="256" y2="155" stroke="rgba(42,157,197,0.18)" stroke-width="0.75"/>
              <!-- minor lines -->
              <line x1="0" y1="15"  x2="320" y2="15"  stroke="rgba(42,157,197,0.07)" stroke-width="0.5"/>
              <line x1="0" y1="46"  x2="320" y2="46"  stroke="rgba(42,157,197,0.07)" stroke-width="0.5"/>
              <line x1="0" y1="77"  x2="320" y2="77"  stroke="rgba(42,157,197,0.07)" stroke-width="0.5"/>
              <line x1="0" y1="108" x2="320" y2="108" stroke="rgba(42,157,197,0.07)" stroke-width="0.5"/>
              <line x1="0" y1="139" x2="320" y2="139" stroke="rgba(42,157,197,0.07)" stroke-width="0.5"/>
              <line x1="32"  y1="0" x2="32"  y2="155" stroke="rgba(42,157,197,0.07)" stroke-width="0.5"/>
              <line x1="96"  y1="0" x2="96"  y2="155" stroke="rgba(42,157,197,0.07)" stroke-width="0.5"/>
              <line x1="160" y1="0" x2="160" y2="155" stroke="rgba(42,157,197,0.07)" stroke-width="0.5"/>
              <line x1="224" y1="0" x2="224" y2="155" stroke="rgba(42,157,197,0.07)" stroke-width="0.5"/>
              <line x1="288" y1="0" x2="288" y2="155" stroke="rgba(42,157,197,0.07)" stroke-width="0.5"/>
            </svg>

            <!-- Compass icon SVG -->
            <svg class="event-card__icon" viewBox="0 0 72 72" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <circle cx="36" cy="36" r="32" fill="none" stroke="rgba(42,157,197,0.4)"  stroke-width="1"/>
              <circle cx="36" cy="36" r="25" fill="none" stroke="rgba(42,157,197,0.2)"  stroke-width="0.75"/>
              <circle cx="36" cy="36" r="5"  fill="none" stroke="rgba(42,157,197,0.55)" stroke-width="1.2"/>
              <circle cx="36" cy="36" r="2"  fill="rgba(224,244,251,0.75)"/>
              <line x1="36" y1="4"  x2="36" y2="68" stroke="rgba(42,157,197,0.22)" stroke-width="0.75"/>
              <line x1="4"  y1="36" x2="68" y2="36" stroke="rgba(42,157,197,0.22)" stroke-width="0.75"/>
              <line x1="13" y1="13" x2="59" y2="59" stroke="rgba(42,157,197,0.11)" stroke-width="0.5"/>
              <line x1="59" y1="13" x2="13" y2="59" stroke="rgba(42,157,197,0.11)" stroke-width="0.5"/>
              <!-- N needle (bright) -->
              <polygon points="36,5 32,30 36,25 40,30" fill="rgba(224,244,251,0.85)"/>
              <!-- S needle (faded) -->
              <polygon points="36,67 32,42 36,47 40,42" fill="rgba(42,157,197,0.4)"/>
              <!-- E needle -->
              <polygon points="67,36 42,32 47,36 42,40" fill="rgba(42,157,197,0.4)"/>
              <!-- W needle -->
              <polygon points="5,36 30,32 25,36 30,40"  fill="rgba(42,157,197,0.4)"/>
              <!-- N tick and label -->
              <line x1="36" y1="4" x2="36" y2="9" stroke="rgba(224,244,251,0.7)" stroke-width="2"/>
              <text x="36" y="3" text-anchor="middle" font-size="6" fill="rgba(224,244,251,0.65)" font-family="sans-serif" font-weight="500">N</text>
              <!-- E/W ticks -->
              <line x1="68" y1="36" x2="63" y2="36" stroke="rgba(42,157,197,0.35)" stroke-width="1"/>
              <line x1="4"  y1="36" x2="9"  y2="36" stroke="rgba(42,157,197,0.35)" stroke-width="1"/>
              <line x1="36" y1="68" x2="36" y2="63" stroke="rgba(42,157,197,0.35)" stroke-width="1"/>
            </svg>

            <span class="event-card__type">${e.category}</span>
            <h4 class="event-card__title">
              <span class="event-card__title-highlight">${e.title}</span>
            </h4>
          </div>

          <!-- Cerulean divider -->
          <div class="event-card__divider"></div>

          <!-- Bottom zone -->
          <div class="event-card__bottom">
            <dl class="event-card__meta">
              <div class="event-card__meta-row">
                <dt class="event-card__meta-label">When</dt>
                <dd class="event-card__meta-value">${t}<br>${e.time}</dd>
              </div>
              <div class="event-card__meta-row">
                <dt class="event-card__meta-label">Where</dt>
                <dd class="event-card__meta-value">
                  ${e.lat_lon?`
                    <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${e.location} ${e.lat_lon}`)}" 
                       target="_blank" 
                       rel="noopener noreferrer" 
                       class="event-card__location-link">
                      <svg class="event-card__pin-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                      </svg>
                      ${e.location}
                    </a>
                  `:e.location}
                </dd>
              </div>
            </dl>
            <div class="event-card__rule"></div>
            <p class="event-card__desc">${e.description}</p>
            <a href="${e.buttonLink||`#`}" class="event-card__btn">${e.buttonText}</a>
          </div>
        </div>
      `}).join(``)}}function C(e){let t=document.getElementById(`category-filters`),n=document.getElementById(`location-filters`),r=document.getElementById(`when-filters`);if(!t||!n||!r)return;let i=document.getElementById(`current-event-category`),a=document.getElementById(`current-event-location`),s=document.getElementById(`current-event-when`);i&&(i.textContent=l.category||`All Types`),a&&(a.textContent=l.location||`All Locations`),s&&(s.textContent=l.when||`All Dates`);let u=document.querySelector(`#dropdown-event-category button`),d=document.querySelector(`#dropdown-event-location button`),f=document.querySelector(`#dropdown-event-when button`);u&&u.classList.toggle(`active`,!!l.category),d&&d.classList.toggle(`active`,!!l.location),f&&f.classList.toggle(`active`,!!l.when);let p=[`All Types`,...new Set(o.map(e=>e.category))].filter(Boolean),m=[`All Locations`,...new Set(o.map(e=>e.location))].filter(Boolean),h=[...new Set(o.map(e=>{let t=new Date(e.date);return new Intl.DateTimeFormat(`en-GB`,{month:`long`,year:`numeric`}).format(t)}))],g=p.filter(e=>e===`All Types`||l.category===e?!0:o.some(t=>x(t,{...l,category:e}))),_=m.filter(e=>e===`All Locations`||l.location===e?!0:o.some(t=>x(t,{...l,location:e}))),v=[`All Dates`,...h].filter(Boolean).filter(e=>e===`All Dates`||l.when===e?!0:o.some(t=>x(t,{...l,when:e}))).sort((e,t)=>e===`All Dates`?-1:t===`All Dates`?1:new Date(e)-new Date(t)),y=c.event_category,b=c.event_location;t.innerHTML=g.filter(e=>e.toLowerCase().includes(y)).map(e=>`
        <button class="dropdown-item ${e===`All Types`&&!l.category||l.category===e?`active`:``}" 
                onclick="event.stopPropagation(); setEventFilter('category', '${e===`All Types`?``:e}')">
          ${e}
        </button>
      `).join(``),n.innerHTML=_.filter(e=>e.toLowerCase().includes(b)).map(e=>`
        <button class="dropdown-item ${e===`All Locations`&&!l.location||l.location===e?`active`:``}" 
                onclick="event.stopPropagation(); setEventFilter('location', '${e===`All Locations`?``:e}')">
          ${e}
        </button>
      `).join(``),r.innerHTML=v.map(e=>`
      <button class="dropdown-item ${e===`All Dates`&&!l.when||l.when===e?`active`:``}" 
              onclick="event.stopPropagation(); setEventFilter('when', '${e===`All Dates`?``:e}')">
        ${e}
      </button>
    `).join(``)}window.setEventFilter=(e,t)=>{l[e]=t||null,document.querySelectorAll(`.passport-dropdown-menu`).forEach(e=>e.classList.remove(`open`)),C(o),w()};function w(){S(o.filter(e=>x(e,l)))}function T(e){return JSON.parse(localStorage.getItem(`onTheMap_lists`)||`[]`).includes(e.toString())}window.toggleList=e=>{let n=JSON.parse(localStorage.getItem(`onTheMap_lists`)||`[]`);n.includes(e.toString())?n=n.filter(t=>t!==e.toString()):n.push(e.toString()),localStorage.setItem(`onTheMap_lists`,JSON.stringify(n)),t&&!t.classList.contains(`hidden`)&&openItemDetails(e),f(),j()};let E=document.getElementById(`lists-drawer`),D=document.getElementById(`lists-overlay`),O=document.getElementById(`lists-content`);window.openLists=()=>{j(),E.classList.add(`open`),D.classList.add(`open`),document.body.style.overflow=`hidden`},window.closeLists=()=>{E.classList.remove(`open`),D.classList.remove(`open`),document.body.style.overflow=``};let k=document.getElementById(`open-lists`),A=document.getElementById(`close-lists`);k&&(k.onclick=openLists),A&&(A.onclick=closeLists),D&&(D.onclick=closeLists);function j(){let e=JSON.parse(localStorage.getItem(`onTheMap_lists`)||`[]`),t=i.filter(t=>e.includes(t.id.toString()));if(t.length===0){O.innerHTML=`
        <div class="flex flex-col items-center justify-center py-20 text-center opacity-40">
            <svg class="w-12 h-12 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
            </svg>
            <p class="font-serif italic text-base">Nothing added yet!</p>
        </div>
        `;return}O.innerHTML=t.map(e=>`
        <div class="flex gap-4 group cursor-pointer" onclick="closeLists(); openItemDetails('${e.id}')">
        <div class="w-16 h-20 shrink-0 bg-offwhite flex items-center justify-center overflow-hidden border border-gray-100">
            <img src="${e.imagePath}" alt="${e.title}" class="w-full h-full object-cover">
        </div>
        <div class="flex-grow py-0.5">
            <h4 class="font-serif text-sm text-prussian leading-tight group-hover:text-cerulean transition-colors">${e.title}</h4>
            <p class="text-xs text-gray-500 italic mt-0.5">${e.author}</p>
            <button onclick="event.stopPropagation(); toggleList('${e.id}')" class="text-[9px] uppercase font-bold tracking-widest text-prussian/50 hover:text-red-500 mt-1 transition-colors underline underline-offset-4">Remove</button>
        </div>
        </div>
    `).join(``)}window.openItemDetails=e=>{let r=i.find(t=>t.id==e);if(!r)return;let a=T(r.id),o=r.ext_link||``,s=``,c=`<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>`;o.includes(`libbyapp`)?s=`<a href="${o}" target="_blank" class="w-full border border-cerulean text-prussian px-5 py-2.5 text-[10px] uppercase font-bold tracking-widest hover:bg-cerulean/10 transition-colors flex items-center justify-center gap-2"><span>View in Libby app</span>${c}</a>`:o&&(s=`<a href="${o}" target="_blank" class="w-full border border-cerulean text-prussian px-5 py-2.5 text-[10px] uppercase font-bold tracking-widest hover:bg-cerulean/10 transition-colors flex items-center justify-center gap-2"><span>View E-Resource</span>${c}</a>`);let l=(r.tags_location||``).split(`|`).map(e=>e.trim()).filter(Boolean),u=(r.tags_other||``).split(`|`).map(e=>e.trim()).filter(Boolean),d=l.map(e=>`<span class="bg-ochre/10 text-ochre border border-ochre/20 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider transition-colors hover:bg-ochre/20">${e}</span>`).join(``),f=u.map(e=>`<span class="bg-dusk/10 text-dusk border border-dusk/20 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider transition-colors hover:bg-dusk/20">${e}</span>`).join(``),p=d||f?`
        <div class="flex flex-wrap gap-2 mb-6">
            ${d}
            ${f}
        </div>
    `:``;n.innerHTML=`
        <div class="w-full md:w-2/5 bg-offwhite flex flex-col p-6 md:p-8 border-r border-gray-100 overflow-y-auto md:overflow-visible max-h-[80vh] md:max-h-none">
            <div class="w-full flex justify-center mb-6 shrink-0">
                <img src="${r.imagePath}" alt="${r.title}" class="max-w-full max-h-[300px] w-auto h-auto object-contain shadow-2xl portal-frame border-4 border-white">
            </div>
            
            <div class="flex flex-col gap-2">
                <button class="w-full border border-prussian/30 text-prussian px-5 py-2.5 text-[10px] uppercase font-bold tracking-widest hover:bg-prussian hover:text-white transition-colors text-center cursor-default">View in catalogue</button>
                ${s}
                <button onclick="toggleList('${r.id}')" class="w-full border border-prussian/30 text-prussian px-5 py-2.5 text-[10px] uppercase font-bold tracking-widest hover:bg-prussian hover:text-white transition-colors flex items-center justify-center gap-2">
                    <svg class="w-4 h-4 shrink-0 ${a?`fill-current`:`fill-none`}" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.54 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"></path></svg>
                    <span>${a?`Remove from your List`:`Add to your List`}</span>
                </button>
            </div>
        </div>
        <div class="w-full md:w-3/5 p-10 flex flex-col bg-white overflow-y-auto max-h-[80vh] md:max-h-none h-fit">
            <div class="flex flex-wrap gap-2 mb-4">
                <span class="text-[10px] uppercase font-bold tracking-[0.2em] text-prussian border border-prussian/20 px-3 py-1.5 bg-cerulean/10 inline-block opacity-90">${r.region}</span>
                <span class="text-[10px] uppercase font-bold tracking-[0.2em] text-prussian border border-prussian/20 px-3 py-1.5 bg-cerulean/10 inline-block opacity-90">${r.format}</span>
                <span class="text-[10px] uppercase font-bold tracking-[0.2em] text-prussian border border-prussian/20 px-3 py-1.5 bg-cerulean/10 inline-block opacity-90">${r.genre}</span>
            </div>
            <h2 class="text-2xl md:text-3xl font-serif text-prussian mb-3 leading-tight">${r.title}</h2>
            <p class="text-base md:text-lg font-serif text-prussian mb-6 opacity-80">${r.author}${r.publicationYear?` (`+r.publicationYear+`)`:``}</p>
            
            ${p}
            
            <div class="w-12 h-1 bg-cerulean mb-6"></div>
            <p class="text-base md:text-lg text-gray-700 leading-relaxed font-light mb-8 opacity-95 whitespace-pre-wrap">${r.description}</p>
            <div class="mt-auto pt-10 flex justify-end">
                <button onclick="document.getElementById('details-modal').classList.add('hidden'); document.body.style.overflow = '';" class="group text-[10px] uppercase font-bold tracking-widest text-prussian/40 hover:text-cerulean transition-colors flex items-center gap-2">
                    <span>Close</span>
                    <svg class="w-4 h-4 transition-transform group-hover:rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
            </div>
        </div>
    `,t.classList.remove(`hidden`),document.body.style.overflow=`hidden`},r&&r.addEventListener(`click`,()=>{t.classList.add(`hidden`),document.body.style.overflow=``}),t&&t.addEventListener(`click`,e=>{e.target===t&&(t.classList.add(`hidden`),document.body.style.overflow=``)});function M(e){for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}}u()});