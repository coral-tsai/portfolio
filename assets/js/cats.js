/*
 * Neko (內褲) — tuxedo boy: black coat, white bib, white chin, white mittens,
 *   a little white fleck on the forehead, amber eyes. Dopey, loves food and round things.
 * Dango (短褲) — calico girl: black mask over both eyes, orange blaze on the forehead,
 *   white muzzle and chest, tabby-striped orange/black body, fluffy dark tail.
 *   Clingy, mischievous, loves anything that flutters.
 * Both purr. A lot.
 */
(function () {
  const PALETTE = {
    neko: {
      fur: "#1f1c1b",
      white: "#fbf8f3",
      eye: "#e2a43b",
      nose: "#3d3534",
      innerEar: "#8a5d57",
      line: "#e6dacd",
      whisker: "#d9cec2",
    },
    dango: {
      fur: "#2a211e",
      white: "#fbf8f3",
      orange: "#e0954a",
      stripe: "#b8692e",
      eye: "#d99a3a",
      nose: "#f0a7a1",
      innerEar: "#efb2ab",
      line: "#e6dacd",
      whisker: "#a99c90",
    },
  };

  let uid = 0;

  const HEAD =
    "M50 94 C50 60 74 46 100 46 C126 46 150 60 150 94 C150 122 128 138 100 138 C72 138 50 122 50 94Z";

  function eye(cx, c) {
    return `
      <g class="eye" transform="translate(${cx} 94)">
        <g class="eye-open">
          <circle r="9.5" fill="${c.eye}" />
          <g class="pupil">
            <ellipse class="pupil-shape" rx="3.4" ry="7.2" fill="#14100e" />
            <circle cx="2.6" cy="-3.2" r="2" fill="#fff" />
          </g>
        </g>
        <path class="eye-closed" d="M-9 1 Q0 7 9 1" fill="none" stroke="${c.line}" stroke-width="3" stroke-linecap="round" />
      </g>`;
  }

  function face(kind, c, id) {
    if (kind === "neko") {
      return `
        <path d="${HEAD}" fill="${c.fur}" />
        <g clip-path="url(#${id}-head)">
          <ellipse cx="100" cy="141" rx="13" ry="7" fill="${c.white}" />
          <path d="M99.5 56 q2.2 6 -0.4 13" fill="none" stroke="${c.white}" stroke-width="2.4" stroke-linecap="round" opacity=".85" />
          <path d="M103 60 q1 3 -0.4 6" fill="none" stroke="${c.white}" stroke-width="1.4" stroke-linecap="round" opacity=".6" />
        </g>`;
    }
    return `
      <path d="${HEAD}" fill="${c.white}" />
      <g clip-path="url(#${id}-head)">
        <path d="M40 40 H97 C97 58 93 72 95 90 C90 100 80 106 64 108 L40 114Z" fill="${c.fur}" />
        <path d="M160 40 H103 C103 58 107 72 105 90 C110 100 120 106 136 108 L160 114Z" fill="${c.fur}" />
        <path d="M86 40 C94 52 97 64 96 82 C89 70 80 58 70 46Z" fill="${c.orange}" />
      </g>`;
  }

  function head(kind, id) {
    const c = PALETTE[kind];
    const earFill = c.fur;
    const rightEarFill = kind === "dango" ? c.orange : c.fur;
    return `
      <g class="head">
        <path class="ear ear-l" d="M58 78 L63 28 L97 56 Z" fill="${earFill}" stroke="${earFill}" stroke-width="6" stroke-linejoin="round" />
        <path class="ear ear-r" d="M142 78 L137 28 L103 56 Z" fill="${rightEarFill}" stroke="${rightEarFill}" stroke-width="6" stroke-linejoin="round" />
        <path d="M67 64 L68 40 L88 56Z" fill="${c.innerEar}" />
        <path d="M133 64 L132 40 L112 56Z" fill="${c.innerEar}" />
        ${face(kind, c, id)}
        ${eye(80, c)}
        ${eye(120, c)}
        <path d="M95 106 Q100 103 105 106 Q103 111.5 100 112.5 Q97 111.5 95 106Z" fill="${c.nose}" />
        <path d="M100 112.5 Q100 118 94.5 119 M100 112.5 Q100 118 105.5 119" fill="none" stroke="${c.line}" stroke-width="2" stroke-linecap="round" opacity="${kind === "neko" ? 0.7 : 0.9}" />
        <g class="whiskers" stroke="${c.whisker}" stroke-width="1.4" stroke-linecap="round" fill="none">
          <path d="M80 110 Q58 104 34 104" /><path d="M80 114 Q58 114 32 118" /><path d="M82 118 Q62 124 40 132" />
          <path d="M120 110 Q142 104 166 104" /><path d="M120 114 Q142 114 168 118" /><path d="M118 118 Q138 124 160 132" />
        </g>
      </g>`;
  }

  function defs(id) {
    return `
      <defs>
        <clipPath id="${id}-head"><path d="${HEAD}" /></clipPath>
        <clipPath id="${id}-body"><path d="M60 212 C52 176 64 134 100 130 C136 134 148 176 140 212Z" /></clipPath>
        <clipPath id="${id}-curl"><ellipse cx="128" cy="96" rx="84" ry="38" /></clipPath>
      </defs>`;
  }

  function tail(kind, c, d) {
    if (kind === "neko") {
      return `<path d="${d}" fill="none" stroke="${c.fur}" stroke-width="14" stroke-linecap="round" />`;
    }
    return `
      <path d="${d}" fill="none" stroke="${c.fur}" stroke-width="19" stroke-linecap="round" />
      <path d="${d}" fill="none" stroke="${c.orange}" stroke-width="19" stroke-dasharray="9 16" opacity=".75" />`;
  }

  function sitBody(kind, id) {
    const c = PALETTE[kind];
    const body = "M60 212 C52 176 64 134 100 130 C136 134 148 176 140 212Z";
    let pattern;
    if (kind === "neko") {
      pattern = `
        <path d="${body}" fill="${c.fur}" />
        <path d="M82 134 C90 150 110 150 118 134 C124 164 116 196 100 204 C84 196 76 164 82 134Z" fill="${c.white}" />`;
    } else {
      pattern = `
        <path d="${body}" fill="${c.orange}" />
        <g clip-path="url(#${id}-body)">
          <path d="M44 146 C70 142 82 170 70 198 L44 214Z" fill="${c.fur}" />
          <path d="M156 144 C132 146 122 176 134 208 L156 214Z" fill="${c.fur}" />
          <g fill="none" stroke="${c.stripe}" stroke-width="4" stroke-linecap="round" opacity=".7">
            <path d="M74 154 q8 4 10 12" /><path d="M72 176 q8 3 10 11" /><path d="M126 160 q-8 4 -10 12" />
          </g>
          <path d="M86 134 C94 146 106 146 114 134 C119 160 112 186 100 194 C88 186 81 160 86 134Z" fill="${c.white}" />
        </g>`;
    }
    return `
      <ellipse cx="100" cy="219" rx="62" ry="6" fill="#000" opacity=".08" />
      <g class="tail">${tail(kind, c, "M134 206 C172 210 186 186 180 156 C176 138 186 128 194 134")}</g>
      ${pattern}
      <g fill="${c.white}">
        <ellipse cx="84" cy="212" rx="15" ry="8.5" /><ellipse cx="116" cy="212" rx="15" ry="8.5" />
      </g>
      <g stroke="#d7cbbf" stroke-width="1.4" stroke-linecap="round">
        <path d="M80 208 v6" /><path d="M88 208 v6" /><path d="M112 208 v6" /><path d="M120 208 v6" />
      </g>`;
  }

  function curlBody(kind, id) {
    const c = PALETTE[kind];
    let pattern;
    if (kind === "neko") {
      pattern = `<ellipse cx="128" cy="96" rx="84" ry="38" fill="${c.fur}" />`;
    } else {
      pattern = `
        <ellipse cx="128" cy="96" rx="84" ry="38" fill="${c.orange}" />
        <g clip-path="url(#${id}-curl)">
          <path d="M120 50 C150 70 170 60 200 54 L220 140 L170 140 C176 110 150 96 120 50Z" fill="${c.fur}" />
          <path d="M60 60 C80 80 96 78 110 64 L100 50Z" fill="${c.fur}" />
          <g fill="none" stroke="${c.stripe}" stroke-width="4" stroke-linecap="round" opacity=".7">
            <path d="M96 84 q6 8 4 18" /><path d="M116 86 q6 8 4 18" />
          </g>
        </g>`;
    }
    return `
      <ellipse cx="128" cy="134" rx="90" ry="6" fill="#000" opacity=".08" />
      ${pattern}
      <g class="tail">${tail(kind, c, "M206 102 C210 130 150 140 92 134")}</g>
      <ellipse cx="78" cy="128" rx="16" ry="8" fill="${c.white}" />`;
  }

  /**
   * Build a cat SVG string.
   * @param {"neko"|"dango"} kind
   * @param {"sit"|"curl"} pose
   */
  function catSVG(kind, pose = "sit") {
    const id = `cat${++uid}`;
    if (pose === "curl") {
      return `
        <svg class="cat-svg" viewBox="0 0 230 145" aria-hidden="true" focusable="false">
          ${defs(id)}
          <g class="cat-body">
            ${curlBody(kind, id)}
            <g transform="translate(2 22) scale(.64) rotate(-10 100 92)">${head(kind, id)}</g>
          </g>
        </svg>`;
    }
    return `
      <svg class="cat-svg" viewBox="0 0 210 226" aria-hidden="true" focusable="false">
        ${defs(id)}
        <g class="cat-body">
          ${sitBody(kind, id)}
          ${head(kind, id)}
        </g>
      </svg>`;
  }

  window.Cats = { catSVG };
})();
