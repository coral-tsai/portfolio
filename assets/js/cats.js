/*
 * Neko (內褲): tuxedo boy. Black coat, white bib and chin, white mittens,
 *   a little white fleck on the forehead. Dopey, loves food and round things.
 * Dango (短褲): calico girl. Black mask over both eyes, orange blaze on the
 *   forehead, white muzzle and chest, tabby orange/black body, fluffy dark tail.
 *   Clingy, mischievous, loves anything that flutters.
 *
 * Drawn in a chunky, hand-inked style: one blobby silhouette (no neck),
 * thick wobbly outline, flat fills, tiny face.
 */
(function () {
  const INK = "#231f1c";
  const C = {
    black: "#2a2522",
    white: "#fbf6ec",
    orange: "#e8913f",
    stripe: "#b9622a",
    pinkEar: "#e9a6a0",
    nose: "#ef9b98",
    blush: "#f4a3a8",
  };
  const SW = 5; // outline width

  let uid = 0;

  /* One shared set of filters: a slight wobble so lines look hand-drawn. */
  function ensureFilters() {
    if (document.getElementById("cat-filters")) return;
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("id", "cat-filters");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("width", "0");
    svg.setAttribute("height", "0");
    svg.style.position = "absolute";
    svg.innerHTML = `
      <filter id="ink-wobble" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="7" />
        <feDisplacementMap in="SourceGraphic" scale="3.2" xChannelSelector="R" yChannelSelector="G" />
      </filter>`;
    document.body.prepend(svg);
  }

  /* ---------- Shapes ---------- */
  const SIT =
    "M44 206 C37 176 37 140 43 114 C35 98 33 78 39 62 L44 20 L76 42 Q100 34 124 42 L156 20 L161 62 C167 78 165 98 157 114 C163 140 163 176 156 206 Q100 214 44 206 Z";
  const CURL =
    "M26 124 C18 98 26 70 44 60 L46 30 L70 48 Q84 44 98 48 L116 32 L120 62 C152 50 204 58 216 94 C224 122 204 138 168 138 L46 138 C34 138 28 132 26 124 Z";

  /* Face, drawn around (0,0). */
  function face(kind) {
    const onDark = kind === "neko";
    const feature = onDark ? C.white : INK;
    const eye = (x) => `
      <g class="eye" transform="translate(${x} 0)">
        <g class="eye-open">
          <ellipse rx="8" ry="7.4" fill="${C.white}" stroke="${INK}" stroke-width="2.6" />
          <g class="pupil"><circle class="pupil-shape" r="3.6" fill="${INK}" /></g>
        </g>
        <path class="eye-closed" d="M-8 2 Q0 -6 8 2" fill="none" stroke="${feature}" stroke-width="3.2" stroke-linecap="round" />
      </g>`;
    return `
      ${eye(-22)}${eye(22)}
      ${kind === "dango" ? `<ellipse cx="-30" cy="16" rx="7" ry="4" fill="${C.blush}" opacity=".8" /><ellipse cx="30" cy="16" rx="7" ry="4" fill="${C.blush}" opacity=".8" />` : ""}
      <path d="M-4.5 10 Q0 8 4.5 10 Q2.5 14.5 0 15 Q-2.5 14.5 -4.5 10Z" fill="${onDark ? "#d98b86" : C.nose}" />
      <path d="M-9 19 Q-4.5 23.5 0 18.5 Q4.5 23.5 9 19" fill="none" stroke="${feature}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
      <g stroke="${feature}" stroke-width="2.2" stroke-linecap="round">
        <path d="M-30 6 L-50 3" /><path d="M-30 12 L-52 13" /><path d="M-29 18 L-47 23" />
        <path d="M30 6 L50 3" /><path d="M30 12 L52 13" /><path d="M29 18 L47 23" />
      </g>`;
  }

  /* Coat patterns, clipped to the silhouette. */
  function sitCoat(kind) {
    if (kind === "neko") {
      return `
        <rect width="200" height="220" fill="${C.black}" />
        <path d="M74 104 Q100 118 126 104 C130 134 124 166 100 180 C76 166 70 134 74 104Z" fill="${C.white}" />
        <path d="M76 194 Q100 190 124 194 V216 H76Z" fill="${C.white}" />
        <path d="M99 50 q3 7 0 14" fill="none" stroke="${C.white}" stroke-width="3" stroke-linecap="round" />`;
    }
    return `
      <rect width="200" height="220" fill="${C.white}" />
      <path d="M30 104 C62 104 84 128 82 160 C80 184 80 204 78 220 H30Z" fill="${C.orange}" />
      <path d="M30 104 C50 108 62 120 64 140 C50 150 40 170 30 176Z" fill="${C.black}" />
      <path d="M170 104 C138 104 116 128 118 160 C120 184 120 204 122 220 H170Z" fill="${C.black}" />
      <path d="M170 150 C150 152 138 170 142 196 L170 200Z" fill="${C.orange}" />
      <g fill="none" stroke="${C.stripe}" stroke-width="4" stroke-linecap="round">
        <path d="M62 164 q8 4 10 12" /><path d="M56 184 q8 4 10 12" /><path d="M160 166 q-8 4 -8 12" />
      </g>
      <path d="M78 194 Q100 190 122 194 V216 H78Z" fill="${C.white}" />
      <path d="M30 20 H97 C96 44 92 64 96 84 C88 96 72 100 52 100 L30 104Z" fill="${C.black}" />
      <path d="M170 20 H103 C104 44 108 64 104 84 C112 96 128 100 148 100 L170 104Z" fill="${C.black}" />
      <path d="M84 34 C94 46 97 58 96 76 C88 64 78 54 68 46Z" fill="${C.orange}" />
      <path d="M124 34 L170 20 V60 C156 50 140 42 124 34Z" fill="${C.orange}" />`;
  }

  function curlCoat(kind) {
    if (kind === "neko") {
      return `
        <rect width="230" height="150" fill="${C.black}" />
        <ellipse cx="72" cy="128" rx="18" ry="10" fill="${C.white}" />
        <path d="M71 56 q3 6 0 12" fill="none" stroke="${C.white}" stroke-width="3" stroke-linecap="round" />`;
    }
    return `
      <rect width="230" height="150" fill="${C.orange}" />
      <path d="M120 50 C150 74 176 62 230 60 V150 H178 C184 116 150 100 120 50Z" fill="${C.black}" />
      <g fill="none" stroke="${C.stripe}" stroke-width="4" stroke-linecap="round">
        <path d="M128 96 q6 8 4 18" /><path d="M146 100 q6 8 4 18" />
      </g>
      <path d="M20 40 H70 C70 60 64 80 70 96 C58 108 40 110 20 110Z" fill="${C.black}" />
      <path d="M124 40 H74 C76 60 82 80 76 96 C88 108 106 110 124 110Z" fill="${C.black}" />
      <path d="M50 116 C60 108 84 108 96 116 C96 130 84 140 72 140 C60 140 50 130 50 116Z" fill="${C.white}" />
      <path d="M62 44 C68 54 70 62 70 74 C64 66 58 58 52 52Z" fill="${C.orange}" />`;
  }

  function tail(kind, d) {
    const fill = kind === "neko" ? C.black : C.black;
    const band =
      kind === "dango"
        ? `<path d="${d}" fill="none" stroke="${C.orange}" stroke-width="13" stroke-dasharray="10 18" />`
        : "";
    return `
      <g class="tail">
        <path d="${d}" fill="none" stroke="${INK}" stroke-width="${kind === "dango" ? 24 : 21}" stroke-linecap="round" />
        <path d="${d}" fill="none" stroke="${fill}" stroke-width="${kind === "dango" ? 14 : 11}" stroke-linecap="round" />
        ${band}
      </g>`;
  }

  function ears(kind, pose) {
    const inner = kind === "neko" ? "#8b5f5a" : C.pinkEar;
    if (pose === "curl") {
      return `<path d="M50 50 L49 37 L62 49Z M112 50 L113 40 L102 50Z" fill="${inner}" />`;
    }
    return `<path d="M50 52 L49 32 L68 44Z M150 52 L151 32 L132 44Z" fill="${inner}" />`;
  }

  function catSVG(kind, pose = "sit") {
    const id = `cat${++uid}`;
    ensureFilters();
    if (pose === "curl") {
      return `
        <svg class="cat-svg" viewBox="0 0 236 152" aria-hidden="true" focusable="false">
          <defs><clipPath id="${id}"><path d="${CURL}" /></clipPath></defs>
          <ellipse cx="122" cy="142" rx="96" ry="6" fill="${INK}" opacity=".1" />
          <g class="cat-body" filter="url(#ink-wobble)">
            <g clip-path="url(#${id})">${curlCoat(kind)}</g>
            ${ears(kind, "curl")}
            <path d="${CURL}" fill="none" stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round" />
            ${tail(kind, "M206 112 C196 146 120 150 66 140")}
            <g transform="translate(72 90) scale(.86)"><g class="face">${face(kind)}</g></g>
          </g>
        </svg>`;
    }
    return `
      <svg class="cat-svg" viewBox="0 0 210 222" aria-hidden="true" focusable="false">
        <defs><clipPath id="${id}"><path d="${SIT}" /></clipPath></defs>
        <ellipse cx="100" cy="212" rx="64" ry="6" fill="${INK}" opacity=".1" />
        <g class="cat-body" filter="url(#ink-wobble)">
          ${tail(kind, "M150 200 C190 204 202 178 192 156 C186 142 194 132 202 136")}
          <g clip-path="url(#${id})">${sitCoat(kind)}</g>
          ${ears(kind, "sit")}
          <path d="${SIT}" fill="none" stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round" />
          <g fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round">
            <path d="M78 148 C75 172 75 192 77 207" /><path d="M122 148 C125 172 125 192 123 207" />
            <path d="M100 194 V208" />
          </g>
          <g transform="translate(100 86)"><g class="face">${face(kind)}</g></g>
        </g>
      </svg>`;
  }

  window.Cats = { catSVG };
})();
