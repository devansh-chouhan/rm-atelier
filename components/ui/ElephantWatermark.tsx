export function ElephantWatermark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="elephantBodyGrad" x1="60" y1="40" x2="390" y2="330" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E6DFD3" stopOpacity="0.92" />
          <stop offset="55%" stopColor="#DDD3C4" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#CFC3B1" stopOpacity="0.65" />
        </linearGradient>
        <linearGradient id="elephantEarGrad" x1="150" y1="70" x2="250" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D7CCB9" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#E5DDD0" stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id="elephantShadowGrad" x1="120" y1="150" x2="350" y2="335" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#CBBFA9" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#DFD7CA" stopOpacity="0.2" />
        </linearGradient>
      </defs>

      {/* Main anatomical silhouette: walking gently left, cropped cleanly at bottom edge */}
      <path
        d="M148 118
           C142 86, 160 58, 194 52
           C220 47, 242 54, 260 66
           C286 58, 326 60, 358 76
           C392 94, 412 128, 416 172
           C418 198, 414 236, 408 268
           L406 340
           L348 340
           L346 254
           C336 258, 320 260, 304 260
           L302 340
           L248 340
           C247 308, 246 276, 244 252
           C222 254, 198 250, 178 242
           L174 340
           L124 340
           C124 294, 128 248, 134 214
           C120 218, 102 224, 86 226
           C64 228, 44 220, 34 205
           C26 193, 30 180, 40 182
           C48 184, 52 194, 62 198
           C76 203, 94 196, 104 182
           C114 168, 118 148, 124 134
           C130 122, 140 118, 148 118 Z"
        fill="url(#elephantBodyGrad)"
      />

      {/* Secondary leg stride & underbelly tonal depth */}
      <path
        d="M180 242
           C196 248, 218 252, 244 252
           L246 340
           L206 340
           L202 268
           C192 266, 184 262, 178 256 Z"
        fill="url(#elephantShadowGrad)"
      />
      <path
        d="M304 260
           C320 260, 336 258, 346 254
           L346 340
           L314 340 Z"
        fill="url(#elephantShadowGrad)"
      />

      {/* Sculpted African/Asian ear fold */}
      <path
        d="M196 76
           C214 68, 242 74, 254 96
           C266 118, 260 156, 242 178
           C228 194, 206 198, 194 186
           C184 176, 186 146, 184 122
           C182 102, 184 82, 196 76 Z"
        fill="url(#elephantEarGrad)"
      />
      <path
        d="M202 88
           C222 86, 242 100, 244 126
           C246 150, 234 174, 212 178"
        stroke="#C7BAA5"
        strokeWidth="1.5"
        strokeOpacity="0.45"
        strokeLinecap="round"
      />

      {/* Delicate ivory tusk */}
      <path
        d="M116 176
           C96 188, 66 190, 44 176
           C56 192, 84 198, 114 188 Z"
        fill="#F5F1E9"
        fillOpacity="0.88"
      />
      <path
        d="M115 177 C96 188, 68 189, 46 177"
        stroke="#C9BDA9"
        strokeWidth="1"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />

      {/* Subtle eye, trunk creases & skin contour lines */}
      <circle cx="152" cy="116" r="2.6" fill="#B8AC99" fillOpacity="0.65" />
      <path
        d="M132 102 C142 94, 158 92, 170 96"
        stroke="#C5B9A5"
        strokeWidth="1.2"
        strokeOpacity="0.4"
        strokeLinecap="round"
      />
      <path
        d="M118 158 C126 160, 134 166, 138 172"
        stroke="#C5B9A5"
        strokeWidth="1.2"
        strokeOpacity="0.35"
        strokeLinecap="round"
      />
      <path
        d="M94 196 C98 202, 102 208, 102 214"
        stroke="#C5B9A5"
        strokeWidth="1.1"
        strokeOpacity="0.35"
        strokeLinecap="round"
      />
      <path
        d="M276 92 C308 90, 342 104, 362 128"
        stroke="#EFE9DF"
        strokeWidth="1.8"
        strokeOpacity="0.45"
        strokeLinecap="round"
      />
      {/* Tail */}
      <path
        d="M412 162 C416 196, 412 224, 405 246"
        stroke="#CFC3B1"
        strokeWidth="2.5"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
    </svg>
  );
}
