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

// Família → ícone de reserva (para notas sem desenho próprio)
const NOTE_FAMILY_FALLBACK = {
  citrico: 'limao', floral: 'rosa', aromatico: 'lavanda', especiado: 'canela', amadeirado: 'sandalo',
  resinoso: 'olibano', ambar: 'ambar', gourmand: 'baunilha', almiscarado: 'almiscar', couro: 'couro',
  tabaco: 'tabaco', molecula: 'ambroxan', verde: 'cha_preto', frutado: 'maca', aquatico: 'marinho',
};

if (typeof module !== 'undefined') module.exports = { NOTE_ICONS, NOTE_FAMILY_FALLBACK };
