// ═══════════════════════════════════════════════════════════════
// Parfum · Biblioteca de ícones de notas olfativas (estilo D: ilustração colorida)
// Cada ícone: viewBox 0 0 64 64, contorno escuro da própria cor, sombra e brilho.
// f = família (usada como reserva para notas sem ícone próprio)
// ═══════════════════════════════════════════════════════════════
const _HL = (cx, cy, rx, ry, rot = -35) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${cx} ${cy})" fill="#fff" opacity=".45"/>`;
const _LEAF = (d, c = '#4f9a3a', o = '#2a5a1c', vein) => `<path d="${d}" fill="${c}" stroke="${o}" stroke-width="1.5" stroke-linejoin="round"/>${vein ? `<path d="${vein}" fill="none" stroke="${o}" stroke-width="1.1" stroke-linecap="round" opacity=".8"/>` : ''}`;

const NOTE_ICONS = {
// ─── CÍTRICOS ────────────────────────────────────────────────
bergamota: { n: 'Bergamota', f: 'citrico', s: `
  <circle cx="31" cy="36" r="19" fill="#cddc4f" stroke="#5d6b12" stroke-width="1.6"/>
  <path d="M44 24c6 8 5 20-5 27 12-3 17-17 5-27z" fill="#a9bb2e" opacity=".75"/>
  <path d="M31 17c-1-3 0-6 2-7 1 2 1 5-2 7z" fill="#a4b832" stroke="#5d6b12" stroke-width="1.4" stroke-linejoin="round"/>
  ${_LEAF('M33 13c5-7 15-8 20-4-4 7-14 8-20 4z', '#4f9a3a', '#2a5a1c', 'M35 12c5-1 11-2 16-3')}
  <g fill="#8d9c24"><circle cx="27" cy="41" r=".9"/><circle cx="35" cy="45" r=".9"/><circle cx="40" cy="36" r=".9"/><circle cx="22" cy="33" r=".9"/><circle cx="31" cy="30" r=".9"/></g>
  ${_HL(22, 27, 6, 3.5)}` },
limao: { n: 'Limão', f: 'citrico', s: `
  <path d="M9 34c2-9 12-16 23-16s21 7 23 16c-2 9-12 16-23 16S11 43 9 34z" fill="#f7d532" stroke="#8a6a08" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M5 34c1-1 3-2 4-2v4c-1 0-3-1-4-2zM59 34c-1-1-3-2-4-2v4c1 0 3-1 4-2z" fill="#e0bc1c" stroke="#8a6a08" stroke-width="1.4" stroke-linejoin="round"/>
  <path d="M45 24c6 4 8 12 2 20 7-3 10-14-2-20z" fill="#dcb51e" opacity=".8"/>
  ${_LEAF('M30 18c-3-7 1-13 7-14 2 7-2 12-7 14z', '#5aa340', '#2a5a1c', 'M31 17c1-4 3-8 5-12')}
  <g fill="#c9a314"><circle cx="24" cy="38" r=".9"/><circle cx="33" cy="42" r=".9"/><circle cx="41" cy="35" r=".9"/><circle cx="18" cy="31" r=".9"/></g>
  ${_HL(21, 28, 7, 3.2, -20)}` },
laranja: { n: 'Laranja', f: 'citrico', s: `
  <circle cx="32" cy="36" r="19.5" fill="#f5892a" stroke="#8a3e08" stroke-width="1.6"/>
  <path d="M45 23c7 9 5 22-6 28 13-3 18-18 6-28z" fill="#d9661a" opacity=".75"/>
  <circle cx="32" cy="17.5" r="2.2" fill="#6b8a2a" stroke="#3a4a12" stroke-width="1.2"/>
  ${_LEAF('M33 16c3-7 12-10 18-7-3 7-12 9-18 7z', '#4f9a3a', '#2a5a1c', 'M35 15c5-2 10-4 14-5')}
  <g fill="#d26a1a"><circle cx="26" cy="40" r="1"/><circle cx="36" cy="44" r="1"/><circle cx="41" cy="35" r="1"/><circle cx="21" cy="33" r="1"/><circle cx="30" cy="29" r="1"/><circle cx="29" cy="47" r="1"/></g>
  ${_HL(23, 27, 6, 3.5)}` },
mandarina: { n: 'Mandarina / Tangerina', f: 'citrico', s: `
  <path d="M12 38c0-10 9-17 20-17s20 7 20 17-9 15-20 15-20-5-20-15z" fill="#f99a2c" stroke="#8a4208" stroke-width="1.6"/>
  <path d="M22 23c-1 8-1 21 1 29M32 21v32M42 23c1 8 1 21-1 29" fill="none" stroke="#d8701a" stroke-width="1.2" opacity=".7"/>
  <path d="M30 22c0-3 2-4 4-4" fill="none" stroke="#3a4a12" stroke-width="2" stroke-linecap="round"/>
  ${_LEAF('M33 19c4-6 12-8 17-5-4 6-12 7-17 5z', '#4f9a3a', '#2a5a1c', 'M35 18c4-2 9-3 13-4')}
  ${_HL(20, 31, 5.5, 3)}` },
toranja: { n: 'Toranja / Grapefruit', f: 'citrico', s: `
  <circle cx="32" cy="33" r="22" fill="#f2b04e" stroke="#8a4a10" stroke-width="1.6"/>
  <circle cx="32" cy="33" r="18.5" fill="#fff3dc"/>
  <circle cx="32" cy="33" r="17" fill="#f2697a"/>
  <g stroke="#fff3dc" stroke-width="1.6" stroke-linecap="round"><path d="M32 33V16M32 33l12-12M32 33h17M32 33l12 12M32 33v17M32 33L20 45M32 33H15M32 33L20 21"/></g>
  <g fill="#f9a2ad" opacity=".9"><ellipse cx="37" cy="24" rx="2" ry="1"/><ellipse cx="25" cy="40" rx="2" ry="1"/><ellipse cx="41" cy="38" rx="2" ry="1"/><ellipse cx="23" cy="27" rx="2" ry="1"/></g>
  <circle cx="32" cy="33" r="2.4" fill="#fff3dc"/>` },
cidra: { n: 'Cidra', f: 'citrico', s: `
  <path d="M32 9c-3 0-4 2-4 2-6 1-11 7-12 13-1 3-2 6-1 10 0 5 4 11 8 13 2 1 4 4 6 4h6c2 0 4-3 6-4 4-2 8-8 8-13 1-4 0-7-1-10-1-6-6-12-12-13 0 0-1-2-4-2z" fill="#f2c23a" stroke="#8a6a08" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M41 17c6 6 8 16 4 26 6-6 7-20-4-26z" fill="#d9a21c" opacity=".8"/>
  <g fill="none" stroke="#c99a18" stroke-width="1.3" stroke-linecap="round"><path d="M22 24c1-1 3-1 4 0M34 19c1 0 3 1 3 2M37 32c1 0 2 1 2 2M24 37c1 0 2 1 2 2M30 44c1 0 2 0 3-1"/></g>
  ${_HL(24, 20, 5, 2.8)}` },
lima: { n: 'Lima', f: 'citrico', s: `
  <ellipse cx="30" cy="36" rx="19" ry="17" fill="#7cc242" stroke="#2f5e12" stroke-width="1.6"/>
  <path d="M42 24c6 7 6 18-3 25 10-3 15-16 3-25z" fill="#5a9a2c" opacity=".8"/>
  <path d="M47 33c2 0 4 1 5 3-1 1-3 2-5 1z" fill="#6aa83a" stroke="#2f5e12" stroke-width="1.3"/>
  ${_LEAF('M28 20c-6-4-7-11-3-15 6 3 6 10 3 15z', '#3f8a32', '#1f4a14', 'M27 19c-1-4-2-9-2-13')}
  <g fill="#5e9a2e"><circle cx="24" cy="40" r=".9"/><circle cx="33" cy="44" r=".9"/><circle cx="38" cy="35" r=".9"/></g>
  ${_HL(21, 29, 6, 3.2)}` },

// ─── FLORES ──────────────────────────────────────────────────
neroli: { n: 'Néroli / Flor de laranjeira', f: 'floral', s: `
  ${_LEAF('M12 50c2-9 9-14 17-13-2 8-9 13-17 13z', '#4f9a3a', '#2a5a1c', 'M14 49c4-4 9-8 14-11')}
  ${_LEAF('M52 50c-2-9-9-14-17-13 2 8 9 13 17 13z', '#5aa340', '#2a5a1c', 'M50 49c-4-4-9-8-14-11')}
  <g fill="#fbf8ee" stroke="#8c8a7a" stroke-width="1.4" stroke-linejoin="round">
  <path d="M32 29c-4-8-3-16 0-20 3 4 4 12 0 20z"/><path d="M34 31c7-5 15-6 19-4-3 4-11 7-19 4z"/><path d="M33 34c5 6 7 14 5 18-4-2-7-9-5-18z"/><path d="M31 34c-5 6-7 14-5 18 4-2 7-9 5-18z"/><path d="M30 31c-7-5-15-6-19-4 3 4 11 7 19 4z"/></g>
  <circle cx="32" cy="32" r="4" fill="#d6e05a" stroke="#7a8418" stroke-width="1.2"/>
  <g stroke="#e0b830" stroke-width="1.3" stroke-linecap="round"><path d="M32 28v-4M35 30l3-3M29 30l-3-3M35 34l3 2M29 34l-3 2"/></g>
  <g fill="#f2c23a"><circle cx="32" cy="23.5" r="1.3"/><circle cx="38.5" cy="26.5" r="1.3"/><circle cx="25.5" cy="26.5" r="1.3"/><circle cx="38.5" cy="36.5" r="1.3"/><circle cx="25.5" cy="36.5" r="1.3"/></g>` },
rosa: { n: 'Rosa', f: 'floral', s: `
  <path d="M32 40v18" stroke="#2f6b2a" stroke-width="2.4" stroke-linecap="round"/>
  ${_LEAF('M32 50c-8 1-14-3-15-8 7-2 13 1 15 8z', '#4f9a3a', '#2a5a1c', 'M30 49c-4-2-8-4-12-6')}
  ${_LEAF('M33 47c7-1 12-5 12-10-6-1-11 3-12 10z', '#5aa340', '#2a5a1c')}
  <g stroke="#6a1024" stroke-width="1.5" stroke-linejoin="round">
  <path d="M13 22c-2 9 3 18 13 21-1-9-5-17-13-21z" fill="#b8213f"/>
  <path d="M51 22c2 9-3 18-13 21 1-9 5-17 13-21z" fill="#b8213f"/>
  <path d="M16 20c2-8 9-13 16-13s14 5 16 13c1 10-6 20-16 20S15 30 16 20z" fill="#d8324f"/>
  <path d="M21 18c3-5 7-7 11-7s8 2 11 7c-2 5-6 8-11 8s-9-3-11-8z" fill="#e8546c"/></g>
  <path d="M26 18c1-3 4-4 6-4 3 0 5 2 5 4s-2 4-5 4c-2 0-3-1-3-3 0-1 1-2 3-2" fill="none" stroke="#7a1428" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M19 25c2 6 7 10 13 11M45 25c-2 6-7 10-13 11" fill="none" stroke="#8a1830" stroke-width="1.3" stroke-linecap="round"/>
  ${_HL(23, 14, 3.6, 1.8)}` },
jasmim: { n: 'Jasmim', f: 'floral', s: `
  ${_LEAF('M10 46c4-8 11-11 18-9-4 7-11 10-18 9z', '#4f9a3a', '#2a5a1c', 'M12 45c5-3 10-5 15-7')}
  <path d="M46 46c1-4 3-8 6-10" stroke="#3f7a2a" stroke-width="1.8" stroke-linecap="round" fill="none"/>
  <path d="M52 36c-1-4 0-8 2-10 2 3 1 7-2 10z" fill="#f6f0e0" stroke="#a09a80" stroke-width="1.3"/>
  <g fill="#fffdf6" stroke="#9a957f" stroke-width="1.4" stroke-linejoin="round">
  <path d="M32 30c-1-8 1-17 4-20 2 5 0 14-4 20z"/><path d="M34 32c7-3 16-2 19 1-4 3-12 3-19-1z"/><path d="M33 35c4 7 5 15 3 19-3-3-5-11-3-19z"/><path d="M30 35c-6 5-14 7-18 5 2-4 10-7 18-5z"/><path d="M30 31c-6-5-10-12-10-16 4 1 9 8 10 16z"/></g>
  <circle cx="32" cy="33" r="2.6" fill="#f2d24a" stroke="#a88a18" stroke-width="1.1"/>` },
lavanda: { n: 'Lavanda', f: 'aromatico', s: `
  <g stroke="#4f7a3a" stroke-width="1.8" stroke-linecap="round" fill="none"><path d="M24 58c0-14 2-28 6-40"/><path d="M34 58c0-14 2-26 8-36"/><path d="M29 58c-1-12-4-22-10-30"/></g>
  <g fill="#9a7ad8" stroke="#4a2e8a" stroke-width="1.1">
  <ellipse cx="30" cy="14" rx="2.6" ry="3.4"/><ellipse cx="27.5" cy="19" rx="2.6" ry="3.2"/><ellipse cx="32" cy="20" rx="2.6" ry="3.2"/><ellipse cx="29" cy="25" rx="2.6" ry="3.2"/><ellipse cx="33" cy="26" rx="2.4" ry="3"/>
  <ellipse cx="43" cy="17" rx="2.6" ry="3.4"/><ellipse cx="40.5" cy="22" rx="2.6" ry="3.2"/><ellipse cx="45" cy="23" rx="2.6" ry="3.2"/><ellipse cx="42" cy="28" rx="2.4" ry="3"/>
  <ellipse cx="18" cy="24" rx="2.4" ry="3.2"/><ellipse cx="16.5" cy="29" rx="2.4" ry="3"/><ellipse cx="21" cy="30" rx="2.4" ry="3"/></g>
  <g fill="#c9b4f2"><circle cx="29" cy="13" r=".9"/><circle cx="42" cy="16" r=".9"/><circle cx="17" cy="23" r=".9"/></g>` },
iris: { n: 'Íris', f: 'floral', s: `
  <path d="M32 44v15" stroke="#2f6b2a" stroke-width="2.2" stroke-linecap="round"/>
  ${_LEAF('M30 59c-6-8-8-17-6-24 5 7 7 15 6 24z', '#4f9a3a', '#2a5a1c')}
  <g fill="#8a7ae0" stroke="#3a2e8a" stroke-width="1.4" stroke-linejoin="round">
  <path d="M32 28c-5-6-5-15 0-20 5 5 5 14 0 20z"/><path d="M29 30c-6-3-10-9-9-14 6 1 9 8 9 14z"/><path d="M35 30c6-3 10-9 9-14-6 1-9 8-9 14z"/></g>
  <g fill="#6a58c8" stroke="#3a2e8a" stroke-width="1.4" stroke-linejoin="round">
  <path d="M31 32c-6 0-13 4-15 11 7 1 13-4 15-11z"/><path d="M33 32c6 0 13 4 15 11-7 1-13-4-15-11z"/><path d="M32 33c-3 4-3 10 0 14 3-4 3-10 0-14z"/></g>
  <g stroke="#f2c23a" stroke-width="1.8" stroke-linecap="round"><path d="M27 35l-5 4M37 35l5 4"/></g>
  <circle cx="32" cy="31" r="2" fill="#f2c23a" stroke="#a88a18" stroke-width="1"/>` },
violeta: { n: 'Violeta', f: 'floral', s: `
  ${_LEAF('M16 54c-6-6-6-15 1-19 7 4 7 13-1 19z', '#4f9a3a', '#2a5a1c', 'M16 52c0-5 0-10 1-15')}
  ${_LEAF('M50 56c-8-2-12-9-8-16 8 1 12 9 8 16z', '#5aa340', '#2a5a1c', 'M48 54c-2-4-4-9-5-13')}
  <g fill="#8a4ec8" stroke="#45207a" stroke-width="1.4" stroke-linejoin="round">
  <path d="M30 27c-6-2-10-8-8-13 6 0 9 6 8 13z"/><path d="M34 27c6-2 10-8 8-13-6 0-9 6-8 13z"/>
  <path d="M28 31c-7 0-12 4-12 9 6 2 11-3 12-9z"/><path d="M36 31c7 0 12 4 12 9-6 2-11-3-12-9z"/>
  <path d="M32 32c-5 3-7 10-4 15 5 0 7-8 4-15z" fill="#7a3eb8"/></g>
  <circle cx="32" cy="30" r="3" fill="#fff6d8" stroke="#a88a18" stroke-width="1.1"/><circle cx="32" cy="30" r="1.2" fill="#f2b81a"/>` },
tuberosa: { n: 'Tuberosa', f: 'floral', s: `
  <path d="M32 60V10" stroke="#3f7a2a" stroke-width="2.2" stroke-linecap="round"/>
  ${_LEAF('M32 54c-7-1-12-5-13-11 6 0 11 4 13 11z', '#4f9a3a', '#2a5a1c')}
  <g stroke="#3f7a2a" stroke-width="1.6" stroke-linecap="round"><path d="M32 40l-9-4M32 32l9-4M32 24l-8-3"/></g>
  <g fill="#fffdf4" stroke="#9a957f" stroke-width="1.3" stroke-linejoin="round"><path d="M20.0 26.0L21.7 32.0L27.8 30.5L23.4 35.0L27.8 39.5L21.7 38.0L20.0 44.0L18.3 38.0L12.2 39.5L16.6 35.0L12.2 30.5L18.3 32.0Z"/><path d="M44.0 18.0L45.7 24.0L51.8 22.5L47.4 27.0L51.8 31.5L45.7 30.0L44.0 36.0L42.3 30.0L36.2 31.5L40.6 27.0L36.2 22.5L42.3 24.0Z"/><path d="M22.0 12.5L23.4 17.5L28.5 16.2L24.9 20.0L28.5 23.8L23.4 22.5L22.0 27.5L20.6 22.5L15.5 23.7L19.2 20.0L15.5 16.2L20.6 17.5Z"/></g>
  <g fill="#f2d24a" stroke="#a88a18" stroke-width=".9"><circle cx="20" cy="35" r="2"/><circle cx="44" cy="27" r="2"/><circle cx="22" cy="20" r="1.7"/></g>
  <g fill="#f4ead6" stroke="#9a957f" stroke-width="1.2"><ellipse cx="32" cy="9" rx="2.2" ry="4"/><ellipse cx="38" cy="14" rx="2" ry="3.4" transform="rotate(30 38 14)"/></g>` },
ylang: { n: 'Ylang-ylang', f: 'floral', s: `
  <path d="M32 26c0-6-2-12-6-16" stroke="#3f7a2a" stroke-width="1.8" stroke-linecap="round" fill="none"/>
  <g fill="#f1d34a" stroke="#8a6a08" stroke-width="1.4" stroke-linejoin="round">
  <path d="M31 27c-3 8-11 14-18 14 2-7 10-13 18-14z"/><path d="M33 27c3 8 11 14 18 14-2-7-10-13-18-14z"/>
  <path d="M31 29c-4 8-5 18-2 25 4-7 5-16 2-25z"/><path d="M33 29c4 8 5 18 2 25-4-7-5-16-2-25z"/>
  <path d="M30 28c-7 4-17 4-21 1 5-4 15-5 21-1z"/><path d="M34 28c7 4 17 4 21 1-5-4-15-5-21-1z"/></g>
  <g fill="none" stroke="#d8a818" stroke-width="1" opacity=".9"><path d="M28 31c-4 4-8 7-12 8M36 31c4 4 8 7 12 8"/></g>
  <circle cx="32" cy="27" r="2.6" fill="#a05a1a" stroke="#5a2e0a" stroke-width="1"/>` },
geranio: { n: 'Gerânio', f: 'floral', s: `
  ${_LEAF('M14 50c-6-1-9-7-6-11 2-3 6-3 8-1 1-4 5-5 8-3 3 2 3 6 1 8 3 1 4 5 2 7-3 3-9 2-13 0z', '#5aa340', '#2a5a1c', 'M15 45c3-1 6-3 8-6')}
  <path d="M34 58V34" stroke="#3f7a2a" stroke-width="2" stroke-linecap="round"/>
  <g stroke="#9a1f45" stroke-width="1.1" fill="#ef6f8e">
  <circle cx="26" cy="22" r="5.5"/><circle cx="38" cy="18" r="5.5"/><circle cx="44" cy="29" r="5.5"/><circle cx="33" cy="31" r="5.5"/><circle cx="23" cy="33" r="5"/><circle cx="32" cy="12" r="4.5"/></g>
  <g fill="#fbd0dc"><circle cx="26" cy="22" r="1.5"/><circle cx="38" cy="18" r="1.5"/><circle cx="44" cy="29" r="1.5"/><circle cx="33" cy="31" r="1.5"/><circle cx="23" cy="33" r="1.3"/><circle cx="32" cy="12" r="1.2"/></g>` },
peonia: { n: 'Peônia', f: 'floral', s: `
  ${_LEAF('M10 56c3-8 10-11 17-9-3 7-10 10-17 9z', '#4f9a3a', '#2a5a1c', 'M12 55c5-3 10-6 14-7')}
  ${_LEAF('M54 56c-3-8-10-11-17-9 3 7 10 10 17 9z', '#5aa340', '#2a5a1c', 'M52 55c-5-3-10-6-14-7')}
  <g fill="#e886b0" stroke="#9a2e62" stroke-width="1.4"><circle cx="45.0" cy="30.0" r="8.5"/><circle cx="41.2" cy="39.2" r="8.5"/><circle cx="32.0" cy="43.0" r="8.5"/><circle cx="22.8" cy="39.2" r="8.5"/><circle cx="19.0" cy="30.0" r="8.5"/><circle cx="22.8" cy="20.8" r="8.5"/><circle cx="32.0" cy="17.0" r="8.5"/><circle cx="41.2" cy="20.8" r="8.5"/></g>
  <circle cx="32" cy="30" r="13" fill="#f49ac1"/>
  <g fill="#f8b6d2" stroke="#b0447a" stroke-width="1.2"><circle cx="38.1" cy="33.4" r="5.5"/><circle cx="32.2" cy="37.0" r="5.5"/><circle cx="26.0" cy="33.6" r="5.5"/><circle cx="25.9" cy="26.6" r="5.5"/><circle cx="31.8" cy="23.0" r="5.5"/><circle cx="38.0" cy="26.4" r="5.5"/></g>
  <circle cx="32" cy="30" r="5" fill="#fbd0e2" stroke="#b0447a" stroke-width="1.2"/>
  <path d="M30 29c1-2 3-2 4 0" fill="none" stroke="#b0447a" stroke-width="1.1" stroke-linecap="round"/>
  ${_HL(24, 20, 3.6, 1.8)}` },

// ─── ESPECIARIAS ─────────────────────────────────────────────
canela: { n: 'Canela', f: 'especiado', s: `
  <path d="M10 42l34-26a5 5 0 016 7L16 49a5 5 0 01-6-7z" fill="#b06a32" stroke="#5a2e0e" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M14 48l33-25" stroke="#8a4a1e" stroke-width="1.3"/>
  <ellipse cx="47" cy="19.5" rx="3.4" ry="4.6" transform="rotate(53 47 19.5)" fill="#d89a5a" stroke="#5a2e0e" stroke-width="1.3"/>
  <path d="M46 19c1-1 2 0 2 1s-2 2-3 1" fill="none" stroke="#5a2e0e" stroke-width="1.1"/>
  <path d="M18 54l32-24a5 5 0 016 7L24 61a5 5 0 01-6-7z" fill="#9a5a28" stroke="#5a2e0e" stroke-width="1.6" stroke-linejoin="round"/>
  <ellipse cx="53" cy="33.5" rx="3.4" ry="4.6" transform="rotate(53 53 33.5)" fill="#c98a4a" stroke="#5a2e0e" stroke-width="1.3"/>
  <path d="M15 44l29-22" stroke="#e0a868" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>` },
cardamomo: { n: 'Cardamomo', f: 'especiado', s: `
  <path d="M12 38c2-10 10-16 18-16 3 0 4 2 3 4-3 9-10 14-18 15-2 0-3-1-3-3z" fill="#a8c25a" stroke="#4a5e14" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M16 37c4-4 9-9 14-12M15 33c3-3 7-7 12-9" fill="none" stroke="#6e8a24" stroke-width="1.1"/>
  <path d="M33 26l3-3" stroke="#4a5e14" stroke-width="1.8" stroke-linecap="round"/>
  <path d="M34 50c-2-8 2-16 9-19 4-2 9-1 11 2 2 6-2 14-9 18-5 2-9 1-11-1z" fill="#b8d06a" stroke="#4a5e14" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M38 48c2-5 6-10 10-13" fill="none" stroke="#4a5e14" stroke-width="1.3"/>
  <g fill="#3a2a1a" stroke="#1a120a" stroke-width=".6"><circle cx="42" cy="44" r="2"/><circle cx="46" cy="40" r="2"/><circle cx="45" cy="45" r="1.8"/><circle cx="49" cy="37" r="1.7"/></g>
  ${_HL(20, 30, 4, 2)}` },
pimenta_preta: { n: 'Pimenta preta', f: 'especiado', s: `
  <g stroke="#120e0c" stroke-width="1.3">
  <circle cx="22" cy="40" r="8" fill="#3a3430"/><circle cx="38" cy="42" r="8.5" fill="#2e2926"/><circle cx="30" cy="28" r="8" fill="#443d38"/><circle cx="45" cy="29" r="7" fill="#3a3430"/><circle cx="30" cy="52" r="6.5" fill="#443d38"/></g>
  <g fill="none" stroke="#5e5650" stroke-width="1" stroke-linecap="round"><path d="M18 38c2 2 5 2 7 0M34 40c3 2 6 2 8 0M27 26c2 2 4 2 6 0M42 27c2 1 4 1 5 0"/></g>
  <g fill="#fff" opacity=".4"><circle cx="19" cy="36" r="1.8"/><circle cx="35" cy="38" r="2"/><circle cx="27" cy="24" r="1.8"/><circle cx="42.5" cy="26" r="1.5"/><circle cx="28" cy="50" r="1.4"/></g>` },
pimenta_rosa: { n: 'Pimenta rosa', f: 'especiado', s: `
  <path d="M10 14c10 4 18 12 22 24M32 38c6-4 12-6 18-6M32 38c-2 6-2 12 0 18" fill="none" stroke="#7a5a30" stroke-width="1.6" stroke-linecap="round"/>
  <g stroke="#8a1a3a" stroke-width="1.2" fill="#e8577e">
  <circle cx="18" cy="20" r="4.5"/><circle cx="25" cy="25" r="4.5"/><circle cx="29" cy="32" r="4.5"/><circle cx="40" cy="34" r="4.5"/><circle cx="48" cy="31" r="4"/><circle cx="31" cy="46" r="4.5"/><circle cx="30" cy="54" r="4"/><circle cx="22" cy="16" r="3.8"/></g>
  <g fill="#fff" opacity=".5"><circle cx="16.5" cy="18.5" r="1.3"/><circle cx="23.5" cy="23.5" r="1.3"/><circle cx="27.5" cy="30.5" r="1.3"/><circle cx="38.5" cy="32.5" r="1.3"/><circle cx="29.5" cy="44.5" r="1.3"/><circle cx="46.8" cy="29.8" r="1.1"/></g>` },
noz_moscada: { n: 'Noz-moscada', f: 'especiado', s: `
  <ellipse cx="30" cy="34" rx="17" ry="20" transform="rotate(-20 30 34)" fill="#8a5a32" stroke="#3e2410" stroke-width="1.6"/>
  <g fill="none" stroke="#5e3a1c" stroke-width="1.2" stroke-linecap="round"><path d="M22 22c4 3 6 8 5 13M33 18c2 5 3 11 1 17M20 38c5 1 10 4 12 9M38 30c3 3 5 8 4 13"/></g>
  <path d="M36 14c6 2 12 8 13 15 1 6-2 11-6 14" fill="none" stroke="#c8402c" stroke-width="3" stroke-linecap="round"/>
  <path d="M40 16c3 4 4 9 3 14M46 22c1 5 0 10-3 15" fill="none" stroke="#e05a3a" stroke-width="2" stroke-linecap="round"/>
  ${_HL(23, 24, 5, 2.6)}` },
cravo: { n: 'Cravo-da-índia', f: 'especiado', s: `
  <g stroke="#3a1e0c" stroke-width="1.4" stroke-linejoin="round">
  <path d="M22 54l6-24c1-2 3-2 4 0l-4 24c-1 3-6 3-6 0z" fill="#7a4022"/>
  <path d="M26 30l-5-7 5-3 4 4 4-4 5 3-5 7z" fill="#8e4c28"/>
  <circle cx="29.5" cy="22" r="3.5" fill="#a85e32"/>
  <path d="M40 58l4-20c1-2 3-2 3 0l-2 20c0 3-5 3-5 0z" fill="#6a3418"/>
  <path d="M43 38l-4-5 3-2 3 3 3-3 3 2-4 5z" fill="#7a4022"/>
  <circle cx="45" cy="32" r="2.8" fill="#985428"/></g>
  <path d="M25 50l4-16" stroke="#b07a4a" stroke-width="1.2" stroke-linecap="round"/>` },
gengibre: { n: 'Gengibre', f: 'especiado', s: `
  <path d="M8 38c0-5 5-8 10-7 1-5 7-8 11-5 3-5 10-6 13-2 4-3 10 0 10 5 0 4-3 7-7 7-1 4-6 7-10 5-3 4-8 5-12 3-4 3-9 2-12-1-2 0-3-3-3-5z" fill="#e2bd84" stroke="#7a5420" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M42 26c2-5 1-9-2-12 4 0 7 5 6 10M29 26c0-4 2-7 5-9" fill="#d8ae70" stroke="#7a5420" stroke-width="1.4" stroke-linejoin="round"/>
  <g fill="none" stroke="#a87a3a" stroke-width="1.2" stroke-linecap="round"><path d="M18 31c1 3 1 6-1 8M29 26c1 4 1 8 0 11M42 25c1 3 0 7-2 9M14 40h4M24 44h4M36 42h3"/></g>
  ${_HL(20, 34, 4, 2, -10)}` },
acafrao: { n: 'Açafrão', f: 'especiado', s: `
  <path d="M32 58V40" stroke="#3f7a2a" stroke-width="2" stroke-linecap="round"/>
  <g fill="#a68ae0" stroke="#4a2e8a" stroke-width="1.4" stroke-linejoin="round">
  <path d="M32 40c-8-2-14-10-13-20 7 2 12 10 13 20z"/><path d="M32 40c8-2 14-10 13-20-7 2-12 10-13 20z"/><path d="M32 40c-4-6-4-16 0-24 4 8 4 18 0 24z" fill="#b89aec"/></g>
  <g stroke="#d8281e" stroke-width="2.2" stroke-linecap="round" fill="none"><path d="M32 34c-4-6-8-10-12-12M32 34c0-8 0-14 1-20M32 34c4-6 8-10 12-12"/></g>
  <g fill="#f2a01a"><circle cx="20" cy="22" r="1.5"/><circle cx="33" cy="14" r="1.5"/><circle cx="44" cy="22" r="1.5"/></g>` },
anis: { n: 'Anis estrelado', f: 'especiado', s: `
  <g fill="#9a5226" stroke="#4a220a" stroke-width="1.4" stroke-linejoin="round">
  ${[0,45,90,135,180,225,270,315].map(a => `<path d="M32 32c-3-5-3-13 0-19 3 6 3 14 0 19z" transform="rotate(${a} 32 32)"/>`).join('')}</g>
  <g fill="#d8a060" stroke="#6a3a14" stroke-width=".8">
  ${[0,90,180,270].map(a => `<ellipse cx="32" cy="20" rx="1.8" ry="2.6" transform="rotate(${a} 32 32)"/>`).join('')}</g>
  <circle cx="32" cy="32" r="3.2" fill="#7a3e18" stroke="#4a220a" stroke-width="1.2"/>` },

// ─── MADEIRAS ────────────────────────────────────────────────
sandalo: { n: 'Sândalo', f: 'amadeirado', s: `
  <path d="M8 26c0-6 4-10 9-10h30v32H17c-5 0-9-4-9-10z" fill="#8a5a30" stroke="#3e2410" stroke-width="1.6"/>
  <path d="M14 22h28M12 30h30M12 38h30M14 44h28" stroke="#6e4422" stroke-width="1.2"/>
  <ellipse cx="47" cy="32" rx="10" ry="16" fill="#e2bc8a" stroke="#3e2410" stroke-width="1.6"/>
  <g fill="none" stroke="#b88a54" stroke-width="1.2"><ellipse cx="47" cy="32" rx="7" ry="11.5"/><ellipse cx="47" cy="32" rx="4" ry="7"/></g>
  <circle cx="47" cy="32" r="1.5" fill="#8a5a30"/>` },
cedro: { n: 'Cedro', f: 'amadeirado', s: `
  <rect x="29" y="46" width="6" height="12" rx="1" fill="#7a4a22" stroke="#3e2410" stroke-width="1.4"/>
  <g stroke="#173a24" stroke-width="1.5" stroke-linejoin="round">
  <path d="M32 6l9 12h-5l9 11h-6l11 13H14l11-13h-6l9-11h-5z" fill="#2f6b45"/></g>
  <path d="M32 6l9 12h-5l9 11h-6l11 13H32z" fill="#245638"/>
  <g fill="none" stroke="#4f9a6a" stroke-width="1.2" stroke-linecap="round"><path d="M27 17l3-2M23 28l4-2M19 39l5-2"/></g>` },
vetiver: { n: 'Vetiver', f: 'amadeirado', s: `
  <g fill="none" stroke="#4f8a32" stroke-width="2" stroke-linecap="round"><path d="M32 34c-2-10-8-20-16-26M32 34c0-11 2-22 6-30M32 34c3-9 9-17 16-22M32 34c-5-6-12-10-19-11M32 34c5-5 12-8 20-7"/></g>
  <path d="M22 34h20" stroke="#6e4a22" stroke-width="2.4" stroke-linecap="round"/>
  <g fill="none" stroke="#c09a5a" stroke-width="1.6" stroke-linecap="round"><path d="M26 35c-2 6-6 12-12 16M29 35c-1 8-2 15-5 21M32 35c0 8 0 15 1 22M35 35c2 7 4 13 8 19M38 35c3 5 8 10 13 13"/></g>
  <g fill="none" stroke="#a07a3a" stroke-width="1" stroke-linecap="round"><path d="M20 46l-4 1M27 48l-3 3M38 47l3 3M45 46l3 0"/></g>` },
patchouli: { n: 'Patchouli', f: 'amadeirado', s: `
  <path d="M32 58V30" stroke="#3a5a24" stroke-width="2.2" stroke-linecap="round"/>
  ${_LEAF('M32 32c-10 0-18-6-19-15 2-1 4 0 5 1 0-2 2-3 3-2 1-2 3-2 4 0 1-1 3-1 4 1 2 2 3 8 3 15z', '#3e7a3a', '#1a3a14', 'M31 31c-4-4-9-9-13-13')}
  ${_LEAF('M33 34c10 0 18-6 19-15-2-1-4 0-5 1 0-2-2-3-3-2-1-2-3-2-4 0-1-1-3-1-4 1-2 2-3 8-3 15z', '#4a8a3e', '#1a3a14', 'M34 33c4-4 9-9 13-13')}
  ${_LEAF('M32 46c-8 2-15-1-17-7 7-3 13 0 17 7z', '#356a30', '#1a3a14')}
  ${_LEAF('M32 48c8 2 15-1 17-7-7-3-13 0-17 7z', '#3e7a3a', '#1a3a14')}` },
oud: { n: 'Oud (agarwood)', f: 'amadeirado', s: `
  <path d="M12 44l6-22c1-3 4-5 7-5h18c3 0 5 3 4 6l-6 22c-1 3-4 5-7 5H16c-3 0-5-3-4-6z" fill="#5a3422" stroke="#241008" stroke-width="1.6" stroke-linejoin="round"/>
  <g fill="none" stroke="#2a140a" stroke-width="2" stroke-linecap="round"><path d="M20 26c4 4 3 10 8 14M30 22c-1 6 4 9 3 16M40 24c-3 5 1 10-2 16"/></g>
  <g fill="none" stroke="#8a5a3a" stroke-width="1.1" stroke-linecap="round" opacity=".9"><path d="M18 34c3-1 5 0 7 2M34 44c2-2 5-2 7-1"/></g>
  <path d="M42 15c-3-3 3-5 0-9M48 17c-2-2 2-4 0-7" fill="none" stroke="#9a8a7a" stroke-width="1.5" stroke-linecap="round" opacity=".8"/>` },
guaiaco: { n: 'Madeira de guaiaco', f: 'amadeirado', s: `
  <ellipse cx="32" cy="34" rx="22" ry="20" fill="#7a5a3a" stroke="#2e1c0c" stroke-width="1.6"/>
  <ellipse cx="32" cy="34" rx="18.5" ry="16.5" fill="#c9a578"/>
  <g fill="none" stroke="#9a7448" stroke-width="1.2"><ellipse cx="32" cy="34" rx="14.5" ry="12.8"/><ellipse cx="32" cy="34" rx="10.5" ry="9.2"/></g>
  <ellipse cx="32" cy="34" rx="6.5" ry="5.6" fill="#6a4a2a"/>
  <path d="M32 18v6M45 25l-4 3" stroke="#6e4a26" stroke-width="1.4" stroke-linecap="round"/>
  <path d="M15 28c2-6 7-10 13-11" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".35"/>` },

// ─── RESINAS / ÂMBAR ─────────────────────────────────────────
olibano: { n: 'Olíbano / Incenso', f: 'resinoso', s: `
  <path d="M30 24c-4-4 4-7 0-12s3-7 0-10M38 22c-3-3 3-5 0-9" fill="none" stroke="#a8a0b0" stroke-width="1.8" stroke-linecap="round" opacity=".85"/>
  <g stroke="#9a7a18" stroke-width="1.4" stroke-linejoin="round">
  <path d="M16 54c-5 0-8-3-7-7 1-6 7-10 7-10s7 4 7 10c0 4-3 7-7 7z" fill="#f2dc8a"/>
  <path d="M33 56c-5 0-7-3-6-6 0-5 6-9 6-9s6 4 6 9c0 3-2 6-6 6z" fill="#ecd078"/>
  <path d="M48 52c-4 0-6-2-6-5 0-4 6-8 6-8s5 4 5 8c0 3-2 5-5 5z" fill="#f6e4a0"/>
  <path d="M25 42c-3 0-5-2-4-4 0-3 4-6 4-6s4 3 4 6c0 2-1 4-4 4z" fill="#f2dc8a"/></g>
  <g fill="#fff" opacity=".55"><ellipse cx="13" cy="46" rx="1.6" ry="2.4"/><ellipse cx="30.5" cy="49" rx="1.5" ry="2.2"/><ellipse cx="45.5" cy="45" rx="1.4" ry="2"/></g>` },
ambar: { n: 'Âmbar', f: 'ambar', s: `
  <path d="M32 6l17 14-5 30-12 8-12-8-5-30z" fill="#e8901e" stroke="#7a3e08" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M32 6l17 14-17 6-17-6z" fill="#f6b450"/>
  <path d="M32 26l12 24-12 8z" fill="#c86e10"/>
  <path d="M32 26l-12 24 12 8z" fill="#d8801a"/>
  <g fill="none" stroke="#7a3e08" stroke-width="1.1" stroke-linejoin="round"><path d="M15 20l17 6 17-6M32 26v32M32 26l-12 24M32 26l12 24"/></g>
  <path d="M24 14l6-4" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".6"/>` },
benjoim: { n: 'Benjoim', f: 'resinoso', s: `
  <path d="M10 40c-1-8 5-14 12-15 3-6 11-8 16-4 7-1 13 4 13 11 4 3 4 10-1 13-3 5-10 6-15 4-5 3-13 3-17-1-5 0-8-3-8-8z" fill="#c98a3a" stroke="#5e3a10" stroke-width="1.6" stroke-linejoin="round"/>
  <g fill="#e8b866" stroke="#8a5a18" stroke-width="1"><ellipse cx="22" cy="34" rx="5" ry="3.5"/><ellipse cx="38" cy="30" rx="4" ry="3"/><ellipse cx="36" cy="44" rx="5" ry="3.4"/></g>
  <g fill="#fff" opacity=".45"><ellipse cx="20.5" cy="33" rx="2" ry="1.1"/><ellipse cx="36.5" cy="29" rx="1.6" ry=".9"/><ellipse cx="34.5" cy="43" rx="2" ry="1"/></g>` },
labdano: { n: 'Labdano (cisto)', f: 'resinoso', s: `
  ${_LEAF('M10 46c0-14 10-26 26-30-1 16-11 28-26 30z', '#5a8a42', '#24461a', 'M12 44c7-9 14-18 22-26')}
  <g stroke="#3e1e08" stroke-width="1.3">
  <path d="M38 52c-4 0-6-3-5-6 1-4 5-7 5-7s5 3 5 7c0 3-2 6-5 6z" fill="#7a4418"/>
  <path d="M50 44c-3 0-5-2-4-5 0-3 4-6 4-6s4 3 4 6c0 3-2 5-4 5z" fill="#8e5220"/>
  <path d="M27 36c-3 0-4-2-4-4 1-3 4-5 4-5s3 2 3 5c0 2-1 4-3 4z" fill="#8e5220"/></g>
  <g fill="#fff" opacity=".45"><ellipse cx="36" cy="46" rx="1.4" ry="2"/><ellipse cx="48.5" cy="39" rx="1.1" ry="1.6"/></g>` },
mirra: { n: 'Mirra', f: 'resinoso', s: `
  <g stroke="#4a1808" stroke-width="1.4" stroke-linejoin="round">
  <path d="M14 46c-2-6 2-12 8-13 4-1 8 2 9 6 1 6-3 11-9 12-4 0-7-2-8-5z" fill="#a04a24"/>
  <path d="M32 50c-1-6 3-10 8-11 5 0 9 4 8 9-1 5-5 8-10 8-3 0-6-2-6-6z" fill="#b8582a"/>
  <path d="M28 28c-1-5 2-9 7-10 5 0 8 4 7 8 0 5-4 8-8 8-3 0-6-2-6-6z" fill="#943e1c"/></g>
  <g fill="#f2a070" opacity=".6"><ellipse cx="19" cy="39" rx="2.2" ry="1.3"/><ellipse cx="38" cy="44" rx="2.2" ry="1.3"/><ellipse cx="33" cy="23" rx="2" ry="1.2"/></g>` },

// ─── GOURMAND ────────────────────────────────────────────────
baunilha: { n: 'Baunilha', f: 'gourmand', s: `
  <path d="M14 58c4-16 10-32 20-46" fill="none" stroke="#2a160a" stroke-width="6.4" stroke-linecap="round"/>
  <path d="M14 58c4-16 10-32 20-46" fill="none" stroke="#7a4e2c" stroke-width="4" stroke-linecap="round"/>
  <path d="M24 58c3-14 8-28 16-40" fill="none" stroke="#2a160a" stroke-width="6.4" stroke-linecap="round"/>
  <path d="M24 58c3-14 8-28 16-40" fill="none" stroke="#8a5a34" stroke-width="4" stroke-linecap="round"/>
  <g fill="#fffbe8" stroke="#a09a70" stroke-width="1.3" stroke-linejoin="round">
  <path d="M46 22c-2-5-1-10 2-13 2 4 1 9-2 13z"/><path d="M47 23c5-1 10 1 12 4-4 2-9 0-12-4z"/><path d="M45 24c-1 5-4 9-8 10 0-4 3-8 8-10z"/><path d="M46 21c-4-2-9-2-11 1 3 3 8 2 11-1z"/></g>
  <path d="M46 23c2 2 3 5 2 8-3-1-4-5-2-8z" fill="#f2d24a" stroke="#a88a18" stroke-width="1.1"/>` },
tonka: { n: 'Fava tonka', f: 'gourmand', s: `
  <path d="M10 40c-2-6 4-12 14-16 11-4 24-5 29-1 4 4-1 11-11 16-11 5-26 7-30 1z" fill="#6a4228" stroke="#24120a" stroke-width="1.6" stroke-linejoin="round"/>
  <g fill="none" stroke="#9a7050" stroke-width="1.2" stroke-linecap="round"><path d="M16 38c6-3 12-6 20-8M18 34c5-2 9-4 14-5M22 42c7-1 14-4 20-8M36 27c4-1 8-1 11 0"/></g>
  <path d="M18 31c5-3 11-5 17-6" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".3"/>
  <path d="M22 54c0-4 5-7 11-8 7-1 13 1 13 4 0 4-5 6-12 7-7 1-12 0-12-3z" fill="#7a4e30" stroke="#24120a" stroke-width="1.4"/>
  <path d="M26 52c5-1 11-3 16-3" fill="none" stroke="#7a5a3e" stroke-width="1.1" stroke-linecap="round"/>` },
cafe: { n: 'Café', f: 'gourmand', s: `
  <g stroke="#2a140a" stroke-width="1.6">
  <ellipse cx="23" cy="30" rx="12" ry="16" transform="rotate(-25 23 30)" fill="#6b3a1f"/>
  <ellipse cx="42" cy="38" rx="12" ry="16" transform="rotate(20 42 38)" fill="#5a2e16"/></g>
  <g fill="none" stroke="#2a140a" stroke-width="2.2" stroke-linecap="round"><path d="M17 17c6 6 7 20 12 26"/><path d="M38 23c-4 7 0 20 8 30"/></g>
  <g fill="#fff" opacity=".3"><ellipse cx="17" cy="27" rx="2.5" ry="5" transform="rotate(-25 17 27)"/><ellipse cx="36" cy="38" rx="2.5" ry="5" transform="rotate(20 36 38)"/></g>` },
cacau: { n: 'Cacau', f: 'gourmand', s: `
  <path d="M32 6c-12 4-18 16-18 28 0 10 6 20 18 24 12-4 18-14 18-24 0-12-6-24-18-28z" fill="#b8642a" stroke="#4a2008" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M32 6c5 5 7 16 7 28s-2 20-7 24c12-4 18-14 18-24 0-12-6-24-18-28z" fill="#9a4e1e"/>
  <g fill="none" stroke="#6a2e0e" stroke-width="1.3"><path d="M32 6c-4 5-6 16-6 28s2 19 6 24M32 6v52M22 12c-2 6-3 14-3 22s1 14 4 20"/></g>
  <path d="M32 6l-2-4h4z" fill="#5a7a2a" stroke="#2e3e12" stroke-width="1.2"/>
  ${_HL(22, 22, 3, 6, 0)}` },
mel: { n: 'Mel', f: 'gourmand', s: `
  <path d="M8 18l18 16" stroke="#8a5a2a" stroke-width="3" stroke-linecap="round"/>
  <g fill="#f2a51c" stroke="#7a4a08" stroke-width="1.5"><ellipse cx="32" cy="38" rx="9" ry="7" transform="rotate(40 32 38)"/></g>
  <g fill="none" stroke="#7a4a08" stroke-width="1.3"><path d="M26 34l11 9M28 31l11 9M24 37l10 8"/></g>
  <path d="M38 44c2 4 3 8 3 11 0 3 4 3 4 0 0-4-2-8-4-11z" fill="#f6b42a" stroke="#7a4a08" stroke-width="1.3" stroke-linejoin="round"/>
  <path d="M30 58c-6 0-10-2-10-4s4-3 10-3 12 1 12 3-6 4-12 4z" fill="#f2a51c" stroke="#7a4a08" stroke-width="1.3"/>
  <g fill="#fcd770" stroke="#a87a18" stroke-width="1"><path d="M46 12l4-2.3 4 2.3v4.6l-4 2.3-4-2.3zM54 16.6l4-2.3 4 2.3v4.6l-4 2.3-4-2.3zM46 21.2l4-2.3 4 2.3v4.6l-4 2.3-4-2.3z"/></g>
  ${_HL(30, 35, 2.6, 1.4, 40)}` },
caramelo: { n: 'Caramelo', f: 'gourmand', s: `
  <path d="M20 32l-12-8v16zM44 32l12-8v16z" fill="#f2d8b0" stroke="#8a6a3a" stroke-width="1.4" stroke-linejoin="round"/>
  <ellipse cx="32" cy="32" rx="14" ry="11" fill="#c8782a" stroke="#5a2e08" stroke-width="1.6"/>
  <path d="M21 36c4 5 12 7 20 3" fill="none" stroke="#9a5418" stroke-width="2" stroke-linecap="round"/>
  <path d="M24 28c3-3 8-4 12-3" fill="none" stroke="#f2c080" stroke-width="2" stroke-linecap="round"/>
  <g fill="none" stroke="#8a6a3a" stroke-width="1" stroke-linecap="round"><path d="M12 28l6 3M12 36l6-3M52 28l-6 3M52 36l-6-3"/></g>` },

// ─── ALMÍSCAR / OUTROS ───────────────────────────────────────
almiscar: { n: 'Almíscar', f: 'almiscarado', s: `
  <path d="M14 44c-5 0-8-4-7-8 1-5 6-7 10-5 1-6 7-10 13-8 3-5 10-6 14-2 5-1 10 3 10 8 4 1 6 5 5 9-1 4-5 6-9 6z" fill="#efe6f6" stroke="#8a7a9a" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M10 41c3 3 8 3 12 2 4 2 9 2 13 0 4 2 10 2 14-1" fill="none" stroke="#c8b8d8" stroke-width="1.6" stroke-linecap="round"/>
  <g fill="#d8c4ec" stroke="#8a7a9a" stroke-width="1"><path d="M48 12l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5zM16 14l1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1z"/></g>
  ${_HL(24, 28, 5, 2.4, -10)}` },
couro: { n: 'Couro', f: 'couro', s: `
  <path d="M14 10c4 3 8 3 12 1 4 2 8 2 12 0 4 2 8 2 12-1 1 6-2 10-2 14 2 6 4 12 2 18-1 6 1 10 2 14-4-1-8 0-12 2-4-2-8-2-12 0-4-2-8-3-12-2 1-4 3-8 2-14-2-6 0-12 2-18 0-4-3-8-4-14z" fill="#9a5430" stroke="#3e1a08" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M19 15c3 2 7 2 10 1 3 1 7 1 10 0 3 1 6 1 8-1-1 4 0 8 1 11 2 5 3 10 1 15 0 5 1 8 1 11-3 0-6 0-9 1-3-1-7-1-10 0-3-1-6-2-9-1 1-3 2-6 1-11-1-5 0-10 2-15 1-3 0-7-1-11z" fill="none" stroke="#e8b080" stroke-width="1.2" stroke-dasharray="2.5 2" opacity=".85"/>
  <path d="M22 22c4 1 8 0 12-2" fill="none" stroke="#c07848" stroke-width="2" stroke-linecap="round" opacity=".7"/>` },
tabaco: { n: 'Tabaco', f: 'tabaco', s: `
  <path d="M32 6c-12 8-20 22-18 36 2 10 10 16 18 16s16-6 18-16c2-14-6-28-18-36z" fill="#b8822e" stroke="#4e2e08" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M32 6c8 10 12 22 12 34 0 10-5 16-12 18 8 0 16-6 18-16 2-14-6-28-18-36z" fill="#9a6620"/>
  <path d="M32 8v50" stroke="#5e3a0e" stroke-width="1.8" stroke-linecap="round"/>
  <g fill="none" stroke="#6e4410" stroke-width="1.3" stroke-linecap="round"><path d="M32 20l-9-5M32 20l9-5M32 30l-12-6M32 30l12-6M32 40l-13-5M32 40l13-5M32 50l-10-3M32 50l10-3"/></g>
  <g fill="#7a4a14" opacity=".6"><circle cx="22" cy="44" r="1.2"/><circle cx="40" cy="26" r="1.2"/><circle cx="26" cy="20" r="1"/></g>` },
ambroxan: { n: 'Ambroxan', f: 'molecula', s: `
  <g fill="none" stroke="#8a8aa4" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
  <path d="M14 36l9-5 9 5v10l-9 5-9-5zM32 36l9-5 9 5M41 31V21l9-5 8 6-3 9"/><path d="M23 31V21M41 21l-9-5"/></g>
  <g stroke="#2a2a36" stroke-width="1.2">
  <circle cx="14" cy="36" r="3.6" fill="#9a9ab0"/><circle cx="23" cy="31" r="3.6" fill="#9a9ab0"/><circle cx="32" cy="36" r="3.6" fill="#9a9ab0"/><circle cx="32" cy="46" r="3.6" fill="#9a9ab0"/><circle cx="23" cy="51" r="3.6" fill="#9a9ab0"/><circle cx="14" cy="46" r="3.6" fill="#9a9ab0"/>
  <circle cx="41" cy="31" r="3.6" fill="#9a9ab0"/><circle cx="50" cy="36" r="3.6" fill="#9a9ab0"/><circle cx="41" cy="21" r="3.6" fill="#9a9ab0"/><circle cx="50" cy="16" r="3.6" fill="#9a9ab0"/><circle cx="55" cy="31" r="4" fill="#e0483a"/>
  <circle cx="23" cy="21" r="3" fill="#a0a0b0"/><circle cx="32" cy="16" r="3" fill="#a0a0b0"/></g>
  <g fill="#fff" opacity=".55"><circle cx="13" cy="35" r="1.2"/><circle cx="31" cy="35" r="1.2"/><circle cx="54" cy="30" r="1.3"/><circle cx="40" cy="20" r="1.2"/></g>` },
iso_e_super: { n: 'Iso E Super', f: 'molecula', s: `
  <g fill="none" stroke="#a89068" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
  <path d="M12 30l9-5 9 5v10l-9 5-9-5zM30 30l9-5 9 5v10l-9 5-9-5M48 30l8-6M39 25V15l8-5M21 25v-8"/></g>
  <g stroke="#3a2e1a" stroke-width="1.2">
  <circle cx="12" cy="30" r="3.4" fill="#b09a78"/><circle cx="21" cy="25" r="3.4" fill="#b09a78"/><circle cx="30" cy="30" r="3.4" fill="#b09a78"/><circle cx="30" cy="40" r="3.4" fill="#b09a78"/><circle cx="21" cy="45" r="3.4" fill="#b09a78"/><circle cx="12" cy="40" r="3.4" fill="#b09a78"/>
  <circle cx="39" cy="25" r="3.4" fill="#b09a78"/><circle cx="48" cy="30" r="3.4" fill="#b09a78"/><circle cx="48" cy="40" r="3.4" fill="#b09a78"/><circle cx="39" cy="45" r="3.4" fill="#b09a78"/>
  <circle cx="39" cy="15" r="3.4" fill="#b09a78"/><circle cx="47" cy="10" r="4" fill="#e0483a"/><circle cx="56" cy="24" r="3" fill="#b0a48a"/><circle cx="21" cy="17" r="3" fill="#b0a48a"/></g>
  <path d="M12 54c8-4 16 4 24 0s14-2 18 0" fill="none" stroke="#c9a578" stroke-width="2" stroke-linecap="round" opacity=".8"/>` },
cha_preto: { n: 'Chá preto', f: 'verde', s: `
  <path d="M14 42h36l-3 10c-1 4-4 6-8 6H25c-4 0-7-2-8-6z" fill="#f4efe6" stroke="#8a7e6a" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M50 44c5 0 7 3 6 6s-4 4-8 3" fill="none" stroke="#8a7e6a" stroke-width="1.6"/>
  <ellipse cx="32" cy="42" rx="18" ry="3" fill="#8a4a1e" stroke="#8a7e6a" stroke-width="1.4"/>
  ${_LEAF('M22 34c-4-8 0-18 10-22 3 9-1 18-10 22z', '#3e2e1a', '#1a1208', 'M23 32c2-6 5-12 8-18')}
  ${_LEAF('M34 34c0-9 7-16 16-16-1 9-7 15-16 16z', '#4a3820', '#1a1208', 'M35 33c4-5 9-10 13-13')}
  <path d="M28 10c-2-2 2-4 0-6M36 12c-2-2 2-4 0-6" fill="none" stroke="#b0a898" stroke-width="1.4" stroke-linecap="round" opacity=".8"/>` },
menta: { n: 'Menta / Hortelã', f: 'aromatico', s: `
  <path d="M32 60V22" stroke="#2f7a3a" stroke-width="2.2" stroke-linecap="round"/>
  ${_LEAF('M31 30c-9 2-17-2-19-10 2 0 3 0 4 1 0-2 1-3 2-3 1-1 2-1 3 0 1-1 3-1 4 0 3 2 5 6 6 12z', '#4cbf6a', '#1e6a32', 'M30 29c-5-3-10-6-15-8')}
  ${_LEAF('M33 30c9 2 17-2 19-10-2 0-3 0-4 1 0-2-1-3-2-3-1-1-2-1-3 0-1-1-3-1-4 0-3 2-5 6-6 12z', '#56c874', '#1e6a32', 'M34 29c5-3 10-6 15-8')}
  ${_LEAF('M31 46c-8 2-15-1-17-8 7-2 13 1 17 8z', '#43b060', '#1e6a32', 'M30 45c-4-2-9-4-14-6')}
  ${_LEAF('M33 46c8 2 15-1 17-8-7-2-13 1-17 8z', '#4cbf6a', '#1e6a32', 'M34 45c4-2 9-4 14-6')}
  ${_LEAF('M32 22c-4-4-4-10 0-14 4 4 4 10 0 14z', '#62d47e', '#1e6a32')}` },
maca: { n: 'Maçã', f: 'frutado', s: `
  <path d="M32 20c-4-4-14-4-18 3-5 8-2 21 4 28 4 5 9 6 14 3 5 3 10 2 14-3 6-7 9-20 4-28-4-7-14-7-18-3z" fill="#d8323a" stroke="#6a0e14" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M42 22c6 6 6 18-2 28 8-4 12-18 6-26z" fill="#b01e28" opacity=".85"/>
  <path d="M32 20c0-5 1-9 4-12" fill="none" stroke="#5a3a1a" stroke-width="2.2" stroke-linecap="round"/>
  ${_LEAF('M35 12c4-5 11-5 14-2-3 5-10 5-14 2z', '#5aa340', '#2a5a1c', 'M37 11c3-1 7-1 10-1')}
  ${_HL(21, 28, 4, 2.4, -50)}` },
abacaxi: { n: 'Abacaxi', f: 'frutado', s: `
  <g fill="#4f9a3a" stroke="#1f4a14" stroke-width="1.3" stroke-linejoin="round">
  <path d="M32 22c-2-6-2-12 0-18 2 6 2 12 0 18z"/><path d="M31 22c-5-4-8-9-9-15 5 3 8 9 9 15z"/><path d="M33 22c5-4 8-9 9-15-5 3-8 9-9 15z"/><path d="M30 23c-6-1-11-4-14-8 6 0 11 3 14 8z"/><path d="M34 23c6-1 11-4 14-8-6 0-11 3-14 8z"/></g>
  <ellipse cx="32" cy="41" rx="14" ry="18" fill="#f2b62a" stroke="#7a5208" stroke-width="1.6"/>
  <path d="M41 26c5 6 6 20-2 31 8-4 11-20 2-31z" fill="#d8961a" opacity=".8"/>
  <g fill="none" stroke="#9a6a10" stroke-width="1.2"><path d="M20 30l22 24M18 40l17 18M24 25l20 22M44 30L22 54M46 40L29 58M40 25L20 47"/></g>` },
marinho: { n: 'Notas marinhas / aquáticas', f: 'aquatico', s: `
  <path d="M6 40c6-6 12-6 17 0s11 6 17 0 12-6 18 0v18H6z" fill="#3a8fd0" stroke="#124a7a" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M6 48c6-5 12-5 17 0s11 5 17 0 12-5 18 0" fill="none" stroke="#7cc4f0" stroke-width="1.8" stroke-linecap="round"/>
  <path d="M10 34c4-12 18-18 30-12 6 3 10 9 10 15-4-6-10-8-16-6-5 2-8 7-7 12-6-2-12-5-17-9z" fill="#6ab8ea" stroke="#124a7a" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M27 43c-1-5 2-10 7-12" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".7"/>
  <g fill="#cfeaff" stroke="#124a7a" stroke-width="1"><circle cx="48" cy="18" r="2.6"/><circle cx="54" cy="24" r="1.8"/><circle cx="45" cy="10" r="1.5"/></g>` },
};

