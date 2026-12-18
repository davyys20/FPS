/**
 * ============================================================================
 *  VORTEX STRIKE — PLANTILLA / MOLDE BASE OFICIAL (script.js — v20)
 * ============================================================================
 *  Estructura de carpetas para modelos y texturas reales en Three.js:
 *
 *    vortex_strike/
 *    ├── index.html
 *    ├── script.js                 <-- Edita aquí tus skins, medidas y rutas
 *    └── assets/
 *        ├── models/               <-- Modelos reales .glb / .gltf
 *        └── textures/             <-- Texturas reales .png / .jpg
 *
 *  Todas las medidas están en metros (unidades Three.js), con pies en y = 0.
 *  Altura total: 2.02 m (proporción más alta y atlética, bordes redondeados `r`).
 * ============================================================================
 */

window.VORTEX_BASE_RIG = {
  totalHeight: 2.02,

  head:      { w: 0.39,  h: 0.39,  d: 0.37,  y: 1.825, r: 0.055 },
  neck:      { rTop: 0.085, rBot: 0.098, h: 0.13, y: 1.595 },
  eye:       { w: 0.054, h: 0.054, d: 0.016, x: 0.078, y: 1.835, z: 0.186 },
  mouth:     { w: 0.115, h: 0.018, d: 0.016,           y: 1.745, z: 0.186 },

  torso:     { w: 0.50,  h: 0.60,  d: 0.28,  y: 1.26,  r: 0.048 },
  pelvis:    { w: 0.44,  h: 0.14,  d: 0.26,  y: 0.92,  r: 0.036 },

  sleeve:    { w: 0.175, h: 0.27,  d: 0.19,  x: 0.34,  y: 1.38,  r: 0.036 },
  cuff:      { w: 0.188, h: 0.05,  d: 0.205, x: 0.34,  y: 1.23,  r: 0.018 },
  forearm:   { w: 0.145, h: 0.29,  d: 0.16,  x: 0.34,  y: 1.07,  r: 0.032 },
  hand:      { w: 0.145, h: 0.14,  d: 0.155, x: 0.34,  y: 0.85 },

  thigh:     { w: 0.205, h: 0.50,  d: 0.23,  x: 0.155, y: 0.65,  r: 0.036 },
  bootCuff:  { w: 0.24,  h: 0.07,  d: 0.27,  x: 0.155, y: 0.39,  r: 0.022 },
  bootShin:  { w: 0.215, h: 0.26,  d: 0.245, x: 0.155, y: 0.23,  r: 0.028 },
  bootToe:   { w: 0.22,  h: 0.105, d: 0.34,  x: 0.155, y: 0.08,  z: 0.048, r: 0.026 },
  bootSole:  { w: 0.228, h: 0.03,  d: 0.352, x: 0.155, y: 0.015, z: 0.048 }
};

window.VORTEX_ASSETS = {
  modelsPath: 'assets/models/',
  texturesPath: 'assets/textures/',
  customModels: {
    // base: 'assets/models/personaje.glb',
  },
  customTextures: {
    // shirt: 'assets/textures/camisa_base.png',
  }
};

window.VORTEX_CUSTOM_SKINS = {
  base: {
    nombre:   'Base VORTEX',
    skin:     0xcf946e, // Color piel cálido equilibrado (sin quemarse a blanco)
    shirt:    0x203b66,
    sleeve:   0x203b66,
    cuff:     0x16294a,
    pants:    0x1b3054,
    boot:     0x232934,
    bootCuff: 0x364152,
    glove:    0x293548,
    badge:    0x93c5fd
  }
};

// Sincronización de skin lista para cuando conectemos el multijugador
window.VORTEX_SYNC_SKIN = function (actorObj, skinId) {
  if (!actorObj || !skinId) return;
  actorObj.skinId = skinId;
};