// Cahaya ruangan yang "dipanggang": pengganti meshStandardMaterial + 3 lampu.
// Posisi lampu tetap, jadi nilainya konstanta di shader meshBasicMaterial. Tanpa PBR, render di CPU jauh lebih ringan.
import * as THREE from 'three';

const LANGIT = new THREE.Color('#fff0cf').multiplyScalar(1.9);
const LANTAI = new THREE.Color('#6b4421').multiplyScalar(1.9);
const SURYA = new THREE.Color('#ffe2a8').multiplyScalar(1.25);
const ARAH = new THREE.Vector3(2.5, 4.5, 2).normalize();
// lampu bankir di meja (posisi dunia)
const LAMPU = new THREE.Color('#ffd27a').multiplyScalar(1.6);
const PUSAT = new THREE.Vector3(-1.17, 1.21, -0.38);
const JANGKAU = 3.5;

// emisi = warna pijar; logam = kadar metalness lama (meredupkan warna dasar)
export const panggang = (emisi?: string | null, logam = 0) => (s: {uniforms: any; vertexShader: string; fragmentShader: string}) => {
  Object.assign(s.uniforms, {
    uLangit: {value: LANGIT}, uLantai: {value: LANTAI}, uSurya: {value: SURYA}, uArah: {value: ARAH},
    uLampu: {value: LAMPU}, uPusat: {value: PUSAT}, uEmisi: {value: new THREE.Color(emisi || '#000000')}, uRedup: {value: 1 - logam * 0.5},
  });
  s.vertexShader = 'varying vec3 vN;\nvarying vec3 vP;\n' + s.vertexShader.replace(
    '#include <project_vertex>',
    '#include <project_vertex>\nvN = mat3(modelMatrix) * normal;\nvP = (modelMatrix * vec4(transformed, 1.0)).xyz;',
  );
  s.fragmentShader = 'uniform vec3 uLangit, uLantai, uSurya, uArah, uLampu, uPusat, uEmisi;\nuniform float uRedup;\nvarying vec3 vN;\nvarying vec3 vP;\n' + s.fragmentShader.replace(
    '#include <opaque_fragment>',
    `vec3 n = normalize(vN) * (gl_FrontFacing ? 1.0 : -1.0);
vec3 keLampu = uPusat - vP;
float d2 = dot(keLampu, keLampu);
float batas = clamp(1.0 - d2 * d2 / ${(JANGKAU ** 4).toFixed(4)}, 0.0, 1.0);
vec3 terang = mix(uLantai, uLangit, 0.5 * n.y + 0.5) + uSurya * max(dot(n, uArah), 0.0)
  + uLampu * max(dot(n, keLampu * inversesqrt(d2)), 0.0) * batas * batas / max(d2, 0.01);
outgoingLight = outgoingLight * terang * (uRedup * 0.31830988618) + uEmisi;
#include <opaque_fragment>`,
  );
};