// ═══════════════════════════ LOTE 2 ═══════════════════════════
const _FR = (cx, cy, rx, ry, fill, shade, ol) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${ol}" stroke-width="1.6"/><path d="M${cx + rx * .55} ${cy - ry * .75}c${rx * .55} ${ry * .5} ${rx * .55} ${ry * 1.2} ${-rx * .25} ${ry * 1.65} ${rx * .85} ${-ry * .25} ${rx * 1.05} ${-ry * 1.2} ${rx * .25} ${-ry * 1.65}z" fill="${shade}" opacity=".8"/>`;
const _RESIN = (fills, ol) => `<g stroke="${ol}" stroke-width="1.4" stroke-linejoin="round"><path d="M12 46c-1-7 4-12 10-12 6 1 9 6 8 11-1 6-6 9-11 8-4 0-7-3-7-7z" fill="${fills[0]}"/><path d="M30 52c-1-6 3-10 9-10 5 0 9 4 8 9-1 5-5 7-10 7-4 0-7-2-7-6z" fill="${fills[1]}"/><path d="M28 30c-1-5 3-9 8-9s8 4 7 8c0 5-4 7-8 7s-7-2-7-6z" fill="${fills[2]}"/></g><g fill="#fff" opacity=".45"><ellipse cx="18" cy="40" rx="2.4" ry="1.3"/><ellipse cx="36" cy="47" rx="2.2" ry="1.2"/><ellipse cx="33" cy="25" rx="2" ry="1.1"/></g>`;
const _STEM = (d, c = '#3f7a2a', w = 2) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const _P5 = (cx, cy, r, pr, fill, ol, rot = 0) => [0, 1, 2, 3, 4].map(i => { const a = (i * 72 + rot - 90) * Math.PI / 180; return `<circle cx="${(cx + r * Math.cos(a)).toFixed(1)}" cy="${(cy + r * Math.sin(a)).toFixed(1)}" r="${pr}" fill="${fill}" stroke="${ol}" stroke-width="1.2"/>`; }).join('');

