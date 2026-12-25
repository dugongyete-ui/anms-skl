// @ts-nocheck
/** Karakter 2D asli dzeck, disalin persis dari ~/workspace/projects/style-short-01/character/nemotron.js (jangan diubah bentuknya). */
export function drawCharacter(x, W, H, expr, t, pose = 'berdiri') {
  // Bentuk kanonis dari kode SVG kiriman dzeck (full-body-karakter-2d.html):
  // path badan, posisi mata, dan garis senyum dipakai persis di semua pose.
  // Pose manusia (dzeck, 2026-12-16): berdiri | jalan | lari | lompat |
  // duduk | jongkok. Pose dicapai lewat squash/translate/rotate halus
  // berjangkar di kaki + kaki/lengan digambar ulang per pose, gaya outline
  // sama, tangan tetap normal. Wajah/badan TIDAK digambar ulang.
  const P = pose || 'berdiri';
  x.clearRect(0, 0, W, H);
  let bob = Math.sin(t * 5) * 7, squashY = 1, squashX = 1, lean = 0, lift = 0;
  if (P === 'jalan') { bob = -Math.abs(Math.sin(t * 7)) * 16; lean = Math.sin(t * 7) * 0.03; }
  else if (P === 'lari') { bob = -Math.abs(Math.sin(t * 11)) * 27; lean = 0.09 + Math.sin(t * 11) * 0.035; }
  else if (P === 'lompat') {
    const ph = (t * 1.4) % 1;
    lift = Math.sin(ph * Math.PI) * 235;
    const squash = Math.max(0, 1 - Math.sin(ph * Math.PI) * 3.2); // mendarat/ancang-ancang
    squashY = 1 - squash * 0.14; squashX = 1 + squash * 0.07;
    bob = 0; lean = Math.sin(ph * Math.PI * 2) * 0.04;
  }
  else if (P === 'duduk') { bob = Math.sin(t * 2) * 3; squashY = 0.8; squashX = 1.04; }
  else if (P === 'jongkok') { bob = Math.sin(t * 2.4) * 4; squashY = 0.76; squashX = 1.09; lean = 0.03; }
  x.save();
  x.translate(28, 92 + bob - lift);
  x.scale((W - 56) / 734, (W - 56) / 734);
  x.lineCap = 'round'; x.lineJoin = 'round';
  // bayangan tanah (mengecil/memudar saat melompat, tidak ikut terangkat)
  x.beginPath();
  x.ellipse(370, 925 + lift - bob, 218 - lift * 0.45, 18 - lift * 0.05, 0, 0, Math.PI * 2);
  x.fillStyle = `rgba(0,0,0,${0.10 - lift * 0.00035})`; x.fill();
  // squash/lean berjangkar di kaki (y=975) supaya kaki tetap menapak
  x.translate(370, 975); x.rotate(lean); x.scale(squashX, squashY); x.translate(-370, -975);
  // badan utama (path persis dari kode dzeck, semua pose)
  const body = new Path2D('M 155 875 C 155 755, 150 610, 166 470 C 181 341, 201 225, 286 153 C 363 88, 494 70, 578 107 C 653 141, 676 204, 642 242 C 623 263, 592 274, 552 280 L 561 823 C 562 871, 533 894, 488 899 L 217 899 C 176 898, 155 891, 155 875 Z');
  x.fillStyle = '#ffffff'; x.fill(body);
  x.lineWidth = 18; x.strokeStyle = '#000000'; x.stroke(body);
  // tangan normal (permintaan dzeck): jari sederhana, bukan finger-guns
  const handNormal = (hx, hy) => {
    x.beginPath(); x.arc(hx, hy, 30, 0, Math.PI * 2);
    x.fillStyle = '#ffffff'; x.fill(); x.lineWidth = 14; x.strokeStyle = '#000'; x.stroke();
    [-17, 0, 17].forEach((dx) => { x.beginPath(); x.moveTo(hx + dx, hy - 24); x.lineTo(hx + dx * 1.15, hy - 50); x.lineWidth = 12; x.stroke(); });
    x.beginPath(); x.moveTo(hx - 27, hy + 5); x.quadraticCurveTo(hx - 52, hy - 6, hx - 47, hy - 30); x.lineWidth = 12; x.stroke();
  };
  const limb = (pts) => {
    x.beginPath(); x.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) x.lineTo(pts[i][0], pts[i][1]);
    x.lineWidth = 18; x.strokeStyle = '#000'; x.stroke();
  };
  const shoe = (cx, cy, dir = 1) => {
    x.beginPath();
    x.moveTo(cx - 34 * dir, cy - 16);
    x.quadraticCurveTo(cx + 62 * dir, cy - 14, cx + 66 * dir, cy + 4);
    x.quadraticCurveTo(cx + 66 * dir, cy + 18, cx + 40 * dir, cy + 18);
    x.lineTo(cx - 40 * dir, cy + 18);
    x.quadraticCurveTo(cx - 56 * dir, cy + 16, cx - 50 * dir, cy - 2);
    x.quadraticCurveTo(cx - 46 * dir, cy - 14, cx - 34 * dir, cy - 16);
    x.closePath();
    x.fillStyle = '#ffffff'; x.fill(); x.lineWidth = 15; x.strokeStyle = '#000'; x.stroke();
  };
  if (P === 'berdiri') {
    // kaki + sepatu + tangan persis versi lama
    const legL = new Path2D('M 278 892 L 273 938 M 273 938 C 244 940, 215 946, 207 959 C 204 966, 214 973, 232 973 L 310 973 C 325 973, 333 965, 328 954 C 321 942, 299 938, 273 938 Z');
    const legR = new Path2D('M 465 892 L 468 938 M 468 938 C 440 941, 418 949, 418 961 C 419 970, 431 974, 449 974 L 528 974 C 544 974, 551 967, 545 956 C 537 944, 509 938, 468 938 Z');
    x.lineWidth = 18; x.stroke(legL); x.stroke(legR);
    const wave = Math.sin(t * 6) * 12;
    x.beginPath(); x.moveTo(168, 540); x.quadraticCurveTo(112, 680, 128, 800);
    x.lineWidth = 18; x.strokeStyle = '#000'; x.stroke();
    handNormal(130, 826);
    x.beginPath(); x.moveTo(556, 560); x.quadraticCurveTo(650, 520, 668, 420 + wave);
    x.lineWidth = 18; x.stroke();
    handNormal(672, 392 + wave);
  } else if (P === 'jalan' || P === 'lari') {
    const run = P === 'lari';
    const ph = Math.sin(t * (run ? 11 : 7)), ph2 = Math.cos(t * (run ? 11 : 7));
    const stride = run ? 128 : 96, liftF = run ? 108 : 78;
    const fL = [275 + ph * stride, 958 - Math.max(0, ph2) * liftF];
    const fR = [468 - ph * stride, 958 - Math.max(0, -ph2) * liftF];
    limb([[278, 878], [(278 + fL[0]) / 2 + 26, (878 + fL[1]) / 2], fL]); shoe(fL[0], fL[1], 1);
    limb([[465, 878], [(465 + fR[0]) / 2 + 26, (878 + fR[1]) / 2], fR]); shoe(fR[0], fR[1], 1);
    // lengan berayun berlawanan arah kaki
    const swing = run ? 62 : 40;
    limb([[168, 545], [118 - ph * swing * 0.5, 680], [132 - ph * swing, (run ? 765 : 805) + ph * 38]]);
    handNormal(132 - ph * swing, (run ? 782 : 822) + ph * 38);
    limb([[556, 560], [622 + ph * swing * 0.5, 675], [612 + ph * swing, (run ? 750 : 795) - ph * 38]]);
    handNormal(612 + ph * swing, (run ? 767 : 812) - ph * 38);
  } else if (P === 'lompat') {
    // kaki menekuk ke bawah/belakang, lengan ke atas
    limb([[278, 878], [178, 838], [248, 892]]); shoe(254, 902, 1);
    limb([[465, 878], [586, 832], [505, 908]]); shoe(511, 918, 1);
    limb([[168, 545], [88, 425], [96, 288]]); handNormal(98, 262);
    limb([[556, 560], [660, 422], [680, 272]]); handNormal(682, 246);
  } else if (P === 'duduk') {
    // kaki menjulur ke depan menyamping, lengan rileks di samping
    limb([[250, 885], [205, 928], [152, 950]]); shoe(140, 955, -1);
    limb([[495, 885], [548, 928], [602, 950]]); shoe(614, 955, 1);
    limb([[168, 545], [112, 705], [120, 862]]); handNormal(122, 888);
    limb([[556, 560], [632, 705], [638, 862]]); handNormal(640, 888);
  } else if (P === 'jongkok') {
    // kaki menekuk melebar, lengan ke depan bawah seperti membidik kelereng
    limb([[262, 878], [148, 852], [182, 952]]); shoe(178, 958, -1);
    limb([[482, 878], [612, 852], [578, 952]]); shoe(582, 958, 1);
    limb([[168, 545], [208, 765], [318, 862]]); handNormal(334, 876);
    limb([[556, 560], [556, 765], [492, 862]]); handNormal(478, 876);
  }

  // wajah: posisi persis kode dzeck — mata (319,207) & (514,207),
  // senyum M 281 264 C 351 291, 464 294, 567 269
  const fx = 416, fy = 207;
  const eye = (ex, ey, kind) => {
    x.strokeStyle = '#000'; x.fillStyle = '#000'; x.lineWidth = 13;
    if (kind === 'dot') { x.beginPath(); x.arc(ex, ey, 13, 0, Math.PI * 2); x.fill(); }
    else if (kind === 'happy') { x.beginPath(); x.arc(ex, ey + 10, 28, Math.PI * 1.12, Math.PI * 1.88); x.stroke(); }
    else if (kind === 'closed') { x.beginPath(); x.arc(ex, ey - 8, 28, Math.PI * 0.15, Math.PI * 0.85); x.stroke(); }
    else if (kind === 'wide') { x.beginPath(); x.arc(ex, ey, 29, 0, Math.PI * 2); x.fillStyle = '#fff'; x.fill(); x.stroke(); x.beginPath(); x.arc(ex, ey, 12, 0, Math.PI * 2); x.fillStyle = '#000'; x.fill(); }
    else if (kind === 'heart') { x.fillStyle = '#ef4444'; x.beginPath(); x.moveTo(ex, ey + 25); x.bezierCurveTo(ex - 40, ey - 6, ex - 21, ey - 36, ex, ey - 13); x.bezierCurveTo(ex + 21, ey - 36, ex + 40, ey - 6, ex, ey + 25); x.fill(); }
    else if (kind === 'half') { x.beginPath(); x.arc(ex, ey, 25, Math.PI * 0.1, Math.PI * 0.9); x.stroke(); x.beginPath(); x.moveTo(ex - 27, ey - 15); x.lineTo(ex + 27, ey - 15); x.stroke(); }
  };
  const brow = (bx, by, ang) => { x.beginPath(); x.moveTo(bx - 33, by + Math.sin(ang) * 19); x.lineTo(bx + 33, by - Math.sin(ang) * 19); x.lineWidth = 13; x.strokeStyle = '#000'; x.stroke(); };
  const mouth = (kind) => {
    x.strokeStyle = '#000'; x.fillStyle = '#000'; x.lineWidth = 18;
    const mx = 424, my = 282;
    if (kind === 'smile') { x.stroke(new Path2D('M 281 264 C 351 291, 464 294, 567 269')); }
    else if (kind === 'bigsmile') { x.beginPath(); x.moveTo(278, 258); x.quadraticCurveTo(424, 330, 570, 262); x.stroke(); }
    else if (kind === 'laugh') { x.beginPath(); x.arc(mx, my - 14, 62, 0, Math.PI); x.closePath(); x.fillStyle = '#7c2d12'; x.fill(); x.lineWidth = 14; x.stroke(); x.beginPath(); x.ellipse(mx, my + 28, 36, 19, 0, 0, Math.PI); x.fillStyle = '#f78da7'; x.fill(); x.fillStyle = '#fff'; x.fillRect(mx - 50, my - 14, 100, 19); }
    else if (kind === 'sad') { x.beginPath(); x.arc(mx, my + 58, 56, Math.PI * 1.18, Math.PI * 1.82); x.lineWidth = 15; x.stroke(); }
    else if (kind === 'wail') { x.beginPath(); x.ellipse(mx, my + 16, 44, 56, 0, 0, Math.PI * 2); x.fillStyle = '#7c2d12'; x.fill(); x.lineWidth = 14; x.stroke(); }
    else if (kind === 'o') { x.beginPath(); x.arc(mx, my + 4, 29, 0, Math.PI * 2); x.fillStyle = '#7c2d12'; x.fill(); x.lineWidth = 14; x.stroke(); }
    else if (kind === 'grit') { x.lineWidth = 13; x.strokeRect(mx - 54, my - 22, 108, 46); x.beginPath(); for (let i = -2; i <= 2; i++) { x.moveTo(mx + i * 23, my - 22); x.lineTo(mx + i * 23, my + 24); } x.moveTo(mx - 54, my + 1); x.lineTo(mx + 54, my + 1); x.lineWidth = 7; x.stroke(); }
    else if (kind === 'smirk') { x.beginPath(); x.moveTo(330, 272); x.quadraticCurveTo(470, 300, 562, 258); x.stroke(); }
    else if (kind === 'tongue') { x.beginPath(); x.moveTo(300, 264); x.quadraticCurveTo(424, 302, 548, 266); x.stroke(); x.beginPath(); x.ellipse(mx + 20, my + 38, 25, 35, 0.2, 0, Math.PI * 2); x.fillStyle = '#f78da7'; x.fill(); x.lineWidth = 10; x.stroke(); }
    else if (kind === 'yawn') { x.beginPath(); x.ellipse(mx, my + 12, 39, 51, 0, 0, Math.PI * 2); x.fillStyle = '#7c2d12'; x.fill(); x.lineWidth = 14; x.stroke(); }
    else if (kind === 'wavy') { x.beginPath(); for (let i = 0; i <= 24; i++) { const px = mx - 56 + i * 4.7, py = my + Math.sin(i * 1.4) * 9; i === 0 ? x.moveTo(px, py) : x.lineTo(px, py); } x.lineWidth = 14; x.stroke(); }
  };
  const blush = () => { x.fillStyle = 'rgba(244,114,182,.9)'; [268, 564].forEach((bx) => { x.beginPath(); x.ellipse(bx, 252, 35, 19, 0, 0, Math.PI * 2); x.fill(); }); };
  const tear = (tx, ty, s = 1) => { x.fillStyle = '#38bdf8'; x.beginPath(); x.moveTo(tx, ty - 33 * s); x.bezierCurveTo(tx + 25 * s, ty + 8 * s, tx + 19 * s, ty + 33 * s, tx, ty + 35 * s); x.bezierCurveTo(tx - 19 * s, ty + 33 * s, tx - 25 * s, ty + 8 * s, tx, ty - 33 * s); x.fill(); };
  const vein = (vx, vy) => { x.strokeStyle = '#ef4444'; x.lineWidth = 11; x.beginPath(); x.moveTo(vx, vy - 29); x.lineTo(vx, vy + 29); x.moveTo(vx - 25, vy - 14); x.lineTo(vx + 25, vy + 14); x.moveTo(vx + 25, vy - 14); x.lineTo(vx - 25, vy + 14); x.stroke(); };
  const L = 319, R = 514;
  const E = {
    ceria: () => { eye(L, fy, 'dot'); eye(R, fy, 'dot'); mouth('smile'); },
    tertawa: () => { eye(L, fy, 'closed'); eye(R, fy, 'closed'); mouth('laugh'); },
    sedih: () => { brow(L, fy - 46, -0.55); brow(R, fy - 46, 0.55); eye(L, fy + 8, 'dot'); eye(R, fy + 8, 'dot'); mouth('sad'); },
    menangis: () => { eye(L, fy, 'closed'); eye(R, fy, 'closed'); mouth('wail'); tear(L - 42, fy + 58, 1.1); tear(R + 42, fy + 58, 1.1); },
    marah: () => { brow(L, fy - 40, 0.7); brow(R, fy - 40, -0.7); eye(L, fy + 10, 'dot'); eye(R, fy + 10, 'dot'); mouth('grit'); vein(612, fy - 62); },
    kaget: () => { brow(L, fy - 58, 0.15); brow(R, fy - 58, -0.15); eye(L, fy, 'wide'); eye(R, fy, 'wide'); mouth('o'); },
    takut: () => { brow(L, fy - 50, -0.6); brow(R, fy - 50, 0.6); eye(L, fy, 'wide'); eye(R, fy, 'wide'); mouth('wavy'); tear(606, fy - 44, 0.72); },
    jijik: () => { eye(L, fy, 'half'); eye(R, fy, 'half'); mouth('tongue'); },
    bingung: () => { brow(L, fy - 54, 0.1); brow(R, fy - 32, -0.35); eye(L, fy, 'dot'); eye(R, fy, 'half'); mouth('wavy'); x.fillStyle = '#000'; x.font = '900 88px Arial'; x.fillText('?', 596, fy - 48); },
    cinta: () => { eye(L, fy, 'heart'); eye(R, fy, 'heart'); mouth('bigsmile'); blush(); },
    sombong: () => { eye(L, fy, 'half'); eye(R, fy, 'half'); brow(L, fy - 42, 0.35); brow(R, fy - 42, -0.35); mouth('smirk'); },
    ngantuk: () => { eye(L, fy, 'closed'); eye(R, fy, 'closed'); mouth('yawn'); x.fillStyle = '#64748b'; x.font = '900 60px Arial'; x.fillText('z', 600, fy - 56); x.font = '900 84px Arial'; x.fillText('Z', 640, fy - 112); },
  };
  (E[expr] || E.ceria)();
  x.restore();
}

