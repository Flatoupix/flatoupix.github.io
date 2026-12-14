<template>
  <div class="scene">
    <div class="sky" aria-hidden="true" />
    <div class="sun" aria-hidden="true" />
    <div class="portrait" data-living-obstacle>
      <img
        src="/images/pierre-nowak.webp"
        alt="Portrait de Pierre Nowak"
        width="800"
        height="1000"
        fetchpriority="high"
      >
    </div>
    <svg viewBox="0 0 640 490" class="landscape" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="ridge" x2="0" y2="1">
          <stop stop-color="#ae7edf" />
          <stop offset="1" stop-color="#f786b3" />
        </linearGradient>
        <linearGradient id="mountain" x2="0" y2="1">
          <stop stop-color="#44367b" />
          <stop offset="1" stop-color="#1b1a40" />
        </linearGradient>
        <linearGradient id="reflection" x2="0" y2="1">
          <stop stop-color="#a394ee" stop-opacity=".25" />
          <stop offset="1" stop-color="#a394ee" stop-opacity="0" />
        </linearGradient>
        <linearGradient id="edge">
          <stop stop-color="#62e5ea" />
          <stop offset=".48" stop-color="#b499ff" />
          <stop offset=".8" stop-color="#ff709a" />
          <stop offset="1" stop-color="#ffb26c" />
        </linearGradient>
        <clipPath id="ridgeline">
          <path d="M5 368 38 326 67 310 81 287 123 241 289 230 540 235 568 262 579 293 607 314 636 368Z" />
        </clipPath>
        <path id="glint" d="M0-12 2-2 10 0 2 2 0 12-2 2-10 0-2-2Z" />
      </defs>
      <g fill="var(--ds-horizon)">
        <use href="#glint" x="143" y="106" />
        <use href="#glint" transform="translate(570 241) scale(.65)" />
        <circle cx="74" cy="213" r="2" />
        <circle cx="379" cy="20" r="1.8" />
        <circle cx="165" cy="67" r="1.5" />
        <circle cx="572" cy="85" r="1.5" />
      </g>
      <g fill="var(--ds-signal)">
        <use href="#glint" transform="translate(92 173) scale(.52)" />
        <use href="#glint" transform="translate(529 45) scale(.73)" />
        <circle cx="117" cy="123" r="2" />
        <circle cx="596" cy="183" r="2.4" />
      </g>
      <!-- Deux plans de relief, à la lisière du portrait. -->
      <g clip-path="url(#ridgeline)">
        <path fill="url(#ridge)" d="M0 323 48 294 66 302 142 246 178 279 209 286 267 368H0ZM379 368 451 286 482 300 513 272 549 296 596 270 640 290V368Z"/>
        <path fill="#f3a5bb" d="m142 246 36 33 31 7 28 41-42-25-23-8-10-19-7 4Zm371 26-10 20-31 31-20-4Z"/>
        <path fill="url(#mountain)" d="M0 302 30 314 58 288 74 298 119 262 179 316 200 307 241 339 270 343 312 368H0ZM339 368 402 341 421 318 445 329 484 304 500 309 556 257 573 279 592 290 615 315 640 308V368Z"/>
        <path fill="#7260ab" d="m119 262 60 54 21-9 41 32 29 4 42 25h-37l-45-21-26-31-5 13-38-10-16-18-8 3Zm437-5-7 24-19 9 2 7-44 35-18 2-32 19 17-17 29-32 16 5Zm-135 61 24 11-27 4-16 8Z"/>
        <path stroke="url(#edge)" stroke-width="2" d="M30 314 58 288 74 298 119 262 179 316 200 307 241 339 270 343 312 368M339 368 402 341 421 318 445 329 484 304 500 309 556 257 573 279 592 290 615 315"/>
        <path fill="#171939" d="m0 330 57-18 49 34 31-13 67 35H0Zm447 38 60-28 15 6 48-38 70 28v32Z"/>
      </g>
      <path fill="url(#reflection)" d="M0 368h640v122H0z"/>
      <g stroke="var(--ds-horizon)" stroke-width="1.1" opacity=".65">
        <path d="M0 375H640M0 385H640M0 399H640M0 419H640M0 447H640M0 484H640"/>
        <path
          v-for="i in 23"
          :key="i"
          :d="`M${320 + (i - 12) * 28} 368l${(i - 12) * 66} 122`"
        />
      </g>
      <path stroke="url(#edge)" stroke-width="2.5" d="M0 368H640"/>
    </svg>
  </div>
</template>

<style scoped>
.scene {
  position: relative;
  isolation: isolate;
  aspect-ratio: 640 / 490;
  width: 110%;
  margin-inline: -5%;
  pointer-events: none;
}
.sky {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 34% 39% at 66% 40%, #ff84984f, transparent),
    radial-gradient(ellipse 48% 48% at 48% 49%, #8d78e54d, transparent);
}
.sun {
  position: absolute;
  width: 31%;
  aspect-ratio: 1;
  top: 10%;
  right: 9%;
  border-radius: 50%;
  background: linear-gradient(#ffca7b, #ff787e 48%, #f04ca3 85%);
  mask-image: linear-gradient(black 39%, transparent 39% 40%, black 40% 47%, transparent 47% 49%, black 49% 56%, transparent 56% 59%, black 59% 65%, transparent 65% 69%, black 69% 74%, transparent 74% 79%, black 79% 83%, transparent 83% 89%, black 89% 92%, transparent 92%);
}
.portrait {
  position: absolute;
  left: 21%;
  top: 8%;
  width: 56%;
  aspect-ratio: 1;
  border-radius: 50%;
  padding: 3px;
  background: linear-gradient(135deg, #68edf2 12%, #9176e9 46%, #ff8a9e 75%);
  box-shadow: 0 0 0 6px var(--ds-paper), 0 14px 42px #37266921;
  clip-path: inset(-8% -8% 8.6% -8%);
}
img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 33%;
  border-radius: inherit;
}
.landscape {
  position: absolute;
  inset: 0;
  width: 100%;
  mask-image: linear-gradient(to right, transparent, black 10% 90%, transparent),
    linear-gradient(to top, transparent 2%, black 28%);
  mask-composite: intersect;
}
</style>