Object.assign(NOTE_ICONS, {
// ─── Cítricos ───
laranja_amarga: { n: 'Laranja amarga', f: 'citrico', s: `
  ${_FR(26, 36, 17, 17, '#e0701a', '#a8520e', '#6a2c04')}
  <path d="M16 26c3-3 7-4 10-3" fill="none" stroke="#8aa030" stroke-width="3" stroke-linecap="round" opacity=".7"/>
  ${_LEAF('M27 20c2-7 10-11 16-9-2 7-10 10-16 9z', '#3f8a32', '#1f4a14', 'M29 19c4-3 8-5 12-7')}
  <circle cx="47" cy="46" r="11" fill="#f6c27a" stroke="#6a2c04" stroke-width="1.5"/><circle cx="47" cy="46" r="8.5" fill="#f2953a"/>
  <g stroke="#f6c27a" stroke-width="1.2"><path d="M47 46v-8.5M47 46l6 6M47 46l-6 6M47 46l8.5-2M47 46l-8.5-2"/></g>
  ${_HL(19, 29, 4, 2.4)}` },
yuzu: { n: 'Yuzu', f: 'citrico', s: `
  <path d="M32 18c-8 0-16 6-17 15-1 4 0 8 2 11 3 6 9 9 15 9s12-3 15-9c2-3 3-7 2-11-1-9-9-15-17-15z" fill="#f4d43a" stroke="#806208" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M42 22c5 5 6 14 2 22 6-5 8-17-2-22z" fill="#d8b41e" opacity=".8"/>
  <g fill="none" stroke="#c9a418" stroke-width="1.2" stroke-linecap="round"><path d="M20 30c1-1 2-1 3 0M28 26c1 0 2 1 2 2M38 33c1 0 2 1 2 2M24 41c1 0 2 1 2 2M34 44h2"/></g>
  <path d="M31 18c0-2 1-4 3-4" fill="none" stroke="#3a4a12" stroke-width="2" stroke-linecap="round"/>
  ${_LEAF('M34 15c5-6 13-6 17-2-4 6-12 6-17 2z', '#4f9a3a', '#2a5a1c', 'M36 14c4-1 9-2 13-1')}
  ${_HL(23, 25, 4.5, 2.4)}` },
petitgrain: { n: 'Petitgrain', f: 'citrico', s: `
  ${_STEM('M8 52c10-6 22-14 34-30', '#6a4a22', 2.6)}
  ${_LEAF('M20 44c-3-8 0-15 7-18 2 8-1 15-7 18z', '#3f8a32', '#1f4a14', 'M21 42c1-5 3-10 5-14')}
  ${_LEAF('M26 38c6-4 14-4 18 0-5 4-13 4-18 0z', '#4f9a3a', '#1f4a14', 'M28 38h14')}
  ${_LEAF('M34 30c-2-8 2-14 9-16 1 8-3 14-9 16z', '#5aa340', '#1f4a14', 'M35 28c2-5 4-9 7-13')}
  ${_LEAF('M42 22c6-3 13-1 16 3-6 3-13 2-16-3z', '#3f8a32', '#1f4a14')}
  <circle cx="14" cy="40" r="6" fill="#7ab83a" stroke="#2f5e12" stroke-width="1.4"/><circle cx="12" cy="38" r="1.6" fill="#fff" opacity=".5"/>` },

// ─── Flores ───
lirio_do_vale: { n: 'Lírio-do-vale (muguet)', f: 'floral', s: `
  ${_LEAF('M14 60c-4-14-2-30 8-40 4 14 1 30-8 40z', '#4f9a3a', '#1f4a14', 'M15 57c1-12 3-24 6-34')}
  ${_LEAF('M50 60c4-14 2-30-8-40-4 14-1 30 8 40z', '#3f8a32', '#1f4a14', 'M49 57c-1-12-3-24-6-34')}
  ${_STEM('M30 60c0-20 4-34 16-44', '#3f7a2a', 1.8)}
  <g stroke="#3f7a2a" stroke-width="1.4"><path d="M32 40l-4 3M35 30l-4 3M40 22l-3 4M44 18l1 4"/></g>
  <g fill="#fffdf4" stroke="#9a957f" stroke-width="1.3" stroke-linejoin="round">
  <path d="M23 44c0-4 2-6 5-6s5 2 5 6l-1.5-1-1.5 1.5-2-1.5-2 1.5-1.5-1.5z"/><path d="M26 34c0-4 2-6 5-6s5 2 5 6l-1.5-1-1.5 1.5-2-1.5-2 1.5-1.5-1.5z"/><path d="M32 26c0-3.5 2-5 4.5-5s4.5 1.5 4.5 5l-1.3-1-1.3 1.3-1.9-1.3-1.9 1.3-1.3-1.3z"/><path d="M42 26c0-3 1.6-4.5 3.6-4.5s3.6 1.5 3.6 4.5l-1.2-.9-1.2 1.1-1.2-1.1-1.2 1.1z"/></g>` },
lirio: { n: 'Lírio', f: 'floral', s: `
  ${_STEM('M32 40v20', '#3f7a2a', 2.2)}
  <g fill="#fff6f4" stroke="#a07070" stroke-width="1.4" stroke-linejoin="round">
  <path d="M32 34c-3-9-2-20 1-26 3 7 3 17-1 26z"/><path d="M33 35c7-6 17-7 23-4-5 5-14 7-23 4z"/><path d="M33 37c5 7 7 16 4 21-4-4-6-12-4-21z"/>
  <path d="M31 37c-5 7-7 16-4 21 4-4 6-12 4-21z"/><path d="M31 35c-7-6-17-7-23-4 5 5 14 7 23 4z"/><path d="M32 34c-6-5-9-13-8-18 5 4 8 11 8 18z" fill="#fbe6e6"/></g>
  <g fill="none" stroke="#e8708a" stroke-width="1.6" stroke-linecap="round"><path d="M33 26v4M44 33l-4 1M38 48l-2-4M26 48l2-4M20 33l4 1"/></g>
  <g stroke="#7a5a2a" stroke-width="1.1"><path d="M32 35l-6-12M32 35l6-12M32 35l1-14" fill="none"/></g>
  <g fill="#c8601a"><ellipse cx="26" cy="22.5" rx="1.4" ry="2.4"/><ellipse cx="38" cy="22.5" rx="1.4" ry="2.4"/><ellipse cx="33" cy="20.5" rx="1.4" ry="2.4"/></g>` },
magnolia: { n: 'Magnólia', f: 'floral', s: `
  ${_STEM('M32 46v14', '#5a3a1a', 3)}
  ${_LEAF('M32 50c-9 1-16-3-18-9 8-2 14 1 18 9z', '#3f7a32', '#1f4a14', 'M30 49c-4-2-9-4-13-6')}
  <g stroke="#9a5a78" stroke-width="1.5" stroke-linejoin="round">
  <path d="M32 46c-10-2-17-10-17-20 8 2 14 10 17 20z" fill="#f2c6d8"/><path d="M32 46c10-2 17-10 17-20-8 2-14 10-17 20z" fill="#f2c6d8"/>
  <path d="M32 46c-6-6-8-18-4-30 5 10 6 22 4 30z" fill="#fbe6ee"/><path d="M32 46c6-6 8-18 4-30-5 10-6 22-4 30z" fill="#f8dce8"/></g>
  <path d="M19 30c3 5 7 9 12 12M45 30c-3 5-7 9-12 12" fill="none" stroke="#d88aa8" stroke-width="1.2" stroke-linecap="round"/>
  <path d="M29 20c-1 6 0 12 2 17" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>` },
gardenia: { n: 'Gardênia', f: 'floral', s: `
  ${_LEAF('M12 52c2-10 10-15 20-13-3 9-11 14-20 13z', '#2f6b2a', '#143a12', 'M14 51c6-4 11-7 17-11')}
  ${_LEAF('M52 52c-2-10-10-15-20-13 3 9 11 14 20 13z', '#3a7a32', '#143a12', 'M50 51c-6-4-11-7-17-11')}
  <g fill="#fffdf2" stroke="#9a957f" stroke-width="1.4" stroke-linejoin="round">
  ${[0, 60, 120, 180, 240, 300].map(a => `<path d="M32 30c-2-8 2-16 9-18 1 8-3 15-9 18z" transform="rotate(${a} 32 30)"/>`).join('')}</g>
  <g fill="#fbf4dc" stroke="#9a957f" stroke-width="1.2" stroke-linejoin="round">
  ${[30, 120, 210, 300].map(a => `<path d="M32 30c-1-5 1-10 5-11 1 5-1 9-5 11z" transform="rotate(${a} 32 30)"/>`).join('')}</g>
  <circle cx="32" cy="30" r="2.4" fill="#f2e0a0" stroke="#a88a38" stroke-width="1"/>` },
osmanthus: { n: 'Osmanthus', f: 'floral', s: `
  ${_STEM('M8 50c14-6 28-16 44-34', '#6a4a22', 2.6)}
  ${_LEAF('M14 48c-2-9 2-16 10-18 1 9-3 16-10 18z', '#3a7a32', '#1a3a14')}
  ${_LEAF('M44 24c4-7 12-9 17-6-4 7-11 9-17 6z', '#4a8a3a', '#1a3a14')}
  ${[[26, 40], [33, 34], [38, 28], [30, 28], [40, 38], [46, 30], [22, 34]].map(([x, y]) => _P5(x, y, 2.6, 2.4, '#f6a23a', '#9a5208', 45).replace(/circle/g, 'circle')).join('')}
  <g fill="#fbe2a8">${[[26, 40], [33, 34], [38, 28], [30, 28], [40, 38], [46, 30], [22, 34]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.2"/>`).join('')}</g>` },
heliotropo: { n: 'Heliotrópio', f: 'floral', s: `
  ${_LEAF('M30 60c-8-4-12-12-9-20 8 4 11 12 9 20z', '#3f7a32', '#1a3a14', 'M29 58c-2-6-4-11-7-16')}
  ${_LEAF('M34 60c8-4 12-12 9-20-8 4-11 12-9 20z', '#4a8a3a', '#1a3a14')}
  <path d="M10 34c0-12 10-22 22-22s22 10 22 22c-6 5-14 7-22 7s-16-2-22-7z" fill="#6a4aa8" stroke="#2e1a62" stroke-width="1.5"/>
  ${[[18, 28], [26, 22], [34, 18], [42, 22], [47, 29], [22, 34], [30, 30], [38, 30], [44, 35], [16, 35], [32, 38]].map(([x, y]) => _P5(x, y, 2, 2.1, '#a888e8', '#4a2e8a')).join('')}
  <g fill="#f8f0c0">${[[18, 28], [26, 22], [34, 18], [42, 22], [47, 29], [22, 34], [30, 30], [38, 30], [44, 35], [16, 35], [32, 38]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".9"/>`).join('')}</g>` },
orquidea: { n: 'Orquídea', f: 'floral', s: `
  ${_STEM('M50 60c0-16-4-28-14-36', '#3f7a2a', 2)}
  <g stroke="#7a2a6a" stroke-width="1.4" stroke-linejoin="round">
  <path d="M30 30c-4-8-2-17 3-21 4 6 3 15-3 21z" fill="#e8a8d8"/>
  <path d="M28 32c-9-1-16 3-18 10 8 2 15-3 18-10z" fill="#e8a8d8"/><path d="M34 32c9-1 16 3 18 10-8 2-15-3-18-10z" fill="#e8a8d8"/>
  <path d="M29 31c-8-6-17-6-20-3 4 5 12 6 20 3z" fill="#f2c2e4"/><path d="M33 31c8-6 17-6 20-3-4 5-12 6-20 3z" fill="#f2c2e4"/>
  <path d="M31 34c-5 2-7 9-4 14 3 2 7 2 9-1 3-5 0-12-5-13z" fill="#b8327a"/></g>
  <path d="M29 40c1 2 3 3 5 2" fill="none" stroke="#f2d24a" stroke-width="1.6" stroke-linecap="round"/>
  <circle cx="31" cy="33" r="2" fill="#f8e8a0" stroke="#7a2a6a" stroke-width="1"/>` },
frangipani: { n: 'Frangipani (plumeria)', f: 'floral', s: `
  <g stroke="#9a8a5a" stroke-width="1.4" stroke-linejoin="round">
  ${[0, 72, 144, 216, 288].map(a => `<path d="M32 32c-2-6-1-14 4-19 6 1 9 6 7 11-2 4-6 7-11 8z" fill="#fffaf0" transform="rotate(${a} 32 32)"/>`).join('')}</g>
  <g fill="#f6cf4a" opacity=".9">${[0, 72, 144, 216, 288].map(a => `<path d="M32 32c-1-3 0-7 2-9 2 2 1 6-2 9z" transform="rotate(${a} 32 32)"/>`).join('')}</g>
  <circle cx="32" cy="32" r="2.6" fill="#f2a01a" stroke="#9a5a08" stroke-width="1"/>` },
mimosa: { n: 'Mimosa', f: 'floral', s: `
  ${_STEM('M10 56c12-10 26-22 42-40', '#5a7a2a', 2)}
  <g fill="none" stroke="#6a9a4a" stroke-width="1.3" stroke-linecap="round">
  ${[[18, 48], [26, 41], [34, 33], [42, 25]].map(([x, y]) => `<path d="M${x} ${y}l-6-6M${x + 2} ${y - 2}l-5-7M${x} ${y}l6 4M${x + 2} ${y - 2}l7 3"/>`).join('')}</g>
  <g fill="#f8d92a" stroke="#9a7a08" stroke-width="1">${[[14, 40], [22, 34], [30, 26], [38, 20], [46, 14], [28, 44], [36, 37], [44, 30], [50, 22]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4"/>`).join('')}</g>
  <g fill="#fdf2a8">${[[14, 40], [22, 34], [30, 26], [38, 20], [46, 14], [28, 44], [36, 37], [44, 30], [50, 22]].map(([x, y]) => `<circle cx="${x - 1.2}" cy="${y - 1.2}" r="1.3"/>`).join('')}</g>` },
flor_cerejeira: { n: 'Flor de cerejeira', f: 'floral', s: `
  <g fill="#f8c0d4" stroke="#b05a7a" stroke-width="1.4" stroke-linejoin="round">
  ${[0, 72, 144, 216, 288].map(a => `<path d="M32 32c-6-3-8-10-5-15 1 2 3 3 5 2 2 1 4 0 5-2 3 5 1 12-5 15z" transform="rotate(${a} 32 32)"/>`).join('')}</g>
  <g stroke="#d0607e" stroke-width="1.1" stroke-linecap="round">${[0, 72, 144, 216, 288].map(a => `<path d="M32 32v-8" transform="rotate(${a + 36} 32 32)"/>`).join('')}</g>
  <g fill="#e8505e">${[0, 72, 144, 216, 288].map(a => `<circle cx="32" cy="23.5" r="1.2" transform="rotate(${a + 36} 32 32)"/>`).join('')}</g>
  <circle cx="32" cy="32" r="2.4" fill="#f8e0a0" stroke="#b05a7a" stroke-width="1"/>` },

// ─── Aromáticos ───
salvia: { n: 'Sálvia', f: 'aromatico', s: `
  ${_STEM('M32 60V14', '#5a7a4a', 2.2)}
  ${[[-1, 44, 0], [1, 44, 1], [-1, 30, 0], [1, 30, 1]].map(([s, y]) => `<g transform="translate(32 ${y}) scale(${s} 1)"><path d="M0 0c-6 2-16 0-20-6 6-5 16-4 20 6z" fill="#9ab890" stroke="#3e5a34" stroke-width="1.4" stroke-linejoin="round"/><path d="M0 0c-6-2-12-4-18-6" fill="none" stroke="#3e5a34" stroke-width="1"/><g fill="#c8dcc0"><circle cx="-8" cy="-3" r=".8"/><circle cx="-13" cy="-4" r=".8"/><circle cx="-10" cy="-6" r=".7"/></g></g>`).join('')}
  <path d="M32 16c-4-4-4-9 0-12 4 3 4 8 0 12z" fill="#a8c49c" stroke="#3e5a34" stroke-width="1.4"/>` },
alecrim: { n: 'Alecrim', f: 'aromatico', s: `
  ${_STEM('M20 60C24 42 32 24 46 6', '#6a5a3a', 2.2)}
  <g fill="#3e7a4a" stroke="#1a3a22" stroke-width="1">${Array.from({ length: 11 }, (_, i) => { const t = i / 10, x = 21 + t * 24, y = 56 - t * 48; return `<path d="M${x} ${y}c-5-1-9-4-10-7 4 0 8 3 10 7z"/><path d="M${x + 1} ${y - 1}c5 0 9-2 11-5-4-1-8 1-11 5z"/>`; }).join('')}</g>
  <g fill="#9ab8e8"><circle cx="40" cy="20" r="2"/><circle cx="30" cy="36" r="1.8"/></g>` },
manjericao: { n: 'Manjericão', f: 'aromatico', s: `
  ${_STEM('M32 60V30', '#3f7a2a', 2.2)}
  ${_LEAF('M31 50c-11 2-19-3-20-11 9-3 17 2 20 11z', '#3fae4a', '#1a5a22', 'M29 49c-5-3-10-5-15-8')}
  ${_LEAF('M33 50c11 2 19-3 20-11-9-3-17 2-20 11z', '#4cbf56', '#1a5a22', 'M35 49c5-3 10-5 15-8')}
  ${_LEAF('M31 36c-10 0-16-6-16-13 9-1 15 5 16 13z', '#4cbf56', '#1a5a22', 'M30 35c-4-3-8-7-12-10')}
  ${_LEAF('M33 36c10 0 16-6 16-13-9-1-15 5-16 13z', '#3fae4a', '#1a5a22', 'M34 35c4-3 8-7 12-10')}
  ${_LEAF('M32 30c-5-5-6-14-1-20 6 5 6 14 1 20z', '#5ccc66', '#1a5a22', 'M32 28c0-5 0-10-1-16')}
  ${_HL(22, 44, 3, 1.4, 20)}` },
tomilho: { n: 'Tomilho', f: 'aromatico', s: `
  <g fill="none" stroke="#6a5a3a" stroke-width="1.8" stroke-linecap="round"><path d="M32 60c-2-16-8-30-18-42"/><path d="M32 60c1-18 6-32 16-44"/><path d="M32 60c0-16 0-30 0-46"/></g>
  <g fill="#6a9a5a" stroke="#2e4a24" stroke-width=".9">${[[14, 18], [17, 23], [20, 29], [23, 35], [26, 42], [48, 16], [45, 22], [42, 28], [39, 35], [36, 42], [32, 14], [32, 21], [32, 28], [32, 35], [32, 42]].map(([x, y], i) => `<ellipse cx="${x - 2.5}" cy="${y}" rx="2.4" ry="1.4" transform="rotate(${-30 + i * 7} ${x - 2.5} ${y})"/><ellipse cx="${x + 2.5}" cy="${y}" rx="2.4" ry="1.4" transform="rotate(${30 - i * 7} ${x + 2.5} ${y})"/>`).join('')}</g>` },
estragao: { n: 'Estragão', f: 'aromatico', s: `
  ${_STEM('M32 60V8', '#4a7a32', 2)}
  ${[52, 42, 32, 22].map((y, i) => `<path d="M32 ${y}c-6-4-14-8-20-8 5 4 13 7 20 8z" fill="#5aa344" stroke="#1f4a14" stroke-width="1.2" stroke-linejoin="round"/><path d="M32 ${y - 4}c6-4 14-8 20-8-5 4-13 7-20 8z" fill="#4f9a3a" stroke="#1f4a14" stroke-width="1.2" stroke-linejoin="round"/>`).join('')}
  <path d="M32 12c-2-3-2-6 0-8 2 2 2 5 0 8z" fill="#6ab84a" stroke="#1f4a14" stroke-width="1.1"/>` },
artemisia: { n: 'Artemísia / Absinto', f: 'aromatico', s: `
  ${_STEM('M32 60V12', '#7a8a6a', 2)}
  <g fill="#b8c8b0" stroke="#4a5a42" stroke-width="1.1" stroke-linejoin="round">
  ${[50, 38, 26].map(y => `<path d="M32 ${y}c-4-1-6-4-10-4 0 2 2 3 3 3-3 1-6 0-9-2 1 3 4 5 7 5-2 2-5 2-7 2 3 2 8 1 12-1z"/><path d="M32 ${y - 3}c4-1 6-4 10-4 0 2-2 3-3 3 3 1 6 0 9-2-1 3-4 5-7 5 2 2 5 2 7 2-3 2-8 1-12-1z"/>`).join('')}</g>
  <g fill="#e8e0a0" stroke="#8a7a3a" stroke-width=".8"><circle cx="32" cy="12" r="2"/><circle cx="29" cy="16" r="1.6"/><circle cx="35" cy="16" r="1.6"/></g>` },
eucalipto: { n: 'Eucalipto', f: 'aromatico', s: `
  ${_STEM('M30 60c2-18 4-34 2-52', '#8a6a5a', 2)}
  <g stroke="#3a5a62" stroke-width="1.3">${[[22, 52], [40, 46], [20, 38], [40, 32], [22, 24], [38, 18], [30, 10]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="${7 - i * .4}" ry="${6 - i * .35}" fill="${i % 2 ? '#8ab8b8' : '#9ac8c4'}"/>`).join('')}</g>
  <g fill="#fff" opacity=".35">${[[20, 50], [38, 44], [18, 36]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.4" ry="1.3"/>`).join('')}</g>` },
zimbro: { n: 'Zimbro (juniper)', f: 'aromatico', s: `
  ${_STEM('M8 22c16 4 32 12 48 26', '#6a5a3a', 2)}
  <g stroke="#3a6a4a" stroke-width="1.6" stroke-linecap="round">${Array.from({ length: 9 }, (_, i) => { const x = 12 + i * 5, y = 23 + i * 2.6; return `<path d="M${x} ${y}l-3-8M${x} ${y}l4-7"/>`; }).join('')}</g>
  <g stroke="#1e2a52" stroke-width="1.3">${[[22, 36], [30, 40], [26, 46], [36, 46], [32, 52], [42, 52]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#4a5a9a"/>`).join('')}</g>
  <g fill="#c8d4f4" opacity=".6">${[[22, 36], [30, 40], [26, 46], [36, 46], [32, 52], [42, 52]].map(([x, y]) => `<circle cx="${x - 1.6}" cy="${y - 1.6}" r="1.4"/>`).join('')}</g>` },

// ─── Especiarias ───
cominho: { n: 'Cominho', f: 'especiado', s: `
  <g stroke="#5a3e1a" stroke-width="1.3">${[[18, 22, -30], [34, 18, 20], [46, 30, -50], [22, 40, 40], [38, 40, -20], [28, 52, 60], [48, 50, 10], [14, 52, -10]].map(([x, y, r]) => `<g transform="rotate(${r} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="3.2" ry="8" fill="#a8803e"/><path d="M${x} ${y - 7}v14M${x - 1.6} ${y - 6}v12" stroke="#6e4e1e" stroke-width=".9"/></g>`).join('')}</g>` },
coentro: { n: 'Coentro', f: 'especiado', s: `
  ${_LEAF('M8 24c2-6 6-8 10-6-1-4 3-7 7-5 3 3 1 8-3 9-2 4-8 5-14 2z', '#4cae44', '#1f5a1c', 'M10 23c4-1 8-3 11-6')}
  <g stroke="#6a4a1a" stroke-width="1.3">${[[26, 34], [38, 30], [46, 40], [32, 46], [20, 48], [42, 52], [52, 28]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.5" fill="#c89a58"/><path d="M${x - 5} ${y}h10M${x} ${y - 5.5}v11" stroke="#9a6e30" stroke-width=".8"/>`).join('')}</g>
  <g fill="#fff" opacity=".35">${[[26, 34], [38, 30], [46, 40], [32, 46]].map(([x, y]) => `<circle cx="${x - 2}" cy="${y - 2}" r="1.3"/>`).join('')}</g>` },

// ─── Madeiras ───
pinheiro: { n: 'Pinheiro / Agulhas de pinho', f: 'amadeirado', s: `
  <g fill="none" stroke="#2f6b45" stroke-width="1.6" stroke-linecap="round">${Array.from({ length: 9 }, (_, i) => `<path d="M32 14l${-20 + i * 5} -10"/>`).join('')}</g>
  <path d="M32 14v6" stroke="#6a4a22" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M32 20c-10 4-14 14-12 24 2 9 7 14 12 16 5-2 10-7 12-16 2-10-2-20-12-24z" fill="#9a6a3a" stroke="#3e2410" stroke-width="1.6"/>
  <g fill="#b8844a" stroke="#3e2410" stroke-width="1.1">${[[26, 28], [38, 28], [32, 26], [24, 36], [32, 34], [40, 36], [26, 44], [34, 42], [40, 46], [30, 51], [36, 52]].map(([x, y]) => `<path d="M${x - 4} ${y}c1-3 3-4 4-4s3 1 4 4c-2 1-6 1-8 0z"/>`).join('')}</g>` },
cipreste: { n: 'Cipreste', f: 'amadeirado', s: `
  <rect x="30" y="50" width="4" height="10" rx="1" fill="#6a4a22" stroke="#3e2410" stroke-width="1.2"/>
  <path d="M32 4c-6 8-10 20-10 32 0 8 4 14 10 15 6-1 10-7 10-15 0-12-4-24-10-32z" fill="#2e5a3a" stroke="#14301e" stroke-width="1.6"/>
  <path d="M32 4c4 10 6 22 6 32 0 7-2 12-6 15 6-1 10-7 10-15 0-12-4-24-10-32z" fill="#234a30"/>
  <g fill="none" stroke="#4f8a5a" stroke-width="1.2" stroke-linecap="round"><path d="M28 16l3 2M26 26l4 2M25 36l4 2M26 45l4 1"/></g>` },
betula: { n: 'Bétula', f: 'amadeirado', s: `
  <path d="M22 60V20c0-3 2-5 5-5h6c3 0 5 2 5 5v40z" fill="#f4f0e6" stroke="#6a665a" stroke-width="1.6"/>
  <g fill="#2a2622">${[[22, 26, 6], [30, 32, 8], [22, 40, 5], [30, 48, 7], [24, 54, 6]].map(([x, y, w]) => `<path d="M${x} ${y}c${w / 2} 1 ${w} 1 ${w} 0v2c-${w / 2} 1-${w} 1-${w} 0z"/>`).join('')}</g>
  <path d="M38 30l10-8M38 38l12-4" stroke="#6a665a" stroke-width="1.8" stroke-linecap="round"/>
  ${_LEAF('M48 22c2-6 8-8 12-6-2 6-8 8-12 6z', '#8ac84a', '#3a6a1a')}
  ${_LEAF('M50 34c4-4 10-4 12-1-4 4-9 4-12 1z', '#7ab83a', '#3a6a1a')}
  <path d="M24 22v34" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".6"/>` },
musgo_carvalho: { n: 'Musgo de carvalho', f: 'amadeirado', s: `
  <path d="M6 50c4-4 10-6 16-4 6-6 14-6 20-2 6-3 12-2 16 2v10H6z" fill="#7a5a3a" stroke="#3e2410" stroke-width="1.5" stroke-linejoin="round"/>
  <g fill="#8aa87a" stroke="#3a5a2e" stroke-width="1.2" stroke-linejoin="round">
  <path d="M14 46c-4-6-2-14 4-16 2 4 0 8-1 10 3-4 7-6 10-4-2 5-7 9-13 10z"/><path d="M30 42c-3-8 1-16 8-18 1 4-1 8-3 10 4-3 9-3 11 0-3 5-9 8-16 8z"/><path d="M46 46c0-6 4-11 9-11 0 4-2 6-4 7 3 0 6 1 7 3-4 3-8 3-12 1z"/></g>
  <g fill="none" stroke="#c4d8b4" stroke-width="1.1" stroke-linecap="round"><path d="M18 36c1 3 0 6-2 8M36 30c0 4-1 8-4 11M54 38c-1 3-3 5-5 6"/></g>` },
cashmere_wood: { n: 'Madeira de cashmere / Cashmeran', f: 'amadeirado', s: `
  <path d="M10 44l6-18h36l-6 18z" fill="#c8a07a" stroke="#5a3a1e" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M10 44h36v8H10zM46 44l6-18v8l-6 18z" fill="#a07a54" stroke="#5a3a1e" stroke-width="1.6" stroke-linejoin="round"/>
  <g fill="none" stroke="#a8825a" stroke-width="1.1"><path d="M18 30h26M16 36h26"/></g>
  <path d="M20 26c-4-2-4-8 1-9 1-4 6-5 9-2 3-3 8-2 9 2 5 0 6 6 2 9z" fill="#f2ece6" stroke="#9a8a7a" stroke-width="1.4" stroke-linejoin="round"/>
  <path d="M24 22c2 1 5 1 7 0M33 21c2 1 4 1 6 0" fill="none" stroke="#c8b8a8" stroke-width="1.1" stroke-linecap="round"/>` },
bambu: { n: 'Bambu', f: 'verde', s: `
  <g stroke="#3a6a1a" stroke-width="1.5">
  <rect x="18" y="6" width="9" height="54" rx="3" fill="#8ac84a"/><rect x="34" y="12" width="9" height="48" rx="3" fill="#7ab83a"/></g>
  <g stroke="#3a6a1a" stroke-width="2" stroke-linecap="round"><path d="M17 22h11M17 40h11M33 28h11M33 46h11"/></g>
  <path d="M21 9v10M21 25v13M37 15v11" stroke="#c4e8a0" stroke-width="1.6" stroke-linecap="round"/>
  ${_LEAF('M43 28c4-6 11-8 16-6-4 6-11 8-16 6z', '#6ab83a', '#2a5a14', 'M45 27c4-2 8-3 12-4')}
  ${_LEAF('M18 40c-5-5-12-5-15-2 4 5 11 5 15 2z', '#5aa830', '#2a5a14')}` },
carvalho: { n: 'Carvalho', f: 'amadeirado', s: `
  <path d="M30 6c-3 3-6 2-7 5 0 3 3 4 1 6-3 1-6 0-7 3 0 3 4 4 3 7-2 2-6 1-6 4 1 3 5 3 6 6l9 12 9-12c1-3 5-3 6-6 0-3-4-2-6-4-1-3 3-4 3-7-1-3-4-2-7-3-2-2 1-3 1-6-1-3-4-2-7-5z" fill="#6a9a3a" stroke="#2a4a14" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M30 8v40M30 18l-6-3M30 18l6-3M30 28l-8-3M30 28l8-3M30 37l-7-3M30 37l7-3" fill="none" stroke="#2a4a14" stroke-width="1.1" stroke-linecap="round"/>
  <path d="M44 46c0-4 3-6 6-6s6 2 6 6z" fill="#7a5a2a" stroke="#3e2410" stroke-width="1.3"/>
  <path d="M45 46c0 6 2 10 5 10s5-4 5-10z" fill="#b8843a" stroke="#3e2410" stroke-width="1.3"/>
  <path d="M50 40v-3" stroke="#3e2410" stroke-width="1.4" stroke-linecap="round"/>` },

// ─── Resinas ───
opopanax: { n: 'Opopanax', f: 'resinoso', s: `${_RESIN(['#c8822a', '#d8962e', '#b8721e'], '#5a3008')}
  <path d="M44 22c-3-3 3-5 0-9M50 26c-2-2 2-4 0-7" fill="none" stroke="#a8a0b0" stroke-width="1.5" stroke-linecap="round" opacity=".8"/>` },
elemi: { n: 'Elemi', f: 'resinoso', s: `${_RESIN(['#f4f0d0', '#ece6c0', '#f8f4dc'], '#8a8450')}
  <circle cx="48" cy="20" r="8" fill="#f6e04a" stroke="#806a08" stroke-width="1.4"/><circle cx="48" cy="20" r="5.6" fill="#fbf0a0"/>
  <g stroke="#f6e04a" stroke-width="1"><path d="M48 20v-5.6M48 20l4 4M48 20l-4 4M48 20h5.6M48 20h-5.6"/></g>` },

// ─── Gourmand ───
chocolate: { n: 'Chocolate', f: 'gourmand', s: `
  <path d="M12 14h40v32l-6 6-6-6-6 8-6-6-6 6-4-4H12z" fill="#5a2e18" stroke="#24100a" stroke-width="1.6" stroke-linejoin="round"/>
  <g fill="#6e3a20" stroke="#24100a" stroke-width="1.2">${[0, 1, 2].map(r => [0, 1, 2].map(c => `<rect x="${15 + c * 12.4}" y="${17 + r * 9.5}" width="10" height="7.5" rx="1.2"/>`).join('')).join('')}</g>
  <g fill="#9a5a3a" opacity=".6">${[0, 1, 2].map(c => `<rect x="${16 + c * 12.4}" y="18" width="8" height="1.6" rx=".8"/>`).join('')}</g>` },
amendoa: { n: 'Amêndoa', f: 'gourmand', s: `
  <g stroke="#5a3418" stroke-width="1.5" stroke-linejoin="round">
  <path d="M20 54c-8-4-10-16-4-28 4-8 10-14 14-14-2 6 2 18 0 28-2 8-5 14-10 14z" fill="#b8784a"/>
  <path d="M42 56c-6-2-10-12-8-24 2-8 6-14 10-16 2 6 6 14 6 24 0 10-3 16-8 16z" fill="#c8885a"/></g>
  <g fill="none" stroke="#8a5430" stroke-width="1" stroke-linecap="round"><path d="M18 46c2-6 4-14 8-22M22 50c2-6 3-12 6-20M40 50c1-6 2-14 4-22M44 52c1-6 2-12 3-18"/></g>
  ${_HL(22, 30, 2, 5, 20)}` },
coco: { n: 'Coco', f: 'gourmand', s: `
  <path d="M8 34c0 13 11 22 24 22s24-9 24-22z" fill="#7a4a24" stroke="#3a1e0a" stroke-width="1.6" stroke-linejoin="round"/>
  <g fill="none" stroke="#5a3418" stroke-width="1" stroke-linecap="round"><path d="M14 40l4 3M22 46l3 3M34 49l3-1M44 44l3-3M50 38l2-2"/></g>
  <ellipse cx="32" cy="34" rx="24" ry="6" fill="#fffaf0" stroke="#3a1e0a" stroke-width="1.6"/>
  <ellipse cx="32" cy="34" rx="19" ry="4" fill="#f4ece0"/>
  <path d="M40 22c3-7 10-11 16-9-2 6-9 10-16 9z" fill="#fffaf0" stroke="#3a1e0a" stroke-width="1.4"/>
  <path d="M38 24l2-2" stroke="#3a1e0a" stroke-width="1.2"/>` },
leite: { n: 'Leite / Notas lácteas', f: 'gourmand', s: `
  <path d="M22 8h20v6l4 8v32c0 3-2 5-5 5H23c-3 0-5-2-5-5V22l4-8z" fill="#f4f8fc" stroke="#7a8a9a" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M18 30h28v24c0 3-2 5-5 5H23c-3 0-5-2-5-5z" fill="#ffffff" stroke="#7a8a9a" stroke-width="1.6"/>
  <path d="M18 30c4 3 8 3 12 0s9-3 16 0" fill="none" stroke="#c8d8e8" stroke-width="1.6"/>
  <rect x="21" y="5" width="22" height="5" rx="1.6" fill="#5aa0e0" stroke="#2a5a8a" stroke-width="1.3"/>
  <path d="M22 34v18" stroke="#e0ecf6" stroke-width="2.4" stroke-linecap="round"/>` },
rum: { n: 'Rum', f: 'gourmand', s: `
  <path d="M26 4h12v10c6 3 8 8 8 14v26c0 3-2 6-6 6H24c-4 0-6-3-6-6V28c0-6 2-11 8-14z" fill="#8a3a12" stroke="#3a1206" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M38 16c5 3 6 8 6 12v24c0 2-1 4-3 4" fill="none" stroke="#5a1e08" stroke-width="3" opacity=".6"/>
  <rect x="25" y="2" width="14" height="5" rx="1.4" fill="#2a1a10" stroke="#120804" stroke-width="1.2"/>
  <rect x="20" y="30" width="24" height="16" rx="2" fill="#f2e4c4" stroke="#7a5a2a" stroke-width="1.3"/>
  <path d="M25 36h14M27 40h10" stroke="#8a3a12" stroke-width="1.6" stroke-linecap="round"/>
  <path d="M22 20c1-3 3-5 5-6" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".5"/>` },
conhaque: { n: 'Conhaque / Whisky', f: 'gourmand', s: `
  <path d="M16 18c0 14 6 24 16 24s16-10 16-24z" fill="#eef4f8" fill-opacity=".25" stroke="#8a9aa8" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M17 28c2 8 7 13 15 13s13-5 15-13c-4 2-9 3-15 3s-11-1-15-3z" fill="#c8761a" stroke="#6a3a08" stroke-width="1.3"/>
  <path d="M32 42v12M22 58h20" stroke="#8a9aa8" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M20 22c1 6 3 10 6 13" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".6"/>
  <path d="M22 31c4 1 8 2 13 1" fill="none" stroke="#f2b25a" stroke-width="1.4" stroke-linecap="round"/>` },
avela: { n: 'Avelã / Praliné', f: 'gourmand', s: `
  <path d="M32 14c-12 0-20 10-20 22 0 12 9 20 20 20s20-8 20-20c0-12-8-22-20-22z" fill="#a8683a" stroke="#4a2410" stroke-width="1.6"/>
  <path d="M14 30c4-4 10-6 18-6s14 2 18 6c-2-10-9-16-18-16s-16 6-18 16z" fill="#d8b48a" stroke="#4a2410" stroke-width="1.4"/>
  <g fill="none" stroke="#7a441e" stroke-width="1.1" stroke-linecap="round"><path d="M22 36c1 6 4 11 8 14M42 36c-1 6-4 11-8 14"/></g>
  <g fill="#b8946a"><circle cx="24" cy="20" r=".9"/><circle cx="32" cy="18" r=".9"/><circle cx="40" cy="20" r=".9"/></g>
  ${_HL(22, 40, 3, 1.6, -60)}` },
marshmallow: { n: 'Marshmallow', f: 'gourmand', s: `
  <g stroke="#a87a8a" stroke-width="1.5">
  <rect x="8" y="30" width="22" height="22" rx="8" fill="#fbe0ea"/><rect x="34" y="34" width="22" height="20" rx="8" fill="#fffaf8"/><rect x="20" y="12" width="22" height="20" rx="8" fill="#fffaf8"/></g>
  <g fill="#fff" opacity=".8"><rect x="12" y="33" width="10" height="3" rx="1.5"/><rect x="24" y="15" width="10" height="3" rx="1.5"/><rect x="38" y="37" width="10" height="3" rx="1.5"/></g>
  <path d="M30 34c2-1 3-1 4 0" stroke="#a87a8a" stroke-width="1.2" fill="none"/>` },
acucar: { n: 'Açúcar / Notas doces', f: 'gourmand', s: `
  <g stroke="#8a8a9a" stroke-width="1.5" stroke-linejoin="round">
  <path d="M10 40l12-5 12 5v14l-12 5-12-5z" fill="#ffffff"/><path d="M10 40l12 5 12-5" fill="none"/><path d="M22 45v14" fill="none"/>
  <path d="M30 26l12-5 12 5v14l-12 5-12-5z" fill="#fbfbff"/><path d="M30 26l12 5 12-5M42 31v14" fill="none"/></g>
  <g fill="#e0e0ec"><path d="M22 45l12-5v14l-12 5z"/><path d="M42 31l12-5v14l-12 5z"/></g>
  <g fill="#c8c8d8"><circle cx="16" cy="46" r=".8"/><circle cx="18" cy="51" r=".8"/><circle cx="36" cy="32" r=".8"/><circle cx="38" cy="37" r=".8"/></g>
  <g fill="#fff" stroke="#b8b8c8" stroke-width=".8"><path d="M48 12l1.4 3.6 3.6 1.4-3.6 1.4-1.4 3.6-1.4-3.6-3.6-1.4 3.6-1.4z"/></g>` },

// ─── Frutas ───
pera: { n: 'Pera', f: 'frutado', s: `
  <path d="M32 14c-5 0-7 5-7 10 0 4-2 6-6 11-4 6-3 15 3 19 6 4 14 4 20 0 6-4 7-13 3-19-4-5-6-7-6-11 0-5-2-10-7-10z" fill="#c8d84a" stroke="#5a6a12" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M40 30c6 6 7 16 0 22 9-2 11-14 0-22z" fill="#a8b832" opacity=".8"/>
  <path d="M32 14c0-4 1-7 3-9" fill="none" stroke="#5a3a1a" stroke-width="2.2" stroke-linecap="round"/>
  ${_LEAF('M35 9c4-4 10-4 13-1-4 4-10 4-13 1z', '#5aa340', '#2a5a1c')}
  <g fill="#e8a83a" opacity=".5"><circle cx="24" cy="42" r="4"/></g>
  ${_HL(26, 30, 2.4, 5, 15)}` },
pessego: { n: 'Pêssego', f: 'frutado', s: `
  <path d="M32 18c-10-4-20 2-21 14-1 12 9 22 21 22s22-10 21-22c-1-12-11-18-21-14z" fill="#f8a46a" stroke="#8a3a14" stroke-width="1.6"/>
  <path d="M40 18c8 4 12 12 10 22-2 6-6 10-12 12 12-2 18-14 14-24-2-6-6-9-12-10z" fill="#e8604a" opacity=".75"/>
  <path d="M32 18c-3 8-3 20 1 34" fill="none" stroke="#c8603a" stroke-width="1.8" stroke-linecap="round"/>
  ${_LEAF('M33 17c3-7 11-10 17-7-3 7-11 9-17 7z', '#5aa340', '#2a5a1c', 'M35 16c4-2 9-4 13-5')}
  ${_HL(20, 28, 4, 2.4)}` },
ameixa: { n: 'Ameixa', f: 'frutado', s: `
  ${_FR(32, 37, 18, 17, '#6a2a7a', '#4a1a58', '#2a0a3a')}
  <path d="M30 21c-2 10-2 22 2 32" fill="none" stroke="#4a1a58" stroke-width="1.6" stroke-linecap="round"/>
  <path d="M32 20c0-4 1-7 4-9" fill="none" stroke="#5a3a1a" stroke-width="2.2" stroke-linecap="round"/>
  ${_LEAF('M36 12c4-4 11-4 14-1-4 4-11 4-14 1z', '#5aa340', '#2a5a1c')}
  <path d="M18 30c2-5 6-8 10-9" fill="none" stroke="#c8a8e0" stroke-width="2" stroke-linecap="round" opacity=".7"/>` },
cereja: { n: 'Cereja', f: 'frutado', s: `
  <path d="M38 6c-6 8-14 22-16 34M38 6c2 10 4 24 10 36" fill="none" stroke="#5a6a2a" stroke-width="2" stroke-linecap="round"/>
  ${_LEAF('M38 6c4-4 11-4 14 0-4 4-11 4-14 0z', '#5aa340', '#2a5a1c', 'M40 6h10')}
  <circle cx="21" cy="47" r="11" fill="#c8102e" stroke="#5a0410" stroke-width="1.6"/><circle cx="47" cy="48" r="10.5" fill="#b00a28" stroke="#5a0410" stroke-width="1.6"/>
  <path d="M27 40c4 5 3 12-3 16 7-1 10-10 3-16zM52 41c4 5 3 12-3 16 7-1 10-10 3-16z" fill="#8a0018" opacity=".7"/>
  ${_HL(16, 42, 3.4, 2)}${_HL(42, 43, 3.2, 1.8)}` },
framboesa: { n: 'Framboesa', f: 'frutado', s: `
  <g fill="#4f9a3a" stroke="#1f4a14" stroke-width="1.2" stroke-linejoin="round">${[0, 72, 144, 216, 288].map(a => `<path d="M32 18l-3-8 3 2 3-2z" transform="rotate(${a} 32 18)"/>`).join('')}</g>
  <g stroke="#7a0a2a" stroke-width="1.1">${[[24, 26], [32, 24], [40, 26], [20, 34], [28, 32], [36, 32], [44, 34], [22, 42], [30, 40], [38, 40], [42, 44], [26, 48], [34, 48], [30, 54], [38, 52]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#e0285a"/>`).join('')}</g>
  <g fill="#f8a0b8" opacity=".8">${[[24, 26], [32, 24], [40, 26], [20, 34], [28, 32], [36, 32], [44, 34], [22, 42], [30, 40], [38, 40], [26, 48], [34, 48]].map(([x, y]) => `<circle cx="${x - 1.6}" cy="${y - 1.6}" r="1.2"/>`).join('')}</g>` },
morango: { n: 'Morango', f: 'frutado', s: `
  <path d="M32 18c-12 0-20 6-20 14 0 12 10 22 20 26 10-4 20-14 20-26 0-8-8-14-20-14z" fill="#e8283a" stroke="#6a0410" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M42 22c8 4 9 14 2 26 10-6 12-20-2-26z" fill="#b80a24" opacity=".7"/>
  <g fill="#4f9a3a" stroke="#1f4a14" stroke-width="1.2" stroke-linejoin="round"><path d="M32 22l-14-4 8-2-6-6 10 4 2-8 2 8 10-4-6 6 8 2z"/></g>
  <g fill="#f8e070">${[[22, 30], [30, 30], [38, 30], [44, 34], [18, 36], [26, 38], [34, 38], [42, 42], [22, 44], [30, 46], [38, 48], [30, 54], [26, 52]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1" ry="1.5"/>`).join('')}</g>
  ${_HL(20, 32, 2.4, 1.4)}` },
cassis: { n: 'Groselha preta (cassis)', f: 'frutado', s: `
  ${_STEM('M10 10c10 4 18 12 22 22M32 32c4-4 10-6 16-6M32 32c-2 6-2 12 0 18', '#5a6a2a', 1.8)}
  ${_LEAF('M10 10c-2-6 2-10 8-8 0 6-4 9-8 8z', '#4f9a3a', '#1f4a14')}
  <g stroke="#14081e" stroke-width="1.3">${[[18, 20], [25, 27], [32, 34], [44, 26], [50, 30], [27, 44], [32, 52], [38, 42]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.5" fill="#3a1a4a"/>`).join('')}</g>
  <g fill="#a888c8" opacity=".6">${[[18, 20], [25, 27], [32, 34], [44, 26], [50, 30], [27, 44], [32, 52], [38, 42]].map(([x, y]) => `<circle cx="${x - 2}" cy="${y - 2}" r="1.4"/>`).join('')}</g>` },
manga: { n: 'Manga', f: 'frutado', s: `
  <path d="M20 14c-10 6-12 22-4 34 8 12 24 14 34 6 8-6 6-18-2-24-6-4-10-8-12-12-4-6-10-8-16-4z" fill="#f4b02a" stroke="#7a4a08" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M20 14c-10 6-12 22-4 34 2 3 5 5 8 7-8-10-8-26-4-41z" fill="#8ab83a" opacity=".85"/>
  <path d="M42 32c6 6 8 14 4 20 8-4 8-14-4-20z" fill="#e8601a" opacity=".7"/>
  <path d="M24 12c0-4 2-6 4-7" fill="none" stroke="#5a3a1a" stroke-width="2.2" stroke-linecap="round"/>
  ${_LEAF('M28 6c5-3 12-2 15 2-5 3-11 2-15-2z', '#4f9a3a', '#1f4a14')}
  ${_HL(30, 24, 4, 2.2, 30)}` },
figo: { n: 'Figo', f: 'frutado', s: `
  <path d="M20 10c-2 6-12 12-12 26 0 10 6 18 14 18s12-8 12-18c0-14-10-20-12-26z" fill="#6a3a6a" stroke="#2e0e2e" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M20 10c0-3 1-5 3-6" fill="none" stroke="#5a6a2a" stroke-width="2" stroke-linecap="round"/>
  <path d="M42 18c-2 6-10 12-10 22 0 9 5 16 12 16s12-7 12-16c0-10-8-16-10-22z" fill="#7a4a7a" stroke="#2e0e2e" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M44 24c-1 5-7 10-7 17 0 6 3 11 7 11s7-5 7-11c0-7-6-12-7-17z" fill="#e85a6a"/>
  <g fill="#f8e0a0">${[[42, 36], [46, 36], [40, 42], [44, 42], [48, 42], [42, 48], [46, 48]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx=".9" ry="1.4"/>`).join('')}</g>
  <path d="M44 25c1 4 0 9-2 13" fill="none" stroke="#fbd0d4" stroke-width="1.2" stroke-linecap="round"/>
  ${_HL(15, 30, 2.4, 4.4, 10)}` },
maracuja: { n: 'Maracujá', f: 'frutado', s: `
  <circle cx="32" cy="34" r="22" fill="#6a2a5a" stroke="#2a0a22" stroke-width="1.6"/>
  <circle cx="32" cy="34" r="18" fill="#f8f0d8"/><circle cx="32" cy="34" r="15.5" fill="#f6c21a"/>
  <g fill="#2a1a0a">${[[26, 28], [34, 26], [40, 32], [38, 40], [30, 42], [24, 36], [32, 34], [28, 33], [36, 35]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.5" ry="2"/>`).join('')}</g>
  <g fill="#fbe48a" opacity=".8">${[[24, 30], [38, 28], [42, 38], [26, 42]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</g>` },

// ─── Aquáticos ───
sal_marinho: { n: 'Sal marinho', f: 'aquatico', s: `
  <path d="M8 54c4-10 14-16 24-16s20 6 24 16z" fill="#eef4f8" stroke="#6a8aa0" stroke-width="1.6" stroke-linejoin="round"/>
  <g fill="#ffffff" stroke="#7a9ab0" stroke-width="1.1" stroke-linejoin="round">${[[24, 46], [32, 42], [40, 46], [30, 50], [18, 50], [44, 51]].map(([x, y]) => `<path d="M${x - 3} ${y}l3-3 3 3-3 3z"/>`).join('')}</g>
  <path d="M10 22c6-6 12-6 17 0s11 6 17 0 9-4 12-2" fill="none" stroke="#3a8fd0" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M14 30c5-4 10-4 14 0s9 4 14 0" fill="none" stroke="#7cc4f0" stroke-width="2" stroke-linecap="round"/>
  <g fill="#cfeaff" stroke="#3a6a9a" stroke-width=".9"><path d="M50 8l1.2 3 3 1.2-3 1.2-1.2 3-1.2-3-3-1.2 3-1.2z"/></g>` },
ozonio: { n: 'Notas ozônicas / Ar', f: 'aquatico', s: `
  <g fill="none" stroke-linecap="round"><path d="M8 24h30c6 0 8-8 2-9-4-1-6 3-4 5" stroke="#7cc4f0" stroke-width="2.6"/><path d="M8 34h40c7 0 9 9 2 10-5 1-7-4-5-6" stroke="#a8d8f4" stroke-width="2.6"/><path d="M14 44h22c5 0 6 6 1 7-3 0-5-2-4-4" stroke="#5aaae0" stroke-width="2.4"/></g>
  <g fill="#e6f4ff" stroke="#5a8ab0" stroke-width="1"><path d="M50 14l1.4 3.6 3.6 1.4-3.6 1.4-1.4 3.6-1.4-3.6-3.6-1.4 3.6-1.4zM20 10l1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1z"/></g>` },
algas: { n: 'Algas marinhas', f: 'aquatico', s: `
  <path d="M6 58h52" stroke="#c8b88a" stroke-width="3" stroke-linecap="round"/>
  <g stroke="#1f5a3a" stroke-width="1.4" stroke-linejoin="round">
  <path d="M18 58c-4-8 4-12 0-20s4-12 0-20c6 4 8 12 4 20s4 12 0 20z" fill="#3a8a5a"/>
  <path d="M34 58c-3-10 5-14 2-24s3-14 0-22c6 6 7 14 4 22s5 14 0 24z" fill="#4a9a4a"/>
  <path d="M48 58c-3-6 3-10 0-16s2-8 0-12c5 3 6 9 3 14s4 8 1 14z" fill="#2f7a4a"/></g>
  <g fill="#cfeaff" stroke="#3a6a9a" stroke-width=".9"><circle cx="28" cy="16" r="2"/><circle cx="26" cy="9" r="1.4"/><circle cx="44" cy="22" r="1.6"/></g>` },

// ─── Outros ───
aldeidos: { n: 'Aldeídos', f: 'molecula', s: `
  <path d="M22 8h20l-2 22c-1 5-4 8-8 8s-7-3-8-8z" fill="#f8f0c8" fill-opacity=".5" stroke="#a89a6a" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M23 16h18l-1 13c-1 4-4 7-8 7s-7-3-8-7z" fill="#f6e08a"/>
  <path d="M32 38v14M24 56h16" stroke="#a89a6a" stroke-width="2.2" stroke-linecap="round"/>
  <g fill="#fff" stroke="#c8b46a" stroke-width=".8"><circle cx="29" cy="28" r="1.4"/><circle cx="34" cy="22" r="1.2"/><circle cx="31" cy="19" r="1"/><circle cx="35" cy="30" r="1"/></g>
  <g fill="#fffbe0" stroke="#b8a050" stroke-width="1"><path d="M50 12l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6zM12 22l1.2 3 3 1.2-3 1.2-1.2 3-1.2-3-3-1.2 3-1.2zM50 36l1 2.4 2.4 1-2.4 1-1 2.4-1-2.4-2.4-1 2.4-1z"/></g>` },
camurca: { n: 'Camurça', f: 'couro', s: `
  <path d="M10 18c8-4 36-4 44 0 2 10 2 24 0 32-8 4-36 4-44 0-2-8-2-22 0-32z" fill="#c8946a" stroke="#5a3418" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M10 18c8-4 36-4 44 0l-6 8c-6-2-26-2-32 0z" fill="#d8a87e"/>
  <g fill="none" stroke="#a8744a" stroke-width="1.2" stroke-linecap="round" opacity=".9"><path d="M16 32c6 2 12 2 18 0M22 40c6 2 14 2 20 0M18 46c4 1 8 1 12 0M38 30c4 1 8 1 10 0"/></g>
  <path d="M14 22c10-2 26-2 36 0" fill="none" stroke="#f2d0b0" stroke-width="1.4" stroke-linecap="round" opacity=".8"/>` },
atalcado: { n: 'Atalcado / Pó', f: 'almiscarado', s: `
  <ellipse cx="30" cy="42" rx="20" ry="8" fill="#f4e0ea" stroke="#9a7a8a" stroke-width="1.6"/>
  <path d="M10 42c0-10 9-16 20-16s20 6 20 16c-4 4-12 6-20 6s-16-2-20-6z" fill="#fbeef4" stroke="#9a7a8a" stroke-width="1.6"/>
  <path d="M24 26c0-4 3-6 6-6s6 2 6 6" fill="none" stroke="#c8a0b4" stroke-width="2.6" stroke-linecap="round"/>
  <g fill="#ffffff" opacity=".9">${[[46, 18, 3], [52, 26, 2.4], [40, 12, 2], [54, 14, 1.6], [48, 30, 1.4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
  <g fill="none" stroke="#d8c0cc" stroke-width="1"><circle cx="46" cy="18" r="3"/><circle cx="52" cy="26" r="2.4"/></g>
  <path d="M16 38c4-4 10-6 16-6" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>` },
});

// ═══════════════════════════ LOTE 3 ═══════════════════════════
const _MOL = (atoms, bonds, accent) => `<g fill="none" stroke="#a0a0b8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${bonds}"/></g><g stroke="#3a3a4a" stroke-width="1.1">${atoms.map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="${c ? 3.6 : 3}" fill="${c || '#b8b8c8'}"/>`).join('')}</g>`;
const _HEX = (cx, cy, r) => Array.from({ length: 6 }, (_, i) => [+(cx + r * Math.cos((i * 60 - 90) * Math.PI / 180)).toFixed(1), +(cy + r * Math.sin((i * 60 - 90) * Math.PI / 180)).toFixed(1)]);
const _HEXP = pts => 'M' + pts.map(p => p.join(' ')).join('L') + 'Z';

Object.assign(NOTE_ICONS, {
// ─── Frutas ───
melao: { n: 'Melão', f: 'frutado', s: `
  <path d="M6 34a26 22 0 0 0 52 0z" fill="#7aa84a" stroke="#2f5a14" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M10 34a22 18 0 0 0 44 0z" fill="#f8b878"/><path d="M18 34a14 10 0 0 0 28 0z" fill="#f2a05a"/>
  <g fill="#fbeed8">${[22, 27, 32, 37, 42].map(x => `<ellipse cx="${x}" cy="38" rx="1.2" ry="2"/>`).join('')}</g>
  <path d="M6 34h52" stroke="#2f5a14" stroke-width="1.6"/>
  <g fill="none" stroke="#c8dca0" stroke-width="1" opacity=".7"><path d="M12 44l4-3M20 50l3-4M44 50l-3-4M52 44l-4-3"/></g>` },
melancia: { n: 'Melancia', f: 'frutado', s: `
  <path d="M6 22a26 26 0 0 0 52 0z" fill="#2f7a2a" stroke="#143a0e" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M10 22a22 22 0 0 0 44 0z" fill="#f4f8e0"/><path d="M13 22a19 19 0 0 0 38 0z" fill="#ee3a4a"/>
  <g fill="#2a1a1a">${[[22, 28], [32, 30], [42, 28], [27, 36], [37, 36], [32, 42]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.2" ry="2"/>`).join('')}</g>
  <path d="M6 22h52" stroke="#143a0e" stroke-width="1.6"/>
  <path d="M16 26c2 6 6 10 10 12" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".4"/>` },
uva: { n: 'Uva', f: 'frutado', s: `
  <path d="M32 14c0-4 2-7 5-9" fill="none" stroke="#6a4a22" stroke-width="2.2" stroke-linecap="round"/>
  ${_LEAF('M33 12c4-7 13-9 19-5-4 7-13 8-19 5z', '#5aa340', '#1f4a14', 'M35 11c5-2 10-3 15-3')}
  <g stroke="#2e0e3a" stroke-width="1.2">${[[24, 22], [32, 21], [40, 22], [20, 30], [28, 30], [36, 30], [44, 30], [24, 38], [32, 38], [40, 38], [28, 46], [36, 46], [32, 54]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#7a3a9a"/>`).join('')}</g>
  <g fill="#d8b0f0" opacity=".6">${[[24, 22], [32, 21], [40, 22], [20, 30], [28, 30], [36, 30], [44, 30], [24, 38], [32, 38], [40, 38], [28, 46], [36, 46], [32, 54]].map(([x, y]) => `<circle cx="${x - 1.6}" cy="${y - 1.6}" r="1.3"/>`).join('')}</g>` },
lichia: { n: 'Lichia', f: 'frutado', s: `
  <circle cx="24" cy="36" r="15" fill="#d8344a" stroke="#6a0a1a" stroke-width="1.6"/>
  <g fill="#a81a30">${[[18, 30], [24, 27], [30, 30], [16, 38], [22, 36], [28, 37], [33, 38], [20, 44], [26, 45], [31, 44]].map(([x, y]) => `<path d="M${x} ${y - 1.6}l1.6 1.6-1.6 1.6-1.6-1.6z"/>`).join('')}</g>
  <path d="M24 21c0-3 2-6 5-7" fill="none" stroke="#6a4a22" stroke-width="2" stroke-linecap="round"/>
  <circle cx="44" cy="42" r="12" fill="#c8243a" stroke="#6a0a1a" stroke-width="1.6"/>
  <ellipse cx="44" cy="42" rx="8.5" ry="8" fill="#fbf6ee" stroke="#c8b8a8" stroke-width="1"/>
  <ellipse cx="44" cy="42" rx="3" ry="3.6" fill="#5a2e18"/>
  ${_HL(18, 30, 3, 1.8)}` },
roma: { n: 'Romã', f: 'frutado', s: `
  <path d="M26 12l2-6 4 4 4-4 2 6" fill="#b01e2a" stroke="#5a0a10" stroke-width="1.4" stroke-linejoin="round"/>
  <circle cx="32" cy="36" r="22" fill="#c41e34" stroke="#5a0a10" stroke-width="1.6"/>
  <path d="M44 18c9 8 10 22 2 32 12-6 14-24-2-32z" fill="#8e0e20" opacity=".7"/>
  <g stroke="#7a0a18" stroke-width=".8">${[[22, 34], [28, 31], [34, 34], [40, 38], [25, 41], [31, 40], [37, 44], [28, 47], [34, 50]].map(([x, y]) => `<path d="M${x} ${y - 3}l2.6 1.6v3l-2.6 1.6-2.6-1.6v-3z" fill="#f2505e"/>`).join('')}</g>
  ${_HL(20, 24, 5, 2.4)}` },
banana: { n: 'Banana', f: 'frutado', s: `
  <path d="M12 18c2 18 14 32 32 34 6 0 10-2 12-4-14 2-28-6-36-20-2-4-4-8-4-12z" fill="#f6d43a" stroke="#7a5a08" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M12 18c-2 14 6 30 22 36 6 2 12 1 16-1-16-4-28-16-34-30z" fill="#e8c020" stroke="#7a5a08" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M10 16l3-4 3 3" fill="#6a4a1a" stroke="#3a2a0a" stroke-width="1.3" stroke-linejoin="round"/>
  <path d="M56 48l3 1-1 3" fill="#3a2a0a" stroke="#3a2a0a" stroke-width="1.3"/>
  <path d="M18 24c4 10 12 18 22 22" fill="none" stroke="#fff6b0" stroke-width="1.8" stroke-linecap="round" opacity=".7"/>` },
damasco: { n: 'Damasco', f: 'frutado', s: `
  ${_FR(32, 38, 17, 16, '#f6a640', '#e0782a', '#7a3a08')}
  <path d="M30 22c-2 8-2 18 2 32" fill="none" stroke="#d0702a" stroke-width="1.6" stroke-linecap="round"/>
  <path d="M32 22c0-4 1-6 3-8" fill="none" stroke="#5a3a1a" stroke-width="2" stroke-linecap="round"/>
  ${_LEAF('M35 15c4-5 11-6 15-3-4 5-11 6-15 3z', '#5aa340', '#1f4a14')}
  <g fill="#e8602a" opacity=".5"><circle cx="40" cy="42" r="5"/></g>
  ${_HL(23, 31, 4, 2.2)}` },
frutas_vermelhas: { n: 'Frutas vermelhas', f: 'frutado', s: `
  <path d="M8 52c4-8 14-12 24-12s20 4 24 12z" fill="#e8ddd0" stroke="#8a7a6a" stroke-width="1.5"/>
  <g stroke="#6a0410" stroke-width="1.2"><circle cx="22" cy="38" r="6" fill="#c8102e"/><circle cx="42" cy="38" r="5.5" fill="#b00a28"/></g>
  <g stroke="#14081e" stroke-width="1"><circle cx="32" cy="34" r="4" fill="#3a1a4a"/><circle cx="36" cy="40" r="4" fill="#3a1a4a"/></g>
  <g stroke="#7a0a2a" stroke-width=".9">${[[28, 42], [31, 45], [25, 45], [28, 48]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#e0285a"/>`).join('')}</g>
  <path d="M48 42c-3 0-6 3-5 7 2 3 7 2 8-2 0-3-1-5-3-5z" fill="#4a5ab0" stroke="#1e2a52" stroke-width="1"/>
  <path d="M22 32c0-3 1-5 3-6M42 32c0-3 1-4 3-5" fill="none" stroke="#5a6a2a" stroke-width="1.6" stroke-linecap="round"/>
  ${_HL(19, 35, 2, 1.2)}` },

// ─── Flores ───
camomila: { n: 'Camomila', f: 'floral', s: `
  ${_STEM('M24 60c0-10 2-18 6-24M40 60c0-8 2-14 6-18', '#4f8a32', 1.8)}
  <g fill="#ffffff" stroke="#9a9a8a" stroke-width="1">${Array.from({ length: 14 }, (_, i) => `<ellipse cx="28" cy="17" rx="2" ry="6" transform="rotate(${i * 25.7} 28 25)"/>`).join('')}</g>
  <circle cx="28" cy="25" r="5" fill="#f6c21a" stroke="#9a7208" stroke-width="1.2"/>
  <g fill="#ffffff" stroke="#9a9a8a" stroke-width="1">${Array.from({ length: 12 }, (_, i) => `<ellipse cx="46" cy="32" rx="1.6" ry="4.6" transform="rotate(${i * 30} 46 38)"/>`).join('')}</g>
  <circle cx="46" cy="38" r="3.8" fill="#f6c21a" stroke="#9a7208" stroke-width="1.1"/>
  <g fill="#d89a08">${[[26, 24], [30, 26], [28, 27]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".8"/>`).join('')}</g>` },
lotus: { n: 'Lótus', f: 'floral', s: `
  <path d="M6 52c8-4 18-4 26 0s18 4 26 0" fill="none" stroke="#3a8fd0" stroke-width="2" stroke-linecap="round"/>
  <ellipse cx="14" cy="50" rx="10" ry="3.4" fill="#4f9a3a" stroke="#1f4a14" stroke-width="1.2"/>
  <g stroke="#a04a7a" stroke-width="1.4" stroke-linejoin="round">
  <path d="M32 46c-12 0-20-6-22-14 8-1 16 4 22 14z" fill="#f2a8c8"/><path d="M32 46c12 0 20-6 22-14-8-1-16 4-22 14z" fill="#f2a8c8"/>
  <path d="M32 46c-8-4-12-14-10-24 6 4 10 14 10 24z" fill="#f8c4dc"/><path d="M32 46c8-4 12-14 10-24-6 4-10 14-10 24z" fill="#f8c4dc"/>
  <path d="M32 46c-4-6-4-18 0-28 4 10 4 22 0 28z" fill="#fde0ec"/></g>
  <path d="M29 26c-1 6 0 12 2 16" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>` },
cravo_flor: { n: 'Cravo (flor)', f: 'floral', s: `
  ${_STEM('M32 40v20', '#4f8a6a', 2.2)}
  <path d="M28 40l4 6 4-6z" fill="#5a9a7a" stroke="#2a5a3a" stroke-width="1.2"/>
  ${_LEAF('M32 54c-6 0-12-2-14-6 6-2 11 1 14 6z', '#5a9a7a', '#2a5a3a')}
  <path d="M10 26c2-4 4 0 6-3s4 1 6-2 4 1 6-3 4 1 6-2 4 2 6-1 4 1 6 1 2 3 4 4c-1 8-10 14-22 14s-20-6-22-14c2-1 2 0 4 4z" fill="#e8304a" stroke="#7a0a1e" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M14 20c2-4 4-1 6-4s4 0 6-3 4 1 6-2 4 1 6 2 4 0 6 3 4 0 6 4c-4 6-12 8-18 8s-14-2-18-8z" fill="#f4566a" stroke="#7a0a1e" stroke-width="1.4" stroke-linejoin="round"/>
  <path d="M22 22c3 2 6 3 10 3s7-1 10-3" fill="none" stroke="#b01a30" stroke-width="1.2" stroke-linecap="round"/>` },
narciso: { n: 'Narciso', f: 'floral', s: `
  ${_STEM('M30 60c0-14 1-24 2-30', '#4f8a32', 2)}
  ${_LEAF('M26 60c-4-10-4-20 0-28 2 10 2 20 0 28z', '#4f9a3a', '#1f4a14')}
  <g fill="#fffcf0" stroke="#9a957f" stroke-width="1.3" stroke-linejoin="round">${[0, 60, 120, 180, 240, 300].map(a => `<path d="M32 24c-3-5-3-11 0-15 3 4 3 10 0 15z" transform="rotate(${a} 32 24)"/>`).join('')}</g>
  <circle cx="32" cy="24" r="6.5" fill="#f6b21a" stroke="#9a5a08" stroke-width="1.4"/>
  <circle cx="32" cy="24" r="4" fill="#f2861a"/>
  <path d="M26 24c1 1 2 1 2 0M36 24c1 1 2 1 2 0" fill="none" stroke="#9a5a08" stroke-width="1"/>` },
freesia: { n: 'Frésia', f: 'floral', s: `
  ${_STEM('M8 54c10-4 20-14 26-26 4-8 10-14 18-16', '#4f8a32', 2)}
  <g stroke="#8a6a08" stroke-width="1.3" stroke-linejoin="round">
  <path d="M20 46c-6-2-10-8-8-12 4 0 8 4 8 12z" fill="#f6d84a"/><path d="M20 46c2-6 8-9 12-7-1 4-6 7-12 7z" fill="#f2c82a"/>
  <path d="M28 34c-5-3-8-9-6-13 4 1 7 6 6 13z" fill="#f8e070"/><path d="M28 34c3-6 9-8 12-6-2 4-7 6-12 6z" fill="#f6d84a"/>
  <path d="M38 22c-3-3-4-8-2-10 3 1 4 5 2 10z" fill="#fbeaa0"/></g>
  <g fill="#f2961a">${[[17, 40], [26, 28]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.4"/>`).join('')}</g>
  <ellipse cx="46" cy="14" rx="2.4" ry="3.6" transform="rotate(50 46 14)" fill="#c8dc6a" stroke="#4a5a12" stroke-width="1"/>` },
madressilva: { n: 'Madressilva', f: 'floral', s: `
  ${_STEM('M6 30c14 2 30 0 52-8', '#5a7a3a', 2)}
  ${_LEAF('M14 32c0 8 6 12 12 12 0-7-5-12-12-12z', '#4f9a3a', '#1f4a14')}
  ${_LEAF('M40 26c2 7 9 10 15 8-2-6-8-9-15-8z', '#5aa340', '#1f4a14')}
  <g fill="none" stroke-linecap="round" stroke-width="3.2"><path d="M30 28c-6-6-10-14-10-20" stroke="#fbf4d8"/><path d="M32 28c-2-8 0-16 4-22" stroke="#f6e0a0"/><path d="M34 28c4-6 10-10 16-12" stroke="#fbf4d8"/><path d="M30 28c-8-2-14-6-18-12" stroke="#f8d0a8"/></g>
  <g fill="none" stroke="#a08a5a" stroke-width=".8"><path d="M20 8c-1-1-3-1-4 1M36 6c1-2 3-2 4-1M50 16c1-1 3 0 3 1M12 16c-1-2-3-2-4-1"/></g>
  <g stroke="#c8a030" stroke-width="1" stroke-linecap="round"><path d="M20 8l-2-3M36 6l1-3M50 16l3-1M12 16l-3-1"/></g>` },
tiare: { n: 'Flor de tiaré', f: 'floral', s: `
  ${_LEAF('M10 54c2-10 10-14 18-12-2 8-10 12-18 12z', '#2f6b2a', '#143a12')}
  <g fill="#fffdf4" stroke="#9a957f" stroke-width="1.4" stroke-linejoin="round">${[0, 51.4, 102.8, 154.2, 205.6, 257, 308.4].map(a => `<path d="M32 32c-4-4-5-12-1-18 3 0 5 3 5 6 0 5-2 9-4 12z" transform="rotate(${a} 32 32)"/>`).join('')}</g>
  <circle cx="32" cy="32" r="3" fill="#f6e08a" stroke="#a88a38" stroke-width="1"/>` },

// ─── Verdes ───
grama: { n: 'Grama / Notas verdes', f: 'verde', s: `
  <path d="M6 56h52" stroke="#6a4a22" stroke-width="3" stroke-linecap="round"/>
  <g stroke="#1f5a14" stroke-width="1.2" stroke-linejoin="round">${[[10, '#5ab83a', 'M10 56c0-12 2-24 6-34 0 12-2 24-2 34z'], [16, '#4aa82e', 'M18 56c-2-14-6-26-12-34 8 8 14 20 16 34z'], [24, '#6ac84a', 'M24 56c0-16 4-30 10-42-2 14-4 28-6 42z'], [32, '#4aa82e', 'M32 56c0-14-2-26-6-36 6 10 10 22 10 36z'], [40, '#5ab83a', 'M40 56c2-14 6-26 14-34-6 10-10 22-10 34z'], [48, '#6ac84a', 'M46 56c0-10 2-20 6-28 0 10 0 20-2 28z']].map(([, c, d]) => `<path d="${d}" fill="${c}"/>`).join('')}</g>
  <g fill="#cfeaff" stroke="#3a6a9a" stroke-width=".8"><circle cx="34" cy="16" r="1.6"/><circle cx="16" cy="24" r="1.3"/></g>` },
cha_verde: { n: 'Chá verde / Matcha', f: 'verde', s: `
  <path d="M12 34h40c0 12-8 20-20 20s-20-8-20-20z" fill="#e8ece0" stroke="#7a8a6a" stroke-width="1.6" stroke-linejoin="round"/>
  <ellipse cx="32" cy="34" rx="20" ry="4" fill="#8ac04a" stroke="#7a8a6a" stroke-width="1.4"/>
  <path d="M22 56h20" stroke="#7a8a6a" stroke-width="2.4" stroke-linecap="round"/>
  ${_LEAF('M20 26c-2-8 4-15 12-16 1 8-4 14-12 16z', '#5aa83a', '#1f4a14', 'M21 24c3-4 6-8 10-12')}
  ${_LEAF('M34 26c2-7 9-11 16-9-2 7-9 11-16 9z', '#6ab84a', '#1f4a14', 'M36 25c4-2 8-5 12-7')}
  <path d="M28 33c2 1 6 1 8 0" fill="none" stroke="#c4e09a" stroke-width="1.4" stroke-linecap="round"/>` },
mate: { n: 'Mate', f: 'verde', s: `
  <path d="M18 24c-4 4-6 12-4 20 2 8 8 12 16 12s14-4 16-12c2-8 0-16-4-20z" fill="#9a6a3a" stroke="#4a2a10" stroke-width="1.6" stroke-linejoin="round"/>
  <ellipse cx="30" cy="24" rx="12" ry="4" fill="#6a9a3a" stroke="#4a2a10" stroke-width="1.4"/>
  <path d="M16 36c4 2 10 3 14 3s10-1 14-3" fill="none" stroke="#c8a070" stroke-width="2" stroke-linecap="round"/>
  <path d="M34 26L48 4" stroke="#c8c8d0" stroke-width="3" stroke-linecap="round"/><path d="M47 6l4-4" stroke="#8a8a94" stroke-width="3" stroke-linecap="round"/>
  <path d="M34 26L48 4" stroke="#fff" stroke-width="1" stroke-linecap="round" opacity=".6"/>
  <g fill="#8ac04a">${[[26, 23], [30, 25], [34, 23]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1"/>`).join('')}</g>` },
galbano: { n: 'Gálbano', f: 'verde', s: `
  ${_STEM('M32 60V24', '#5a8a2a', 2.4)}
  <g fill="none" stroke="#6ab83a" stroke-width="1.6" stroke-linecap="round">${[[-1, 0], [1, 0]].map(([s]) => [44, 36, 28].map(y => `<path d="M32 ${y}c${s * 6}-4 ${s * 12}-6 ${s * 18}-6M${32 + s * 8} ${y - 3}l${s * 2}-5M${32 + s * 13} ${y - 5}l${s * 3}-4"/>`).join('')).join('')}</g>
  <g stroke="#7a8a2a" stroke-width="1.2">${[-14, -7, 0, 7, 14].map(dx => `<path d="M32 24l${dx} -12" fill="none"/>`).join('')}</g>
  <g fill="#e8e070" stroke="#8a8a2a" stroke-width="1">${[-14, -7, 0, 7, 14].map(dx => `<circle cx="${32 + dx}" cy="12" r="2.6"/>`).join('')}</g>
  <path d="M42 54c-3 0-5-2-4-4s4-4 4-4 4 2 4 4-1 4-4 4z" fill="#e8d8a0" stroke="#8a7a3a" stroke-width="1.1"/>` },
folha_violeta: { n: 'Folha de violeta', f: 'verde', s: `
  <path d="M32 56c-14-4-24-16-22-30 2-10 12-14 22-8 10-6 20-2 22 8 2 14-8 26-22 30z" fill="#3f8a3a" stroke="#1a4a14" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M32 56V18" stroke="#1a4a14" stroke-width="1.6" stroke-linecap="round"/>
  <g fill="none" stroke="#2a6a24" stroke-width="1.2" stroke-linecap="round"><path d="M32 30c-6-4-12-4-16-2M32 40c-6-4-14-4-18-1M32 30c6-4 12-4 16-2M32 40c6-4 14-4 18-1M32 48c-4-2-8-2-12 0M32 48c4-2 8-2 12 0"/></g>
  <path d="M16 26c2-4 6-6 10-5" fill="none" stroke="#7ac86a" stroke-width="1.8" stroke-linecap="round" opacity=".7"/>
  <path d="M40 8c-2 3 0 6 3 6s5-2 4-5" fill="#8a4ec8" stroke="#45207a" stroke-width="1"/>` },
folha_figo: { n: 'Folha de figo', f: 'verde', s: `
  <path d="M32 58v-6M32 52c-6 0-8-4-12-4-6 0-10-4-10-8 4 0 6-2 6-6-4 0-8-4-6-8 4 0 6 2 8 0-2-4 0-10 4-10 2 4 4 6 6 6 0-4 2-8 4-10 2 2 4 6 4 10 2 0 4-2 6-6 4 0 6 6 4 10 2 2 4 0 8 0 2 4-2 8-6 8 0 4 2 6 6 6 0 4-4 8-10 8-4 0-6 4-12 4z" fill="#4a9a3a" stroke="#1a4a14" stroke-width="1.5" stroke-linejoin="round"/>
  <g fill="none" stroke="#1a4a14" stroke-width="1.2" stroke-linecap="round"><path d="M32 52V20M32 40l-12-6M32 40l12-6M32 30l-8-8M32 30l8-8"/></g>
  <path d="M20 26c2-2 4-3 7-3" fill="none" stroke="#8ad07a" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>` },
folhas_verdes: { n: 'Folhas verdes', f: 'verde', s: `
  ${_LEAF('M10 50c0-16 10-30 26-34-2 16-12 30-26 34z', '#4f9a3a', '#1f4a14', 'M12 48c6-10 14-20 22-30')}
  ${_LEAF('M30 56c4-14 16-24 28-22-4 12-16 22-28 22z', '#6ab84a', '#1f4a14', 'M32 54c8-6 16-12 24-18')}
  ${_LEAF('M26 40c-8-6-10-18-4-28 8 6 10 18 4 28z', '#3a8a32', '#1f4a14', 'M25 38c-2-8-3-16-2-24')}
  <g fill="#cfeaff" stroke="#3a6a9a" stroke-width=".8"><circle cx="46" cy="22" r="2"/></g>` },

// ─── Moléculas ───
hedione: { n: 'Hedione', f: 'molecula', s: `
  ${(() => { const h = _HEX(26, 36, 9); return _MOL([...h.map((p, i) => [p[0], p[1], i === 0 ? '#e0483a' : 0]), [44, 28, 0], [50, 36, '#e0483a'], [8, 30, 0]], _HEXP(h) + `M${h[1][0]} ${h[1][1]}L44 28L50 36M${h[5][0]} ${h[5][1]}L8 30`, '#e0483a'); })()}
  <g fill="#fffdf6" stroke="#9a957f" stroke-width="1" stroke-linejoin="round">${[0, 72, 144, 216, 288].map(a => `<path d="M50 14c-1-3 0-6 2-7 1 2 0 5-2 7z" transform="rotate(${a} 50 14)"/>`).join('')}</g>
  <circle cx="50" cy="14" r="1.4" fill="#f2d24a"/>` },
cumarina: { n: 'Cumarina', f: 'molecula', s: `
  ${(() => { const a = _HEX(20, 36, 9), b = _HEX(35.6, 36, 9); return _MOL([...a, ...b.slice(0, 3).map((p, i) => [p[0], p[1], i === 1 ? '#e0483a' : 0]), [b[1][0] + 8, b[1][1] - 4, '#e0483a']], _HEXP(a) + _HEXP(b) + `M${b[1][0]} ${b[1][1]}l8 -4`); })()}
  <path d="M40 54c2-4 7-6 12-6s6 2 5 5c-2 3-8 5-12 5s-6-2-5-4z" fill="#6a4228" stroke="#24120a" stroke-width="1.3"/>
  <path d="M44 53c3-1 7-2 10-2" fill="none" stroke="#9a7050" stroke-width="1" stroke-linecap="round"/>` },
calone: { n: 'Calone (melão aquático)', f: 'molecula', s: `
  ${(() => { const h = _HEX(24, 30, 9); return _MOL([...h, [38, 22, '#e0483a'], [38, 38, '#e0483a'], [46, 30, 0], [50, 22, '#e0483a']], _HEXP(h) + `M${h[1][0]} ${h[1][1]}L38 22L46 30L38 38L${h[2][0]} ${h[2][1]}M46 30L50 22`); })()}
  <path d="M6 54c6-5 12-5 17 0s11 5 17 0 12-5 18 0" fill="none" stroke="#3a8fd0" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M10 48c4-3 8-3 12 0" fill="none" stroke="#7cc4f0" stroke-width="1.8" stroke-linecap="round"/>` },

// ─── Abstratas / outras ───
terroso: { n: 'Terroso / Terra', f: 'amadeirado', s: `
  <path d="M6 44c2-8 10-12 16-10 4-6 12-8 18-4 6-2 14 2 16 10 2 4 0 10-4 12H10c-4-2-6-6-4-8z" fill="#7a5a3a" stroke="#3a2410" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M10 52c6 2 16 3 26 2s14-2 18-4" fill="none" stroke="#5a3e22" stroke-width="2" stroke-linecap="round"/>
  <g fill="#a07a52">${[[16, 42, 2.4], [26, 38, 1.8], [38, 40, 2.6], [46, 46, 1.6], [22, 48, 1.6], [34, 48, 2]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
  ${_STEM('M30 32c0-8 2-14 6-18', '#4f8a32', 1.8)}
  ${_LEAF('M36 14c4-4 10-4 12 0-4 4-9 4-12 0z', '#5aa340', '#1f4a14')}
  ${_LEAF('M33 22c-4-3-9-2-11 1 4 3 9 3 11-1z', '#4f9a3a', '#1f4a14')}` },
fumaca: { n: 'Fumaça / Defumado', f: 'resinoso', s: `
  <g fill="none" stroke-linecap="round"><path d="M24 56c-6-6 6-10 0-18s6-12 0-20 4-10 2-14" stroke="#8a8494" stroke-width="5" opacity=".55"/><path d="M36 56c-6-6 6-10 0-18s6-12 0-20" stroke="#a8a2b0" stroke-width="4" opacity=".7"/><path d="M44 52c-4-4 4-8 0-14s4-8 0-14" stroke="#6a6474" stroke-width="3" opacity=".6"/></g>
  <path d="M18 58h30" stroke="#3a3430" stroke-width="3" stroke-linecap="round"/>
  <g fill="#e86a1a"><circle cx="24" cy="57" r="1.4"/><circle cx="36" cy="57" r="1.4"/></g>` },
metalico: { n: 'Notas metálicas', f: 'molecula', s: `
  <path d="M10 22l22-12 22 12v20L32 54 10 42z" fill="#b8c0cc" stroke="#4a5262" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M10 22l22 12 22-12" fill="none" stroke="#4a5262" stroke-width="1.4" stroke-linejoin="round"/><path d="M32 34v20" stroke="#4a5262" stroke-width="1.4"/>
  <path d="M10 22l22 12v20L10 42z" fill="#8a92a2"/><path d="M32 34l22-12v20L32 54z" fill="#a0a8b8"/>
  <path d="M10 22l22-12 22 12-22 12z" fill="#dce2ea" stroke="#4a5262" stroke-width="1.4" stroke-linejoin="round"/>
  <path d="M20 20l12-6M26 24l10-5" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/>` },
borracha: { n: 'Borracha', f: 'couro', s: `
  <path d="M10 28l26-14 18 10-26 14z" fill="#3a3a40" stroke="#141418" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M10 28v10l18 10V38z" fill="#2a2a2e" stroke="#141418" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M28 38l26-14v10L28 48z" fill="#4a4a52" stroke="#141418" stroke-width="1.6" stroke-linejoin="round"/>
  <g fill="none" stroke="#6a6a74" stroke-width="1.3" stroke-linecap="round"><path d="M18 26l20-10M24 30l20-10M30 33l18-9"/></g>
  <path d="M14 28l20-11" stroke="#8a8a94" stroke-width="1.4" stroke-linecap="round" opacity=".6"/>` },
amadeirado: { n: 'Notas amadeiradas', f: 'amadeirado', s: `
  <g stroke="#3e2410" stroke-width="1.5" stroke-linejoin="round">
  <rect x="8" y="14" width="48" height="11" rx="2" fill="#b8844a"/><rect x="8" y="27" width="48" height="11" rx="2" fill="#9a6a3a"/><rect x="8" y="40" width="48" height="11" rx="2" fill="#c8946a"/></g>
  <g fill="none" stroke="#6e4422" stroke-width="1.1" stroke-linecap="round"><path d="M14 19c8-2 16 2 24 0s10-2 14 0M14 32c6 2 14-2 22 0s12 2 16 0M14 45c10-2 18 2 26 0"/></g>
  <g fill="#6e4422"><ellipse cx="44" cy="32" rx="3" ry="2"/><ellipse cx="22" cy="46" rx="2.4" ry="1.6"/></g>` },
incenso: { n: 'Incenso (vareta)', f: 'resinoso', s: `
  <path d="M18 58h28" stroke="#5a3a22" stroke-width="4" stroke-linecap="round"/>
  <path d="M26 56L36 24" stroke="#7a4a2a" stroke-width="3" stroke-linecap="round"/><path d="M33 34L36 24" stroke="#4a2a1a" stroke-width="3.4" stroke-linecap="round"/>
  <circle cx="36.5" cy="23" r="1.8" fill="#f26a1a"/>
  <g fill="none" stroke="#a8a0b0" stroke-width="1.8" stroke-linecap="round" opacity=".85"><path d="M37 20c-4-4 4-6 0-10s2-6 0-8"/><path d="M40 18c-2-3 3-4 1-7"/></g>
  <path d="M12 58c0-3 3-5 6-5M52 58c0-3-3-5-6-5" fill="none" stroke="#5a3a22" stroke-width="2" stroke-linecap="round"/>` },
mineral: { n: 'Mineral / Pedra', f: 'aquatico', s: `
  <g stroke="#3a4a52" stroke-width="1.5" stroke-linejoin="round">
  <path d="M8 50c0-8 6-14 14-14s12 6 12 14z" fill="#8a9aa2"/><path d="M28 50c0-10 8-18 16-18s12 8 12 18z" fill="#a8b4ba"/><path d="M18 50c0-6 4-10 10-10s8 4 8 10z" fill="#6a7a82"/></g>
  <path d="M6 50h52" stroke="#3a4a52" stroke-width="2" stroke-linecap="round"/>
  <g fill="#fff" opacity=".45"><ellipse cx="40" cy="38" rx="4" ry="2"/><ellipse cx="16" cy="42" rx="3" ry="1.4"/></g>
  <g fill="#7cc4f0" stroke="#3a6a9a" stroke-width=".9"><path d="M46 14c-3 4-5 7-5 10a5 5 0 0010 0c0-3-2-6-5-10z"/></g>` },
gelo: { n: 'Notas geladas / Frescor', f: 'aquatico', s: `
  <g stroke="#3a6a9a" stroke-width="1.5" stroke-linejoin="round">
  <path d="M12 30l14-6 14 6v16l-14 6-14-6z" fill="#cfeaff" fill-opacity=".85"/><path d="M12 30l14 6 14-6M26 36v16" fill="none"/>
  <path d="M30 18l10-4 10 4v12l-10 4-10-4z" fill="#e6f4ff" fill-opacity=".9"/><path d="M30 18l10 4 10-4M40 22v12" fill="none"/></g>
  <path d="M16 32l6 3M34 20l4 2" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>
  <g stroke="#5aaae0" stroke-width="1.6" stroke-linecap="round"><path d="M52 44v12M46 50h12M48 46l8 8M56 46l-8 8"/></g>` },

// ─── Gourmand / animálicos / extras ───
licor: { n: 'Licor', f: 'gourmand', s: `
  <path d="M22 10h20l-2 26c-1 5-4 8-8 8s-7-3-8-8z" fill="#eef4f8" fill-opacity=".25" stroke="#8a9aa8" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M23 20h18l-1 15c-1 4-4 7-8 7s-7-3-8-7z" fill="#a8183a" stroke="#5a0818" stroke-width="1.2"/>
  <path d="M32 44v12M24 58h16" stroke="#8a9aa8" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M26 14l1 16" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>
  <circle cx="44" cy="16" r="4" fill="#c8102e" stroke="#5a0410" stroke-width="1.2"/><path d="M44 12c1-3 3-5 5-5" fill="none" stroke="#5a6a2a" stroke-width="1.4" stroke-linecap="round"/>` },
creme: { n: 'Creme / Chantilly', f: 'gourmand', s: `
  <path d="M12 40h40l-4 16H16z" fill="#c8946a" stroke="#5a3418" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M14 46h36M15 51h34" stroke="#a8744a" stroke-width="1.1"/>
  <path d="M10 40c0-6 6-8 10-6 0-6 6-10 12-8 2-6 10-6 12 0 6-2 12 2 10 8 4 0 6 4 4 6z" fill="#fffdf6" stroke="#a89a8a" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M32 26c-2-4 0-8 4-10 0 4 0 6-4 10z" fill="#fffdf6" stroke="#a89a8a" stroke-width="1.4" stroke-linejoin="round"/>
  <path d="M18 36c4 1 8 0 10-2M36 34c3 1 7 1 10-1" fill="none" stroke="#e0d8c8" stroke-width="1.3" stroke-linecap="round"/>` },
biscoito: { n: 'Biscoito / Notas assadas', f: 'gourmand', s: `
  <circle cx="32" cy="34" r="22" fill="#d8a05a" stroke="#6a3e12" stroke-width="1.6"/>
  <circle cx="32" cy="34" r="18" fill="none" stroke="#c08844" stroke-width="1.4" stroke-dasharray="3 3"/>
  <g fill="#4a2410">${[[24, 26], [38, 24], [28, 38], [40, 40], [22, 44], [34, 46], [44, 32]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.6" ry="2"/>`).join('')}</g>
  ${_HL(22, 22, 4, 2)}` },
ambar_cinza: { n: 'Âmbar cinza (ambergris)', f: 'almiscarado', s: `
  <path d="M8 44c0-10 8-18 18-20 6-6 18-6 24 0 6 4 8 12 4 20-2 6-10 10-20 10H16c-6 0-8-4-8-10z" fill="#c8c0b0" stroke="#5a5448" stroke-width="1.6" stroke-linejoin="round"/>
  <g fill="#a8a090">${[[20, 40, 3], [34, 34, 4], [44, 42, 3], [28, 48, 2.4], [40, 28, 2]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .7}"/>`).join('')}</g>
  <path d="M14 38c4-6 10-10 16-11" fill="none" stroke="#eae4d8" stroke-width="2" stroke-linecap="round"/>
  <path d="M6 58c6-4 12-4 17 0s11 4 17 0 12-4 18 0" fill="none" stroke="#3a8fd0" stroke-width="2" stroke-linecap="round"/>` },
castoreo: { n: 'Castóreo / Animálico', f: 'almiscarado', s: `
  <path d="M10 40c0-12 10-20 22-20s22 8 22 20c0 8-8 14-22 14S10 48 10 40z" fill="#7a5034" stroke="#3a2010" stroke-width="1.6"/>
  <g fill="none" stroke="#5a3820" stroke-width="1.2" stroke-linecap="round">${[[18, 30], [26, 26], [36, 26], [44, 30], [16, 38], [24, 34], [32, 32], [40, 34], [48, 38]].map(([x, y]) => `<path d="M${x} ${y}c1 2 1 4 0 6"/>`).join('')}</g>
  <path d="M18 28c4-4 10-6 16-6" fill="none" stroke="#a87a5a" stroke-width="1.8" stroke-linecap="round"/>
  <path d="M8 18l4 3M14 10l2 4M50 10l-2 4M56 18l-4 3" stroke="#a89a8a" stroke-width="1.6" stroke-linecap="round"/>` },
cera_abelha: { n: 'Cera de abelha', f: 'gourmand', s: `
  <g stroke="#8a5a08" stroke-width="1.3" fill="#f6c84a">${[[22, 22], [36, 22], [15, 34], [29, 34], [43, 34], [22, 46], [36, 46]].map(([x, y]) => `<path d="${_HEXP(_HEX(x, y, 7.6))}"/>`).join('')}</g>
  <g fill="#fbe48a">${[[22, 22], [29, 34], [36, 46]].map(([x, y]) => `<path d="${_HEXP(_HEX(x, y, 4.6))}"/>`).join('')}</g>
  <path d="M50 12c3-2 7-1 8 2-3 2-6 1-8-2z" fill="#f6e8a0" stroke="#7a6a3a" stroke-width="1"/>
  <ellipse cx="50" cy="16" rx="4" ry="2.6" fill="#2a2a2a"/><path d="M47 16h6" stroke="#f6c21a" stroke-width="1.4"/>` },
papiro: { n: 'Papiro', f: 'amadeirado', s: `
  ${_STEM('M32 60V22', '#5a8a2a', 2.4)}
  <g fill="none" stroke="#6ab83a" stroke-width="1.4" stroke-linecap="round">${Array.from({ length: 13 }, (_, i) => { const a = (-150 + i * 10) * Math.PI / 180; return `<path d="M32 22l${(22 * Math.cos(a)).toFixed(1)} ${(16 * Math.sin(a)).toFixed(1)}"/>`; }).join('')}</g>
  <path d="M12 56h22c2 0 2 4 0 4H12z" fill="#e8d4a0" stroke="#8a6a2a" stroke-width="1.2"/>
  <path d="M40 46h16v12H40z" fill="#f2e2b8" stroke="#8a6a2a" stroke-width="1.2"/><path d="M43 50h10M43 54h8" stroke="#a8844a" stroke-width="1"/>` },
pimenta_jamaica: { n: 'Pimenta-da-jamaica', f: 'especiado', s: `
  <g stroke="#3a1e0a" stroke-width="1.3">${[[20, 32], [32, 28], [44, 32], [26, 42], [38, 42], [32, 52], [18, 46], [46, 46]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6.5" fill="#7a4a2a"/><circle cx="${x}" cy="${y - 5}" r="1.4" fill="#4a2a14"/>`).join('')}</g>
  <g fill="#c8946a" opacity=".55">${[[20, 32], [32, 28], [44, 32], [26, 42], [38, 42]].map(([x, y]) => `<circle cx="${x - 2.4}" cy="${y - 1}" r="1.6"/>`).join('')}</g>
  ${_LEAF('M30 20c-2-8 2-14 10-16 1 8-3 14-10 16z', '#4f9a3a', '#1f4a14')}` },
palo_santo: { n: 'Palo santo', f: 'amadeirado', s: `
  <g stroke="#5a3a18" stroke-width="1.5" stroke-linejoin="round">
  <path d="M8 50l36-22 4 6-36 22z" fill="#d8b47a"/><path d="M14 58l36-22 4 6-36 22z" fill="#c8a06a"/></g>
  <path d="M44 28l4 6" stroke="#2a1a0a" stroke-width="3" stroke-linecap="round"/>
  <g fill="none" stroke="#a8844a" stroke-width="1"><path d="M14 50l26-16M20 57l26-16"/></g>
  <g fill="none" stroke="#a8a0b0" stroke-width="1.8" stroke-linecap="round" opacity=".85"><path d="M47 26c-3-4 3-6 0-10s2-6 0-9"/><path d="M52 24c-2-3 2-4 0-7"/></g>` },
chuva: { n: 'Chuva / Petrichor', f: 'aquatico', s: `
  <path d="M14 30c-6 0-8-6-4-9 0-6 6-9 11-6 2-6 11-8 15-2 5-3 12 0 12 6 5 0 7 7 2 11z" fill="#b8c4d0" stroke="#4a5a6a" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M16 26c6 2 14 2 22 0" fill="none" stroke="#dde4ec" stroke-width="1.6" stroke-linecap="round"/>
  <g fill="#5aaae0" stroke="#1e5a8a" stroke-width="1">${[[18, 40], [30, 44], [42, 40], [24, 52], [36, 54], [48, 50]].map(([x, y]) => `<path d="M${x} ${y - 5}c-2 3-3 5-3 6a3 3 0 006 0c0-1-1-3-3-6z"/>`).join('')}</g>` },
});

// ═══════════════════════════ LOTE 4 ═══════════════════════════
Object.assign(NOTE_ICONS, {
// ─── Refeitos ───
castoreo: { n: 'Castóreo / Animálico', f: 'almiscarado', s: `
  <path d="M12 48c-4-10 2-22 14-26 10-3 22 2 26 12 3 8-2 16-10 18H18c-3 0-5-2-6-4z" fill="#7a5034" stroke="#3a2010" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M46 46c6 0 12 4 12 8s-6 4-12 2z" fill="#4a3a2e" stroke="#1e140a" stroke-width="1.4" stroke-linejoin="round"/>
  <g fill="none" stroke="#2e2218" stroke-width=".9"><path d="M48 50l8 2M49 53l7 1"/></g>
  <circle cx="20" cy="32" r="3.2" fill="#3a2010"/><circle cx="19" cy="31" r="1" fill="#fff"/>
  <path d="M12 38c-2 0-4-1-4-3 0-1 2-2 4-1" fill="#2a1a10" stroke="#1e140a" stroke-width="1"/>
  <g fill="#f4ecd8" stroke="#8a7a5a" stroke-width=".8"><rect x="12" y="40" width="2.4" height="4" rx=".6"/><rect x="14.6" y="40" width="2.4" height="4" rx=".6"/></g>
  <path d="M24 26c6-3 14-3 20 0" fill="none" stroke="#a87a5a" stroke-width="1.8" stroke-linecap="round"/>
  <g fill="none" stroke="#5a3820" stroke-width="1.1" stroke-linecap="round"><path d="M28 34c1 2 1 4 0 6M36 32c1 2 1 4 0 6M42 36c1 2 1 3 0 5"/></g>` },
cravo_flor: { n: 'Cravo (flor)', f: 'floral', s: `
  ${_STEM('M32 34v26', '#4f8a6a', 2.2)}
  ${_LEAF('M32 52c-6 0-12-3-14-8 6-1 11 2 14 8z', '#5a9a7a', '#2a5a3a')}
  ${_LEAF('M32 46c6 0 11-3 13-7-6-1-10 2-13 7z', '#5a9a7a', '#2a5a3a')}
  <path d="M27 32l5 6 5-6z" fill="#5a9a7a" stroke="#2a5a3a" stroke-width="1.2" stroke-linejoin="round"/>
  <path d="M12 24c2-3 4 0 6-3s4 1 6-3 4 1 6-3 4 1 6-1 4 2 6-1 4 2 6 2 2 3 2 6c-3 7-11 11-20 11s-17-4-20-11c0-3 0-3 2-3z" fill="#e8304a" stroke="#7a0a1e" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M17 19c2-3 4-1 6-3s4 0 6-3 4 0 6-1 4 1 6 3 3 0 5 3c-4 5-10 7-15 7s-11-2-14-6z" fill="#f4566a" stroke="#7a0a1e" stroke-width="1.4" stroke-linejoin="round"/>
  <path d="M22 21c3 2 6 3 10 3s7-1 10-3" fill="none" stroke="#b01a30" stroke-width="1.2" stroke-linecap="round"/>` },

// ─── Frequentes ───
alcacuz: { n: 'Alcaçuz', f: 'especiado', s: `
  <g stroke="#3a2410" stroke-width="1.5" stroke-linejoin="round"><path d="M10 46l30-30 5 5-30 30z" fill="#a8743a"/><path d="M18 52l30-30 5 5-30 30z" fill="#8a5a2a"/><path d="M14 40l24-24 4 4-24 24z" fill="#c08a4a"/></g>
  <g fill="#e8c890" stroke="#3a2410" stroke-width="1"><ellipse cx="42.5" cy="18.5" rx="3.6" ry="1.8" transform="rotate(-45 42.5 18.5)"/><ellipse cx="50.5" cy="24.5" rx="3.6" ry="1.8" transform="rotate(-45 50.5 24.5)"/><ellipse cx="40" cy="18" rx="2.8" ry="1.4" transform="rotate(-45 40 18)"/></g>
  <path d="M46 50c4 0 8 2 8 6H38c0-4 4-6 8-6z" fill="#1e1a1a" stroke="#000" stroke-width="1.2"/>
  <path d="M42 54c2-1 6-1 8 0" stroke="#5a5050" stroke-width="1" fill="none"/>` },
pistache: { n: 'Pistache', f: 'gourmand', s: `
  ${[[22, 34, -20], [42, 38, 25]].map(([x, y, r]) => `<g transform="rotate(${r} ${x} ${y})"><path d="M${x - 12} ${y}c0-8 5-14 12-14s12 6 12 14-5 14-12 14-12-6-12-14z" fill="#e8dcc0" stroke="#7a6a4a" stroke-width="1.5"/><path d="M${x - 6} ${y}c0-6 3-10 6-12 3 2 6 6 6 12s-3 10-6 12c-3-2-6-6-6-12z" fill="#9ac84a" stroke="#4a6a1a" stroke-width="1.3"/><path d="M${x - 3} ${y - 2}c1-3 2-5 3-6" stroke="#8a4a6a" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>`).join('')}` },
tamara: { n: 'Tâmara', f: 'frutado', s: `
  ${[[20, 34, -25, '#8a3a14'], [36, 30, 10, '#7a2e0e'], [44, 44, 40, '#9a4418']].map(([x, y, r, c]) => `<ellipse cx="${x}" cy="${y}" rx="7.5" ry="13" transform="rotate(${r} ${x} ${y})" fill="${c}" stroke="#3a1206" stroke-width="1.5"/><path d="M${x - 2} ${y - 8}c2 4 2 10 0 16" transform="rotate(${r} ${x} ${y})" fill="none" stroke="#c8703a" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>`).join('')}
  <g fill="none" stroke="#5a1e08" stroke-width=".9">${[[20, 34], [36, 30], [44, 44]].map(([x, y]) => `<path d="M${x + 2} ${y - 4}l2 2M${x + 1} ${y + 3}l2 1"/>`).join('')}</g>` },
ruibarbo: { n: 'Ruibarbo', f: 'frutado', s: `
  <g stroke="#6a0a1a" stroke-width="1.5" stroke-linejoin="round">${[[18, '#d8304a'], [28, '#c41e3a'], [38, '#e04a5a']].map(([x, c], i) => `<path d="M${x} 60l${4 + i} -36 5 1-${3 - i} 35z" fill="${c}"/>`).join('')}</g>
  <g fill="none" stroke="#f4a0a8" stroke-width="1.1" stroke-linecap="round">${[19.5, 29.5, 39.5].map((x, i) => `<path d="M${x} 56l${3.5 + i} -28"/>`).join('')}</g>
  ${_LEAF('M22 24c-6-8-4-18 6-20 8 0 14 6 12 14-2 6-10 8-18 6z', '#4f9a3a', '#1f4a14', 'M24 22c4-4 8-8 12-14')}
  ${_LEAF('M40 26c2-8 10-12 16-10 4 6 0 14-8 14-4 0-6-2-8-4z', '#5aa340', '#1f4a14')}` },
champaca: { n: 'Champaca', f: 'floral', s: `
  ${_LEAF('M12 54c2-10 10-14 18-12-2 8-10 12-18 12z', '#3f8a32', '#1a4a14')}
  <g stroke="#9a5208" stroke-width="1.4" stroke-linejoin="round">${[-40, -20, 0, 20, 40].map((a, i) => `<path d="M32 42c-3-8-3-22 0-30 3 8 3 22 0 30z" transform="rotate(${a} 32 42)" fill="${i % 2 ? '#f8b84a' : '#f6a22a'}"/>`).join('')}</g>
  <path d="M32 42c-2-6-2-12 0-18 2 6 2 12 0 18z" fill="#fbd27a" stroke="#9a5208" stroke-width="1.2"/>
  <ellipse cx="32" cy="43" rx="4" ry="2.4" fill="#7aa83a" stroke="#3a5a12" stroke-width="1.1"/>` },
flor_tabaco: { n: 'Flor de tabaco', f: 'floral', s: `
  ${_STEM('M32 60V36', '#4f8a32', 2)}
  ${_LEAF('M30 56c-8-2-14-8-14-14 8 0 13 6 14 14z', '#b8822e', '#4e2e08', 'M28 54c-3-4-6-8-10-11')}
  <path d="M30 38c-1-8 0-16 2-22 2 6 3 14 2 22z" fill="#f4e8d8" stroke="#9a7a6a" stroke-width="1.3"/>
  <g fill="#f2a0c4" stroke="#9a3a6a" stroke-width="1.3" stroke-linejoin="round">${[0, 72, 144, 216, 288].map(a => `<path d="M32 16c-3-2-4-6-2-9 3 0 4 2 4 4 0-2 1-4 4-4 2 3 1 7-2 9z" transform="rotate(${a} 32 16)"/>`).join('')}</g>
  <circle cx="32" cy="16" r="2.4" fill="#f8e0ec" stroke="#9a3a6a" stroke-width="1"/>` },
pimenta_branca: { n: 'Pimenta branca', f: 'especiado', s: `
  <g stroke="#8a7a5a" stroke-width="1.3">${[[22, 40, 8], [38, 42, 8.5], [30, 28, 8], [45, 29, 7], [30, 52, 6.5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ece0c4"/>`).join('')}</g>
  <g fill="none" stroke="#c8b890" stroke-width="1" stroke-linecap="round">${[[22, 40], [38, 42], [30, 28], [45, 29]].map(([x, y]) => `<path d="M${x - 4} ${y - 2}c2 2 5 2 7 0"/>`).join('')}</g>
  <g fill="#fff" opacity=".6">${[[19, 36], [35, 38], [27, 24], [42.5, 26]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8"/>`).join('')}</g>` },
castanha: { n: 'Castanha', f: 'gourmand', s: `
  <path d="M32 12c-12 0-22 10-22 24 0 10 8 16 22 16s22-6 22-16c0-14-10-24-22-24z" fill="#7a3e1a" stroke="#3a1806" stroke-width="1.6"/>
  <path d="M12 42c4 6 12 10 20 10s16-4 20-10c-6 2-12 3-20 3s-14-1-20-3z" fill="#d8b88a" stroke="#3a1806" stroke-width="1.4"/>
  <path d="M30 12l2-4 2 4" fill="#d8b88a" stroke="#3a1806" stroke-width="1.2" stroke-linejoin="round"/>
  <path d="M20 22c4-4 10-6 14-5" fill="none" stroke="#c8784a" stroke-width="2" stroke-linecap="round" opacity=".8"/>` },
nozes: { n: 'Nozes', f: 'gourmand', s: `
  <path d="M32 10c-12 0-20 10-20 22s8 22 20 22 20-10 20-22-8-22-20-22z" fill="#c8945a" stroke="#5a3410" stroke-width="1.6"/>
  <path d="M32 10v44" stroke="#5a3410" stroke-width="1.6"/>
  <g fill="none" stroke="#8a5a2a" stroke-width="1.3" stroke-linecap="round"><path d="M18 22c4 2 6 6 4 10s2 8 6 10M46 22c-4 2-6 6-4 10s-2 8-6 10M24 16c2 3 2 6 0 8M40 16c-2 3-2 6 0 8M22 46c2-2 4-2 6 0M42 46c-2-2-4-2-6 0"/></g>
  ${_HL(22, 22, 3, 1.6)}` },

// ─── Árabes ───
bakhoor: { n: 'Bakhoor (mabkhara)', f: 'resinoso', s: `
  <path d="M18 34h28l-4 10H22z" fill="#c89a3a" stroke="#5a3a08" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M24 44h16l-2 10h-12z" fill="#a8782a" stroke="#5a3a08" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M18 56h28" stroke="#5a3a08" stroke-width="3" stroke-linecap="round"/>
  <g fill="#e8c46a">${[22, 28, 34, 40].map(x => `<path d="M${x} 38l2-2 2 2-2 2z"/>`).join('')}</g>
  <path d="M22 34c2-3 6-4 10-4s8 1 10 4" fill="#3a2a22" stroke="#1a120a" stroke-width="1.2"/>
  <g fill="#e86a1a"><circle cx="28" cy="32" r="1.4"/><circle cx="35" cy="31.5" r="1.2"/></g>
  <g fill="none" stroke="#a8a0b0" stroke-width="2" stroke-linecap="round" opacity=".85"><path d="M28 28c-4-4 4-6 0-11s3-6 0-9"/><path d="M36 27c-3-3 3-5 0-9"/></g>` },
almiscar_branco: { n: 'Almíscar branco', f: 'almiscarado', s: `
  ${_STEM('M32 60V42', '#7a6a4a', 2)}
  <path d="M22 44c-6-2-8-8-4-12 4-1 6 1 8 4M42 44c6-2 8-8 4-12-4-1-6 1-8 4" fill="#8a6a3a" stroke="#4a3a1a" stroke-width="1.3"/>
  <path d="M12 26c-4-8 4-16 12-12 2-8 14-8 16 0 8-4 16 4 12 12 4 6-2 14-8 12-2 6-10 8-16 4-6 4-14 2-16-4-6 2-10-6-0-12z" fill="#ffffff" stroke="#9a9aa8" stroke-width="1.5" stroke-linejoin="round"/>
  <g fill="none" stroke="#dcdce8" stroke-width="1.4" stroke-linecap="round"><path d="M20 24c4-2 8-2 10 2M34 22c4-2 8 0 10 4M24 34c4 2 10 2 14 0"/></g>
  <g fill="#e8e0f4" stroke="#9a8ab0" stroke-width=".8"><path d="M52 8l1.2 3 3 1.2-3 1.2-1.2 3-1.2-3-3-1.2 3-1.2z"/></g>` },

// ─── Moléculas ───
javanol: { n: 'Javanol (sândalo sintético)', f: 'molecula', s: `
  ${(() => { const h = _HEX(22, 24, 8); return _MOL([...h, [36, 20, 0], [44, 26, 0], [52, 20, '#e0483a']], _HEXP(h) + `M${h[1][0]} ${h[1][1]}L36 20L44 26L52 20`); })()}
  <path d="M10 48c0-4 3-6 6-6h30v12H16c-3 0-6-2-6-6z" fill="#8a5a30" stroke="#3e2410" stroke-width="1.4"/>
  <ellipse cx="46" cy="48" rx="4" ry="6" fill="#e2bc8a" stroke="#3e2410" stroke-width="1.4"/><ellipse cx="46" cy="48" rx="2" ry="3" fill="none" stroke="#b88a54" stroke-width="1"/>` },
habanolide: { n: 'Habanolide (almíscar sintético)', f: 'molecula', s: `
  ${(() => { const pts = Array.from({ length: 10 }, (_, i) => [+(32 + 16 * Math.cos((i * 36 - 90) * Math.PI / 180)).toFixed(1), +(28 + 14 * Math.sin((i * 36 - 90) * Math.PI / 180)).toFixed(1)]); return _MOL([...pts.map((p, i) => [p[0], p[1], i === 0 ? '#e0483a' : 0]), [32, 6, '#e0483a']], 'M' + pts.map(p => p.join(' ')).join('L') + `ZM${pts[0][0]} ${pts[0][1]}L32 6`); })()}
  <path d="M18 54c-3 0-5-2-4-5 1-4 6-5 8-3 2-4 8-4 10 0 3-3 8-2 9 2 2 0 4 3 2 5z" fill="#f2ecf8" stroke="#8a7a9a" stroke-width="1.3" stroke-linejoin="round"/>` },
norlimbanol: { n: 'Norlimbanol (madeira seca)', f: 'molecula', s: `
  ${(() => { const a = _HEX(18, 22, 8), b = _HEX(32, 22, 8); return _MOL([...a, ...b.slice(1, 4), [46, 18, 0], [52, 26, '#e0483a']], _HEXP(a) + _HEXP(b) + `M${b[1][0]} ${b[1][1]}L46 18L52 26`); })()}
  <g stroke="#5a3a18" stroke-width="1.3" stroke-linejoin="round"><path d="M8 50l40-8 2 5-40 8z" fill="#b89068"/><path d="M14 56l38-6 1 4-38 6z" fill="#9a7450"/></g>
  <g fill="none" stroke="#7a5a38" stroke-width=".9"><path d="M14 50l28-6M20 56l26-4"/></g>` },

// ─── Resinas / raízes ───
estoraque: { n: 'Estoraque (styrax)', f: 'resinoso', s: `${_RESIN(['#8a5a3a', '#a06a42', '#7a4a2e'], '#3a1e0a')}
  <path d="M46 10c-4 4-6 8-6 12a6 6 0 0012 0c0-4-2-8-6-12z" fill="#c8945a" stroke="#5a3418" stroke-width="1.3"/><ellipse cx="44" cy="20" rx="1.4" ry="2.4" fill="#fff" opacity=".5"/>` },
balsamo_tolu: { n: 'Bálsamo de tolu / do Peru', f: 'resinoso', s: `
  <path d="M20 10h24v6H20z" fill="#5a3a22" stroke="#24120a" stroke-width="1.3"/>
  <path d="M18 16h28v30c0 6-4 10-10 10h-8c-6 0-10-4-10-10z" fill="#eef4f8" fill-opacity=".2" stroke="#8a9aa8" stroke-width="1.6"/>
  <path d="M18 28h28v18c0 6-4 10-10 10h-8c-6 0-10-4-10-10z" fill="#8a3e12" stroke="#3a1606" stroke-width="1.3"/>
  <path d="M18 28c4 2 8 2 14 0s10-2 14 0" fill="none" stroke="#c8662a" stroke-width="1.6"/>
  <path d="M23 20v28" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".5"/>
  <path d="M44 4c-2 2-3 4-3 5a3 3 0 006 0c0-1-1-3-3-5z" fill="#8a3e12" stroke="#3a1606" stroke-width="1"/>` },
copaiba: { n: 'Copaíba', f: 'resinoso', s: `
  ${_STEM('M8 20c10 2 20 8 28 18', '#6a4a22', 3)}
  ${_LEAF('M14 20c-2-6 2-12 8-12 1 6-2 10-8 12z', '#4f9a3a', '#1f4a14')}
  ${_LEAF('M24 24c2-6 8-8 12-6-2 6-8 8-12 6z', '#5aa340', '#1f4a14')}
  <g stroke="#7a5a08" stroke-width="1.3">${[[36, 44], [44, 52], [30, 54]].map(([x, y], i) => `<path d="M${x} ${y - 9}c-3 4-5 7-5 9a5 5 0 0010 0c0-2-2-5-5-9z" fill="${['#e8b83a', '#f2c84a', '#d8a428'][i]}"/>`).join('')}</g>
  <g fill="#fff" opacity=".5">${[[34, 42], [42, 50], [28, 52]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.2" ry="2"/>`).join('')}</g>` },
cipriol: { n: 'Cipriol / Nagarmota', f: 'amadeirado', s: `
  <g fill="none" stroke="#4f8a32" stroke-width="1.8" stroke-linecap="round"><path d="M30 26c-2-8-6-14-12-18M32 26c0-8 2-14 6-20M34 26c4-6 8-10 14-12"/></g>
  <path d="M22 30c0-4 4-6 10-6s10 2 10 6c4 4 4 12-2 16-2 6-6 8-8 8s-6-2-8-8c-6-4-6-12-2-16z" fill="#6a4228" stroke="#2a160a" stroke-width="1.6" stroke-linejoin="round"/>
  <g fill="none" stroke="#9a6a48" stroke-width="1.1" stroke-linecap="round"><path d="M24 34c4 1 12 1 16 0M24 40c4 1 12 1 16 0M26 46c3 1 9 1 12 0"/></g>
  <g fill="none" stroke="#8a6a4a" stroke-width="1.2" stroke-linecap="round"><path d="M28 54l-4 6M32 54v6M36 54l4 6"/></g>` },
raiz_iris: { n: 'Raiz de íris (orris)', f: 'floral', s: `
  <path d="M10 40c0-6 6-10 14-10 4-4 12-4 16 0 8 0 14 4 14 10 0 4-4 6-8 6-4 4-12 6-18 4-6 2-14 0-16-4-2-2-2-4-2-6z" fill="#e8d4b0" stroke="#7a5a2a" stroke-width="1.6" stroke-linejoin="round"/>
  <g fill="none" stroke="#b8945a" stroke-width="1.2" stroke-linecap="round"><path d="M18 38h4M30 34h4M42 38h4M24 44h4M36 44h4"/></g>
  <g fill="none" stroke="#9a7a4a" stroke-width="1.2" stroke-linecap="round"><path d="M18 46l-4 8M28 50l-2 8M40 50l2 8M48 44l4 8"/></g>
  <g fill="#8a7ae0" stroke="#3a2e8a" stroke-width="1.2" stroke-linejoin="round"><path d="M32 30c-3-4-3-10 0-14 3 4 3 10 0 14z"/><path d="M30 30c-4-2-6-6-5-9 4 1 5 5 5 9zM34 30c4-2 6-6 5-9-4 1-5 5-5 9z"/></g>
  <g fill="#fff" stroke="#c8c0d8" stroke-width=".8"><circle cx="48" cy="22" r="2.4"/><circle cx="52" cy="28" r="1.6"/></g>` },

// ─── Flores ───
jacinto: { n: 'Jacinto', f: 'floral', s: `
  ${_LEAF('M24 60c-4-10-4-20 2-28 2 10 2 20-2 28z', '#4f9a3a', '#1f4a14')}
  ${_LEAF('M40 60c4-10 4-20-2-28-2 10-2 20 2 28z', '#3f8a32', '#1f4a14')}
  ${_STEM('M32 60V20', '#4f8a32', 2)}
  <g stroke="#3a2e8a" stroke-width="1">${[[32, 12], [27, 17], [37, 17], [25, 24], [32, 22], [39, 24], [27, 31], [37, 31], [32, 29], [30, 37], [36, 37]].map(([x, y]) => _P5(x, y, 2.4, 2.4, '#8a9ae8', '#3a2e8a', 36)).join('')}</g>
  <g fill="#e8ecff">${[[32, 12], [27, 17], [37, 17], [25, 24], [32, 22], [39, 24], [27, 31], [37, 31], [32, 29], [30, 37], [36, 37]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".9"/>`).join('')}</g>` },
acacia: { n: 'Acácia', f: 'floral', s: `
  ${_STEM('M8 56C20 44 32 30 52 14', '#6a5a2a', 2)}
  <g fill="none" stroke="#6a9a4a" stroke-width="1.2" stroke-linecap="round">${[[16, 48], [24, 40], [32, 32], [40, 25]].map(([x, y]) => Array.from({ length: 5 }, (_, i) => `<path d="M${x + i * 1.5} ${y - i * 1.2}l-4 -4M${x + i * 1.5} ${y - i * 1.2}l4 2"/>`).join('')).join('')}</g>
  <g fill="#fbe86a" stroke="#a88a10" stroke-width=".9">${[[20, 36], [28, 28], [36, 22], [44, 16], [14, 42], [34, 40], [42, 32], [50, 26]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.2"/>`).join('')}</g>` },
nenufar: { n: 'Nenúfar / Lírio-d’água', f: 'floral', s: `
  <path d="M6 48c8-4 18-4 26 0s18 4 26 0" fill="none" stroke="#3a8fd0" stroke-width="2" stroke-linecap="round"/>
  <path d="M10 48c0-6 8-10 16-10l-4 8z" fill="#4f9a3a" stroke="#1f4a14" stroke-width="1.2" stroke-linejoin="round"/>
  <path d="M54 50c0-6-8-9-14-8l3 7z" fill="#3f8a32" stroke="#1f4a14" stroke-width="1.2" stroke-linejoin="round"/>
  <g fill="#fffdf8" stroke="#9a9590" stroke-width="1.3" stroke-linejoin="round">${[-60, -30, 0, 30, 60].map(a => `<path d="M32 42c-3-6-3-16 0-22 3 6 3 16 0 22z" transform="rotate(${a} 32 42)"/>`).join('')}</g>
  <g fill="#fbe8f0" stroke="#9a9590" stroke-width="1.1">${[-40, 0, 40].map(a => `<path d="M32 40c-2-4-2-10 0-14 2 4 2 10 0 14z" transform="rotate(${a} 32 40)"/>`).join('')}</g>
  <circle cx="32" cy="38" r="2.6" fill="#f6c21a" stroke="#9a7208" stroke-width="1"/>` },
algodao: { n: 'Flor de algodão / Algodão', f: 'almiscarado', s: `
  ${_STEM('M32 60V40', '#6a4a2a', 2.4)}
  <g fill="#7a5a2a" stroke="#3a2a0a" stroke-width="1.2" stroke-linejoin="round">${[0, 90, 180, 270].map(a => `<path d="M32 40l-6-4 2 8z" transform="rotate(${a + 45} 32 34)"/>`).join('')}</g>
  <g fill="#ffffff" stroke="#a8a8b4" stroke-width="1.4">${[[24, 26], [40, 26], [32, 18], [28, 36], [38, 36]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9"/>`).join('')}</g>
  <g fill="none" stroke="#e4e4ec" stroke-width="1.3" stroke-linecap="round"><path d="M20 24c2-3 5-4 8-3M30 15c2-2 5-2 7 0M36 34c2 1 4 1 6-1"/></g>` },
camelia: { n: 'Camélia', f: 'floral', s: `
  ${_LEAF('M14 54c0-10 8-16 18-14-2 10-10 15-18 14z', '#2f6b2a', '#143a12', 'M16 52c4-4 10-8 15-10')}
  ${_LEAF('M50 54c0-10-8-16-18-14 2 10 10 15 18 14z', '#3a7a32', '#143a12')}
  <g stroke="#8a1a3a" stroke-width="1.3" stroke-linejoin="round">${[0, 72, 144, 216, 288].map(a => `<circle cx="32" cy="18" r="9" fill="#e8507a" transform="rotate(${a} 32 30)"/>`).join('')}${[36, 108, 180, 252, 324].map(a => `<circle cx="32" cy="23" r="6.5" fill="#f2708e" transform="rotate(${a} 32 30)"/>`).join('')}</g>
  <circle cx="32" cy="30" r="5" fill="#f6d24a" stroke="#9a7208" stroke-width="1.2"/>
  <g fill="#c8901a">${[[30, 29], [34, 29], [32, 32]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".9"/>`).join('')}</g>` },
hibisco: { n: 'Hibisco', f: 'floral', s: `
  <g stroke="#8a0a2a" stroke-width="1.4" stroke-linejoin="round">${[0, 72, 144, 216, 288].map(a => `<path d="M32 32c-8-4-12-14-8-22 6-2 12 2 12 6 2-4 8-6 10-2 2 8-6 16-14 18z" fill="#e82848" transform="rotate(${a} 32 32)"/>`).join('')}</g>
  <circle cx="32" cy="32" r="5" fill="#8a0a2a"/>
  <path d="M32 32l12-14" stroke="#f6c21a" stroke-width="2" stroke-linecap="round"/>
  <g fill="#f6c21a">${[[44, 18], [42, 21], [46, 21]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6"/>`).join('')}</g>` },

// ─── Frutas ───
kumquat: { n: 'Kumquat', f: 'citrico', s: `
  ${_STEM('M10 14c10 2 18 6 24 14', '#5a4a22', 2)}
  ${_LEAF('M16 14c0-6 6-10 12-8-2 6-6 8-12 8z', '#3f8a32', '#1f4a14')}
  ${[[24, 34], [40, 40], [30, 50]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="10" fill="#f6891e" stroke="#7a3a04" stroke-width="1.5"/><path d="M${x + 3} ${y - 7}c3 4 3 10 0 14" fill="none" stroke="#d8661a" stroke-width="2" opacity=".7"/>${_HL(x - 3, y - 4, 2.2, 1.2)}`).join('')}` },
laranja_sanguinea: { n: 'Laranja sanguínea', f: 'citrico', s: `
  <circle cx="24" cy="30" r="17" fill="#e86a2a" stroke="#6a2404" stroke-width="1.6"/>
  <path d="M34 16c6 8 5 20-4 26 10-3 14-18 4-26z" fill="#b8401a" opacity=".7"/>
  ${_HL(16, 22, 4, 2.4)}
  <circle cx="42" cy="44" r="15" fill="#f4b27a" stroke="#6a2404" stroke-width="1.6"/><circle cx="42" cy="44" r="12" fill="#a8102a"/>
  <g stroke="#f4b27a" stroke-width="1.3">${[0, 45, 90, 135].map(a => `<path d="M42 44l${(12 * Math.cos(a * Math.PI / 180)).toFixed(1)} ${(12 * Math.sin(a * Math.PI / 180)).toFixed(1)}M42 44l${(-12 * Math.cos(a * Math.PI / 180)).toFixed(1)} ${(-12 * Math.sin(a * Math.PI / 180)).toFixed(1)}"/>`).join('')}</g>
  <g fill="#e8485a" opacity=".8">${[[38, 38], [47, 40], [44, 50], [36, 47]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.6" ry="1"/>`).join('')}</g>` },
maca_verde: { n: 'Maçã verde', f: 'frutado', s: `
  <path d="M32 20c-4-4-14-4-18 3-5 8-2 21 4 28 4 5 9 6 14 3 5 3 10 2 14-3 6-7 9-20 4-28-4-7-14-7-18-3z" fill="#8ac83a" stroke="#2f5a0a" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M42 22c6 6 6 18-2 28 8-4 12-18 6-26z" fill="#6aa82a" opacity=".85"/>
  <path d="M32 20c0-5 1-9 4-12" fill="none" stroke="#5a3a1a" stroke-width="2.2" stroke-linecap="round"/>
  ${_LEAF('M35 12c4-5 11-5 14-2-3 5-10 5-14 2z', '#4f9a3a', '#1f4a14', 'M37 11c3-1 7-1 10-1')}
  <g fill="#d8e88a" opacity=".6"><circle cx="24" cy="40" r=".9"/><circle cx="30" cy="46" r=".9"/><circle cx="38" cy="38" r=".9"/></g>
  ${_HL(21, 28, 4, 2.4, -50)}` },
mirtilo: { n: 'Mirtilo (blueberry)', f: 'frutado', s: `
  <g stroke="#1e2a52" stroke-width="1.4">${[[22, 28, 10], [42, 30, 9], [32, 46, 10.5], [16, 46, 7], [48, 47, 7]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#4a5ab0"/>`).join('')}</g>
  <g fill="#2a336a" stroke="#1e2a52" stroke-width=".9">${[[22, 21], [42, 24], [32, 38.5]].map(([x, y]) => `<path d="M${x} ${y}l-2.4-1.6h4.8z M${x - 2} ${y + .6}l2-2.6 2 2.6"/>`).join('')}</g>
  <g fill="#b8c4f4" opacity=".55">${[[18, 26], [38, 27], [28, 44]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.6" ry="1.6"/>`).join('')}</g>` },
goiaba: { n: 'Goiaba', f: 'frutado', s: `
  <circle cx="22" cy="30" r="16" fill="#a8c84a" stroke="#4a6a12" stroke-width="1.6"/>
  <path d="M32 18c5 7 4 18-4 24 9-3 13-16 4-24z" fill="#88a832" opacity=".8"/>
  <path d="M22 14l-1-4 3 2" fill="none" stroke="#4a3a1a" stroke-width="1.6" stroke-linecap="round"/>
  ${_HL(15, 23, 4, 2.4)}
  <circle cx="42" cy="44" r="15" fill="#c8d870" stroke="#4a6a12" stroke-width="1.6"/><circle cx="42" cy="44" r="12" fill="#f47a8a"/><circle cx="42" cy="44" r="6.5" fill="#f8a8b0"/>
  <g fill="#f8f0d8">${[[39, 41], [45, 41], [42, 46], [38, 46], [46, 46], [42, 41]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1"/>`).join('')}</g>` },
amora: { n: 'Amora', f: 'frutado', s: `
  <g fill="#4f9a3a" stroke="#1f4a14" stroke-width="1.2" stroke-linejoin="round">${[0, 72, 144, 216, 288].map(a => `<path d="M32 16l-3-7 3 2 3-2z" transform="rotate(${a} 32 16)"/>`).join('')}</g>
  <g stroke="#14081e" stroke-width="1.1">${[[25, 24], [33, 22], [40, 25], [22, 32], [30, 30], [38, 31], [44, 34], [24, 40], [32, 38], [40, 40], [28, 47], [36, 47], [32, 54]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#2e1238"/>`).join('')}</g>
  <g fill="#a888c8" opacity=".7">${[[25, 24], [33, 22], [40, 25], [22, 32], [30, 30], [38, 31], [24, 40], [32, 38], [40, 40], [28, 47], [36, 47]].map(([x, y]) => `<circle cx="${x - 1.6}" cy="${y - 1.6}" r="1.2"/>`).join('')}</g>` },

// ─── Gourmand / bebidas ───
algodao_doce: { n: 'Algodão-doce', f: 'gourmand', s: `
  <path d="M30 34l4 0-1 26h-2z" fill="#e8d8b8" stroke="#8a7a5a" stroke-width="1.2"/>
  <path d="M18 30c-6 0-8-8-2-11-1-7 7-11 12-7 2-6 12-6 14 0 6-3 13 2 11 9 5 2 4 10-2 10-2 5-9 6-13 3-4 3-12 2-14-3z" fill="#f8b4d4" stroke="#a85a88" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M24 22c2 4 0 8 6 8s4-6 8-6 4 4 8 2" fill="none" stroke="#fbd8ea" stroke-width="2" stroke-linecap="round"/>
  <path d="M20 16c2-2 5-3 8-2" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>` },
arroz: { n: 'Arroz / Notas de cereal', f: 'gourmand', s: `
  <path d="M10 36h44c0 12-10 20-22 20s-22-8-22-20z" fill="#5a7a9a" stroke="#22344a" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M14 44c4 2 10 2 16 0s12-2 16 0" fill="none" stroke="#8aaac8" stroke-width="1.4" stroke-linecap="round"/>
  <path d="M10 36c0-10 10-16 22-16s22 6 22 16z" fill="#fbfaf4" stroke="#a8a090" stroke-width="1.5"/>
  <g fill="#ffffff" stroke="#c8c0b0" stroke-width=".8">${[[20, 30, -30], [28, 26, 10], [36, 28, -20], [44, 31, 30], [24, 33, 40], [32, 32, -10], [40, 34, 20], [30, 22, 0]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="1.4" ry="3" transform="rotate(${r} ${x} ${y})"/>`).join('')}</g>
  <path d="M40 18L52 6M44 20L56 8" stroke="#8a5a2a" stroke-width="2.2" stroke-linecap="round"/>` },
champanhe: { n: 'Champanhe', f: 'gourmand', s: `
  <path d="M24 6h16l-2 28c-1 4-3 6-6 6s-5-2-6-6z" fill="#eef4f8" fill-opacity=".25" stroke="#8a9aa8" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M24.6 14h14.8l-1.4 20c-1 3-3 5-6 5s-5-2-6-5z" fill="#f6dc7a"/>
  <path d="M32 40v14M24 58h16" stroke="#8a9aa8" stroke-width="2.2" stroke-linecap="round"/>
  <g fill="#fffbe0" stroke="#c8a83a" stroke-width=".7">${[[30, 30], [34, 24], [31, 20], [35, 32], [29, 25]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1"/>`).join('')}</g>
  <path d="M27 10l1 20" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".6"/>
  <g fill="#fffbe0" stroke="#b8a050" stroke-width="1"><path d="M48 14l1.2 3 3 1.2-3 1.2-1.2 3-1.2-3-3-1.2 3-1.2z"/></g>` },
vinho: { n: 'Vinho', f: 'gourmand', s: `
  <path d="M20 8h24c0 14-4 24-12 24S20 22 20 8z" fill="#eef4f8" fill-opacity=".25" stroke="#8a9aa8" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M21 16h22c-1 9-5 15-11 15s-10-6-11-15z" fill="#7a0a2a"/>
  <path d="M32 32v20M22 56h20" stroke="#8a9aa8" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M23 12c0 6 2 10 4 13" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>
  <path d="M23 17c4 1 10 1 18 0" fill="none" stroke="#b02a4a" stroke-width="1.3" stroke-linecap="round"/>` },

// ─── Ervas ───
canhamo: { n: 'Cânhamo / Cannabis', f: 'verde', s: `
  ${_STEM('M32 60V34', '#3f7a2a', 2.2)}
  <g fill="#4a9a3a" stroke="#1a4a14" stroke-width="1.2" stroke-linejoin="round">${[-75, -45, -15, 15, 45, 75, 0].map((a, i) => { const L = [12, 18, 24, 24, 18, 12, 26][i]; return `<path d="M32 36c-2-${L * .3} -2-${L * .7} 0-${L} 2 ${L * .3} 2 ${L * .7} 0 ${L}z" transform="rotate(${a} 32 36)"/>`; }).join('')}</g>
  <g fill="none" stroke="#1a4a14" stroke-width=".8">${[-45, -15, 0, 15, 45].map(a => `<path d="M32 36v-16" transform="rotate(${a} 32 36)"/>`).join('')}</g>` },
feno: { n: 'Feno', f: 'verde', s: `
  <path d="M8 52c4-14 14-22 24-22s20 8 24 22z" fill="#d8b85a" stroke="#7a5a12" stroke-width="1.6" stroke-linejoin="round"/>
  <g fill="none" stroke="#a8882a" stroke-width="1.3" stroke-linecap="round"><path d="M14 48c4-8 8-12 12-14M22 50c2-8 6-14 10-16M32 50c0-8 2-14 6-16M40 50c0-6 2-10 6-12M48 50c0-4 0-6 2-8"/></g>
  <g fill="none" stroke="#e8d488" stroke-width="1.3" stroke-linecap="round"><path d="M18 34l-6-8M30 30l-2-10M40 32l6-8M24 32l-4-10"/></g>
  <path d="M6 54h52" stroke="#7a5a12" stroke-width="2" stroke-linecap="round"/>` },
funcho: { n: 'Erva-doce / Funcho', f: 'aromatico', s: `
  <path d="M20 54c-4-6-4-14 2-18 4-2 8-2 10 0 2-2 6-2 10 0 6 4 6 12 2 18-6 6-18 6-24 0z" fill="#eef4d8" stroke="#7a8a4a" stroke-width="1.6" stroke-linejoin="round"/>
  <g fill="none" stroke="#a8b878" stroke-width="1.2" stroke-linecap="round"><path d="M26 40c0 6 1 10 3 14M38 40c0 6-1 10-3 14"/></g>
  <g stroke="#6aa83a" stroke-width="2" stroke-linecap="round"><path d="M28 36l-4-20M32 35V12M36 36l4-20"/></g>
  <g fill="none" stroke="#8ac85a" stroke-width="1" stroke-linecap="round">${[[24, 16], [32, 12], [40, 16]].map(([x, y]) => `<path d="M${x} ${y}l-4-5M${x} ${y}l4-5M${x} ${y}l0-6M${x} ${y + 4}l-5-3M${x} ${y + 4}l5-3"/>`).join('')}</g>` },
louro: { n: 'Louro', f: 'aromatico', s: `
  ${_STEM('M12 54C24 42 36 28 50 10', '#6a5a2a', 2)}
  ${[[18, 46, -1], [24, 40, 1], [30, 32, -1], [36, 26, 1], [42, 18, -1]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) rotate(${s > 0 ? 20 : -110})"><path d="M0 0c4-4 14-4 18 0-4 4-14 4-18 0z" fill="#4a8a3a" stroke="#1a4a14" stroke-width="1.2" stroke-linejoin="round"/><path d="M1 0h15" stroke="#1a4a14" stroke-width=".9"/></g>`).join('')}
  ${_HL(28, 30, 2.4, 1, 20)}` },
verbena: { n: 'Verbena (limão)', f: 'aromatico', s: `
  ${_STEM('M32 60V8', '#4f8a32', 2)}
  ${[50, 40, 30, 20].map(y => `<path d="M32 ${y}c-6-2-16-2-22-6 6-2 16-1 22 6z" fill="#7ac84a" stroke="#2a5a14" stroke-width="1.2" stroke-linejoin="round"/><path d="M32 ${y - 3}c6-2 16-2 22-6-6-2-16-1-22 6z" fill="#6ab83a" stroke="#2a5a14" stroke-width="1.2" stroke-linejoin="round"/>`).join('')}
  <circle cx="50" cy="52" r="7" fill="#f7d532" stroke="#8a6a08" stroke-width="1.3"/><circle cx="50" cy="52" r="4.8" fill="#fbe878"/><path d="M50 52v-4.8M50 52l3.4 3.4M50 52l-3.4 3.4" stroke="#f7d532" stroke-width="1"/>` },
capim_limao: { n: 'Capim-limão (lemongrass)', f: 'aromatico', s: `
  <g stroke="#2a5a14" stroke-width="1.2" stroke-linejoin="round">${[['M26 58c-2-16-6-30-14-44 8 12 14 26 18 44z', '#6ab83a'], ['M30 58c0-18 2-34 8-50-2 18-4 34-4 50z', '#7ac84a'], ['M34 58c4-14 10-26 20-36-8 12-12 24-16 36z', '#5aa830']].map(([d, c]) => `<path d="${d}" fill="${c}"/>`).join('')}</g>
  <rect x="24" y="44" width="14" height="16" rx="3" fill="#e8f0c0" stroke="#7a8a3a" stroke-width="1.4"/>
  <path d="M27 46v12M31 46v12M35 46v12" stroke="#c8d890" stroke-width="1"/>` },
combava: { n: 'Combava (kaffir lime)', f: 'citrico', s: `
  <g stroke="#1a4a14" stroke-width="1.3" stroke-linejoin="round"><path d="M14 46c-4-6 0-14 8-14 2 6-2 12-8 14z" fill="#2f7a2a"/><path d="M22 32c0-8 6-14 14-12 0 8-6 12-14 12z" fill="#3a8a32"/></g>
  ${_STEM('M8 52l6-6 8-14 14-12', '#5a4a22', 1.8)}
  <path d="M44 30c-8 0-14 6-14 14s6 14 14 14 14-6 14-14-6-14-14-14z" fill="#5a9a2a" stroke="#1f4a0a" stroke-width="1.6"/>
  <g fill="none" stroke="#3a7a1a" stroke-width="1.3" stroke-linecap="round"><path d="M36 40c1-1 2-1 3 0M44 36c1 0 2 1 2 2M50 44c1 0 2 1 2 2M40 50c1 0 2 1 2 2"/></g>
  ${_HL(38, 38, 3, 1.6)}` },

// ─── Outros ───
sabao: { n: 'Sabão / Notas limpas', f: 'almiscarado', s: `
  <path d="M10 34c0-4 3-6 6-6h32c3 0 6 2 6 6v12c0 4-3 6-6 6H16c-3 0-6-2-6-6z" fill="#c8e4f4" stroke="#4a7a9a" stroke-width="1.6"/>
  <path d="M10 34c0-4 3-6 6-6h32c3 0 6 2 6 6-4 2-12 3-22 3s-18-1-22-3z" fill="#e4f2fa" stroke="#4a7a9a" stroke-width="1.4"/>
  <g fill="#ffffff" stroke="#7aaac8" stroke-width="1.1">${[[22, 18, 6], [34, 14, 4.5], [44, 20, 5], [14, 24, 3], [50, 12, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
  <g fill="#fff">${[[20, 16], [33, 12.5], [42.5, 18.5]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.4"/>`).join('')}</g>
  <path d="M18 42h28" stroke="#9ac4dc" stroke-width="1.6" stroke-linecap="round"/>` },
areia: { n: 'Areia / Praia', f: 'aquatico', s: `
  <circle cx="46" cy="16" r="7" fill="#f6c21a" stroke="#9a7208" stroke-width="1.3"/>
  <path d="M6 36c6-4 12-4 17 0s11 4 17 0 12-4 18 0v6H6z" fill="#3a8fd0" stroke="#124a7a" stroke-width="1.4" stroke-linejoin="round"/>
  <path d="M6 46c8-4 18-6 28-4s18 2 24 0v14H6z" fill="#ecd29a" stroke="#8a6a2a" stroke-width="1.5" stroke-linejoin="round"/>
  <g fill="#c8a868">${[[14, 52], [22, 49], [30, 54], [40, 50], [50, 53], [18, 56], [44, 56]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".9"/>`).join('')}</g>
  <path d="M30 50c2-3 5-3 6 0z" fill="#f4b0a0" stroke="#9a5a4a" stroke-width="1"/>` },
pimenta_vermelha: { n: 'Pimenta vermelha', f: 'especiado', s: `
  <path d="M20 16c6 0 10 4 12 10 4 12 2 24-8 32-2 2-5 1-5-2 4-8 4-18 0-28-2-6-2-12 1-12z" fill="#d8202e" stroke="#6a0410" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M20 16c-2-4 0-8 4-8 2 2 2 4 0 6" fill="#4f9a3a" stroke="#1f4a14" stroke-width="1.3" stroke-linejoin="round"/>
  <path d="M24 22c2 6 3 14 0 22" fill="none" stroke="#f8808a" stroke-width="1.8" stroke-linecap="round" opacity=".7"/>
  <path d="M40 22c4 0 7 3 8 7 2 8 1 16-5 22-1 1-3 1-3-1 2-6 2-12 0-19-1-4-1-9 0-9z" fill="#f04a2a" stroke="#6a1404" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M40 22c-1-3 0-6 3-6 1 1 1 3 0 4" fill="#5aa340" stroke="#1f4a14" stroke-width="1.2"/>` },
trufa: { n: 'Trufa / Cogumelo', f: 'amadeirado', s: `
  <path d="M12 44c-2-10 6-20 16-20 4-4 12-4 16 0 8 2 12 12 8 20-4 8-14 12-22 10-8 0-16-2-18-10z" fill="#3a2a22" stroke="#140c08" stroke-width="1.6" stroke-linejoin="round"/>
  <g fill="#5a463a">${[[20, 36], [28, 32], [38, 34], [46, 40], [24, 44], [34, 44], [42, 48], [30, 50]].map(([x, y]) => `<path d="M${x - 2} ${y}l2-2 2 2-2 2z"/>`).join('')}</g>
  <path d="M46 24c0-6 4-10 8-10s6 4 6 8c-4 2-10 2-14 2z" fill="#e8c8a0" stroke="#7a5a3a" stroke-width="1.3"/>
  <path d="M52 24v8c0 2 3 2 3 0v-8" fill="#f4ece0" stroke="#7a5a3a" stroke-width="1.2"/>` },
cachimbo: { n: 'Tabaco de cachimbo', f: 'tabaco', s: `
  <path d="M10 26h20c2 0 4 2 4 4v8c0 8-6 14-14 14S6 46 6 38v-8c0-2 2-4 4-4z" fill="#7a3e1a" stroke="#2e1206" stroke-width="1.6" stroke-linejoin="round"/>
  <ellipse cx="20" cy="27" rx="12" ry="3" fill="#3a1e0e" stroke="#2e1206" stroke-width="1.2"/>
  <path d="M30 40h18c4 0 8-2 10-6" fill="none" stroke="#2a1a10" stroke-width="4" stroke-linecap="round"/>
  <path d="M12 34c0 6 3 10 8 12" fill="none" stroke="#b8642a" stroke-width="1.8" stroke-linecap="round"/>
  <g fill="#c8823a">${[[16, 26], [22, 25.5], [26, 27]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.2"/>`).join('')}</g>
  <g fill="none" stroke="#a8a0b0" stroke-width="1.8" stroke-linecap="round" opacity=".85"><path d="M20 22c-4-4 4-6 0-10s3-6 0-8"/></g>` },
semente_cenoura: { n: 'Semente de cenoura', f: 'aromatico', s: `
  <path d="M22 30c-4 0-6 3-5 6l9 22c1 2 3 2 4 0l8-22c1-3-1-6-5-6z" fill="#f2861e" stroke="#7a3a04" stroke-width="1.6" stroke-linejoin="round"/>
  <g fill="none" stroke="#c8641a" stroke-width="1.2" stroke-linecap="round"><path d="M21 38h5M28 44h5M24 50h4"/></g>
  <g fill="#4f9a3a" stroke="#1f4a14" stroke-width="1.2" stroke-linejoin="round"><path d="M27 30c-4-6-4-14 0-20 2 6 2 14 0 20zM29 30c2-8 8-12 14-12-2 6-8 10-14 12zM25 30c-4-6-10-8-14-6 2 4 8 6 14 6z"/></g>
  <g fill="#c8a868" stroke="#7a5a2a" stroke-width=".9">${[[48, 40], [52, 46], [46, 50], [54, 54], [44, 56]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.4" ry="1.4" transform="rotate(30 ${x} ${y})"/>`).join('')}</g>` },
angelica: { n: 'Angélica', f: 'aromatico', s: `
  ${_STEM('M32 60V34', '#6a8a3a', 2.4)}
  <g stroke="#6a8a3a" stroke-width="1.4" stroke-linecap="round">${[-50, -30, -10, 10, 30, 50].map(a => `<path d="M32 34l0-14" transform="rotate(${a} 32 34)"/>`).join('')}</g>
  <g fill="#e8f0b0" stroke="#6a7a2a" stroke-width="1">${[-50, -30, -10, 10, 30, 50].map(a => { const r = a * Math.PI / 180; const x = 32 + 14 * Math.sin(r), y = 34 - 14 * Math.cos(r); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.4"/>`; }).join('')}</g>
  <g fill="#c8d870">${[-50, -30, -10, 10, 30, 50].map(a => { const r = a * Math.PI / 180; return `<circle cx="${(32 + 14 * Math.sin(r)).toFixed(1)}" cy="${(34 - 14 * Math.cos(r)).toFixed(1)}" r="1.6"/>`; }).join('')}</g>
  ${_LEAF('M30 52c-8 0-14-4-16-10 8-1 13 3 16 10z', '#5a9a3a', '#1f4a14')}` },
ebano: { n: 'Ébano / Madeiras escuras', f: 'amadeirado', s: `
  <path d="M8 26c0-6 4-10 9-10h30v32H17c-5 0-9-4-9-10z" fill="#2a1a14" stroke="#0a0604" stroke-width="1.6"/>
  <path d="M14 22h28M12 30h30M12 38h30M14 44h28" stroke="#4a3228" stroke-width="1.2"/>
  <ellipse cx="47" cy="32" rx="10" ry="16" fill="#4a3228" stroke="#0a0604" stroke-width="1.6"/>
  <g fill="none" stroke="#6a4a3a" stroke-width="1.2"><ellipse cx="47" cy="32" rx="7" ry="11.5"/><ellipse cx="47" cy="32" rx="4" ry="7"/></g>
  <path d="M16 20c8-1 16-1 24 0" stroke="#7a5a4a" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>` },
abeto: { n: 'Abeto / Bálsamo de abeto', f: 'amadeirado', s: `
  ${_STEM('M10 54C22 44 36 28 48 8', '#5a3a1a', 2.6)}
  <g stroke="#1e4a30" stroke-width="1.6" stroke-linecap="round">${Array.from({ length: 12 }, (_, i) => { const t = i / 11, x = 12 + t * 35, y = 52 - t * 43; return `<path d="M${x.toFixed(1)} ${y.toFixed(1)}l-7 -2M${x.toFixed(1)} ${y.toFixed(1)}l2 7"/>`; }).join('')}</g>
  <g stroke="#2f6b45" stroke-width="1.4" stroke-linecap="round">${Array.from({ length: 12 }, (_, i) => { const t = i / 11, x = 13 + t * 35, y = 51 - t * 43; return `<path d="M${x.toFixed(1)} ${y.toFixed(1)}l7 1M${x.toFixed(1)} ${y.toFixed(1)}l-1 -7"/>`; }).join('')}</g>
  <path d="M46 48c-3 0-4-2-4-4 1-3 4-5 4-5s4 2 4 5c0 2-1 4-4 4z" fill="#e8c46a" stroke="#8a6a1a" stroke-width="1.1"/>` },
});

// ─── Amazônia ───
Object.assign(NOTE_ICONS, {
ishpink: { n: 'Ishpink (cálice amazônico)', f: 'especiado', s: `
  ${_STEM('M8 12c8 2 13 8 16 22M17 17c8 4 20 10 27 24', '#5a3a1a', 2)}
  ${_LEAF('M12 13c0-6 6-10 12-8-2 6-6 8-12 8z', '#3f8a32', '#1f4a14')}
  ${[[24, 36, 11], [44, 44, 9.5]].map(([x, y, r]) => `
  <path d="M${x - r} ${y}c0 ${r * .9} ${r * .45} ${r * 1.4} ${r} ${r * 1.4}s${r}-${r * .5} ${r}-${r * 1.4}z" fill="#8a4e24" stroke="#3a1a08" stroke-width="1.6" stroke-linejoin="round"/>
  <g fill="none" stroke="#5a2e10" stroke-width="1.1" stroke-linecap="round"><path d="M${x - r * .55} ${y + 2}c0 ${r * .5} ${r * .2} ${r * .9} ${r * .4} ${r * 1.1}M${x} ${y + 2}v${r * 1.2}M${x + r * .55} ${y + 2}c0 ${r * .5}-${r * .2} ${r * .9}-${r * .4} ${r * 1.1}"/></g>
  <ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .32}" fill="#c8844a" stroke="#3a1a08" stroke-width="1.5"/>
  <ellipse cx="${x}" cy="${y}" rx="${r * .62}" ry="${r * .18}" fill="#5a2e10"/>
  ${_HL(x - r * .55, y + r * .5, r * .2, r * .1, -60)}`).join('')}` },
});

Object.assign(NOTE_ICONS, {
gota: { n: 'Nota (genérica)', f: 'outros', s: `
  <path d="M32 6c-9 12-16 21-16 30a16 16 0 0032 0c0-9-7-18-16-30z" fill="#c9b27a" fill-opacity=".25" stroke="#c9b27a" stroke-width="1.8" stroke-linejoin="round"/>
  <path d="M24 36c0 5 3 9 8 10" fill="none" stroke="#f2e2b8" stroke-width="2" stroke-linecap="round" opacity=".8"/>` },
});

// Família → ícone de reserva (para notas sem desenho próprio)
const NOTE_FAMILY_FALLBACK = {
  citrico: 'limao', floral: 'rosa', aromatico: 'lavanda', especiado: 'canela', amadeirado: 'sandalo',
  resinoso: 'olibano', ambar: 'ambar', gourmand: 'baunilha', almiscarado: 'almiscar', couro: 'couro',
  tabaco: 'tabaco', molecula: 'ambroxan', verde: 'cha_preto', frutado: 'maca', aquatico: 'marinho',
};

if (typeof module !== 'undefined') module.exports = { NOTE_ICONS, NOTE_FAMILY_FALLBACK };
