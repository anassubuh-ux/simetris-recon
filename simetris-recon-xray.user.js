// ==UserScript==
// @name         SIMETRIS Recon X-ray (PNG) + Recon Lab + SS Kesan
// @namespace    recon-xray-sardjito
// @version      4.14.4
// @author       NAS
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAABgFBMVEXl3x3c2VugnzClsZkQrVLR1ZKyyCPo7yIArDkAnVlqpClfq1B/6RViyjiDkl7/qgDV5BPi6Aw8YTQAT58stEY//38/wkJxaV+qqgCqqlWZzDOL0EXKv47I3MEAAAD+9AAFpU///gBvxS7u6geu2RpMuznS5Q8AnVaGzSeX0iMtskP89QT88wHM2xP78QM8tj4GqFb78wcA/wAkrkVcwDT78wT89AJ3llGLqGwEplEEp1Fqh0qi1SD47QoJpFECqFEDs1UCpFCvujHl3AgAf39TdTZ8mmOVpC7HxBXS1ivP1Uv47QaGmlClum27xVQCplBRd0lshimIiHGasnG2uRKjtVD/vwDl3Czu6hH77wPz7QXn5Czo6E/09fheg0xkek1zenV10DGcmJaRqE6asU2rw5CvxKXDuSvNxy/57gXp6fAAaJYA/386XDA/vz9NbU1vdjJ2hmN6kz2Hh4OCmDKZtomjqRKmp5K1xnW+4RbBvq/MzCrFzkjLw7va2gDH03N+2XxTAAAAgHRSTlMI////Ef///wSW6P8E7f8DYZL/ENQE//8DAwUL//8A/v4C/v39/v7+/v7+TdL/kv8PMQH+/myu//9Os//8LyvM/nD//wL///////9N////kP///////wT/FLLK/////////v////////9m/w8C/wT///////////////8K//8H/5UywjkAAAZASURBVHhepVfln+Q2DJ3d4zJzLUVmTzKww3CLtwzH3GO+MnP7r/dnZyBDW9KnmSR+1pNk6TnHZluJtXBppXTys0O+YblDXp45udBexqOMlRZmf3UIwAJjpbPLuNJaZP73DJsNsMAW24iIy8t4tjQbYSbAmYVFxJUWYqu91G6XFmb5MBOgxFrLWCohMvZ2qVT6TxRWlnAJsTV7sbdDghgxdrTlo7DU+uLfexBFqdOGPn2zvXw0+rX3f8JmeOA/z+VO52OA66+91f6QsfBoik0FiCKWr8cwtDgunJ6BMAkQRVH0fsEvVsJQVRIJ5f8Vwpt/RCFiBQBBiKi1D6JGlJZDgf3xTyhE5RzLg62EtcKhNSSwghoJ8uzX8t95EEURj2vCaSTTlcitltIoUlVZ0fhyLY4nSIzGwL+O4R5qMiSomLqPWDVdawjRnYjZIME9GwGIGMuVldPOUiKdRieJDEnnCZBKELFbzo0lNAvgkwcK0Rjlt7MKBAchQHEhPSdrES3U8yMJzQCE4CtEqchpJxQn5QyXZJwyXEmNgozUNiR0GMshwBWWB+AVbSyhtkpI4cgKEMISOQtKoZaGnBYAWR+GAFF0A0DqqndU/CxICN4vRdW10gru0PmXHOoZFwYAUVQGsFomFlFxKcWgkD0OF7LIuURjCCVAeZjNIQC7DhylNIjKSCsg4ZBsPrzJ+XeNE9scuJGGOy0kagGvD9f1AXJsF4C0sZ4/SQWrzf358+u3Lz76c3vjxUaTA7fS70CmUgHYHZAYeOAjiEWSKLkzCi51Gs1m5/b6+qOdvXMbFzd2ADhXQmhjZRrHsUKqA4DRhktUwhiArfPrG81mo9NsNBvnO83m9xyAS6kcGkIXDmdqfQ/qwMGhMUhKWuCQvNE5+O6Vg7nfHvzU6Kyfa2z7mHZfVIkmIVEB1McA8gBKkyWtrA3HP1l9ePn4wd7GzdWHB3s7aUo4kXLOSjRDDn0PyhysdqbiOBn/7dp659yDxv5qcnBze/Pp6uVPAoItAnkOEnj/YPcBTnOo+sNHoiIAOBz//M7n32yvPoHVRztr35z7cj8AKLLCH08EGAcoA/jTi+K4TBlsnm9wgPm1i58Av7z9wP/xYSQVABScHotBDXh4kwiTVvAaXwOYf/erZqhEuJo+NRZc2Adqk1lIoY0cHAEOT+7P72WaM4BBJVOAG2MAcc8DJZLMCv786Z2bWQShoAfAZwAMtg929fnVzccnRp+loZoAKPQ9SCn37OqtOb53bIREPwbjFK4N3mRt7tYcJF/+ln3UC9VEFthuSi5UUd/4sefHLiWb/hwMLE3jIAmDQopY3voWLjPLYevuhbtP4IUjWVDr178zbIv9SrzCairMgOxuaxfuX5jf+moEwPup7w2b2qAflAGCczZL4aNbR7YufZ2NYspAwLOJwVKrx1XvQiUL8OOtX+CHI72z6EsZ/MhF5HGh39mzcyE9JwZUP5L8lbtf/3B7v8/Kz5gwre8N+lFGI0XRtbRGUBGGlsxh6/6RHzuP05MMkMgqD5lCyE/tyjlIXSgqkmkknv7y++8bH/cAhDRBM6Am2GVXJmIQsVycloLvatJPla0L3357p/P44o7nYMmodAPk2dGUmUy+L4YPdJUTFS3wS53Nyz/N/Tm3v6Y4VblNBYsAyAimLEAeAgmqapkISSptjmF3SUaRdhQIwPVpo82P/YJv7a5rKxotByNdUQBZkk6S+NkhGkval2pmso2kMSCQ9loEtbN+LneBgkzzAgGxaNHxEQJjUvdVVvMInqhEjVUrhJ9GgpzGkGJd5BCPKsZRjZRjz9I4oLKeb8DyOokoCeGBsf0nxLaf0eDViDQiMSSlc8UikfJSCX3Dz4zV0dHWs6ASAEQlQJDoKqFI2a4nQL4c4nHFOyF1/3hWK8QAItSUl2my6mWm890+rtdr40Jxqti+VguipFoMM2DZSeMrojApU6deOIKivhbUNhReUOrGa0G3x7teY06q7ely/wpjUb6Wj06det1LiXKtkM+NS9TpQRwG0//6FBcXX1586Yvw9NUpUv2wO1MURR+8tIJL2GKl96beFKamcdTC3XPpLDszffMRiTPdjrIVbP8PgIXPFtvLK4c6cNi9kbGFM6XW0mE3b8bYXyq+PfHnVZydAAAAAElFTkSuQmCC
// @description  Tombol "Buat Recon" di HLR SIMETRIS > Hasil Radiologi: gabungkan gambar resolusi penuh + identitas pasien jadi satu PNG recon format standar
// @match        https://hlr.simetris.net/*
// @match        http://hlr.simetris.net/*
// @grant        none
// @inject-into  page
// @noframes
// @run-at       document-idle
// ==/UserScript==

// created by NAS

(function () {
  'use strict';
  if (window.__reconNAS) return;   // sudah berjalan (mis. Tampermonkey + bookmark)
  window.__reconNAS = true;

  // ================= Sidebar (dipakai ketiga halaman) =================
  // Menempel di kanan setinggi layar. Di layar lebar halaman SIMETRIS digeser agar tidak tertutup;
  // di layar sempit (HP) sidebar menutupi halaman. Status buka/tutup diingat di browser ini.
  function dock(host, root, onOpen, onFit) {
    const btn = root.querySelector('#btn'), panel = root.querySelector('#panel');
    const push = document.createElement('style'); document.head.appendChild(push);
    const isOpen = () => panel.classList.contains('open');
    // logo: di kepala sidebar dan di tab pembuka
    const LOGO = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIsAAACwCAMAAAAIem2jAAABgFBMVEXc3daVmmSQmx9kb1bW4KFdXyPb4GHq5yNom1ydn5Ls3xYbol/67gtvkCy1yyHx8WAZLxcAfyf/twC70qH17Am0xVMA83nEthPCurAqTR0VfWuDfGQAcfUVoTKutxim3yT/AAD/fwDEvsb///89Yk4Xp1gA//9SrGBEOR9dXV1jqBKDfik7N0A1tEREPkRdvzx7n4B//3+qqlW32SK/3h4AAAD+8gACpE/x7Ab+/gHS5BFNuzpuxTCy2hsAnVcwskKHzCiX0iMkrkdniUtTdjf8/fz88gXM2xSJqGxylVJGaTICsVSuxo/88gf98gb88wsDplGYtXSi1SA2WCz88wkDqFU8tj5cwDX78xAFplNVdka4tqwFplIA/wBrZloIpVXH2a8MpFc8YzKlu4rU1i/t6C/k2goHpVOLp1LX5M75+i6yxnAAf38Avz8uSSZcgUZuiDB6l2uWpiy0yqisty3NyAz46xFoXFGat4qzqxCqpyuquEylvHPo50uzthXN1k8qoVZrAAAAgHRSTlP/////////8f//DBJd//sE/wMD/53/Av///xL/AwYEBwEC/wH/TwEN/wQF///Y/5D/AgN1hQD+/v4D/v7+/v7+/v7+////0P7//////5GuTs///v9wCP7/L5L//7AB/1D/MP//////cf//Df8CBP//////////Kf///////////wVDDX4AABs3SURBVHhexVwHVxtJtlZAIMyAsRl7ctidzfvye32rujqrG9QSIkgiCjDRgMFkmHH2X99zq6qjBAhp39nvzBnbIHV/dXNV3aqM0gf+pCwSQtYPtkf6eEiETD9P2dhYnCeI+fVNZaOfJ3H0xUU5UQ6mOZlpsq0875dMf1yU1yNCMIRsKk/+xVwWlW1BZfpAOfkXc1EWF9cllycnJycnT/qxmr509Pzk9Yayyi1melVKZbF3Nn1w4W8dkZ5EyCpic1FRFnvVVc9cNl4ryvbBemC6hEwjCFkdURZ7ZNMrl9eKsrlOhEMnMD2/qeBve0CPXDaUEWGzGFpSZKbXt3sg0nOs23iyOC85rK8KNW0eyJ+srxKyPtKLCfcml+fKOqcyvzmiSEcaEZKaJqubB2T9r72khJ64PJcRbn5EUb49EU69/URRRrY3D1bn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';
    const mkLogo = (h, css) => { const i = document.createElement('img'); i.src = LOGO; i.alt = 'Logo Orthopaedi & Traumatologi UGM'; i.style.cssText = `height:${h}px;width:auto;display:block;${css}`; return i; };
    const head = root.querySelector('header'), title = head.querySelector('b');
    const brand = document.createElement('div'); brand.style.cssText = 'display:flex;align-items:center;gap:10px;min-width:0';
    const chip = document.createElement('span'); chip.style.cssText = 'background:#fff;border-radius:8px;padding:3px 5px;flex:none'; chip.append(mkLogo(44, ''));
    const words = document.createElement('div'), sub = document.createElement('div');
    title.style.cssText = 'display:block;font-size:15px;line-height:1.25'; sub.textContent = 'Orthopaedi & Traumatologi UGM'; sub.style.cssText = 'color:#dcefdc;font-size:11.5px;line-height:1.3';
    words.append(title, sub); brand.append(chip, words); head.prepend(brand); head.style.padding = '8px 14px 8px 10px';
    const foot = document.createElement('div'); foot.textContent = 'created by NAS'; foot.style.cssText = 'text-align:right;font-size:11px;font-style:italic;color:#777;margin-top:2px'; root.querySelector('footer').append(foot);
    btn.style.cssText = 'display:inline-flex;align-items:center;gap:8px;padding:8px 6px 14px'; 
    const tab = document.createElement('span'); tab.style.cssText = 'background:#fff;border-radius:6px;padding:3px;writing-mode:horizontal-tb'; tab.append(mkLogo(32, '')); btn.prepend(tab);
    let last = '';
    function fit() {
      let z = 1;
      const coarse = window.matchMedia && matchMedia('(pointer:coarse)').matches;
      if (coarse && document.documentElement.clientWidth > screen.width * 1.2) z = document.documentElement.clientWidth / screen.width;
      host.style.zoom = z;
      const W = innerWidth / z, wide = W >= 900;
      const w = wide ? Math.round(Math.min(480, Math.max(380, W * 0.32))) : Math.min(480, W);
      panel.style.width = (host.dataset.wide ? Math.min(1240, W) : w) + 'px';   // hanya bila tombol "Tabel lengkap" ditekan
      const css = isOpen() && wide ? `
        body{margin-right:${w}px!important}
        .navbar-fixed-top,.navbar-fixed-bottom{right:${w}px!important}
        body .container{width:auto!important;max-width:100%!important}
        #toast-container{right:${w + 12}px!important}` : '';
      if (css !== last) {
        last = css; push.textContent = css;
        setTimeout(() => window.dispatchEvent(new Event('resize')), 0);   // tabel SIMETRIS menyesuaikan lebar baru
      }
      if (onFit) onFit(innerHeight / z);
    }
    function set(open) {
      panel.classList.toggle('open', open); btn.style.display = open ? 'none' : 'inline-flex';
      try { localStorage.setItem('reconSidebar', open ? '1' : '0'); } catch (e) { }
      fit(); if (open) onOpen();
    }
    btn.onclick = () => set(true);
    root.querySelector('#x').onclick = () => set(false);
    window.addEventListener('resize', fit);
    fit();
    let saved = null; try { saved = localStorage.getItem('reconSidebar'); } catch (e) { }
    if (saved === '1' && innerWidth >= 900) setTimeout(() => set(true), 0);
    return fit;
  }

  // Halaman Ekspertise Radiologi & PA -> SS Kesan
  if (document.getElementById('formCariExpertisRad') || /^\/lab\/expertise/.test(location.pathname)) { initExpertise(); return; }

  // Halaman Hasil Laboratorium bisa di /lab, /lab/lab, atau / : kenali dari formulir pencariannya
  const isLabPage = !!document.getElementById('formCariDataHasilLis') ||
    (/^\/lab(\/lab)?\/?$/.test(location.pathname) && !document.getElementById('formCariDataHasilRadiologi'));
  if (isLabPage) { initLab(); return; }

  const HOSPITAL = 'RSUP Dr. SARDJITO';
  const BOX_LONG = 1400;          // sisi panjang area gambar per panel (px) pada PNG akhir
  const FONT = 'Arial, Helvetica, sans-serif';
  const isPacs = location.pathname.indexOf('/pacs') === 0 || !!document.getElementById('formCariDataHasilRadiologi');

  let data = null;   // respon load_data_hasil_radiologi terakhir
  let items = [];    // [{url, thumb, date, time, desc, series, idx, total, on, img}]
  let ct = null;     // mode CT/MRI (lembar film), null = mode X-ray
  let layoutMode = 'auto';
  let ratioMode = 'auto';
  const RATIOS = { '1:1': 1, '4:5': 0.8, '3:4': 0.75, '2:3': 2 / 3, '9:16': 9 / 16, '5:4': 1.25, '4:3': 4 / 3, '3:2': 1.5, '16:9': 16 / 9 };
  const ZMIN = 0.3, ZMAX = 8, ZSTEP = 1.25;
  let lastGeom = null;

  // ================= 1. Tangkap study yang dibuka =================
  function hook() {
    const $ = window.jQuery;
    if (!$) return setTimeout(hook, 300);
    $(document).ajaxSuccess(function (_e, xhr, settings) {
      if (!settings.url || settings.url.indexOf('load_data_hasil_radiologi') === -1) return;
      let res = xhr.responseJSON;
      if (!res) { try { res = JSON.parse(xhr.responseText); } catch (e) { return; } }
      if (res && res.data && res.data.study) setData(res.data);
    });
  }

  function setData(d) {
    data = d;
    items = [];
    ct = isVolumeStudy(d) ? ctInit(d) : null;
    if (ct) { if ($('#panel').classList.contains('open')) renderUI(); return; }   // CT: gambar dimuat saat sidebar dibuka
    (d.study || []).forEach(st => (st.series || []).forEach(se => (se.img || []).forEach((im, k) => {
      const url = im.image_url.replace(/&rows=\d+/, '');
      items.push({
        url, thumb: url + '&rows=150',
        date: st.study_date || '', time: st.study_time || '',
        desc: st.study_desc || '', series: se.series_desc || '',
        idx: k + 1, total: se.img.length,
        on: true, img: null, z: 1, cx: null, cy: null, rot: 0, deg: 0   // rot = putaran 90°, deg = kemiringan halus
      });
    })));
    renderUI();
    loadImages();
  }

  function loadImages() {
    const cur = items;
    cur.forEach(it => {
      fetch(it.url, { credentials: 'include' })
        .then(r => { if (!r.ok) throw new Error(r.status); return r.blob(); })
        .then(b => new Promise((ok, no) => { const im = new Image(); im.onload = () => ok(im); im.onerror = no; im.src = URL.createObjectURL(b); }))
        .then(im => { if (items === cur) { it.img = im; drawPreview(); } })
        .catch(() => { it.error = true; setStatus('Ada gambar yang gagal dimuat.'); });
    });
  }

  // ================= 2. Tata letak & gambar komposit =================
  function chosen() { return items.filter(it => it.on && it.img); }

  // foto setelah putaran 90° (hanya diputar, tidak pernah dicerminkan)
  function picOf(it) {
    if (it.pic && it.pic.rot === it.rot && it.pic.img === it.img) return it.pic;
    const im = it.img, w = im.naturalWidth, h = im.naturalHeight, side = it.rot % 180 !== 0;
    const P = { img: im, rot: it.rot, el: im, w: side ? h : w, h: side ? w : h };
    if (it.rot) {
      const c = document.createElement('canvas'); c.width = P.w; c.height = P.h; const x = c.getContext('2d');
      x.translate(P.w / 2, P.h / 2); x.rotate(it.rot * Math.PI / 180); x.drawImage(im, -w / 2, -h / 2); P.el = c;
    }
    return (it.pic = P);
  }
  function turn90(it, dir) {   // dir 1 = searah jarum jam; titik tengah tampilan dipertahankan
    if (!it.img) return;
    const { w, h } = picOf(it), { cx, cy } = it;
    if (cx != null) { it.cx = dir > 0 ? h - cy : cy; it.cy = dir > 0 ? cx : w - cx; }
    it.rot = (it.rot + dir * 90 + 360) % 360;
  }
  // geseran di layar -> geseran di foto (memperhitungkan kemiringan)
  function unrot(it, x, y) { const a = -it.deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return [x * c - y * s, x * s + y * c]; }

  function geometry(list, mode) {
    const n = list.length;
    const ratios = list.map(it => picOf(it).w / picOf(it).h);
    const avg = Math.exp(ratios.reduce((a, b) => a + Math.log(b), 0) / n); // rata-rata geometrik: potongan seimbang
    const r = RATIOS[ratioMode] || avg;   // rasio panel (lebar : tinggi)
    if (mode === 'auto') mode = n === 1 ? 'row' : (r > 1.15 ? 'col' : (n === 4 ? 'grid' : 'row'));
    let cols = mode === 'row' ? n : mode === 'col' ? 1 : Math.ceil(Math.sqrt(n));
    let rows = Math.ceil(n / cols);
    // ukuran area gambar (box) seragam untuk semua panel
    // semua panel satu rasio (pilihan rasio, atau rata-rata geometrik rasio foto)
    let bw, bh;
    if (r >= 1) { bw = BOX_LONG; bh = Math.round(BOX_LONG / r); }
    else { bh = BOX_LONG; bw = Math.round(BOX_LONG * r); }
    // ukuran huruf mengikuti contoh standar (~1.8% dari sisi pendek komposit)
    const gap = Math.max(6, Math.round(Math.min(bw, bh) * 0.008));
    const border = Math.max(2, Math.round(gap * 0.4));
    const estW = cols * (bw + 2 * border) + (cols + 1) * gap;
    const estH = rows * (bh + 2 * border) + (rows + 1) * gap;
    // ukuran huruf proporsional terhadap lebar panel (bukan seluruh gambar) agar panel sempit tidak padat
    const fs = Math.max(13, Math.round(Math.min(bw, bh * 1.2) * 0.026));
    const headerH = Math.round(fs * 6.1);   // nama besar + 3 baris
    const pw = bw + 2 * border, ph = headerH + bh + 2 * border;
    const W = cols * pw + (cols + 1) * gap, H = rows * ph + (rows + 1) * gap;
    const panels = list.map((it, i) => {
      const c = i % cols, r = Math.floor(i / cols);
      const x = gap + c * (pw + gap), y = gap + r * (ph + gap);
      return { it, x, y, w: pw, h: ph, bx: x + border, by: y + border + headerH, bw, bh };
    });
    return { W, H, fs, border, headerH, panels, mode };
  }

  // skala & titik tengah tampilan foto di panel (dibatasi agar tidak keluar foto)
  function viewOf(P) {
    const it = P.it, { w: iw, h: ih } = picOf(it);
    const s = Math.max(P.bw / iw, P.bh / ih) * it.z;
    const clamp = (c, half, len) => Math.min(Math.max(c, Math.min(half, len - half)), Math.max(half, len - half));   // foto lebih kecil dari panel: tetap utuh di dalam panel
    const hx = P.bw / 2 / s, hy = P.bh / 2 / s;
    it.cx = clamp(it.cx == null ? iw / 2 : it.cx, hx, iw);
    it.cy = clamp(it.cy == null ? ih / 2 : it.cy, hy, ih);
    return { s, cx: it.cx, cy: it.cy };
  }

  // zoom satu foto dengan titik (px,py) di komposit tetap di tempat
  function zoomItem(it, factor, P, px, py) {
    let nz = Math.min(ZMAX, Math.max(ZMIN, it.z * factor));
    if ((it.z - 1) * (nz - 1) < -1e-6) nz = 1;   // berhenti di 100% saat melewatinya
    if (P && nz < 1 && factor < 1) { px = P.bx + P.bw / 2; py = P.by + P.bh / 2; }   // mengecil ke tengah
    if (P && it.img) {
      const v = viewOf(P), [ox, oy] = unrot(it, px - (P.bx + P.bw / 2), py - (P.by + P.bh / 2));
      const ix = v.cx + ox / v.s, iy = v.cy + oy / v.s, ns = v.s / it.z * nz;
      it.cx = ix - ox / ns; it.cy = iy - oy / ns;
    }
    it.z = nz;
  }
  function resetItem(it) { it.z = 1; it.cx = it.cy = null; }
  function panelOf(it) { return lastGeom && lastGeom.panels.find(P => P.it === it); }

  // usia pada tanggal study: "39Y 4M"; < 1 th "8M"; < 1 bln "12D"
  function usia(dob, when) {
    const a = String(dob || '').match(/(\d{2})[-\/](\d{2})[-\/](\d{4})/), b = String(when || '').match(/(\d{2})[-\/](\d{2})[-\/](\d{4})/);
    if (!a || !b) return '';
    const d0 = new Date(+a[3], a[2] - 1, +a[1]), d1 = new Date(+b[3], b[2] - 1, +b[1]);
    if (d1 < d0) return '';
    let y = d1.getFullYear() - d0.getFullYear(), m = d1.getMonth() - d0.getMonth();
    if (d1.getDate() < d0.getDate()) m--;
    if (m < 0) { y--; m += 12; }
    if (y >= 1) return y + 'Y' + (m ? ' ' + m + 'M' : '');
    if (m >= 1) return m + 'M';
    return Math.round((d1 - d0) / 864e5) + 'D';
  }
  // tanggal ditulis dd-mm-yyyy (23/11/2026 -> 23-11-2026)
  function slash(d) { return String(d || '').trim().replace(/^(\d{2})[-\/](\d{2})[-\/](\d{4})/, '$1-$2-$3'); }
  // M/L -> Male, F/P -> Female
  function sexFull(g) {
    const v = String(g || '').trim().toUpperCase();
    if (/^(M|L|MALE|LAKI)/.test(v)) return 'Male';
    if (/^(F|P|W|FEMALE|PEREMPUAN|WANITA)/.test(v)) return 'Female';
    return String(g || '').trim();
  }
  // "FEMUR SINISTRA (AP + LAT)" -> "Femur Sinistra (AP + Lat)"; singkatan <= 3 huruf lain (AP, PA) tetap kapital
  function examName(t) {
    if (!/[A-Za-z0-9]/.test(t || '')) return '';   // SIMETRIS mengisi "*" bila nama pemeriksaan kosong
    return String(t).trim().replace(/\s+/g, ' ').split(/(\s+|[()+\/,-])/).map(w => /^LAT$/i.test(w) || (/^[A-Za-z]{4,}$/.test(w) && !/^MSCT$/i.test(w)) ? w[0].toUpperCase() + w.slice(1).toLowerCase() : w).join('');
  }
  // 12-06-2026 -> 12/06/2026
  function dmy(d) { const t = String(d || '').trim(); return /^\d{1,2}[-\/]\d{1,2}[-\/]\d{4}/.test(t) ? t.slice(0, 10).replace(/-/g, '/') : t || '-'; }
  // nama maks. 15 huruf & tidak menabrak nama RS: kata paling belakang disingkat jadi inisial lebih dulu
  function namaPendek(nama, muat) {
    const w = String(nama || '').trim().toUpperCase().split(/\s+/), ok = () => { const t = w.join(' '); return t.length <= 15 && muat(t); };
    for (let i = w.length - 1; i > 0 && !ok(); i--) if (w[i].replace(/\W/g, '').length > 1) w[i] = w[i][0] + '.';
    while (w.length > 1 && !ok()) w.pop();
    while (w[0].length > 1 && !ok()) w[0] = w[0].slice(0, -1);
    return w.join(' ');
  }
  // identitas di kepala gambar (dipakai X-ray & CT). Jarak dalam satuan ukuran huruf, diambil dari contoh pengguna.
  function drawHead(c, x, y, w, fs, p, st, extra) {
    const pad = fs * 0.62, inner = w - 2 * pad, L = x + pad, R = x + w - pad;
    let big = fs * 1.22; const set = (f, b) => { c.font = `${b ? 'bold ' : ''}${f}px ${FONT}`; };
    c.fillStyle = '#fff'; c.textBaseline = 'alphabetic';
    set(big, true); const hw = c.measureText(HOSPITAL).width; if (hw > inner * 0.5) { big *= inner * 0.5 / hw; set(big, true); }
    const room = inner - c.measureText(HOSPITAL).width - fs * 0.9;
    c.textAlign = 'left'; c.fillText(namaPendek(p.patient_name, t => c.measureText(t).width <= room), L, y + fs * 1.47);
    c.textAlign = 'right'; c.fillText(HOSPITAL, R, y + fs * 1.47);
    const left = [`${p.patient_rm || '-'}`, `${dmy(p.patient_birthdate)}`, `${[sexFull(p.patient_gender), usia(p.patient_birthdate, st.date)].filter(Boolean).join(' - ') || '-'}`];
    const right = [`${st.time || '-'}`, `${dmy(st.date)}`, examName(st.desc), extra || ''];
    for (let k = 0; k < 4; k++) {
      const yy = y + fs * (2.72 + 1.2 * k), a = left[k] || '', b = right[k]; set(fs);
      c.textAlign = 'left'; if (a) c.fillText(a, L, yy);
      const max = inner - (a ? c.measureText(a).width + fs * 0.8 : 0); let f = fs;
      while (f > fs * 0.55 && c.measureText(b).width > max) set(f -= 0.5);
      c.textAlign = 'right'; if (b) c.fillText(b, R, yy);
    }
  }

  function drawComposite(canvas, scale) {
    const list = chosen();
    if (!list.length) return null;
    const g = geometry(list, layoutMode);
    canvas.width = Math.round(g.W * scale); canvas.height = Math.round(g.H * scale);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, g.W, g.H);
    const p = (data && data.pasien) || {};
    g.panels.forEach(P => {
      const it = P.it;
      // bingkai putih
      ctx.strokeStyle = '#fff'; ctx.lineWidth = g.border;
      ctx.strokeRect(P.x + g.border / 2, P.y + g.border / 2, P.w - g.border, P.h - g.border);
      // foto mengisi panel (cover) + zoom/geser per gambar, dipotong di batas panel
      const v = viewOf(P);
      ctx.save(); ctx.beginPath(); ctx.rect(P.bx, P.by, P.bw, P.bh); ctx.clip();
      ctx.imageSmoothingQuality = 'high';
      const pic = picOf(it);
      ctx.translate(P.bx + P.bw / 2, P.by + P.bh / 2); if (it.deg) ctx.rotate(it.deg * Math.PI / 180);
      ctx.drawImage(pic.el, -v.cx * v.s, -v.cy * v.s, pic.w * v.s, pic.h * v.s);
      ctx.restore();
      // identitas
      drawHead(ctx, P.x + g.border, P.y + g.border, P.w - 2 * g.border, g.fs, p, it);
    });
    return g;
  }

  // ================= 3. UI (Shadow DOM, tidak terpengaruh CSS halaman) =================
  const host = document.createElement('div');
  host.style.cssText = 'position:fixed;right:0;bottom:0;z-index:2147483647;';
  document.body.appendChild(host);
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `
  <style>
    :host{all:initial}
    *{box-sizing:border-box;margin:0;letter-spacing:normal;word-spacing:normal;text-transform:none;text-align:left;font-style:normal;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;font-size:13px;line-height:1.4;color:#222}
    #btn{position:fixed;right:0;top:50%;transform:translateY(-50%);writing-mode:vertical-rl;background:#2e7d32;color:#fff;border:0;border-radius:10px 0 0 10px;padding:18px 9px;font-weight:600;font-size:14px;box-shadow:-2px 0 8px rgba(0,0,0,.25);cursor:pointer}
#btn.hide{display:none}
    #panel{position:fixed;right:0;top:0;bottom:0;width:420px;display:none;flex-direction:column;background:#fff;border-left:1px solid #cfd8cf;overflow:hidden}
    #panel.open{display:flex}
    header{background:#2e7d32;color:#fff;padding:10px 14px;display:flex;justify-content:space-between;align-items:center}
    header b{color:#fff;font-size:14px} header button{background:none;border:0;color:#fff;font-size:18px;cursor:pointer;line-height:1}
    header,footer{flex:none}
#body{flex:1;min-height:0;padding:12px 14px;overflow:auto}
    .pt{margin-bottom:10px} .pt b{font-size:14px} .muted{color:#666;font-size:12px}
    .row{display:grid;grid-template-columns:20px 56px 1fr 34px;gap:10px;align-items:center;padding:8px 0;border-top:1px solid #eee}
    .ord{display:flex;flex-direction:column;align-items:center;gap:2px}
    .ord button{width:30px;height:26px;border:1px solid #ccc;border-radius:6px;background:#fff;cursor:pointer;font-size:11px;text-align:center;padding:0}
    .ord button:disabled{opacity:.3;cursor:default}
    .ord .no{width:22px;height:22px;border-radius:50%;background:#2e7d32;color:#fff;font-weight:700;font-size:12px;display:flex;align-items:center;justify-content:center}
    .ord .no.off{background:#bbb}
    .row img{width:56px;height:56px;object-fit:contain;background:#000;border-radius:4px}
    .row .t{font-weight:600;font-size:12.5px} .row .s{color:#666;font-size:12px}
    .opts{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;margin:10px 0 6px}
    .opts label{display:flex;gap:6px;align-items:center}
    .zm{display:inline-flex;align-items:center;gap:4px;margin-top:5px}
    .zm button{min-width:30px;height:28px;padding:0 8px;border:1px solid #ccc;border-radius:6px;background:#fff;font-weight:700;cursor:pointer;text-align:center}
    .zm button:active{background:#e8f5e9}
    .zm .zv{min-width:44px;text-align:center;font-size:12px;color:#444}
    .rt{display:flex;align-items:center;gap:4px;margin-top:5px} .rt button{min-width:30px;height:28px;padding:0 6px;border:1px solid #ccc;border-radius:6px;background:#fff;font-size:16px;line-height:1;cursor:pointer;text-align:center} .rt input{flex:1;min-width:60px;width:90px} .rt .dg{min-width:40px;text-align:right;font-size:12px;color:#444}
    .hint{color:#666;font-size:12px;margin:6px 0 2px;text-align:center}
    select{padding:4px 6px;border:1px solid #ccc;border-radius:6px;background:#fff}
    #pv{touch-action:none;cursor:grab;max-width:100%;max-height:340px;width:auto;height:auto;background:#000;border-radius:6px;display:block;margin:0 auto}
    #acts{display:flex;gap:8px}
    #acts button{flex:1;text-align:center;padding:10px;border:0;border-radius:6px;font-weight:700;font-size:14px;cursor:pointer}
    #go{background:#2e7d32;color:#fff} #cp{background:#1565c0;color:#fff}
    footer{padding:10px 14px 12px;border-top:1px solid #eee}
    #st{margin-top:6px;color:#555;font-size:12px;min-height:16px}
  </style>
  <button id="btn">Buat Recon</button>
  <div id="panel"><header><b>Recon X-ray</b><button id="x" title="Tutup sidebar">✕</button></header><div id="body"></div><footer><div id="acts"><button id="go">Unduh PNG</button><button id="cp">Copy</button></div><div id="st"></div></footer></div>`;
  const $ = s => root.querySelector(s);
  const fit = dock(host, root, () => renderUI(), H => {
    const pv = $('#pv'); if (pv) pv.style.maxHeight = Math.round(Math.max(200, H * 0.5)) + 'px';
  });

  $('#go').onclick = download;
  $('#cp').onclick = copyPng;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  function setStatus(t) { const e = $('#st'); if (e) e.textContent = t; }

  function renderUI() {
    const body = $('#body');
    $('#acts').style.display = (isPacs && data) ? '' : 'none';
    if (!isPacs) { body.innerHTML = '<p>Buka menu <b>HASIL RADIOLOGI</b>, cari pasien, lalu klik baris kunjungannya.</p>'; return; }
    if (!data) { body.innerHTML = '<p>Cari pasien, lalu klik baris kunjungan di tabel <b>Data Kunjungan Radiologi</b>. Gambarnya akan muncul di sini.</p>'; return; }
    if (ct) { ctRender(); return; }
    const p = data.pasien || {};
    let h = `<div class="pt"><b>${esc(p.patient_name)}</b><div class="muted">${esc(p.patient_rm)} · ${esc(p.patient_birthdate)} · ${esc(p.patient_gender)}</div></div>`;
    let no = 0;
    items.forEach((it, i) => {
      const num = it.on ? ++no : '–';
      h += `<div class="row"><input type="checkbox" data-i="${i}" ${it.on ? 'checked' : ''}>
        <img src="${esc(it.thumb)}" alt="">
        <div><div class="t">${esc(it.desc)}</div><div class="s">${esc(it.series)} · gambar ${it.idx}/${it.total} · ${esc(it.date)} ${esc(it.time)}</div>
        <div class="zm" data-i="${i}"><button data-a="out" title="Perkecil">−</button><span class="zv"></span><button data-a="in" title="Perbesar">+</button><button data-a="reset" title="Kembalikan zoom, posisi, dan putaran">Reset</button></div>
        <div class="rt" data-i="${i}"><button data-r="-1" title="Putar 90° ke kiri">⟲</button><button data-r="1" title="Putar 90° ke kanan">⟳</button><input type="range" min="-45" max="45" step="0.5" value="${it.deg}" title="Miringkan sedikit"><span class="dg"></span></div>
        </div>
        <div class="ord" data-i="${i}"><button data-d="-1" title="Naikkan urutan" ${i === 0 ? 'disabled' : ''}>▲</button><span class="no ${it.on ? '' : 'off'}" title="Urutan di PNG">${num}</span><button data-d="1" title="Turunkan urutan" ${i === items.length - 1 ? 'disabled' : ''}>▼</button></div>
        </div>`;
    });
    h += `<div class="opts">
        <label>Susunan: <select id="lay">
          <option value="auto">Otomatis</option><option value="row">Berjajar (kiri–kanan)</option>
          <option value="col">Bertumpuk (atas–bawah)</option><option value="grid">Grid</option></select></label>
        <label>Rasio panel: <select id="rat">
          <option value="auto">Otomatis (ikut foto)</option>
          <option value="1:1">1:1 (persegi)</option>
          <option value="4:5">4:5 (tegak)</option><option value="3:4">3:4 (tegak)</option>
          <option value="2:3">2:3 (tegak)</option><option value="9:16">9:16 (tegak)</option>
          <option value="5:4">5:4 (melebar)</option><option value="4:3">4:3 (melebar)</option>
          <option value="3:2">3:2 (melebar)</option><option value="16:9">16:9 (melebar)</option></select></label>
      </div>
      <div class="opts"><span>Zoom semua:</span>
        <div class="zm" data-i="all" style="margin:0"><button data-a="out" title="Perkecil semua">−</button><button data-a="in" title="Perbesar semua">+</button><button data-a="fit" title="Tampilkan foto utuh tanpa terpotong">Utuh</button><button data-a="reset">Reset semua</button></div>
      </div>
      <canvas id="pv"></canvas>
      <div class="hint">Geser foto di pratinjau untuk mengatur posisi · scroll / cubit (2 jari) untuk zoom · ketuk 2× untuk reset zoom · R/L di foto ikut berputar</div>`;
    body.innerHTML = h;
    $('#lay').value = layoutMode;
    $('#lay').onchange = e => { layoutMode = e.target.value; drawPreview(); };
    $('#rat').value = ratioMode;
    $('#rat').onchange = e => { ratioMode = e.target.value; drawPreview(); };
    root.querySelectorAll('.zm button').forEach(b => b.onclick = () => {
      const key = b.parentNode.dataset.i, a = b.dataset.a;
      const targets = key === 'all' ? items : [items[+key]];
      targets.forEach(it => {
        if (a === 'reset') { resetItem(it); it.rot = it.deg = 0; }
        else if (a === 'fit') { const P = panelOf(it); if (P) { const { w, h } = picOf(it), a = Math.abs(it.deg) * Math.PI / 180, bw = w * Math.cos(a) + h * Math.sin(a), bh = w * Math.sin(a) + h * Math.cos(a); resetItem(it); it.z = Math.max(ZMIN, Math.min(P.bw / bw, P.bh / bh) / Math.max(P.bw / w, P.bh / h)); } }
        else { const P = panelOf(it); zoomItem(it, a === 'in' ? ZSTEP : 1 / ZSTEP, P, P ? P.bx + P.bw / 2 : 0, P ? P.by + P.bh / 2 : 0); }
      });
      drawPreview();
    });
    root.querySelectorAll('.rt').forEach(el => {
      const it = items[+el.dataset.i];
      el.querySelectorAll('button').forEach(b => b.onclick = () => { turn90(it, +b.dataset.r); drawPreview(); });
      el.querySelector('input').oninput = e => { it.deg = +e.target.value; drawPreview(); };
    });
    setupPreviewGestures($('#pv'));
    root.querySelectorAll('.row input').forEach(c => c.onchange = () => { items[+c.dataset.i].on = c.checked; renderUI(); });
    root.querySelectorAll('.ord button').forEach(b => b.onclick = () => {
      const i = +b.parentNode.dataset.i, j = i + (+b.dataset.d);
      if (j < 0 || j >= items.length) return;
      [items[i], items[j]] = [items[j], items[i]];
      const sc = $('#body').scrollTop; renderUI(); $('#body').scrollTop = sc;
    });
    fit();
    drawPreview();
  }

  function drawPreview() {
    const cv = $('#pv'); if (!cv) return;
    const pending = items.filter(it => it.on && !it.img && !it.error).length;
    const target = 480 * (window.devicePixelRatio || 1);
    const list = chosen();
    if (!list.length) { cv.width = 10; cv.height = 10; lastGeom = null; setStatus(pending ? 'Memuat gambar…' : 'Pilih minimal satu gambar.'); return; }
    const g0 = geometry(list, layoutMode);
    lastGeom = drawComposite(cv, target / g0.W);
    root.querySelectorAll('.zm[data-i]').forEach(el => {
      if (el.dataset.i === 'all') return;
      const zv = el.querySelector('.zv'); if (zv) zv.textContent = Math.round(items[+el.dataset.i].z * 100) + '%';
    });
    root.querySelectorAll('.rt').forEach(el => {
      const it = items[+el.dataset.i], t = (it.rot > 180 ? it.rot - 360 : it.rot) + it.deg;
      el.querySelector('.dg').textContent = String(t).replace('.', ',') + '°'; const r = el.querySelector('input'); if (+r.value !== it.deg) r.value = it.deg;
    });
    setStatus(pending ? `Memuat gambar… (${pending} lagi)` : `${list.length} gambar · ${lastGeom.W}×${lastGeom.H}px`);
  }

  // geser (drag), zoom (scroll / cubit 2 jari), reset (ketuk 2x) di pratinjau
  function setupPreviewGestures(cv) {
    const pts = new Map();
    let pinch = null, lastTap = 0;
    const toComp = e => { const rc = cv.getBoundingClientRect(); return { x: (e.clientX - rc.left) / rc.width * lastGeom.W, y: (e.clientY - rc.top) / rc.height * lastGeom.H }; };
    const hit = c => lastGeom && lastGeom.panels.find(P => c.x >= P.bx && c.x <= P.bx + P.bw && c.y >= P.by && c.y <= P.by + P.bh);
    cv.addEventListener('pointerdown', e => {
      if (!lastGeom) return;
      const c = toComp(e), P = hit(c); if (!P) return;
      cv.setPointerCapture(e.pointerId);
      pts.set(e.pointerId, { c, P });
      if (pts.size === 2) {
        const [a, b] = [...pts.values()];
        if (a.P === b.P) pinch = { P, d: Math.hypot(a.c.x - b.c.x, a.c.y - b.c.y) || 1 };
      }
      const now = Date.now();
      if (pts.size === 1 && now - lastTap < 300) { resetItem(P.it); drawPreview(); }
      lastTap = now;
      cv.style.cursor = 'grabbing';
    });
    cv.addEventListener('pointermove', e => {
      const st = pts.get(e.pointerId); if (!st || !lastGeom) return;
      const c = toComp(e);
      if (pinch && pts.size === 2) {
        st.c = c;
        const [a, b] = [...pts.values()];
        const d = Math.hypot(a.c.x - b.c.x, a.c.y - b.c.y) || 1;
        zoomItem(pinch.P.it, d / pinch.d, pinch.P, (a.c.x + b.c.x) / 2, (a.c.y + b.c.y) / 2);
        pinch.d = d;
      } else {
        const v = viewOf(st.P);
        const [dx, dy] = unrot(st.P.it, c.x - st.c.x, c.y - st.c.y);
        st.P.it.cx -= dx / v.s; st.P.it.cy -= dy / v.s;
        st.c = c;
      }
      drawPreview();
    });
    const end = e => { pts.delete(e.pointerId); if (pts.size < 2) pinch = null; if (!pts.size) cv.style.cursor = 'grab'; };
    cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
    cv.addEventListener('wheel', e => {
      if (!lastGeom) return;
      const c = toComp(e), P = hit(c); if (!P) return;
      e.preventDefault();
      zoomItem(P.it, e.deltaY < 0 ? 1.12 : 1 / 1.12, P, c.x, c.y);
      drawPreview();
    }, { passive: false });
  }

  function download() {
    if (ct) { const x = ctExport(); if (x) savePng(x.cv, x.fn); return; }
    const list = chosen();
    if (!list.length) return setStatus('Pilih minimal satu gambar.');
    if (items.some(it => it.on && !it.img && !it.error)) return setStatus('Tunggu, gambar masih dimuat…');
    const cv = document.createElement('canvas');
    drawComposite(cv, 1);
    const p = (data && data.pasien) || {};
    const name = (p.patient_name || '').trim().replace(/[^A-Za-z0-9]+/g, '_');
    const fn = `Recon_${p.patient_rm || ''}_${name}_${list[0].date}_${list[0].time.replace(/:/g, '')}.png`;
    savePng(cv, fn);
  }
  function savePng(cv, fn) {
    cv.toBlob(b => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(b); a.download = fn;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
      setStatus('Tersimpan: ' + fn);
    }, 'image/png');
  }

  function copyPng() {
    const x = ct ? ctExport() : null; if (ct && !x) return;
    const list = chosen();
    if (!ct && !list.length) return setStatus('Pilih minimal satu gambar.');
    if (items.some(it => it.on && !it.img && !it.error)) return setStatus('Tunggu, gambar masih dimuat…');
    if (!navigator.clipboard || !window.ClipboardItem) return setStatus('Browser ini tidak mendukung copy gambar. Pakai Unduh PNG.');
    const cv = ct ? x.cv : document.createElement('canvas');
    if (!ct) drawComposite(cv, 1);
    // ClipboardItem dibuat langsung saat klik (syarat Safari), isinya menyusul
    const blob = new Promise(res => cv.toBlob(res, 'image/png'));
    navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })])
      .then(() => setStatus('Tersalin ke clipboard. Tempel (Cmd+V / Ctrl+V) di PowerPoint, WhatsApp, dll.'))
      .catch(e => setStatus('Gagal copy: ' + e.message));
  }

  // =====================================================================
  //        MODE CT / MRI: lembar film (grid) dari satu seri
  //  Koronal & sagital disusun ulang dari potongan aksial (JPEG SIMETRIS).
  // =====================================================================
  function isVolumeStudy(d) {
    return (d.study || []).some(st => /^(CT|MR|PT)/i.test(st.study_modality || '') || (st.series || []).some(se => (se.img || []).length > 12));
  }

  function ctInit(d) {
    const series = [];
    (d.study || []).forEach(st => (st.series || []).forEach(se => {
      const urls = (se.img || []).slice().sort((a, b) => (+a.instance_no || 0) - (+b.instance_no || 0)).map(im => im.image_url.replace(/&rows=\d+/, ''));
      if (urls.length) series.push({ urls, name: String(se.series_desc || '').replace(/^\*$/, '') || 'Seri ' + (se.series_no || ''), desc: st.study_desc || '', date: st.study_date || '', time: st.study_time || '', mod: String(st.study_modality || '').toUpperCase() });
    }));
    const pick = f => series.findIndex(f);
    let i = pick(s => s.urls.length >= 20 && /bone|tulang|pelvis|spine|genu|femur|ankle|shoulder/i.test(s.name));
    if (i < 0) i = pick(s => s.urls.length >= 20);
    const mr = series.length > 0 && series[Math.max(0, i)].mod === 'MR';   // MRI: tampilkan gambar aslinya, tidak disusun ulang otomatis
    return {
      series, si: Math.max(0, i), plane: mr ? 'ori' : 'cor', cols: 4, flip: false,
// a, b = slice pertama & terakhir (indeks), s = jarak antar slice; null = belum diatur (r = rentang awal, 0..1)
      P: { ori: { r: [0, 1], z: 1.2, x: 0, y: 0, mark: false }, cor: { r: [0.38, 0.67], z: 1.3, x: 0, y: 0, mark: true }, sag: { r: [0.25, 0.75], z: 1.3, x: 0, y: 0, mark: true } },
      sl: {}, w: 0, h: 0, busy: 0, err: 0, tok: 0
    };
  }
  const CT_PLANE = { ori: 'Aksial', cor: 'Koronal', sag: 'Sagital' };
  function ctSer() { return ct.series[ct.si]; }
  function ctMpr() { return ct.plane !== 'ori'; }
  // bidang asli seri dari namanya: 'ori' (aksial), 'cor', 'sag', atau '' bila tidak diketahui
  function ctPlaneOf(x) {
    const n = x.name, w = n.split(/[^A-Za-z]+/);
    if (/sag/i.test(n)) return 'sag';
    if (w.some(t => /^(cor|kor)(onal)?$/i.test(t)) || /cor(?!d|r|e)/i.test(n)) return 'cor';
    return w.some(t => /^(ax|tra)/i.test(t)) ? 'ori' : '';
  }
  function ctNonAx() { return /^(sag|cor)$/.test(ctPlaneOf(ctSer())); }   // serinya sendiri sudah sagital / koronal
  function ctMR() { return ctSer().mod === 'MR'; }
  // MRI: potongannya tebal sehingga tidak disusun ulang; tab bidang memilih seri asli yang paling mirip namanya
  function ctNative(k) {
    const tok = n => n.toUpperCase().split(/[^A-Z0-9]+/).filter(t => t && !/^(SAG|COR|KOR|TRA|AX)/.test(t)), cur = tok(ctSer().name);
    let best = -1, top = -1;
    ct.series.forEach((x, i) => { if (x.mod !== 'MR' || ctPlaneOf(x) !== k) return; const t = tok(x.name), v = cur.filter(q => t.includes(q)).length + (x.urls.length > 3 ? 0.5 : 0); if (v > top) { top = v; best = i; } });
    return best;
  }
  function ctUse(i) { ct.si = i; ct.sl = {}; ct.w = ct.h = 0; ct.tok++; Object.values(ct.P).forEach(q => { q.a = q.b = q.s = null; }); ctRender(); }

  // jumlah posisi pada bidang terpilih, dan posisi yang tampil di grid
  function ctLen() { return ct.plane === 'ori' ? ctSer().urls.length : ct.plane === 'cor' ? (ct.h || 512) : (ct.w || 512); }
  const CT_ROWS = 10;   // baris terbanyak per lembar
  function ctRange() {   // { a, b, s, lo, hi } : start, end, jarak, jarak terkecil & terbesar yang boleh
    const v = ct.P[ct.plane], N = ctLen(); let { a, b, s } = v;
    if (a == null) {   // awal: 24 gambar yang tersebar rata di rentang bawaan
      const x = Math.round(v.r[0] * (N - 1)), y = Math.round(v.r[1] * (N - 1)), n = Math.min(24, y - x + 1); s = Math.max(1, Math.floor((y - x) / Math.max(1, n - 1)));
      a = x + Math.floor((y - x - (n - 1) * s) / 2); b = a + (n - 1) * s;
      if (ct.w || ct.plane === 'ori') { v.a = a; v.b = b; v.s = s; }
    }
    a = Math.max(0, Math.min(a, N - 1)); b = Math.max(a, Math.min(b, N - 1));
    const lo = Math.max(1, Math.ceil((b - a + 1) / (ct.cols * CT_ROWS))), hi = Math.max(lo, Math.floor((b - a) / (2 * ct.cols - 1)));   // paling renggang = 2 baris
    return { a, b, lo, hi, s: Math.min(hi, Math.max(lo, s)) };
  }
  function ctPos() {
    const { a, b, s } = ctRange(), out = []; for (let i = a; i <= b; i += s) out.push(i); return out;
  }
  function ctNeed() { return ctMpr() ? ctSer().urls.map((_, i) => i) : ctPos(); }
  function ctMissing() { return ctNeed().filter(i => !ct.sl[i]); }

  // Terang & proporsi otomatis dari gambarnya sendiri (SIMETRIS tidak menyertakan jarak antar potongan).
  // Proporsi: seberapa cepat gambar berubah antar potongan dibandingkan dengan di dalam potongan.
  // Pangkat 1.22 dikalibrasi pada CT pelvis & abdomen; perkiraan, bukan untuk pengukuran.
  function ctAuto() {
    const S = ctSer(), keys = Object.keys(ct.sl).map(Number).sort((a, b) => a - b), { w, h } = ct; if (!keys.length) return;
    if (!S.gain) {
      const H = new Float64Array(256); let tot = 0, q = 0, m = 0;
      keys.filter((_, i) => i % Math.ceil(keys.length / 12) === 0).forEach(k => { const g = ct.sl[k]; for (let i = 0; i < g.length; i += 7) if (g[i] > 20) { H[g[i]]++; tot++; } });
      while (m < 255 && (q += H[m]) < tot / 2) m++;
      S.gain = Math.min(1.4, Math.max(1, 1.4 - (m - 50) * 0.4 / 30));
    }
    const N = S.urls.length;
    if (S.ratio || !ctMpr() || keys.length < Math.max(10, N * 0.8)) return;   // beberapa potongan yang gagal dimuat tidak menghalangi
    const f = w / 256, X = 256, Y = Math.min(256, Math.round(h / f)), KM = 20;
    const small = g => {   // perkecil ke lebar 256 lalu haluskan agar derau tidak ikut dihitung
      let a = new Float32Array(X * Y), b = new Float32Array(X * Y);
      for (let y = 0; y < Y; y++) for (let x = 0; x < X; x++) {
        const x0 = Math.floor(x * f), x1 = Math.max(x0 + 1, Math.min(w, Math.floor((x + 1) * f))), y0 = Math.floor(y * f), y1 = Math.max(y0 + 1, Math.min(h, Math.floor((y + 1) * f)));
        let t = 0, c = 0; for (let v = y0; v < y1; v++) for (let u = x0; u < x1; u++) { t += g[v * w + u]; c++; } a[y * X + x] = t / c;
      }
      for (const d of [1, X, 1, X]) { b.set(a); for (let i = d; i < a.length - d; i++) b[i] = (a[i - d] + 2 * a[i] + a[i + d]) / 4; [a, b] = [b, a]; }
      return a;
    };
    const acc = () => ({ s: 0, n: 0, h: new Uint32Array(1024) }), D = Array.from({ length: KM + 1 }, acc), Z = acc();
    const add = (o, e) => { o.s += e * e; o.n++; o.h[Math.min(1023, Math.abs(e) * 4 | 0)]++; };
    const jump = Math.max(1, Math.floor(N / 50));
    for (let z = 0; z + 1 < N; z += jump) {
      if (!ct.sl[z] || !ct.sl[z + 1]) continue;
      const A = small(ct.sl[z]), B = small(ct.sl[z + 1]);
      for (let y = KM + 2; y < Y - KM - 2; y += 2) for (let x = KM + 2; x < X - KM - 2; x += 2) {
        const i = y * X + x, v = A[i]; if (v < 15) continue;
        for (let k = 1; k <= KM; k++) { add(D[k], v - A[i + k]); add(D[k], v - A[i + k * X]); }
        add(Z, v - B[i]);
      }
    }
    if (Z.n < 500) return;
    // selisih khas (median) di daerah datar dianggap derau dan dikurangkan, sehingga yang dinilai tepi organ / tulang
    const med = o => { let q = 0, i = 0; while ((q += o.h[i]) < o.n / 2) i++; return (i + 1 - (q - o.n / 2) / o.h[i]) / 4; };
    const val = o => Math.sqrt(Math.max(0, o.s / o.n - (1.4826 * med(o)) ** 2));
    const g = val(Z); let k = 1; while (k < KM && val(D[k]) < g) k++;
    const a = k > 1 ? val(D[k - 1]) : 0, b = val(D[k]); if (!g || b <= a) return;
    const est = (k - 1 + Math.min(1, (g - a) / (b - a))) * f;
    S.ratio = Math.min(15, Math.max(0.4, Math.pow(est * 512 / w, 1.22) * w / 512)); S.auto = S.ratio;
  }

  // muat potongan yang diperlukan saja (6 sekaligus), simpan sebagai abu-abu 8 bit
  async function ctLoad() {
    const me = ct, tok = ++ct.tok, todo = ctMissing(), S = ctSer(); ct.err = 0;
    if (!todo.length) { ct.busy = 0; return; }
    ct.busy = todo.length;
    const cv = document.createElement('canvas'), c = cv.getContext('2d', { willReadFrequently: true });
    let k = 0, last = 0, fail = [];
    const alive = () => ct === me && me.tok === tok;
    const one = async i => {
      const r = await fetch(S.urls[i], { credentials: 'include' }); if (!r.ok) throw new Error(r.status);
      const u = URL.createObjectURL(await r.blob());
      const im = await new Promise((ok, no) => { const m = new Image(); m.onload = () => ok(m); m.onerror = no; m.src = u; });
      if (!alive()) return URL.revokeObjectURL(u);
      if (!me.w) { const s = Math.min(1, 768 / Math.max(im.naturalWidth, im.naturalHeight)); me.w = Math.round(im.naturalWidth * s); me.h = Math.round(im.naturalHeight * s); }
      cv.width = me.w; cv.height = me.h;
      const f = Math.min(me.w / im.naturalWidth, me.h / im.naturalHeight), dw = im.naturalWidth * f, dh = im.naturalHeight * f;
      c.fillStyle = '#000'; c.fillRect(0, 0, me.w, me.h); c.drawImage(im, (me.w - dw) / 2, (me.h - dh) / 2, dw, dh);
      URL.revokeObjectURL(u);
      const px = c.getImageData(0, 0, me.w, me.h).data, g = new Uint8Array(me.w * me.h);
      for (let q = 0; q < g.length; q++) g[q] = px[q * 4];
      me.sl[i] = g;
    };
    const work = async () => {
      while (alive() && k < todo.length) {
        const i = todo[k++];
        try { await one(i); } catch (e) { fail.push(i); }
        if (!alive()) return;
        me.busy--;
        if (Date.now() - last > 250) { last = Date.now(); setStatus(`Memuat potongan… ${todo.length - me.busy}/${todo.length}`); }
      }
    };
    await Promise.all([1, 2, 3, 4, 5, 6].map(work));
    for (const wait of [600, 1500, 3000]) {   // yang gagal dicoba lagi satu per satu, dengan jeda
      if (!fail.length || !alive()) break;
      setStatus(`Mencoba lagi ${fail.length} potongan yang gagal…`); await new Promise(ok => setTimeout(ok, wait));
      const again = fail; fail = []; for (const i of again) { if (!alive()) return; try { await one(i); } catch (e) { fail.push(i); } }
    }
    if (alive()) { me.err = fail.length; me.busy = 0; ctPreview(); }
  }

  // satu potongan -> kanvas kecil; tinggi fisiknya dihitung lewat rasio seri (ctAuto)
  function ctSlice(p) {
    const N = ctSer().urls.length, { w, h } = ct, W = ct.plane === 'sag' ? h : w, H = ctMpr() ? N : h;
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const c = cv.getContext('2d'), id = c.createImageData(W, H), o = id.data;
    const lut = new Uint8ClampedArray(256); for (let i = 0; i < 256; i++) lut[i] = i * (ctSer().gain || 1.4);
    for (let y = 0; y < H; y++) {
      const g = ct.sl[ctMpr() ? (ct.flip ? N - 1 - y : y) : p]; 
      for (let x = 0; x < W; x++) {
        const v = !g ? 0 : lut[ct.plane === 'cor' ? g[p * w + x] : ct.plane === 'sag' ? g[x * w + p] : g[y * w + x]], q = (y * W + x) * 4;
        o[q] = o[q + 1] = o[q + 2] = v; o[q + 3] = 255;
      }
    }
    c.putImageData(id, 0, 0);
    return { cv, W, H: ctMpr() ? N * (ctSer().ratio || 2.2) : h };
  }

  function ctGeom() {
    const cw = 480, ch = 370, gap = 5, fs = 34, head = Math.round(fs * 7.2);
    const rows = Math.ceil(ctPos().length / ct.cols);   // jumlah baris mengikuti jumlah gambar
    return { cw, ch, gap, fs, head, rows, W: ct.cols * (cw + gap) + gap, H: head + rows * (ch + gap) + gap };
  }
  function ctDraw(canvas, scale) {
    if (!ct.busy) ctAuto();
    const g = ctGeom(), S = ctSer(), v = ct.P[ct.plane], p = data.pasien || {}, pos = ctPos(), N = ctLen();
    canvas.width = Math.round(g.W * scale); canvas.height = Math.round(g.H * scale);
    const c = canvas.getContext('2d'); c.setTransform(scale, 0, 0, scale, 0, 0);
    c.fillStyle = '#000'; c.fillRect(0, 0, g.W, g.H);
    // identitas, gaya sama dengan Recon X-ray
    drawHead(c, 0, 0, g.W, g.fs, p, S, `${S.name}${ctMpr() ? ' - ' + CT_PLANE[ct.plane] + ' (rekonstruksi)' : ''}${!ct.busy && ct.w && ctMissing().length ? ` - ${ctMissing().length} potongan tidak termuat` : ''}`);
    // garis kisi
    c.fillStyle = '#9a9a9a'; c.fillRect(0, g.head, g.W, g.H - g.head);
    c.fillStyle = '#000';
    c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    for (let i = 0; i < ct.cols * g.rows; i++) {
      const x = g.gap + (i % ct.cols) * (g.cw + g.gap), y = g.head + g.gap + Math.floor(i / ct.cols) * (g.ch + g.gap);
      c.fillStyle = '#000'; c.fillRect(x, y, g.cw, g.ch);
      if (i >= pos.length || !ct.w) continue;
      c.save(); c.beginPath(); c.rect(x, y, g.cw, g.ch); c.clip();
      const s = ctSlice(pos[i]), f = Math.min(g.cw / s.W, 1e9) * v.z, dw = s.W * f, dh = s.H * f;
      c.drawImage(s.cv, x + g.cw / 2 - dw / 2 + v.x * g.cw, y + g.ch / 2 - dh / 2 + v.y * g.cw, dw, dh);
      c.fillStyle = '#fff'; c.font = `17px ${FONT}`; c.textAlign = 'right'; c.textBaseline = 'top'; c.globalAlpha = 0.75;
      c.fillText(`${pos[i] + 1}/${N}`, x + g.cw - 8, y + 7); c.globalAlpha = 1;
      if (v.mark && !ctNonAx()) {
        c.font = `28px ${FONT}`; c.textBaseline = 'middle'; c.textAlign = 'left'; c.fillText(ct.plane === 'sag' ? 'A' : 'R', x + 12, y + g.ch / 2);
        if (ctMpr()) { c.textAlign = 'center'; c.textBaseline = 'bottom'; c.fillText('F', x + g.cw / 2, y + g.ch - 5); }
      }
      c.restore();
    }
    return g;
  }

  let ctRaf = 0;
  function ctPreview() {
    if (ctRaf) return;
    ctRaf = requestAnimationFrame(() => {
      ctRaf = 0; const cv = $('#pv'); if (!ct || !cv) return;
      const R = ctRange(), N = ctLen(), n = ctPos().length, set = (id, o, t) => { const e = $(id); if (!e) return; Object.assign(e, o); e.parentNode.querySelector('output').textContent = t; };
      set('#ra', { max: N, value: R.a + 1 }, R.a + 1); set('#rb', { max: N, value: R.b + 1 }, R.b + 1);
      set('#rd', { max: R.hi - R.lo + 1, value: R.hi - R.s + 1, disabled: R.hi === R.lo }, 'tiap ' + R.s);
      const inf = $('#inf'); if (inf) inf.textContent = `${n} gambar (${ct.cols} × ${Math.ceil(n / ct.cols)})`;
      const g = ctDraw(cv, Math.min(1, 460 * Math.min(2, window.devicePixelRatio || 1) / ctGeom().W));
      if (ct.busy) return;
      if (ct.err) setStatus(`${ct.err} potongan gagal dimuat. Klik "Muat ulang" untuk mencoba lagi.`);
      else setStatus(`${ctPos().length} potongan · ${g.W}×${g.H}px`);
      const rl = $('#rl'); if (rl) rl.style.display = ct.err ? '' : 'none';
    });
  }
  function ctRefresh() { ctPreview(); if (ctMissing().length) ctLoad(); else { ct.tok++; ct.busy = 0; } }

  function ctRender() {
    const p = data.pasien || {}, v = ct.P[ct.plane], mr = ctMR(), few = mr || ctSer().urls.length < 20 || ctNonAx();
    if (few && ctMpr()) { ct.plane = 'ori'; return ctRender(); }
    const opt = (list, cur) => list.map(([a, t]) => `<option value="${a}" ${String(a) === String(cur) ? 'selected' : ''}>${esc(t)}</option>`).join('');
    const rng = (id, t, min, max, step, val) => `<label class="rg"><span>${t}</span><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}"><output></output></label>`;
    $('#body').innerHTML = `<style>.rg{display:grid;grid-template-columns:104px 1fr;gap:8px;align-items:center;margin:5px 0}.rg input,.rg select{width:100%}.rg:has(output){grid-template-columns:104px 1fr 46px}.rg output{text-align:right;font-size:12px;color:#444}.ck{display:flex;gap:7px;align-items:center;margin:7px 0}.seg{display:flex;border:1px solid #2e7d32;border-radius:7px;overflow:hidden;margin:8px 0}.seg button{flex:1;padding:6px;border:0;background:#fff;color:#2e7d32;font-weight:600;cursor:pointer;text-align:center}.seg button.on{background:#2e7d32;color:#fff}.seg button:disabled{color:#aaa;cursor:default}#rl{padding:6px 12px;border:1px solid #ccc;border-radius:6px;background:#fff;cursor:pointer}#pv{max-height:none!important;width:100%}</style>
      <div class="pt"><b>${esc(p.patient_name)}</b><div class="muted">${esc(p.patient_rm)} · ${esc(ctSer().desc)} · ${esc(ctSer().date)}</div></div>
      <label class="rg"><span>Seri</span><select id="se">${opt(ct.series.map((s, i) => [i, `${s.name} (${s.urls.length})`]), ct.si)}</select></label>
      <div class="seg">${Object.keys(CT_PLANE).map(k => mr
        ? `<button data-k="${k}" class="${ctPlaneOf(ctSer()) === k ? 'on' : ''}" ${ctNative(k) < 0 ? 'disabled title="Tidak ada seri ini di MRI-nya"' : ''}>${CT_PLANE[k]}</button>`
        : `<button data-k="${k}" class="${k === ct.plane ? 'on' : ''}" ${few && k !== 'ori' ? 'disabled' : ''}>${k === 'ori' && ctNonAx() ? 'Asli' : CT_PLANE[k]}</button>`).join('')}</div>
      <label class="rg"><span>Kolom</span><select id="gr">${opt([3, 4, 5, 6].map(k => [k, k + ' kolom']), ct.cols)}</select></label>
      ${rng('ra', 'Start', 1, 512, 1, 1)}${rng('rb', 'End', 1, 512, 1, 512)}${rng('rd', 'Kepadatan slice', 1, 40, 1, 20)}
      <div class="muted" id="inf" style="text-align:right"></div>
      ${ctNonAx() ? '' : `<label class="ck"><input type="checkbox" id="mk" ${v.mark ? 'checked' : ''}> Marker ${ct.plane === 'sag' ? 'A (kiri gambar = anterior)' : 'R (kiri gambar = kanan pasien)'}</label>`}
      ${ctMpr() ? `<label class="ck"><input type="checkbox" id="fl" ${ct.flip ? 'checked' : ''}> Balik atas–bawah</label>` : ''}
      <div class="opts"><span>Zoom:</span><div class="zm" style="margin:0"><button data-z="0.87">−</button><button data-z="1.15">+</button><button data-z="0">Reset</button></div><button id="rl" style="display:none">Muat ulang</button></div>
      ${ctMpr() ? `<div class="opts"><span>Proporsi:</span><div class="zm" style="margin:0"><button data-r="0.95" title="Lebih pendek">−</button><button data-r="1.0526" title="Lebih tinggi">+</button><button data-r="0">Otomatis</button></div></div>` : ''}
      <canvas id="pv"></canvas>
      <div class="hint">Geser pratinjau untuk mengatur posisi semua kotak.${ctMpr() ? ' Proporsi dihitung otomatis; bila tampak gepeng atau memanjang, klik − / +. Hasil rekonstruksi bukan untuk pengukuran.' : ''} Cocokkan sisi R/L dengan PACS.</div>`;
    const on = (id, ev, f) => { const e = $(id); if (e) e[ev] = f; };
    on('#se', 'onchange', e => ctUse(+e.target.value));
    on('#gr', 'onchange', e => { ct.cols = +e.target.value; ctRefresh(); });
    root.querySelectorAll('.seg button').forEach(b => b.onclick = () => { if (mr) { const i = ctNative(b.dataset.k); if (i >= 0 && ctPlaneOf(ctSer()) !== b.dataset.k) ctUse(i); return; } ct.plane = b.dataset.k; ctRender(); });
    const put = () => { const R = ctRange(); if (v.a == null) { v.a = R.a; v.b = R.b; v.s = R.s; } return R; };
    on('#ra', 'oninput', e => { put(); v.a = Math.min(+e.target.value - 1, v.b); ctPreview(); });
    on('#rb', 'oninput', e => { put(); v.b = Math.max(+e.target.value - 1, v.a); ctPreview(); });
    on('#rd', 'oninput', e => { const R = put(); v.s = R.hi + 1 - e.target.value; ctPreview(); });   // kanan = rapat
    ['#ra', '#rb', '#rd'].forEach(id => on(id, 'onchange', ctRefresh));
    on('#mk', 'onchange', e => { v.mark = e.target.checked; ctPreview(); });
    on('#fl', 'onchange', e => { ct.flip = e.target.checked; ctPreview(); });
    on('#rl', 'onclick', ctRefresh);
    const zoom = f => { const z = f ? Math.min(6, Math.max(0.5, v.z * f)) : 1.2; if (f) { v.x *= z / v.z; v.y *= z / v.z; } else v.x = v.y = 0; v.z = z; ctPreview(); };
    root.querySelectorAll('[data-z]').forEach(b => b.onclick = () => zoom(+b.dataset.z));
    root.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { const S = ctSer(), r = +b.dataset.r; S.ratio = r ? Math.min(15, Math.max(0.4, (S.ratio || 2.2) * r)) : S.auto || 0; ctPreview(); });
    const cv = $('#pv'); let st = null; cv.style.touchAction = 'pan-y';
    cv.onpointerdown = e => { st = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); };
    cv.onpointermove = e => { if (!st) return; const k = ctGeom().W / cv.getBoundingClientRect().width / ctGeom().cw; v.x += (e.clientX - st[0]) * k; v.y += (e.clientY - st[1]) * k; st = [e.clientX, e.clientY]; ctPreview(); };
    cv.onpointerup = cv.onpointercancel = () => { st = null; };
    ctRefresh();
  }

  // null = belum siap; selain itu kanvas ukuran penuh + nama file
  function ctExport() {
    // sedikit potongan yang tetap gagal (<= 5%) tidak menahan unduhan; jumlahnya ditulis di kepala gambar
    if (ct.busy || ctMissing().length > ctNeed().length * 0.05) { setStatus(ct.busy ? 'Tunggu, potongan masih dimuat…' : 'Ada potongan yang belum termuat. Klik "Muat ulang".'); return null; }
    const cv = document.createElement('canvas'); ctDraw(cv, 1);
    const p = data.pasien || {}, S = ctSer(), cl = t => String(t || '').trim().replace(/[^A-Za-z0-9]+/g, '_');
    return { cv, fn: `${S.mod || 'CT'}_${p.patient_rm || ''}_${cl(p.patient_name)}_${cl(S.name)}_${ct.plane === 'ori' ? (CT_PLANE[ctPlaneOf(S)] || (ctMR() ? 'Asli' : 'Aksial')) : CT_PLANE[ct.plane]}_${S.date}.png` };
  }

  hook();
  fit();
  if (isPacs) renderUI();
  // =====================================================================
  //                         RECON LAB (/lab/lab)
  // =====================================================================
  // =====================================================================
  //      SLIDE LAB GENERATOR (dari script "Lab Case Discussion" v4.0.0, Anas)
  // =====================================================================
  function slideLabModule() {
  const TPL_LAB = {"theme": "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\n<a:theme xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\" name=\"Office Theme\"><a:themeElements><a:clrScheme name=\"Office\"><a:dk1><a:sysClr val=\"windowText\" lastClr=\"000000\"/></a:dk1><a:lt1><a:sysClr val=\"window\" lastClr=\"FFFFFF\"/></a:lt1><a:dk2><a:srgbClr val=\"0E2841\"/></a:dk2><a:lt2><a:srgbClr val=\"E8E8E8\"/></a:lt2><a:accent1><a:srgbClr val=\"156082\"/></a:accent1><a:accent2><a:srgbClr val=\"E97132\"/></a:accent2><a:accent3><a:srgbClr val=\"196B24\"/></a:accent3><a:accent4><a:srgbClr val=\"0F9ED5\"/></a:accent4><a:accent5><a:srgbClr val=\"A02B93\"/></a:accent5><a:accent6><a:srgbClr val=\"4EA72E\"/></a:accent6><a:hlink><a:srgbClr val=\"467886\"/></a:hlink><a:folHlink><a:srgbClr val=\"96607D\"/></a:folHlink></a:clrScheme><a:fontScheme name=\"Office\"><a:majorFont><a:latin typeface=\"Aptos Display\" panose=\"02110004020202020204\"/><a:ea typeface=\"\"/><a:cs typeface=\"\"/><a:font script=\"Jpan\" typeface=\"\u6e38\u30b4\u30b7\u30c3\u30af Light\"/><a:font script=\"Hang\" typeface=\"\ub9d1\uc740 \uace0\ub515\"/><a:font script=\"Hans\" typeface=\"\u7b49\u7ebf Light\"/><a:font script=\"Hant\" typeface=\"\u65b0\u7d30\u660e\u9ad4\"/><a:font script=\"Arab\" typeface=\"Times New Roman\"/><a:font script=\"Hebr\" typeface=\"Times New Roman\"/><a:font script=\"Thai\" typeface=\"Angsana New\"/><a:font script=\"Ethi\" typeface=\"Nyala\"/><a:font script=\"Beng\" typeface=\"Vrinda\"/><a:font script=\"Gujr\" typeface=\"Shruti\"/><a:font script=\"Khmr\" typeface=\"MoolBoran\"/><a:font script=\"Knda\" typeface=\"Tunga\"/><a:font script=\"Guru\" typeface=\"Raavi\"/><a:font script=\"Cans\" typeface=\"Euphemia\"/><a:font script=\"Cher\" typeface=\"Plantagenet Cherokee\"/><a:font script=\"Yiii\" typeface=\"Microsoft Yi Baiti\"/><a:font script=\"Tibt\" typeface=\"Microsoft Himalaya\"/><a:font script=\"Thaa\" typeface=\"MV Boli\"/><a:font script=\"Deva\" typeface=\"Mangal\"/><a:font script=\"Telu\" typeface=\"Gautami\"/><a:font script=\"Taml\" typeface=\"Latha\"/><a:font script=\"Syrc\" typeface=\"Estrangelo Edessa\"/><a:font script=\"Orya\" typeface=\"Kalinga\"/><a:font script=\"Mlym\" typeface=\"Kartika\"/><a:font script=\"Laoo\" typeface=\"DokChampa\"/><a:font script=\"Sinh\" typeface=\"Iskoola Pota\"/><a:font script=\"Mong\" typeface=\"Mongolian Baiti\"/><a:font script=\"Viet\" typeface=\"Times New Roman\"/><a:font script=\"Uigh\" typeface=\"Microsoft Uighur\"/><a:font script=\"Geor\" typeface=\"Sylfaen\"/><a:font script=\"Armn\" typeface=\"Arial\"/><a:font script=\"Bugi\" typeface=\"Leelawadee UI\"/><a:font script=\"Bopo\" typeface=\"Microsoft JhengHei\"/><a:font script=\"Java\" typeface=\"Javanese Text\"/><a:font script=\"Lisu\" typeface=\"Segoe UI\"/><a:font script=\"Mymr\" typeface=\"Myanmar Text\"/><a:font script=\"Nkoo\" typeface=\"Ebrima\"/><a:font script=\"Olck\" typeface=\"Nirmala UI\"/><a:font script=\"Osma\" typeface=\"Ebrima\"/><a:font script=\"Phag\" typeface=\"Phagspa\"/><a:font script=\"Syrn\" typeface=\"Estrangelo Edessa\"/><a:font script=\"Syrj\" typeface=\"Estrangelo Edessa\"/><a:font script=\"Syre\" typeface=\"Estrangelo Edessa\"/><a:font script=\"Sora\" typeface=\"Nirmala UI\"/><a:font script=\"Tale\" typeface=\"Microsoft Tai Le\"/><a:font script=\"Talu\" typeface=\"Microsoft New Tai Lue\"/><a:font script=\"Tfng\" typeface=\"Ebrima\"/></a:majorFont><a:minorFont><a:latin typeface=\"Aptos\" panose=\"02110004020202020204\"/><a:ea typeface=\"\"/><a:cs typeface=\"\"/><a:font script=\"Jpan\" typeface=\"\u6e38\u30b4\u30b7\u30c3\u30af\"/><a:font script=\"Hang\" typeface=\"\ub9d1\uc740 \uace0\ub515\"/><a:font script=\"Hans\" typeface=\"\u7b49\u7ebf\"/><a:font script=\"Hant\" typeface=\"\u65b0\u7d30\u660e\u9ad4\"/><a:font script=\"Arab\" typeface=\"Arial\"/><a:font script=\"Hebr\" typeface=\"Arial\"/><a:font script=\"Thai\" typeface=\"Cordia New\"/><a:font script=\"Ethi\" typeface=\"Nyala\"/><a:font script=\"Beng\" typeface=\"Vrinda\"/><a:font script=\"Gujr\" typeface=\"Shruti\"/><a:font script=\"Khmr\" typeface=\"DaunPenh\"/><a:font script=\"Knda\" typeface=\"Tunga\"/><a:font script=\"Guru\" typeface=\"Raavi\"/><a:font script=\"Cans\" typeface=\"Euphemia\"/><a:font script=\"Cher\" typeface=\"Plantagenet Cherokee\"/><a:font script=\"Yiii\" typeface=\"Microsoft Yi Baiti\"/><a:font script=\"Tibt\" typeface=\"Microsoft Himalaya\"/><a:font script=\"Thaa\" typeface=\"MV Boli\"/><a:font script=\"Deva\" typeface=\"Mangal\"/><a:font script=\"Telu\" typeface=\"Gautami\"/><a:font script=\"Taml\" typeface=\"Latha\"/><a:font script=\"Syrc\" typeface=\"Estrangelo Edessa\"/><a:font script=\"Orya\" typeface=\"Kalinga\"/><a:font script=\"Mlym\" typeface=\"Kartika\"/><a:font script=\"Laoo\" typeface=\"DokChampa\"/><a:font script=\"Sinh\" typeface=\"Iskoola Pota\"/><a:font script=\"Mong\" typeface=\"Mongolian Baiti\"/><a:font script=\"Viet\" typeface=\"Arial\"/><a:font script=\"Uigh\" typeface=\"Microsoft Uighur\"/><a:font script=\"Geor\" typeface=\"Sylfaen\"/><a:font script=\"Armn\" typeface=\"Arial\"/><a:font script=\"Bugi\" typeface=\"Leelawadee UI\"/><a:font script=\"Bopo\" typeface=\"Microsoft JhengHei\"/><a:font script=\"Java\" typeface=\"Javanese Text\"/><a:font script=\"Lisu\" typeface=\"Segoe UI\"/><a:font script=\"Mymr\" typeface=\"Myanmar Text\"/><a:font script=\"Nkoo\" typeface=\"Ebrima\"/><a:font script=\"Olck\" typeface=\"Nirmala UI\"/><a:font script=\"Osma\" typeface=\"Ebrima\"/><a:font script=\"Phag\" typeface=\"Phagspa\"/><a:font script=\"Syrn\" typeface=\"Estrangelo Edessa\"/><a:font script=\"Syrj\" typeface=\"Estrangelo Edessa\"/><a:font script=\"Syre\" typeface=\"Estrangelo Edessa\"/><a:font script=\"Sora\" typeface=\"Nirmala UI\"/><a:font script=\"Tale\" typeface=\"Microsoft Tai Le\"/><a:font script=\"Talu\" typeface=\"Microsoft New Tai Lue\"/><a:font script=\"Tfng\" typeface=\"Ebrima\"/></a:minorFont></a:fontScheme><a:fmtScheme name=\"Office\"><a:fillStyleLst><a:solidFill><a:schemeClr val=\"phClr\"/></a:solidFill><a:gradFill rotWithShape=\"1\"><a:gsLst><a:gs pos=\"0\"><a:schemeClr val=\"phClr\"><a:lumMod val=\"110000\"/><a:satMod val=\"105000\"/><a:tint val=\"67000\"/></a:schemeClr></a:gs><a:gs pos=\"50000\"><a:schemeClr val=\"phClr\"><a:lumMod val=\"105000\"/><a:satMod val=\"103000\"/><a:tint val=\"73000\"/></a:schemeClr></a:gs><a:gs pos=\"100000\"><a:schemeClr val=\"phClr\"><a:lumMod val=\"105000\"/><a:satMod val=\"109000\"/><a:tint val=\"81000\"/></a:schemeClr></a:gs></a:gsLst><a:lin ang=\"5400000\" scaled=\"0\"/></a:gradFill><a:gradFill rotWithShape=\"1\"><a:gsLst><a:gs pos=\"0\"><a:schemeClr val=\"phClr\"><a:satMod val=\"103000\"/><a:lumMod val=\"102000\"/><a:tint val=\"94000\"/></a:schemeClr></a:gs><a:gs pos=\"50000\"><a:schemeClr val=\"phClr\"><a:satMod val=\"110000\"/><a:lumMod val=\"100000\"/><a:shade val=\"100000\"/></a:schemeClr></a:gs><a:gs pos=\"100000\"><a:schemeClr val=\"phClr\"><a:lumMod val=\"99000\"/><a:satMod val=\"120000\"/><a:shade val=\"78000\"/></a:schemeClr></a:gs></a:gsLst><a:lin ang=\"5400000\" scaled=\"0\"/></a:gradFill></a:fillStyleLst><a:lnStyleLst><a:ln w=\"12700\" cap=\"flat\" cmpd=\"sng\" algn=\"ctr\"><a:solidFill><a:schemeClr val=\"phClr\"/></a:solidFill><a:prstDash val=\"solid\"/><a:miter lim=\"800000\"/></a:ln><a:ln w=\"19050\" cap=\"flat\" cmpd=\"sng\" algn=\"ctr\"><a:solidFill><a:schemeClr val=\"phClr\"/></a:solidFill><a:prstDash val=\"solid\"/><a:miter lim=\"800000\"/></a:ln><a:ln w=\"25400\" cap=\"flat\" cmpd=\"sng\" algn=\"ctr\"><a:solidFill><a:schemeClr val=\"phClr\"/></a:solidFill><a:prstDash val=\"solid\"/><a:miter lim=\"800000\"/></a:ln></a:lnStyleLst><a:effectStyleLst><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst><a:outerShdw blurRad=\"57150\" dist=\"19050\" dir=\"5400000\" algn=\"ctr\" rotWithShape=\"0\"><a:srgbClr val=\"000000\"><a:alpha val=\"63000\"/></a:srgbClr></a:outerShdw></a:effectLst></a:effectStyle></a:effectStyleLst><a:bgFillStyleLst><a:solidFill><a:schemeClr val=\"phClr\"/></a:solidFill><a:solidFill><a:schemeClr val=\"phClr\"><a:tint val=\"95000\"/><a:satMod val=\"170000\"/></a:schemeClr></a:solidFill><a:gradFill rotWithShape=\"1\"><a:gsLst><a:gs pos=\"0\"><a:schemeClr val=\"phClr\"><a:tint val=\"93000\"/><a:satMod val=\"150000\"/><a:shade val=\"98000\"/><a:lumMod val=\"102000\"/></a:schemeClr></a:gs><a:gs pos=\"50000\"><a:schemeClr val=\"phClr\"><a:tint val=\"98000\"/><a:satMod val=\"130000\"/><a:shade val=\"90000\"/><a:lumMod val=\"103000\"/></a:schemeClr></a:gs><a:gs pos=\"100000\"><a:schemeClr val=\"phClr\"><a:shade val=\"63000\"/><a:satMod val=\"120000\"/></a:schemeClr></a:gs></a:gsLst><a:lin ang=\"5400000\" scaled=\"0\"/></a:gradFill></a:bgFillStyleLst></a:fmtScheme></a:themeElements><a:objectDefaults><a:lnDef><a:spPr/><a:bodyPr/><a:lstStyle/><a:style><a:lnRef idx=\"2\"><a:schemeClr val=\"accent1\"/></a:lnRef><a:fillRef idx=\"0\"><a:schemeClr val=\"accent1\"/></a:fillRef><a:effectRef idx=\"1\"><a:schemeClr val=\"accent1\"/></a:effectRef><a:fontRef idx=\"minor\"><a:schemeClr val=\"tx1\"/></a:fontRef></a:style></a:lnDef></a:objectDefaults><a:extraClrSchemeLst/><a:extLst><a:ext uri=\"{05A4C25C-085E-4340-85A3-A5531E510DB2}\"><thm15:themeFamily xmlns:thm15=\"http://schemas.microsoft.com/office/thememl/2012/main\" name=\"Office Theme\" id=\"{2E142A2C-CD16-42D6-873A-C26D2A0506FA}\" vid=\"{1BDDFF52-6CD6-40A5-AB3C-68EB2F1E4D0A}\"/></a:ext></a:extLst></a:theme>", "master": "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\n<p:sldMaster xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\" xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\" xmlns:p=\"http://schemas.openxmlformats.org/presentationml/2006/main\"><p:cSld><p:bg><p:bgRef idx=\"1001\"><a:schemeClr val=\"bg1\"/></p:bgRef></p:bg><p:spTree><p:nvGrpSpPr><p:cNvPr id=\"1\" name=\"\"/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x=\"0\" y=\"0\"/><a:ext cx=\"0\" cy=\"0\"/><a:chOff x=\"0\" y=\"0\"/><a:chExt cx=\"0\" cy=\"0\"/></a:xfrm></p:grpSpPr><p:sp><p:nvSpPr><p:cNvPr id=\"2\" name=\"Title Placeholder 1\"><a:extLst><a:ext uri=\"{FF2B5EF4-FFF2-40B4-BE49-F238E27FC236}\"><a16:creationId xmlns:a16=\"http://schemas.microsoft.com/office/drawing/2014/main\" id=\"{F7519A33-CD12-1391-3219-C63608465DE8}\"/></a:ext></a:extLst></p:cNvPr><p:cNvSpPr><a:spLocks noGrp=\"1\"/></p:cNvSpPr><p:nvPr><p:ph type=\"title\"/></p:nvPr></p:nvSpPr><p:spPr><a:xfrm><a:off x=\"838200\" y=\"365125\"/><a:ext cx=\"10515600\" cy=\"1325563\"/></a:xfrm><a:prstGeom prst=\"rect\"><a:avLst/></a:prstGeom></p:spPr><p:txBody><a:bodyPr vert=\"horz\" lIns=\"91440\" tIns=\"45720\" rIns=\"91440\" bIns=\"45720\" rtlCol=\"0\" anchor=\"ctr\"><a:normAutofit/></a:bodyPr><a:lstStyle/><a:p><a:r><a:rPr lang=\"en-US\"/><a:t>Click to edit Master title style</a:t></a:r></a:p></p:txBody></p:sp><p:sp><p:nvSpPr><p:cNvPr id=\"3\" name=\"Text Placeholder 2\"><a:extLst><a:ext uri=\"{FF2B5EF4-FFF2-40B4-BE49-F238E27FC236}\"><a16:creationId xmlns:a16=\"http://schemas.microsoft.com/office/drawing/2014/main\" id=\"{DF2066FD-E876-5972-9890-B81BDB7D0369}\"/></a:ext></a:extLst></p:cNvPr><p:cNvSpPr><a:spLocks noGrp=\"1\"/></p:cNvSpPr><p:nvPr><p:ph type=\"body\" idx=\"1\"/></p:nvPr></p:nvSpPr><p:spPr><a:xfrm><a:off x=\"838200\" y=\"1825625\"/><a:ext cx=\"10515600\" cy=\"4351338\"/></a:xfrm><a:prstGeom prst=\"rect\"><a:avLst/></a:prstGeom></p:spPr><p:txBody><a:bodyPr vert=\"horz\" lIns=\"91440\" tIns=\"45720\" rIns=\"91440\" bIns=\"45720\" rtlCol=\"0\"><a:normAutofit/></a:bodyPr><a:lstStyle/><a:p><a:pPr lvl=\"0\"/><a:r><a:rPr lang=\"en-US\"/><a:t>Click to edit Master text styles</a:t></a:r></a:p><a:p><a:pPr lvl=\"1\"/><a:r><a:rPr lang=\"en-US\"/><a:t>Second level</a:t></a:r></a:p><a:p><a:pPr lvl=\"2\"/><a:r><a:rPr lang=\"en-US\"/><a:t>Third level</a:t></a:r></a:p><a:p><a:pPr lvl=\"3\"/><a:r><a:rPr lang=\"en-US\"/><a:t>Fourth level</a:t></a:r></a:p><a:p><a:pPr lvl=\"4\"/><a:r><a:rPr lang=\"en-US\"/><a:t>Fifth level</a:t></a:r></a:p></p:txBody></p:sp><p:sp><p:nvSpPr><p:cNvPr id=\"4\" name=\"Date Placeholder 3\"><a:extLst><a:ext uri=\"{FF2B5EF4-FFF2-40B4-BE49-F238E27FC236}\"><a16:creationId xmlns:a16=\"http://schemas.microsoft.com/office/drawing/2014/main\" id=\"{D3BEAAB8-9293-DBF3-A5DF-852B87468C64}\"/></a:ext></a:extLst></p:cNvPr><p:cNvSpPr><a:spLocks noGrp=\"1\"/></p:cNvSpPr><p:nvPr><p:ph type=\"dt\" sz=\"half\" idx=\"2\"/></p:nvPr></p:nvSpPr><p:spPr><a:xfrm><a:off x=\"838200\" y=\"6356350\"/><a:ext cx=\"2743200\" cy=\"365125\"/></a:xfrm><a:prstGeom prst=\"rect\"><a:avLst/></a:prstGeom></p:spPr><p:txBody><a:bodyPr vert=\"horz\" lIns=\"91440\" tIns=\"45720\" rIns=\"91440\" bIns=\"45720\" rtlCol=\"0\" anchor=\"ctr\"/><a:lstStyle><a:lvl1pPr algn=\"l\"><a:defRPr sz=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"><a:tint val=\"82000\"/></a:schemeClr></a:solidFill></a:defRPr></a:lvl1pPr></a:lstStyle><a:p><a:fld id=\"{7CD00FB6-A8E5-BD48-9393-CFDF7297356C}\" type=\"datetimeFigureOut\"><a:rPr lang=\"en-US\" smtClean=\"0\"/><a:t>12/6/26</a:t></a:fld><a:endParaRPr lang=\"en-US\"/></a:p></p:txBody></p:sp><p:sp><p:nvSpPr><p:cNvPr id=\"5\" name=\"Footer Placeholder 4\"><a:extLst><a:ext uri=\"{FF2B5EF4-FFF2-40B4-BE49-F238E27FC236}\"><a16:creationId xmlns:a16=\"http://schemas.microsoft.com/office/drawing/2014/main\" id=\"{29DA3A19-EE51-8EF9-949E-9AD12886B50A}\"/></a:ext></a:extLst></p:cNvPr><p:cNvSpPr><a:spLocks noGrp=\"1\"/></p:cNvSpPr><p:nvPr><p:ph type=\"ftr\" sz=\"quarter\" idx=\"3\"/></p:nvPr></p:nvSpPr><p:spPr><a:xfrm><a:off x=\"4038600\" y=\"6356350\"/><a:ext cx=\"4114800\" cy=\"365125\"/></a:xfrm><a:prstGeom prst=\"rect\"><a:avLst/></a:prstGeom></p:spPr><p:txBody><a:bodyPr vert=\"horz\" lIns=\"91440\" tIns=\"45720\" rIns=\"91440\" bIns=\"45720\" rtlCol=\"0\" anchor=\"ctr\"/><a:lstStyle><a:lvl1pPr algn=\"ctr\"><a:defRPr sz=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"><a:tint val=\"82000\"/></a:schemeClr></a:solidFill></a:defRPr></a:lvl1pPr></a:lstStyle><a:p><a:endParaRPr lang=\"en-US\"/></a:p></p:txBody></p:sp><p:sp><p:nvSpPr><p:cNvPr id=\"6\" name=\"Slide Number Placeholder 5\"><a:extLst><a:ext uri=\"{FF2B5EF4-FFF2-40B4-BE49-F238E27FC236}\"><a16:creationId xmlns:a16=\"http://schemas.microsoft.com/office/drawing/2014/main\" id=\"{AFE6F46D-286A-EC5E-573A-FB865DF522E7}\"/></a:ext></a:extLst></p:cNvPr><p:cNvSpPr><a:spLocks noGrp=\"1\"/></p:cNvSpPr><p:nvPr><p:ph type=\"sldNum\" sz=\"quarter\" idx=\"4\"/></p:nvPr></p:nvSpPr><p:spPr><a:xfrm><a:off x=\"8610600\" y=\"6356350\"/><a:ext cx=\"2743200\" cy=\"365125\"/></a:xfrm><a:prstGeom prst=\"rect\"><a:avLst/></a:prstGeom></p:spPr><p:txBody><a:bodyPr vert=\"horz\" lIns=\"91440\" tIns=\"45720\" rIns=\"91440\" bIns=\"45720\" rtlCol=\"0\" anchor=\"ctr\"/><a:lstStyle><a:lvl1pPr algn=\"r\"><a:defRPr sz=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"><a:tint val=\"82000\"/></a:schemeClr></a:solidFill></a:defRPr></a:lvl1pPr></a:lstStyle><a:p><a:fld id=\"{07660D6A-EA38-4043-BBC0-BD53FD3BAE32}\" type=\"slidenum\"><a:rPr lang=\"en-US\" smtClean=\"0\"/><a:t>\u2039#\u203a</a:t></a:fld><a:endParaRPr lang=\"en-US\"/></a:p></p:txBody></p:sp></p:spTree><p:extLst><p:ext uri=\"{BB962C8B-B14F-4D97-AF65-F5344CB8AC3E}\"><p14:creationId xmlns:p14=\"http://schemas.microsoft.com/office/powerpoint/2010/main\" val=\"2335332634\"/></p:ext></p:extLst></p:cSld><p:clrMap bg1=\"lt1\" tx1=\"dk1\" bg2=\"lt2\" tx2=\"dk2\" accent1=\"accent1\" accent2=\"accent2\" accent3=\"accent3\" accent4=\"accent4\" accent5=\"accent5\" accent6=\"accent6\" hlink=\"hlink\" folHlink=\"folHlink\"/><p:sldLayoutIdLst><p:sldLayoutId id=\"2147483649\" r:id=\"rId1\"/></p:sldLayoutIdLst><p:txStyles><p:titleStyle><a:lvl1pPr algn=\"l\" defTabSz=\"914400\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:lnSpc><a:spcPct val=\"90000\"/></a:lnSpc><a:spcBef><a:spcPct val=\"0\"/></a:spcBef><a:buNone/><a:defRPr sz=\"4400\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mj-lt\"/><a:ea typeface=\"+mj-ea\"/><a:cs typeface=\"+mj-cs\"/></a:defRPr></a:lvl1pPr></p:titleStyle><p:bodyStyle><a:lvl1pPr marL=\"228600\" indent=\"-228600\" algn=\"l\" defTabSz=\"914400\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:lnSpc><a:spcPct val=\"90000\"/></a:lnSpc><a:spcBef><a:spcPts val=\"1000\"/></a:spcBef><a:buFont typeface=\"Arial\" panose=\"020B0604020202020204\" pitchFamily=\"34\" charset=\"0\"/><a:buChar char=\"\u2022\"/><a:defRPr sz=\"2800\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl1pPr><a:lvl2pPr marL=\"685800\" indent=\"-228600\" algn=\"l\" defTabSz=\"914400\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:lnSpc><a:spcPct val=\"90000\"/></a:lnSpc><a:spcBef><a:spcPts val=\"500\"/></a:spcBef><a:buFont typeface=\"Arial\" panose=\"020B0604020202020204\" pitchFamily=\"34\" charset=\"0\"/><a:buChar char=\"\u2022\"/><a:defRPr sz=\"2400\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl2pPr><a:lvl3pPr marL=\"1143000\" indent=\"-228600\" algn=\"l\" defTabSz=\"914400\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:lnSpc><a:spcPct val=\"90000\"/></a:lnSpc><a:spcBef><a:spcPts val=\"500\"/></a:spcBef><a:buFont typeface=\"Arial\" panose=\"020B0604020202020204\" pitchFamily=\"34\" charset=\"0\"/><a:buChar char=\"\u2022\"/><a:defRPr sz=\"2000\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl3pPr><a:lvl4pPr marL=\"1600200\" indent=\"-228600\" algn=\"l\" defTabSz=\"914400\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:lnSpc><a:spcPct val=\"90000\"/></a:lnSpc><a:spcBef><a:spcPts val=\"500\"/></a:spcBef><a:buFont typeface=\"Arial\" panose=\"020B0604020202020204\" pitchFamily=\"34\" charset=\"0\"/><a:buChar char=\"\u2022\"/><a:defRPr sz=\"1800\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl4pPr><a:lvl5pPr marL=\"2057400\" indent=\"-228600\" algn=\"l\" defTabSz=\"914400\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:lnSpc><a:spcPct val=\"90000\"/></a:lnSpc><a:spcBef><a:spcPts val=\"500\"/></a:spcBef><a:buFont typeface=\"Arial\" panose=\"020B0604020202020204\" pitchFamily=\"34\" charset=\"0\"/><a:buChar char=\"\u2022\"/><a:defRPr sz=\"1800\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl5pPr><a:lvl6pPr marL=\"2514600\" indent=\"-228600\" algn=\"l\" defTabSz=\"914400\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:lnSpc><a:spcPct val=\"90000\"/></a:lnSpc><a:spcBef><a:spcPts val=\"500\"/></a:spcBef><a:buFont typeface=\"Arial\" panose=\"020B0604020202020204\" pitchFamily=\"34\" charset=\"0\"/><a:buChar char=\"\u2022\"/><a:defRPr sz=\"1800\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl6pPr><a:lvl7pPr marL=\"2971800\" indent=\"-228600\" algn=\"l\" defTabSz=\"914400\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:lnSpc><a:spcPct val=\"90000\"/></a:lnSpc><a:spcBef><a:spcPts val=\"500\"/></a:spcBef><a:buFont typeface=\"Arial\" panose=\"020B0604020202020204\" pitchFamily=\"34\" charset=\"0\"/><a:buChar char=\"\u2022\"/><a:defRPr sz=\"1800\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl7pPr><a:lvl8pPr marL=\"3429000\" indent=\"-228600\" algn=\"l\" defTabSz=\"914400\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:lnSpc><a:spcPct val=\"90000\"/></a:lnSpc><a:spcBef><a:spcPts val=\"500\"/></a:spcBef><a:buFont typeface=\"Arial\" panose=\"020B0604020202020204\" pitchFamily=\"34\" charset=\"0\"/><a:buChar char=\"\u2022\"/><a:defRPr sz=\"1800\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl8pPr><a:lvl9pPr marL=\"3886200\" indent=\"-228600\" algn=\"l\" defTabSz=\"914400\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:lnSpc><a:spcPct val=\"90000\"/></a:lnSpc><a:spcBef><a:spcPts val=\"500\"/></a:spcBef><a:buFont typeface=\"Arial\" panose=\"020B0604020202020204\" pitchFamily=\"34\" charset=\"0\"/><a:buChar char=\"\u2022\"/><a:defRPr sz=\"1800\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl9pPr></p:bodyStyle><p:otherStyle><a:defPPr><a:defRPr lang=\"en-US\"/></a:defPPr><a:lvl1pPr marL=\"0\" algn=\"l\" defTabSz=\"914400\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:defRPr sz=\"1800\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl1pPr><a:lvl2pPr marL=\"457200\" algn=\"l\" defTabSz=\"914400\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:defRPr sz=\"1800\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl2pPr><a:lvl3pPr marL=\"914400\" algn=\"l\" defTabSz=\"914400\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:defRPr sz=\"1800\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl3pPr><a:lvl4pPr marL=\"1371600\" algn=\"l\" defTabSz=\"914400\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:defRPr sz=\"1800\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl4pPr><a:lvl5pPr marL=\"1828800\" algn=\"l\" defTabSz=\"914400\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:defRPr sz=\"1800\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl5pPr><a:lvl6pPr marL=\"2286000\" algn=\"l\" defTabSz=\"914400\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:defRPr sz=\"1800\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl6pPr><a:lvl7pPr marL=\"2743200\" algn=\"l\" defTabSz=\"914400\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:defRPr sz=\"1800\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl7pPr><a:lvl8pPr marL=\"3200400\" algn=\"l\" defTabSz=\"914400\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:defRPr sz=\"1800\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl8pPr><a:lvl9pPr marL=\"3657600\" algn=\"l\" defTabSz=\"914400\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:defRPr sz=\"1800\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl9pPr></p:otherStyle></p:txStyles></p:sldMaster>", "pres": "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\n<p:presentation xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\" xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\" xmlns:p=\"http://schemas.openxmlformats.org/presentationml/2006/main\" saveSubsetFonts=\"1\" autoCompressPictures=\"0\"><p:sldMasterIdLst><p:sldMasterId id=\"2147483648\" r:id=\"rId1\"/></p:sldMasterIdLst><p:sldIdLst>__SLDIDS__</p:sldIdLst><p:sldSz cx=\"12192000\" cy=\"6858000\"/><p:notesSz cx=\"6858000\" cy=\"9144000\"/><p:defaultTextStyle><a:defPPr><a:defRPr lang=\"en-US\"/></a:defPPr><a:lvl1pPr marL=\"0\" algn=\"l\" defTabSz=\"914400\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:defRPr sz=\"1800\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl1pPr><a:lvl2pPr marL=\"457200\" algn=\"l\" defTabSz=\"914400\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:defRPr sz=\"1800\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl2pPr><a:lvl3pPr marL=\"914400\" algn=\"l\" defTabSz=\"914400\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:defRPr sz=\"1800\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl3pPr><a:lvl4pPr marL=\"1371600\" algn=\"l\" defTabSz=\"914400\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:defRPr sz=\"1800\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl4pPr><a:lvl5pPr marL=\"1828800\" algn=\"l\" defTabSz=\"914400\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:defRPr sz=\"1800\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl5pPr><a:lvl6pPr marL=\"2286000\" algn=\"l\" defTabSz=\"914400\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:defRPr sz=\"1800\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl6pPr><a:lvl7pPr marL=\"2743200\" algn=\"l\" defTabSz=\"914400\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:defRPr sz=\"1800\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl7pPr><a:lvl8pPr marL=\"3200400\" algn=\"l\" defTabSz=\"914400\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:defRPr sz=\"1800\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl8pPr><a:lvl9pPr marL=\"3657600\" algn=\"l\" defTabSz=\"914400\" rtl=\"0\" eaLnBrk=\"1\" latinLnBrk=\"0\" hangingPunct=\"1\"><a:defRPr sz=\"1800\" kern=\"1200\"><a:solidFill><a:schemeClr val=\"tx1\"/></a:solidFill><a:latin typeface=\"+mn-lt\"/><a:ea typeface=\"+mn-ea\"/><a:cs typeface=\"+mn-cs\"/></a:defRPr></a:lvl9pPr></p:defaultTextStyle></p:presentation>", "presProps": "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\n<p:presentationPr xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\" xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\" xmlns:p=\"http://schemas.openxmlformats.org/presentationml/2006/main\"><p:extLst><p:ext uri=\"{E76CE94A-603C-4142-B9EB-6D1370010A27}\"><p14:discardImageEditData xmlns:p14=\"http://schemas.microsoft.com/office/powerpoint/2010/main\" val=\"0\"/></p:ext><p:ext uri=\"{D31A062A-798A-4329-ABDD-BBA856620510}\"><p14:defaultImageDpi xmlns:p14=\"http://schemas.microsoft.com/office/powerpoint/2010/main\" val=\"32767\"/></p:ext><p:ext uri=\"{FD5EFAAD-0ECE-453E-9831-46B23BE46B34}\"><p15:chartTrackingRefBased xmlns:p15=\"http://schemas.microsoft.com/office/powerpoint/2012/main\" val=\"1\"/></p:ext></p:extLst></p:presentationPr>", "viewProps": "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\n<p:viewPr xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\" xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\" xmlns:p=\"http://schemas.openxmlformats.org/presentationml/2006/main\" lastView=\"sldThumbnailView\"><p:normalViewPr><p:restoredLeft sz=\"15611\"/><p:restoredTop sz=\"94675\"/></p:normalViewPr><p:slideViewPr><p:cSldViewPr snapToGrid=\"0\"><p:cViewPr varScale=\"1\"><p:scale><a:sx n=\"119\" d=\"100\"/><a:sy n=\"119\" d=\"100\"/></p:scale><p:origin x=\"856\" y=\"184\"/></p:cViewPr><p:guideLst/></p:cSldViewPr></p:slideViewPr><p:notesTextViewPr><p:cViewPr><p:scale><a:sx n=\"1\" d=\"1\"/><a:sy n=\"1\" d=\"1\"/></p:scale><p:origin x=\"0\" y=\"0\"/></p:cViewPr></p:notesTextViewPr><p:gridSpacing cx=\"72008\" cy=\"72008\"/></p:viewPr>", "tableStyles": "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\n<a:tblStyleLst xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\" def=\"{5C22544A-7EE6-4342-B048-85BDC9FD1C3A}\"/>", "layouts": ["<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\n<p:sldLayout xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\" xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\" xmlns:p=\"http://schemas.openxmlformats.org/presentationml/2006/main\" type=\"obj\" preserve=\"1\"><p:cSld name=\"Title and Content\"><p:spTree><p:nvGrpSpPr><p:cNvPr id=\"1\" name=\"\"/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x=\"0\" y=\"0\"/><a:ext cx=\"0\" cy=\"0\"/><a:chOff x=\"0\" y=\"0\"/><a:chExt cx=\"0\" cy=\"0\"/></a:xfrm></p:grpSpPr><p:sp><p:nvSpPr><p:cNvPr id=\"2\" name=\"Title 1\"><a:extLst><a:ext uri=\"{FF2B5EF4-FFF2-40B4-BE49-F238E27FC236}\"><a16:creationId xmlns:a16=\"http://schemas.microsoft.com/office/drawing/2014/main\" id=\"{B58737D2-C7BE-B1BF-B060-C71C7078B47B}\"/></a:ext></a:extLst></p:cNvPr><p:cNvSpPr><a:spLocks noGrp=\"1\"/></p:cNvSpPr><p:nvPr><p:ph type=\"title\"/></p:nvPr></p:nvSpPr><p:spPr/><p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:r><a:rPr lang=\"en-US\"/><a:t>Click to edit Master title style</a:t></a:r></a:p></p:txBody></p:sp><p:sp><p:nvSpPr><p:cNvPr id=\"3\" name=\"Content Placeholder 2\"><a:extLst><a:ext uri=\"{FF2B5EF4-FFF2-40B4-BE49-F238E27FC236}\"><a16:creationId xmlns:a16=\"http://schemas.microsoft.com/office/drawing/2014/main\" id=\"{2AF465E3-FDEB-00EA-308D-F7C8F445DED9}\"/></a:ext></a:extLst></p:cNvPr><p:cNvSpPr><a:spLocks noGrp=\"1\"/></p:cNvSpPr><p:nvPr><p:ph idx=\"1\"/></p:nvPr></p:nvSpPr><p:spPr/><p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:pPr lvl=\"0\"/><a:r><a:rPr lang=\"en-US\"/><a:t>Click to edit Master text styles</a:t></a:r></a:p><a:p><a:pPr lvl=\"1\"/><a:r><a:rPr lang=\"en-US\"/><a:t>Second level</a:t></a:r></a:p><a:p><a:pPr lvl=\"2\"/><a:r><a:rPr lang=\"en-US\"/><a:t>Third level</a:t></a:r></a:p><a:p><a:pPr lvl=\"3\"/><a:r><a:rPr lang=\"en-US\"/><a:t>Fourth level</a:t></a:r></a:p><a:p><a:pPr lvl=\"4\"/><a:r><a:rPr lang=\"en-US\"/><a:t>Fifth level</a:t></a:r></a:p></p:txBody></p:sp><p:sp><p:nvSpPr><p:cNvPr id=\"4\" name=\"Date Placeholder 3\"><a:extLst><a:ext uri=\"{FF2B5EF4-FFF2-40B4-BE49-F238E27FC236}\"><a16:creationId xmlns:a16=\"http://schemas.microsoft.com/office/drawing/2014/main\" id=\"{B5CF413B-8F57-7F90-3C5F-1310A62E5147}\"/></a:ext></a:extLst></p:cNvPr><p:cNvSpPr><a:spLocks noGrp=\"1\"/></p:cNvSpPr><p:nvPr><p:ph type=\"dt\" sz=\"half\" idx=\"10\"/></p:nvPr></p:nvSpPr><p:spPr/><p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:fld id=\"{7CD00FB6-A8E5-BD48-9393-CFDF7297356C}\" type=\"datetimeFigureOut\"><a:rPr lang=\"en-US\" smtClean=\"0\"/><a:t>12/6/26</a:t></a:fld><a:endParaRPr lang=\"en-US\"/></a:p></p:txBody></p:sp><p:sp><p:nvSpPr><p:cNvPr id=\"5\" name=\"Footer Placeholder 4\"><a:extLst><a:ext uri=\"{FF2B5EF4-FFF2-40B4-BE49-F238E27FC236}\"><a16:creationId xmlns:a16=\"http://schemas.microsoft.com/office/drawing/2014/main\" id=\"{5D53EE8E-426C-C3AE-A86B-7FBC05CC3472}\"/></a:ext></a:extLst></p:cNvPr><p:cNvSpPr><a:spLocks noGrp=\"1\"/></p:cNvSpPr><p:nvPr><p:ph type=\"ftr\" sz=\"quarter\" idx=\"11\"/></p:nvPr></p:nvSpPr><p:spPr/><p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:endParaRPr lang=\"en-US\"/></a:p></p:txBody></p:sp><p:sp><p:nvSpPr><p:cNvPr id=\"6\" name=\"Slide Number Placeholder 5\"><a:extLst><a:ext uri=\"{FF2B5EF4-FFF2-40B4-BE49-F238E27FC236}\"><a16:creationId xmlns:a16=\"http://schemas.microsoft.com/office/drawing/2014/main\" id=\"{510065F2-EF0D-D0DA-C774-80CCE8544250}\"/></a:ext></a:extLst></p:cNvPr><p:cNvSpPr><a:spLocks noGrp=\"1\"/></p:cNvSpPr><p:nvPr><p:ph type=\"sldNum\" sz=\"quarter\" idx=\"12\"/></p:nvPr></p:nvSpPr><p:spPr/><p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:fld id=\"{07660D6A-EA38-4043-BBC0-BD53FD3BAE32}\" type=\"slidenum\"><a:rPr lang=\"en-US\" smtClean=\"0\"/><a:t>\u2039#\u203a</a:t></a:fld><a:endParaRPr lang=\"en-US\"/></a:p></p:txBody></p:sp></p:spTree><p:extLst><p:ext uri=\"{BB962C8B-B14F-4D97-AF65-F5344CB8AC3E}\"><p14:creationId xmlns:p14=\"http://schemas.microsoft.com/office/powerpoint/2010/main\" val=\"461751633\"/></p:ext></p:extLst></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sldLayout>"]};
const PPTX = (() => {
  const FONT_LAB = '<a:latin typeface="Segoe UI Light" panose="020B0502040204020203" pitchFamily="34" charset="0"/><a:cs typeface="Segoe UI Light" panose="020B0502040204020203" pitchFamily="34" charset="0"/>';
  const STYLE_ID = '{8EC20E35-A176-4012-BC5E-935CFFF8708E}'; /* Medium Style 3, sama dengan contoh */
  const NS = 'xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"';
  const HDR = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
  const REL = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  const PKG = 'http://schemas.openxmlformats.org/package/2006/relationships';

  const esc = s => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '');

  /* ---------- ZIP (store, tanpa kompresi) ---------- */
  const CRC_T = (() => {
    const t = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1;
      t[n] = c >>> 0;
    }
    return t;
  })();
  const crc32 = b => {
    let c = 0xFFFFFFFF;
    for (let i = 0; i < b.length; i++) c = CRC_T[(c ^ b[i]) & 0xFF] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  };
  function zip(files) {
    const enc = new TextEncoder();
    const parts = [], central = [];
    let offset = 0;
    const d = new Date();
    const dosTime = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1);
    const dosDate = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
    for (const [name, content] of files) {
      const nm = enc.encode(name);
      const data = typeof content === 'string' ? enc.encode(content) : content;
      const crc = crc32(data);
      const lh = new DataView(new ArrayBuffer(30));
      lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true);
      lh.setUint16(8, 0, true); lh.setUint16(10, dosTime, true); lh.setUint16(12, dosDate, true);
      lh.setUint32(14, crc, true); lh.setUint32(18, data.length, true); lh.setUint32(22, data.length, true);
      lh.setUint16(26, nm.length, true); lh.setUint16(28, 0, true);
      parts.push(new Uint8Array(lh.buffer), nm, data);
      const ch = new DataView(new ArrayBuffer(46));
      ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true);
      ch.setUint16(8, 0x0800, true); ch.setUint16(10, 0, true); ch.setUint16(12, dosTime, true);
      ch.setUint16(14, dosDate, true); ch.setUint32(16, crc, true); ch.setUint32(20, data.length, true);
      ch.setUint32(24, data.length, true); ch.setUint16(28, nm.length, true);
      ch.setUint32(42, offset, true);
      central.push(new Uint8Array(ch.buffer), nm);
      offset += 30 + nm.length + data.length;
    }
    const cSize = central.reduce((s, p) => s + p.length, 0);
    const end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true);
    end.setUint32(12, cSize, true); end.setUint32(16, offset, true);
    const all = [...parts, ...central, new Uint8Array(end.buffer)];
    const out = new Uint8Array(all.reduce((s, p) => s + p.length, 0));
    let o = 0;
    for (const p of all) { out.set(p, o); o += p.length; }
    return out;
  }

  /* ---------- Paket PPTX generik ----------
     t      : { theme, master, layouts:[xml], pres, presProps, viewProps, tableStyles }
     slides : [{ xml, layout: nomor layout (1..), media: [{ rid, name, data }] }]          */
  function pack(t, slides, title) {
    const files = [];
    const nL = t.layouts.length;
    const ct = ['<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>',
      '<Default Extension="xml" ContentType="application/xml"/>',
      '<Default Extension="png" ContentType="image/png"/>',
      '<Default Extension="jpeg" ContentType="image/jpeg"/>',
      '<Default Extension="jpg" ContentType="image/jpeg"/>',
      '<Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/>',
      '<Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/>',
      '<Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>',
      '<Override PartName="/ppt/presProps.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presProps+xml"/>',
      '<Override PartName="/ppt/viewProps.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.viewProps+xml"/>',
      '<Override PartName="/ppt/tableStyles.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.tableStyles+xml"/>',
      '<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>'];
    for (let i = 1; i <= nL; i++) ct.push('<Override PartName="/ppt/slideLayouts/slideLayout' + i + '.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/>');
    slides.forEach((_, i) => ct.push('<Override PartName="/ppt/slides/slide' + (i + 1) + '.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>'));
    files.push(['[Content_Types].xml', HDR + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' + ct.join('') + '</Types>']);
    files.push(['_rels/.rels', HDR + '<Relationships xmlns="' + PKG + '"><Relationship Id="rId1" Type="' + REL + '/officeDocument" Target="ppt/presentation.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>']);
    const now = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
    files.push(['docProps/core.xml', HDR + '<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:dcmitype="http://purl.org/dc/dcmitype/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>' + esc(title) + '</dc:title><dc:creator>Slide Lab Generator</dc:creator><dcterms:created xsi:type="dcterms:W3CDTF">' + now + '</dcterms:created><dcterms:modified xsi:type="dcterms:W3CDTF">' + now + '</dcterms:modified></cp:coreProperties>']);
    let sldIds = '', presRels = '<Relationship Id="rId1" Type="' + REL + '/slideMaster" Target="slideMasters/slideMaster1.xml"/><Relationship Id="rId2" Type="' + REL + '/theme" Target="theme/theme1.xml"/><Relationship Id="rId3" Type="' + REL + '/presProps" Target="presProps.xml"/><Relationship Id="rId4" Type="' + REL + '/viewProps" Target="viewProps.xml"/><Relationship Id="rId5" Type="' + REL + '/tableStyles" Target="tableStyles.xml"/>';
    slides.forEach((_, i) => {
      sldIds += '<p:sldId id="' + (256 + i) + '" r:id="rId' + (11 + i) + '"/>';
      presRels += '<Relationship Id="rId' + (11 + i) + '" Type="' + REL + '/slide" Target="slides/slide' + (i + 1) + '.xml"/>';
    });
    files.push(['ppt/presentation.xml', t.pres.replace('__SLDIDS__', sldIds)]);
    files.push(['ppt/_rels/presentation.xml.rels', HDR + '<Relationships xmlns="' + PKG + '">' + presRels + '</Relationships>']);
    files.push(['ppt/slideMasters/slideMaster1.xml', t.master]);
    let mr = '';
    for (let i = 1; i <= nL; i++) mr += '<Relationship Id="rId' + i + '" Type="' + REL + '/slideLayout" Target="../slideLayouts/slideLayout' + i + '.xml"/>';
    mr += '<Relationship Id="rId' + (nL + 1) + '" Type="' + REL + '/theme" Target="../theme/theme1.xml"/>';
    files.push(['ppt/slideMasters/_rels/slideMaster1.xml.rels', HDR + '<Relationships xmlns="' + PKG + '">' + mr + '</Relationships>']);
    t.layouts.forEach((lx, i) => {
      files.push(['ppt/slideLayouts/slideLayout' + (i + 1) + '.xml', lx]);
      files.push(['ppt/slideLayouts/_rels/slideLayout' + (i + 1) + '.xml.rels', HDR + '<Relationships xmlns="' + PKG + '"><Relationship Id="rId1" Type="' + REL + '/slideMaster" Target="../slideMasters/slideMaster1.xml"/></Relationships>']);
    });
    files.push(['ppt/theme/theme1.xml', t.theme]);
    files.push(['ppt/presProps.xml', t.presProps]);
    files.push(['ppt/viewProps.xml', t.viewProps]);
    files.push(['ppt/tableStyles.xml', t.tableStyles]);
    const mediaDone = new Set();
    slides.forEach((s, i) => {
      files.push(['ppt/slides/slide' + (i + 1) + '.xml', s.xml]);
      let r = '<Relationship Id="rId1" Type="' + REL + '/slideLayout" Target="../slideLayouts/slideLayout' + (s.layout || 1) + '.xml"/>';
      for (const m of s.media || []) {
        r += '<Relationship Id="' + m.rid + '" Type="' + REL + '/image" Target="../media/' + m.name + '"/>';
        if (!mediaDone.has(m.name)) { mediaDone.add(m.name); files.push(['ppt/media/' + m.name, m.data]); }
      }
      files.push(['ppt/slides/_rels/slide' + (i + 1) + '.xml.rels', HDR + '<Relationships xmlns="' + PKG + '">' + r + '</Relationships>']);
    });
    return zip(files);
  }

  const sldWrap = shapes => HDR + '<p:sld ' + NS + '><p:cSld><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>' +
    shapes + '</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sld>';

  /* ---------- Tabel lab (dipakai slide lab dan deck case) ---------- */
  const LN_NONE = n => '<a:' + n + ' w="12700" cmpd="sng"><a:noFill/></a:' + n + '>';
  const LN_BLACK = n => '<a:' + n + ' w="25400" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:srgbClr val="000000"/></a:solidFill><a:prstDash val="solid"/><a:round/><a:headEnd type="none" w="med" len="med"/><a:tailEnd type="none" w="med" len="med"/></a:' + n + '>';

  function cell(text, o) {
    const sz = o.sz;
    const clr = o.header ? '<a:schemeClr val="bg1"/>' : o.red ? '<a:srgbClr val="FF0000"/>' : '<a:schemeClr val="tx1"/>';
    const font = o.font || FONT_LAB;
    const rpr = '<a:rPr lang="en-US" sz="' + sz + '" b="' + (o.bold ? 1 : 0) + '" dirty="0"><a:solidFill>' + clr + '</a:solidFill>' + font + '</a:rPr>';
    const run = text === '' || text == null
      ? '<a:endParaRPr lang="en-US" sz="' + sz + '" b="0" dirty="0"><a:solidFill>' + clr + '</a:solidFill>' + font + '</a:endParaRPr>'
      : '<a:r>' + rpr + '<a:t>' + esc(text) + '</a:t></a:r>';
    const fill = o.header ? '<a:solidFill><a:srgbClr val="000000"/></a:solidFill>'
      : o.band ? '<a:solidFill><a:srgbClr val="E7E7E7"/></a:solidFill>' : '<a:solidFill><a:srgbClr val="FFFFFF"/></a:solidFill>';
    const m = o.mar;
    return '<a:tc><a:txBody><a:bodyPr/><a:lstStyle/><a:p><a:pPr algn="' + o.algn + '"/>' + run + '</a:p></a:txBody>' +
      '<a:tcPr marL="' + m + '" marR="' + m + '" marT="' + Math.round(m * 0.6) + '" marB="' + Math.round(m * 0.6) + '" anchor="ctr" horzOverflow="overflow">' +
      LN_NONE('lnL') + LN_NONE('lnR') + LN_NONE('lnT') + (o.last ? LN_BLACK('lnB') : LN_NONE('lnB')) + fill + '</a:tcPr></a:tc>';
  }

  function table(id, x, y, cols, rowH, sz, mar, dates, rows, markAbn, font) {
    const W = cols.reduce((a, b) => a + b, 0);
    let xml = '<p:graphicFrame><p:nvGraphicFramePr><p:cNvPr id="' + id + '" name="Table ' + id + '"/><p:cNvGraphicFramePr><a:graphicFrameLocks noGrp="1"/></p:cNvGraphicFramePr><p:nvPr/></p:nvGraphicFramePr>' +
      '<p:xfrm><a:off x="' + Math.round(x) + '" y="' + Math.round(y) + '"/><a:ext cx="' + W + '" cy="' + rowH * (rows.length + 1) + '"/></p:xfrm>' +
      '<a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/table"><a:tbl><a:tblPr firstRow="1" bandRow="1"><a:tableStyleId>' + STYLE_ID + '</a:tableStyleId></a:tblPr><a:tblGrid>' +
      cols.map(w => '<a:gridCol w="' + w + '"/>').join('') + '</a:tblGrid>';
    xml += '<a:tr h="' + rowH + '">' + ['Lab', 'Normal', ...dates].map(t => cell(t, { sz, mar, font, header: true, algn: 'ctr' })).join('') + '</a:tr>';
    rows.forEach((r, i) => {
      const base = { sz, mar, font, band: i % 2 === 0, last: i === rows.length - 1 };
      xml += '<a:tr h="' + rowH + '">' + cell(r.name, { ...base, algn: 'l' }) + cell(r.normal, { ...base, algn: 'ctr' }) +
        dates.map((_, k) => cell(r.values[k] == null ? '' : r.values[k], { ...base, algn: 'ctr', red: markAbn && r.flags && r.flags[k] })).join('') + '</a:tr>';
    });
    return xml + '</a:tbl></a:graphicData></a:graphic></p:graphicFrame>';
  }

  /* Satu atau dua tabel lab di dalam area {x, y, w, h} */
  function labTables(o) {
    const dates = o.dates, rows = o.rows, k = dates.length;
    const compact = k >= 2;
    const cLab = compact ? 1250000 : 1350000;
    const cNorm = compact ? 1450000 : 1600000;
    const cDate = k === 1 ? 1450000 : k === 2 ? 1100000 : 950000;
    const baseCols = [cLab, cNorm, ...dates.map(() => cDate)];
    const baseW = baseCols.reduce((a, b) => a + b, 0);
    const groups = rows.length <= 13 ? [rows] : [rows.slice(0, Math.ceil(rows.length / 2)), rows.slice(Math.ceil(rows.length / 2))];
    const GAP0 = 380000;
    const natural = groups.length * baseW + (groups.length - 1) * GAP0;
    const scale = Math.min(1, o.w / natural);
    const cols = baseCols.map(c => Math.round(c * scale));
    const W = cols.reduce((a, b) => a + b, 0);
    const GAP = Math.round(GAP0 * scale);
    const per = groups[0].length;
    const rowH = Math.min(Math.round(418929 * Math.max(scale, 0.75)), Math.floor(o.h / (per + 1)));
    let sz = Math.min(1600, Math.floor(rowH / 26180) * 100, Math.floor(1600 * scale / 100) * 100);
    if (compact) sz = Math.min(sz, Math.floor(1400 * Math.max(scale, 0.8) / 100) * 100);
    sz = Math.max(sz, 800);
    const mar = Math.round(56735 * Math.max(scale, 0.7));
    const totalW = groups.length * W + (groups.length - 1) * GAP;
    let x = o.x + Math.round((o.w - totalW) / 2);
    let xml = '';
    groups.forEach((g, i) => {
      xml += table((o.id || 3) + i, x, o.y, cols, rowH, sz, mar, dates, g, o.markAbnormal, o.font);
      x += W + GAP;
    });
    return xml;
  }

  /* ---------- Deck lab (format contoh hasil_Lab.pptx) ---------- */
  function labTitleShape(text) {
    return '<p:sp><p:nvSpPr><p:cNvPr id="2" name="Title 1"/><p:cNvSpPr txBox="1"><a:spLocks/></p:cNvSpPr><p:nvPr/></p:nvSpPr>' +
      '<p:spPr><a:xfrm><a:off x="247649" y="142559"/><a:ext cx="11728575" cy="713237"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:solidFill><a:schemeClr val="tx1"/></a:solidFill></p:spPr>' +
      '<p:txBody><a:bodyPr vert="horz" lIns="91440" tIns="45720" rIns="91440" bIns="45720" rtlCol="0" anchor="ctr"><a:normAutofit/></a:bodyPr>' +
      '<a:lstStyle><a:lvl1pPr algn="l" defTabSz="914400" rtl="0" eaLnBrk="1" latinLnBrk="0" hangingPunct="1"><a:lnSpc><a:spcPct val="90000"/></a:lnSpc><a:spcBef><a:spcPct val="0"/></a:spcBef><a:buNone/><a:defRPr sz="4400" kern="1200"><a:solidFill><a:schemeClr val="tx1"/></a:solidFill><a:latin typeface="+mj-lt"/><a:ea typeface="+mj-ea"/><a:cs typeface="+mj-cs"/></a:defRPr></a:lvl1pPr></a:lstStyle>' +
      '<a:p><a:pPr algn="ctr"/><a:r><a:rPr lang="en-US" b="1" dirty="0"><a:solidFill><a:schemeClr val="bg1"/></a:solidFill><a:latin typeface="+mn-lt"/><a:cs typeface="Segoe UI Light" panose="020B0502040204020203" pitchFamily="34" charset="0"/></a:rPr>' +
      '<a:t>' + esc(text) + '</a:t></a:r></a:p></p:txBody></p:sp>';
  }

  /* opts: { title, dates:[str], rows:[{name, normal, values:[str], flags:[bool]}], markAbnormal } */
  function buildLab(opts) {
    const MAX_PER_SLIDE = 32;
    const chunks = [];
    for (let i = 0; i < opts.rows.length; i += MAX_PER_SLIDE) chunks.push(opts.rows.slice(i, i + MAX_PER_SLIDE));
    if (!chunks.length) chunks.push([]);
    const slides = chunks.map((rows, i) => ({
      layout: 1,
      xml: sldWrap(labTitleShape(chunks.length > 1 && i > 0 ? opts.title + ' (lanjutan)' : opts.title) +
        labTables({ x: 0, y: 902204, w: 12192000, h: 5862661, dates: opts.dates, rows, markAbnormal: opts.markAbnormal })),
    }));
    return pack(TPL_LAB, slides, opts.title);
  }
  return { buildLab };
})();
  const norm = s => String(s == null ? '' : s).replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
  const key = s => norm(s).toLowerCase().replace(/[^a-z0-9]/g, '');
  const digits = s => String(s || '').replace(/\D/g, '');
  const escH = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  function parseTgl(s) {
    s = norm(s);
    let m = s.match(/(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{4})(?:\D+(\d{1,2}):(\d{2})(?::(\d{2}))?)?/);
    if (m) return { d: +m[1], mo: +m[2], y: +m[3], t: (+m[4] || 0) * 3600 + (+m[5] || 0) * 60 + (+m[6] || 0) };
    m = s.match(/(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})(?:\D+(\d{1,2}):(\d{2})(?::(\d{2}))?)?/);
    if (m) return { d: +m[3], mo: +m[2], y: +m[1], t: (+m[4] || 0) * 3600 + (+m[5] || 0) * 60 + (+m[6] || 0) };
    return null;
  }
  const pad = n => String(n).padStart(2, '0');
  const dayKey = p => p ? p.y + pad(p.mo) + pad(p.d) : '0';
  const dayLabel = p => p ? pad(p.d) + '/' + pad(p.mo) + '/' + String(p.y).slice(-2) : '?';

  /* ===================== PEMETAAN PARAMETER ===================== */
  /* Urutan dan nama sesuai slide contoh */
  const PARAMS = [
    { id: 'Hb', re: /^(hemoglobin|haemoglobin|hgb|hb)\b/, ex: /a1c|glik|glyc|hbs|hbe/ },
    { id: 'Leukosit', re: /^((jumlah|angka|hitung)\s+)?(leukosit|lekosit|leukocyte|leucocyte|wbc)\b/, ex: /urin|sedimen|feses|esterase/ },
    { id: 'Eritrosit', re: /^((jumlah|angka|hitung)\s+)?(eritrosit|erytrosit|erythrocyte|rbc)\b/, ex: /urin|sedimen|feses|led|laju|morfologi/ },
    { id: 'Trombosit', re: /^((jumlah|angka|hitung)\s+)?(trombosit|thrombosit|thrombocyte|platelet|plt)\b/, ex: /agregasi|morfologi/ },
    { id: 'Hematokrit', re: /^(hematokrit|haematokrit|hematocrit|hct|hmt)\b/ },
    { id: 'Neutrofil', re: /^(neutrofil|netrofil|neutrophil|neut)\b/, ex: /batang|stab|abs|#|jumlah|count/, pct: true },
    { id: 'Limfosit', re: /^(limfosit|lymphocyte|lymph|lym)\b/, ex: /abs|#|jumlah|count|atipik|plasma/, pct: true },
    { id: 'Monosit', re: /^(monosit|monocyte|mono)\b/, ex: /abs|#|jumlah|count/, pct: true },
    { id: 'Eosinofil', re: /^(eosinofil|eosinophil|eos)\b/, ex: /abs|#|jumlah|count/, pct: true },
    { id: 'Basofil', re: /^(basofil|basophil|baso)\b/, ex: /abs|#|jumlah|count/, pct: true },
    { id: 'Albumin', re: /^albumin\b/, ex: /urin|mikro|globulin\s*ratio|rasio/ },
    { id: 'SGOT', re: /\b(sgot|ast)\b|aspartat/ },
    { id: 'SGPT', re: /\b(sgpt|alt)\b|alanin/ },
    { id: 'BUN', re: /^(bun|blood urea nitrogen)\b/ },
    { id: 'Creatinin', re: /^(kreatinin|creatinin|creatinine)\b/, ex: /urin|klirens|clearance|rasio|ratio/ },
    { id: 'PPT', re: /^(ppt|pt|protrombin|prothrombin|plasma prothrombin)\b/, ex: /kontrol|control|inr|aptt|ptt/ },
    { id: 'APTT', re: /^(aptt|ptt|activated partial)\b/, ex: /kontrol|control/ },
    { id: 'INR', re: /\binr\b/ },
    { id: 'Natrium', re: /^(natrium|sodium|na)\b/, ex: /urin/ },
    { id: 'Kalium', re: /^(kalium|potassium|k)\b/, ex: /urin/ },
    { id: 'Klorida', re: /^(klorida|chlorida|chloride|cl)\b/, ex: /urin/ },
    { id: 'GDS', re: /^gds\b|^(glukosa|gula)( darah)? (sewaktu|acak)|^glukosa darah$|^(glukosa|glucose)$/, ex: /puasa|2 ?jam|pp\b|urin/ },
    { id: 'HbsAg', re: /hbs\s*-?\s*ag/, ex: /anti/ },
    { id: 'Anti HCV', re: /hcv/ },
    { id: 'HIV', re: /\bhiv\b/ },
  ];
  /* Pemeriksaan lain yang otomatis dicentang di pratinjau */
  const RELEVANT = /\bcrp\b|hs-?crp|\bled\b|laju endap|\besr\b|procalcitonin|prokalsitonin|ureum|\burea\b|kalsium|calcium|\bca\b|magnesium|\bmg\b|fosfat|fosfor|asam urat|uric|a1c|puasa|2 ?jam|bilirubin|alkali|\balp\b|\bggt\b|gamma|d-?dimer|fibrinogen|laktat|lactate|golongan darah|gol\.? darah|rhesus|protein total|globulin|\bck\b|cpk|\bldh\b|troponin|ferritin|egfr/;

  function classify(name, unit) {
    const n = norm(name).toLowerCase();
    if (unit && /lp[bk]|\/lp|hpf|lpf/i.test(unit)) return -1; /* sedimen urin */
    for (let i = 0; i < PARAMS.length; i++) {
      const p = PARAMS[i];
      if (!p.re.test(n) || (p.ex && p.ex.test(n))) continue;
      if (p.pct && unit && !/%/.test(unit)) continue; /* hitung jenis absolut -> bukan baris utama */
      return i;
    }
    return -1;
  }

  function cleanVal(v) {
    let s = norm(v);
    let flag = false;
    const m = s.match(/^([<>]=?\s*)?(-?\d+(?:[.,]\d+)?)\s*(\(?\s*[HLhl*]{1,2}\s*\)?|\*+)?$/);
    if (m) {
      flag = !!m[3];
      s = (m[1] ? m[1].replace(/\s+/g, '') + ' ' : '') + m[2].replace(/^(\d+),(\d+)$/, '$1.$2');
    }
    if (/^non[\s-]*reaktif$/i.test(s)) s = 'NR';
    else if (/^reaktif$/i.test(s)) s = 'R';
    return { v: s, flag };
  }

  function cleanRef(ref, sex) {
    let s = norm(ref);
    const male = /^l/i.test(sex || ''), female = /^p|^w/i.test(sex || '');
    const rng = '([<>]=?\\s*)?\\d+(?:[.,]\\d+)?(?:\\s*[-\\u2013]\\s*\\d+(?:[.,]\\d+)?)?';
    const ml = s.match(new RegExp('(?:^|[^a-z])(?:l|lk|laki(?:-laki)?|pria|male)\\s*[:=]?\\s*(' + rng + ')', 'i'));
    const fm = s.match(new RegExp('(?:^|[^a-z])(?:p|pr|w|perempuan|wanita|female)\\s*[:=]?\\s*(' + rng + ')', 'i'));
    if (ml && fm) s = male ? ml[1] : female ? fm[1] : s;
    s = s.replace(/(\d)\s*[-\u2013]\s*(?=\d)/g, '$1 \u2013 ').replace(/(\d),(\d)/g, '$1.$2');
    if (/^non[\s-]*reaktif$/i.test(s)) s = 'NR';
    return s.trim();
  }

  const numOf = s => { const m = String(s == null ? '' : s).replace(',', '.').match(/-?\d+(?:\.\d+)?/); return m ? parseFloat(m[0]) : NaN; };
  const refRange = ref => {
    const r = String(ref || '').replace(',', '.');
    let m = r.match(/^(-?\d+(?:\.\d+)?)\s*[\u2013-]\s*(-?\d+(?:\.\d+)?)/);
    if (m) return { lo: +m[1], hi: +m[2] };
    m = r.match(/^<\s*=?\s*(\d+(?:\.\d+)?)/);
    if (m) return { lo: -Infinity, hi: +m[1], strict: true };
    m = r.match(/^>\s*=?\s*(\d+(?:\.\d+)?)/);
    if (m) return { lo: +m[1], hi: Infinity, strict: true };
    return null;
  };
  /* 'H' tinggi, 'L' rendah, 'R' reaktif/positif, '' normal/tidak bisa dinilai */
  function dirOf(v, ref) {
    const s = String(v == null ? '' : v).trim();
    if (!s) return '';
    const r = String(ref || '').trim();
    if (/^(nr|non[\s-]*reaktif|negatif)$/i.test(r) && /^(r|reaktif|positif|\+)/i.test(s)) return 'R';
    const x = numOf(s.replace(/^[<>]=?\s*/, ''));
    const rg = refRange(r);
    if (!rg || isNaN(x)) return '';
    if (rg.strict) return x >= rg.hi ? 'H' : x <= rg.lo ? 'L' : '';
    return x > rg.hi ? 'H' : x < rg.lo ? 'L' : '';
  }
  const isAbnormal = (v, ref) => dirOf(v, ref) !== '';

  /* ===================== KESAN LAB OTOMATIS (hanya di layar) ===================== */
  const TERMS = {
    Hb: { H: 'Hb meningkat' }, Leukosit: { L: 'Leukopenia', H: 'Leukositosis' }, Eritrosit: { H: 'Eritrositosis' },
    Trombosit: { L: 'Trombositopenia', H: 'Trombositosis' }, Hematokrit: { H: 'Hematokrit meningkat' },
    Neutrofil: { L: 'Neutropenia relatif', H: 'Neutrofilia' }, Limfosit: { L: 'Limfopenia', H: 'Limfositosis' },
    Monosit: { H: 'Monositosis' }, Eosinofil: { H: 'Eosinofilia' }, Basofil: { H: 'Basofilia' },
    Albumin: { L: 'Hipoalbuminemia', H: 'Albumin meningkat' }, BUN: { H: 'Peningkatan BUN' }, Creatinin: { H: 'Peningkatan kreatinin' },
    PPT: { H: 'Pemanjangan PPT' }, APTT: { H: 'Pemanjangan APTT' }, INR: { H: 'INR meningkat' },
    Natrium: { L: 'Hiponatremia', H: 'Hipernatremia' }, Kalium: { L: 'Hipokalemia', H: 'Hiperkalemia' },
    Klorida: { L: 'Hipokloremia', H: 'Hiperkloremia' }, GDS: { L: 'Hipoglikemia', H: 'Hiperglikemia' },
    HbsAg: { R: 'HBsAg reaktif' }, 'Anti HCV': { R: 'Anti HCV reaktif' }, HIV: { R: 'HIV reaktif' },
  };
  function ageAt(lahir, p) {
    const b = parseTgl(lahir);
    if (!b || !p) return NaN;
    let a = p.y - b.y;
    if (p.mo < b.mo || (p.mo === b.mo && p.d < b.d)) a--;
    return a;
  }
  function egfrCkdEpi2021(scr, age, female) {
    const k = female ? 0.7 : 0.9, a = female ? -0.241 : -0.302;
    return 142 * Math.pow(Math.min(scr / k, 1), a) * Math.pow(Math.max(scr / k, 1), -1.2) * Math.pow(0.9938, age) * (female ? 1.012 : 1);
  }
  /* rows: [{canon:'Hb'|'' , name, normal, values[], checked}], dates: label, ps: tanggal per kolom */
  function kesanLab(rows, dates, ps, sex, lahir) {
    const latest = r => { for (let k = r.values.length - 1; k >= 0; k--) if (String(r.values[k]).trim()) return { v: String(r.values[k]).trim(), k }; return null; };
    const tag = (lv) => lv.v + (dates.length > 1 && lv.k !== dates.length - 1 ? ', ' + dates[lv.k] : '');
    const used = rows.filter(r => r.checked);
    const byId = id => used.find(r => r.canon === id);
    const anyRow = re => rows.find(r => re.test(r.name.toLowerCase().trim()));
    const out = [];
    let nNormal = 0;
    const handled = new Set();
    const special = new Map(); /* baris yang kesannya disusun khusus (anemia, transaminase) */

    /* Anemia + morfologi (MCV/MCH dari semua baris) */
    const hb = byId('Hb');
    if (hb) {
      const lv = latest(hb);
      if (lv && dirOf(lv.v, hb.normal) === 'L') {
        const x = numOf(lv.v);
        let t = 'Anemia ' + (x < 8 ? 'berat' : x < 11 ? 'sedang' : 'ringan');
        const mcv = anyRow(/^mcv\b/), mch = anyRow(/^mch\b(?!c)/);
        const m1 = mcv && latest(mcv), m2 = mch && latest(mch);
        if (m1 || m2) {
          const dv = m1 ? dirOf(m1.v, mcv.normal) : '';
          const dh = m2 ? dirOf(m2.v, mch.normal) : '';
          if (m1) t += dv === 'L' ? ' mikrositik' : dv === 'H' ? ' makrositik' : ' normositik';
          if (m2) t += dh === 'L' ? ' hipokromik' : ' normokromik';
        }
        special.set(hb, t + ' (Hb ' + tag(lv) + ')');
      }
    }
    /* Transaminase digabung */
    const ot = byId('SGOT'), pt = byId('SGPT');
    const tr = [];
    let xUln = 0;
    for (const r of [ot, pt]) {
      const lv = r && latest(r);
      if (!lv) continue;
      handled.add(r);
      if (dirOf(lv.v, r.normal) === 'H') {
        tr.push(r.canon + ' ' + tag(lv));
        const rg = refRange(r.normal);
        if (rg && isFinite(rg.hi) && rg.hi > 0) xUln = Math.max(xUln, numOf(lv.v) / rg.hi);
      } else nNormal++;
    }
    if (tr.length) special.set(ot || pt, 'Peningkatan transaminase' + (xUln >= 3 ? ' > 3x batas atas' : '') + ' (' + tr.join(', ') + ')');

    for (const r of used) {
      if (special.has(r)) { out.push(special.get(r)); continue; }
      if (handled.has(r)) continue;
      const lv = latest(r);
      if (!lv) continue;
      const d = dirOf(lv.v, r.normal);
      if (!d) { if (refRange(r.normal) || /^(nr|negatif)$/i.test(r.normal)) nNormal++; continue; }
      let t = r.canon && TERMS[r.canon] ? TERMS[r.canon][d] : null;
      if (!t && r.canon) continue; /* mis. eosinofil rendah: tidak dilaporkan */
      if (!t) t = r.name + (d === 'H' ? ' meningkat' : d === 'L' ? ' menurun' : ' reaktif');
      out.push(t + (d === 'R' ? '' : ' (' + tag(lv) + ')'));
    }
    const nAbn = out.length;

    /* eGFR (dewasa) */
    const cr = byId('Creatinin');
    const female = /^p|^w/i.test(sex || ''), male = /^l/i.test(sex || '');
    if (cr && (female || male)) {
      const lv = latest(cr);
      let scr = lv ? numOf(lv.v) : NaN;
      if (scr > 20) scr = scr / 88.4; /* bila satuan umol/L */
      const age = ageAt(lahir, ps[lv ? lv.k : ps.length - 1]);
      if (!isNaN(scr) && scr > 0 && age >= 18) {
        const e = egfrCkdEpi2021(scr, age, female);
        const g = e >= 90 ? 'G1' : e >= 60 ? 'G2' : e >= 45 ? 'G3a' : e >= 30 ? 'G3b' : e >= 15 ? 'G4' : 'G5';
        out.push('eGFR ' + Math.round(e) + ' mL/min/1.73m\u00b2 (CKD-EPI 2021, ' + g + ')');
      }
    }
    if (!nAbn) return ['Hasil lab dalam batas normal.'].concat(out);
    if (nNormal) out.splice(nAbn, 0, 'Parameter lain dalam batas normal.');
    return out;
  }

  /* Gabungkan hasil beberapa order (per tanggal) jadi baris tabel */
  function mergeResults(groups, sex) {
    const rows = new Map();
    const order = [];
    groups.forEach((grp, k) => {
      for (const items of grp.orders) {
        const seenCanon = new Set();
        for (const it of items) {
          let ci = classify(it.name, it.unit);
          if (ci >= 0 && seenCanon.has(ci)) ci = -1; /* nama sama muncul dua kali (mis. leukosit urin) */
          if (ci >= 0) seenCanon.add(ci);
          const id = ci >= 0 ? 'c' + ci : 'x' + key(it.name) + '|' + key(it.unit);
          let row = rows.get(id);
          if (!row) {
            row = {
              id, canon: ci,
              name: ci >= 0 ? PARAMS[ci].id : it.name + (/^(neutrofil|netrofil|limfosit|monosit|eosinofil|basofil)$/i.test(it.name) && it.unit ? ' (' + it.unit + ')' : ''),
              normal: '', unit: it.unit || '', values: groups.map(() => ''), flags: groups.map(() => false),
            };
            rows.set(id, row);
            order.push(id);
          }
          const cv = cleanVal(it.hasil);
          if (cv.v) { row.values[k] = cv.v; row.flags[k] = cv.flag; }
          const ref = cleanRef(it.ruj, sex);
          if (ref) row.normal = ref;
        }
      }
    });
    const all = order.map(id => rows.get(id));
    all.forEach(r => {
      r.flags = r.values.map((v, k) => !!v && (r.flags[k] || isAbnormal(v, r.normal)));
      r.checked = r.canon >= 0 || RELEVANT.test(r.name.toLowerCase());
    });
    const canon = all.filter(r => r.canon >= 0).sort((a, b) => a.canon - b.canon);
    const extra = all.filter(r => r.canon < 0);
    return canon.concat(extra);
  }
  const usefulItems = items => items.some(it => classify(it.name, it.unit) >= 0 || RELEVANT.test(norm(it.name).toLowerCase()));
  function downloadBytes(bytes, fname) {
    const blob = new Blob([bytes], { type: 'application/vnd.openxmlformats-officedocument.presentationml.presentation' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = fname.replace(/[^A-Za-z0-9 ._-]/g, '').replace(/\s+/g, ' ').trim();
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 5000);
  }
  function copyText(txt, done) {
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, () => fallbackCopy(txt, done));
    else fallbackCopy(txt, done);
  }
  function fallbackCopy(txt, done) {
    const ta = document.createElement('textarea');
    ta.value = txt;
    ta.style.cssText = 'position:fixed;left:-9999px';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { console.log(txt); }
    ta.remove();
  }
  /* ===================== EDITOR TABEL LAB (dipakai di HLR dan EMR) =====================
     data: { dates:[label], ps:[tanggal], rows:[{canon:'Hb'|'' , name, normal, values, checked}], sex, lahir }
     Mengembalikan { read(), picked(), kesanText() }                                              */
  function labEditor(host, data, onChange) {
    const dates = data.dates, ps = data.ps || [];
    const head = '<tr><th style="width:28px"></th><th style="width:22%">Lab</th><th style="width:22%">Normal</th>' + dates.map((d, k) => '<th class="dc" data-k="' + k + '">' + escH(d) + '</th>').join('') + '</tr>';
    let body = '', sepDone = false;
    const rows = data.rows.slice().sort((a, b) => (a.canon ? 0 : 1) - (b.canon ? 0 : 1));
    rows.forEach((r, i) => {
      if (!r.canon && !sepDone) {
        body += '<tr class="sep"><td colspan="' + (3 + dates.length) + '">Pemeriksaan lain (centang untuk dimasukkan)</td></tr>';
        sepDone = true;
      }
      body += '<tr data-i="' + i + '" data-canon="' + escH(r.canon || '') + '" class="' + (r.checked ? '' : 'off') + '">' +
        '<td><input type="checkbox" class="ck"' + (r.checked ? ' checked' : '') + '></td>' +
        '<td><input type="text" class="n" value="' + escH(r.name) + '"></td>' +
        '<td><input type="text" class="r" value="' + escH(r.normal) + '" style="text-align:center"></td>' +
        dates.map((_, k) => '<td class="dc" data-k="' + k + '"><input type="text" class="v" data-k="' + k + '" value="' + escH(r.values[k] || '') + '" style="text-align:center"></td>').join('') +
        '</tr>';
    });
    const nCanon = rows.filter(r => r.canon).length;
    host.innerHTML = '<div class="lcd-kesan"><div class="hd"><span><b>Kesan lab</b> (otomatis dari baris yang dicentang; hanya tampil di sini, tidak masuk PPTX)</span><button class="lcd-btn sec lcd-kesan-copy">Salin</button></div><ul class="lcd-kesan-list"></ul></div>' +
      '<div style="margin-bottom:8px;font-size:12px;color:#555">' + nCanon + ' parameter standar ditemukan. Semua isian bisa diedit. Nilai merah = di luar rentang normal. Kolom tanggal yang kosong tidak ikut ke PPTX.</div>' +
      '<div class="lcd-lab"><table><thead>' + head + '</thead><tbody>' + body + '</tbody></table></div>';
    const read = () => [...host.querySelectorAll('tbody tr[data-i]')].map(tr => ({
      tr,
      canon: tr.dataset.canon || '',
      checked: tr.querySelector('.ck').checked,
      name: tr.querySelector('.n').value.trim(),
      normal: tr.querySelector('.r').value.trim(),
      values: [...tr.querySelectorAll('.v')].map(i => i.value.trim()),
    }));
    let kesanText = '';
    const refresh = () => {
      const rs = read();
      for (const r of rs) {
        r.tr.classList.toggle('off', !r.checked);
        r.tr.querySelectorAll('.v').forEach((inp, k) => inp.classList.toggle('f', isAbnormal(r.values[k], r.normal)));
      }
      dates.forEach((_, k) => {
        const empty = !rs.some(r => r.checked && r.values[k]);
        host.querySelectorAll('.dc[data-k="' + k + '"]').forEach(el => { el.style.display = empty ? 'none' : ''; });
      });
      const lines = kesanLab(rs, dates, ps, data.sex, data.lahir);
      host.querySelector('.lcd-kesan-list').innerHTML = lines.map(l => '<li>' + escH(l) + '</li>').join('');
      kesanText = 'Kesan lab (' + (dates[dates.length - 1] || '') + '):\n' + lines.map(l => '- ' + l).join('\n');
      if (onChange) onChange(rs);
    };
    host.querySelector('tbody').addEventListener('input', refresh);
    host.querySelector('tbody').addEventListener('change', refresh);
    host.querySelector('.lcd-kesan-copy').onclick = () => {
      const b = host.querySelector('.lcd-kesan-copy');
      copyText(kesanText, () => { b.textContent = 'Tersalin'; setTimeout(() => { b.textContent = 'Salin'; }, 1500); });
    };
    refresh();
    /* baris tercentang + kolom tanggal yang berisi saja, siap untuk PPTX */
    const picked = () => {
      const pk = read().filter(r => r.checked && r.name);
      const keep = dates.map((_, k) => k).filter(k => pk.some(r => r.values[k]));
      return {
        dates: keep.map(k => dates[k]), keep,
        rows: pk.map(r => { const values = keep.map(k => r.values[k]); return { name: r.name, normal: r.normal, values, flags: values.map(v => isAbnormal(v, r.normal)) }; }),
      };
    };
    return { read, picked, kesanText: () => kesanText };
  }

  /* hasil mergeResults -> baris editor */
  const editorRows = merged => merged.map(r => ({ canon: r.canon >= 0 ? PARAMS[r.canon].id : '', name: r.name, normal: r.normal, values: r.values, checked: r.checked }));

  return { PPTX, norm, digits, pad, parseTgl, dayKey, dayLabel, mergeResults, usefulItems, labEditor, editorRows, downloadBytes };
  }

  // =====================================================================
  //      LAB SENSUS (dari script "Lab Sensus HLR" v1.4.0): banyak pasien sekaligus
  // =====================================================================
  function labSensusModule(lebar) {

  /* ---------- Pengaturan yang boleh diubah ---------- */
  const PARALEL = 3;                 // pasien yang diambil bersamaan
  const PARALEL_ORDER = 3;           // order yang dibuka bersamaan per pasien
  const MAKS_ORDER = 200;            // batas order yang dibuka per pasien
  const SINGKAT_NAMA = false;        // true: kata ketiga dst. jadi inisial, mis. Anas Subuh M
  // Kondisi dari nilai TERBARU: [label, kondisi bila rendah, kondisi bila tinggi], dibanding nilai rujukan HLR
  const KONDISI = [
    ['HB', 'Anemia', ''], ['AL', 'Leukopenia', 'Leukositosis'], ['AT', 'Trombositopenia', 'Trombositosis'],
    ['ALB', 'Hipoalbuminemia', ''], ['NA', 'Hiponatremia', 'Hipernatremia'], ['K', 'Hipokalemia', 'Hiperkalemia'],
    ['CL', 'Hipokloremia', 'Hiperkloremia'], ['CA', 'Hipokalsemia', 'Hiperkalsemia'], ['MG', 'Hipomagnesemia', 'Hipermagnesemia'],
    ['FOSFAT', 'Hipofosfatemia', 'Hiperfosfatemia'], ['GDS', 'Hipoglikemia', 'Hiperglikemia'], ['GLU', 'Hipoglikemia', 'Hiperglikemia'],
    ['CR', '', 'Kreatinin meningkat'], ['BUN', '', 'BUN meningkat'], ['GOT', '', 'Enzim hati meningkat'], ['GPT', '', 'Enzim hati meningkat'],
    ['BILTOT', '', 'Hiperbilirubinemia'], ['AU', '', 'Hiperurisemia'], ['PPT', '', 'PPT memanjang'], ['APTT', '', 'APTT memanjang'],
    ['CRP', '', 'CRP meningkat'], ['PCT', '', 'Prokalsitonin meningkat']
  ];
  const RUJUKAN_TETAP = { GDS: [70, 199], GLU: [70, 199] };   // gula: < 70 dan >= 200
  // [label di sensus, pola nama pemeriksaan di HLR]; urutan = urutan tulisan
  const PETA = [
    ['AE', /^(eritrosit|rbc)$/], ['HB', /^(hemoglobin|hb)$/], ['HCT', /^(hematokrit|hct)$/],
    ['AL', /^(leukosit|wbc)$/], ['AT', /^(trombosit|plt)$/], ['KED', /^(ked|led|(laju|kecepatan) endap darah.*)$/],
    ['ABO', /^golongan darah( abo)?$/], ['RH', /^(golongan darah )?rh(esus)?$/],
    ['PPT', /^(ppt|pt)$/], ['INR', /^inr$/], ['APTT', /^aptt$/],
    ['D-DIMER', /^d-? ?dimer.*$/], ['FIBRINOGEN', /^fibrinogen$/],
    ['ALB', /^albumin$/], ['PROTEIN TOTAL', /^(protein total|total protein)$/], ['GLOBULIN', /^globulin$/],
    ['BILTOT', /^bilirubin total$/], ['BILDIREK', /^bilirubin dire[kc]t?$/], ['BILINDIREK', /^bilirubin indire[kc]t?$/],
    ['GOT', /^(sgot|ast|sgot ?\/ ?ast)$/], ['GPT', /^(sgpt|alt|sgpt ?\/ ?alt)$/],
    ['ALP', /^(alp|alkali(ne|n)? (fosfatase|phosphatase)|fosfatase alkali)$/], ['GGT', /^(ggt|gamma ?gt)$/], ['LDH', /^ldh$/],
    ['BUN', /^bun$/], ['CR', /^(kreatinin|creatinin(e)?)$/], ['AU', /^asam urat$/],
    ['GDS', /^(glukosa sewaktu|gds|gula darah sewaktu)$/], ['GDP', /^(glukosa puasa|gdp)$/], ['GD2PP', /^glukosa 2 ?jam.*$/],
    ['GLU', /^(glukosa|glucose|glukosa (poct|stik|darah)|poct glu.*|gula darah)$/], ['HBA1C', /^hb ?a1c.*$/],
    ['NA', /^(natrium|na)$/], ['K', /^(kalium|k)$/], ['CL', /^(klorida|chlorida|cl)$/],
    ['CA', /^(kalsium|calcium|ca)( total)?$/], ['MG', /^(magnesium|mg)$/], ['FOSFAT', /^(fosfat|phosphat|fosfor)( (in|an)organik)?$/],
    ['CRP', /^(hs-?)?crp( kuantitatif)?$/], ['PCT', /^pro[kc]al[sc]itonin$/], ['LAKTAT', /^(asam )?laktat$/],
    ['CHOL', /^kolesterol total$/], ['HDL', /^(kolesterol )?hdl.*$/], ['LDL', /^(kolesterol )?ldl.*$/], ['TG', /^trigliserida?$/],
    ['VIT D', /^(vitamin|vit\.?) d.*$/], ['HBsAg', /^hbs ?ag.*$/], ['Anti HCV', /^anti[- ]?hcv.*$/]
  ];
  const BUKAN_DARAH = /\burin|feses|faeces|tinja|cairan|pleura|ascites|asites|liquor|lcs|sendi|sputum|sperma|kultur|biakan/i;

  /* ---------- Alat bantu ---------- */
  const rapi = (s) => String(s == null ? '' : s).replace(/<br\s*\/?>/gi, ' ').replace(/<\/?[a-z][^>]*>/gi, '')
    .replace(/&nbsp;/gi, ' ').replace(/&lt;/gi, '<').replace(/&gt;/gi, '>').replace(/&amp;/gi, '&')
    .replace(/[\u2060\u200b\ufeff]/g, '').replace(/\s+/g, ' ').trim();
  const dua = (n) => String(n).padStart(2, '0');
  const hariIni = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
  const kunci = (d) => d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
  const sebulanLalu = () => { const d = hariIni(), h = d.getDate(); d.setDate(1); d.setMonth(d.getMonth() - 1); d.setDate(Math.min(h, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); return kunci(d); };
  const tglPendek = (k) => (k % 100) + '/' + (Math.floor(k / 100) % 100);
  function waktu(s) {
    const t = String(s || '');
    let m = t.match(/(\d{1,2})[-/](\d{1,2})[-/](\d{4})(?:\D+(\d{1,2}):(\d{2}))?/);
    if (m) return { k: +m[3] * 10000 + +m[2] * 100 + +m[1], j: m[4] ? +m[4] * 60 + +m[5] : 0 };
    m = t.match(/(\d{4})-(\d{1,2})-(\d{1,2})(?:\D+(\d{1,2}):(\d{2}))?/);
    return m ? { k: +m[1] * 10000 + +m[2] * 100 + +m[3], j: m[4] ? +m[4] * 60 + +m[5] : 0 } : null;
  }

  async function post(url, data) {
    const c = new AbortController();
    const t = setTimeout(() => c.abort(), 30000);
    try {
      const r = await fetch(url, {
        method: 'POST', credentials: 'same-origin', signal: c.signal,
        headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8', 'X-Requested-With': 'XMLHttpRequest' },
        body: new URLSearchParams(data).toString()
      });
      if (!r.ok) throw new Error('HLR menjawab ' + r.status);
      const teks = await r.text();
      try { return JSON.parse(teks); } catch (e) { const x = new Error('Sesi HLR habis, login ulang'); x.sesi = true; throw x; }
    } catch (e) {
      if (e.name === 'AbortError') throw new Error('HLR terlalu lama menjawab');
      throw e;
    } finally { clearTimeout(t); }
  }

  /* ---------- Baca tempelan dari Google Sheets ---------- */
  function bacaTSV(t) {
    const baris = []; let r = [], s = '', q = false, awal = true;
    t = t.replace(/\r\n?/g, '\n');
    for (let i = 0; i < t.length; i++) {
      const c = t[i];
      if (q) { if (c === '"') { if (t[i + 1] === '"') { s += '"'; i++; } else q = false; } else s += c; continue; }
      if (c === '"' && awal) { q = true; awal = false; }
      else if (c === '\t') { r.push(s); s = ''; awal = true; }
      else if (c === '\n') { r.push(s); baris.push(r); r = []; s = ''; awal = true; }
      else { s += c; awal = false; }
    }
    if (q) throw new Error('Tempelan terpotong (tanda kutip tidak tertutup). Salin ulang dari sheet.');
    if (s !== '' || r.length) { r.push(s); baris.push(r); }
    return baris;
  }
  const rmSah = (s) => { const d = rapi(s); return /^\d{6,8}$/.test(d) ? d.padStart(8, '0') : ''; };

  // Susunan sensus dihitung dari kolom No RM (G): Nama -4, DOB -2, Lab +14, No RM cadangan (V) +15
  function susunBaris(teks) {
    const g = bacaTSV(teks), lebar = Math.max(0, ...g.map((r) => r.length));
    let kol = -1, banyak = 0;
    for (let c = 0; c < lebar; c++) {
      const n = g.filter((r) => rmSah(r[c])).length;
      if (n > banyak) { banyak = n; kol = c; }
    }
    // kolom V juga berisi No RM; yang dipakai selalu kolom yang punya tanggal lahir dua kolom di kirinya
    for (let c = 2; c < lebar; c++) {
      const n = g.filter((r) => rmSah(r[c]) && waktu(r[c - 2])).length;
      if (n && n >= g.filter((r) => rmSah(r[c])).length / 2) { kol = c; break; }
    }
    if (kol < 0) throw new Error('Tidak ada No RM yang terbaca di tempelan.');
    const adaNama = kol >= 4, adaLab = lebar > kol + 14;
    return {
      adaNama, adaLab,
      baris: g.map((r) => {
        const o = { asli: rapi(r[kol]), rm: rmSah(r[kol]), nama: adaNama ? rapi(r[kol - 4]) : '', sex: kol >= 3 ? rapi(r[kol - 3]) : '', lahir: kol >= 2 ? waktu(r[kol - 2]) : null,
          lama: adaLab ? String(r[kol + 14] || '').trim() : '', catat: [] };
        if (/^no\.? ?rm$/i.test(o.asli)) { o.judul = true; o.lama = adaLab ? String(r[kol + 14] || '') : 'Laboratorium'; return o; }
        o.kosong = !o.asli && !o.nama;
        if (!o.kosong && !o.rm) {
          const v = rmSah(r[kol + 15]);
          if (v) { o.rm = v; o.catat.push(['salah', `No RM di sheet "${o.asli}", dipakai ${v} dari kolom V`]); }
        }
        return o;
      })
    };
  }

  // ANAS SUBUH M, Tn. -> Anas Subuh M
  function formatNama(t) {
    const k = rapi(t).replace(/[\s,]+\(?(tn|ny|nn|an|sdr|sdri|by)\.?\)?$/i, '').split(' ').map((w) => {
      if (/^drg?\.?$/i.test(w)) return w.toLowerCase();
      if (/\.[a-z]/i.test(w) || (w !== w.toUpperCase() && w !== w.toLowerCase())) return w;
      return w.toLowerCase().replace(/(^|[-(.])([a-z])/g, (m, a, b) => a + b.toUpperCase());
    });
    return (SINGKAT_NAMA ? k.map((w, i) => (i > 1 ? w[0].toUpperCase() : w)) : k).join(' ');
  }

  /* ---------- Cocokkan identitas ---------- */
  const kata = (s) => rapi(s).toLowerCase().replace(/\b(dr|drg|drs|dra|ir|h|hj|sp|tn|ny|nn|an|by|sdr|prof)\b\.?/g, ' ').replace(/[^a-z ]/g, ' ').split(/\s+/).filter((x) => x.length > 1);
  function jarak(a, b) {
    let p = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const q = [i];
      for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      p = q;
    }
    return p[b.length];
  }
  function namaMirip(a, b) {
    const x = kata(a), y = kata(b);
    if (!x.length || !y.length) return true;
    const [pendek, panjang] = x.length <= y.length ? [x, y] : [y, x];
    const kena = pendek.filter((w) => panjang.some((z) => jarak(w, z) <= (Math.min(w.length, z.length) > 4 ? 2 : 1))).length;
    return kena / pendek.length >= 0.5;
  }

  /* ---------- Olah hasil ---------- */
  const namaUji = (s) => rapi(s).toLowerCase().replace(/\s*[[(].*?[\])]\s*$/, '').replace(/\s*[*:]+$/, '').trim();
  function nilai(s) {
    let v = rapi(s).replace(/^[*\s]+|[*\s]+$/g, '').replace(/\s+[HL]{1,2}$/, '');
    if (/^non[- ]?rea[kc]ti[fv]e?$/i.test(v)) v = 'NR';
    return v;
  }
  const angka = (t) => { const m = String(t).replace(',', '.').match(/^[<>]?\s*(-?\d+(\.\d+)?)/); return m ? +m[1] : null; };
  function rujukan(t) {
    t = rapi(t).replace(/,/g, '.').replace(/[\u2013\u2014]/g, '-');
    let m = t.match(/^\[?\s*(\d+(?:\.\d+)?)\s*[-;]\s*(\d+(?:\.\d+)?)\s*\]?$/); if (m) return [+m[1], +m[2]];
    m = t.match(/^(?:<|<=|\u2264)\s*(\d+(?:\.\d+)?)$/); if (m) return [null, +m[1]];
    m = t.match(/^(?:>|>=|\u2265)\s*(\d+(?:\.\d+)?)$/); return m ? [+m[1], null] : null;
  }
  function buat(p, v, x, ruj) {
    const n = angka(v), a = RUJUKAN_TETAP[p] || (String(x.STATUS_NORMAL) === '1' ? null : rujukan(ruj));
    const arah = (q) => !q || n == null ? '' : q[0] != null && n < q[0] ? 'L' : q[1] != null && n > q[1] ? 'H' : '';
    return { v, kritis: String(x.STATUS_KRITIS) === '1', arah: arah(a), taktahu: !RUJUKAN_TETAP[p] && String(x.STATUS_NORMAL) === '0' && !a };
  }
  function olah(j) {
    const h = {}, lain = new Set(); let tunggu = 0, belum = 0, grup = '';
    const catat = (x, hasil, produk) => {
      const nama = x.NAMA_KOMPONEN, judul = rapi(x.NAMA_PRODUK) || rapi(nama);
      const n = namaUji(nama); if (!n) return;
      if (/kontrol|control/.test(n)) return;
      const v = nilai(hasil);
      const p = (PETA.find((x) => x[1].test(n)) || [])[0];
      if (BUKAN_DARAH.test(produk) || BUKAN_DARAH.test(n)) { if (v) lain.add(judul); return; }
      if (/gas darah/i.test(produk)) { if (v) lain.add('Analisa Gas Darah'); return; }
      if (!v || /^(-|belum|menyusul|proses)/i.test(v) && !/^-\d/.test(v)) { if (p) tunggu++; return; }
      if (!p) { if (!/^(mc[vh]c?|rdw|mpv|pdw|p-?lcr|pct|nrbc|netrofil|neutrofil|limfosit|monosit|eosinofil|basofil|immatur|ig)\b/.test(n)) lain.add(judul); return; }
      if (p in h) return;
      h[p] = buat(p, v, x, x.NILAI_RUJUKAN);
      if (String(x.IS_VERIF_DOKTER) === '0') belum++;
    };
    (j.dataKlinik || []).forEach((x) => {
      if (String(x.IS_GROUP) === '1') { grup = rapi(x.NAMA_KOMPONEN || x.NAMA_PRODUK); return; }
      catat(x, x.HASIL, [x.NAMA_PRODUK, x.NAMA_GROUP, x.NAMA_KELOMPOK, x.NAMA_GROUP ? '' : grup].map(rapi).join(' '));
    });
    const poct = [];
    (Array.isArray(j.dataPoct) ? j.dataPoct : []).forEach((x) => {
      const nama = x.NAMA_KOMPONEN || x.NAMA_PEMERIKSAAN || x.NAMA_PRODUK || x.KOMPONEN || '';
      const hasil = x.HASIL != null ? x.HASIL : x.NILAI;
      const tk = Object.keys(x).find((q) => /TGL|TANGGAL|WAKTU|DATE/i.test(q) && waktu(x[q]));
      const n = namaUji(nama), v = nilai(hasil);
      if (!v) return;
      const p = /glu|gula/.test(n) ? 'GLU' : (PETA.find((q) => q[1].test(n)) || [])[0];
      if (p) { poct.push({ w: tk ? waktu(x[tk]) : null, h: { [p]: buat(p, v, x, x.NILAI_NORMAL) } }); } else if (nama) lain.add('POCT ' + rapi(nama));
    });
    return { h, lain: [...lain], tunggu, belum, poct };
  }
  // teks disusun sebagai potongan [teks, warna] supaya warna ikut ke layar dan ke file
  function tulisHasil(h) {
    const o = [];
    // merah: di bawah/atas rujukan, kritis, dinyatakan tidak normal oleh HLR, atau serologi reaktif
    const w = (x, l) => (x.arah || x.kritis || x.taktahu || (/^(HBsAg|Anti HCV)$/.test(l) && /^(reaktif|reactive|positif|pos)/i.test(x.v)) ? 'merah' : '');
    PETA.forEach(([l]) => {
      if (!(l in h)) return;
      const v = h[l].v;
      if (l === 'ABO') { const q = h.RH ? h.RH.v : '', rh = /pos|\+/i.test(q) ? '+' : /neg|-/i.test(q) ? '-' : ''; o.push(['GolDar ' + v + (/[+-]$/.test(v) ? '' : rh), '']); }
      else if (l === 'RH') { if (!h.ABO) o.push(['Rhesus ' + v, '']); }
      else o.push([l + ' ' + v, w(h[l], l)]);
    });
    return o.flatMap((x, i) => (i ? [[' ', ''], x] : [x]));
  }
  const polos = (t) => t.map((x) => x[0]).join('');
  const sesi = (m) => m < 660 ? 'PAGI' : m < 900 ? 'SIANG' : m < 1080 ? 'SORE' : 'MALAM';
  const jam = (m) => 'JAM ' + Math.floor(m / 60) + (m % 60 ? '.' + dua(m % 60) : '');

  // daftar {k, j, h} -> per tanggal: {k, teks}; order berdekatan (<= 3 jam) tanpa nilai bentrok digabung
  function perTanggal(d) {
    const hari = new Map();
    d.filter((x) => Object.keys(x.h).length).sort((a, b) => b.k - a.k || b.j - a.j).forEach((x) => {
      const g = hari.get(x.k) || []; hari.set(x.k, g);
      const a = g[g.length - 1];
      if (a && a.j0 - x.j <= 180 && !Object.keys(x.h).some((q) => q in a.h && a.h[q].v !== x.h[q].v)) { Object.assign(a.h, x.h); a.j0 = x.j; } 
      else g.push({ j: x.j, j0: x.j, h: { ...x.h } });
    });
    return [...hari].map(([k, g]) => {
      const s = g.map((x) => sesi(x.j));
      return { k, h: g.map((x) => x.h), teks: g.flatMap((x, i) => {
        const lab = g.length < 2 ? '' : s[i] + (s.filter((q) => q === s[i]).length > 1 ? ' ' + jam(x.j) : '') + ' ';
        return [[(i ? ' // ' : '') + tglPendek(k) + ' ' + lab, ''], ...tulisHasil(x.h)];
      }) };
    });
  }

  const usia = (w) => { if (!w) return ''; const k = kunci(hariIni()); return Math.floor(k / 10000) - Math.floor(w.k / 10000) - (k % 10000 < w.k % 10000 ? 1 : 0); };
  const tglLahir = (w) => (w ? `${dua(w.k % 100)}/${dua(Math.floor(w.k / 100) % 100)}/${Math.floor(w.k / 10000)}` : '');

  async function prosesPasien(b, o) {
    if (b.kosong || b.judul) return;
    if (!b.rm) { b.status = 'tahan'; b.catat.push(['salah', `No RM tidak sah: "${b.asli || 'kosong'}"`]); return; }
    const c = await post('/lab/lab/cari_data_kunjungan', { cekNoRM: 'on', noRM: b.rm, statusHasil: '', detailLab: '0' });
    const k = (c.data || []).filter((r) => rmSah(r.NO_RM) === b.rm);
    if (!k.length) { b.status = 'tahan'; b.catat.push(['salah', 'Tidak ditemukan di HLR']); return; }
    b.hlr = rapi(k[0].NAMA_PASIEN);
    const lahir = waktu(k[0].TGL_LAHIR);
    const bedaNama = b.nama && !namaMirip(b.nama, b.hlr), bedaLahir = b.lahir && lahir && b.lahir.k !== lahir.k;
    if (bedaNama) b.catat.push(['salah', `Nama di HLR: ${formatNama(b.hlr)}`]);
    if (bedaLahir) b.catat.push([bedaNama ? 'salah' : 'cek', `Tanggal lahir di HLR: ${rapi(k[0].TGL_LAHIR).slice(0, 10)}`]);

    if (!b.lahir) b.lahir = lahir;
    const jk = /^(l|m|laki)/i.test(rapi(k[0].JENIS_KELAMIN)) ? 'M' : /^(p|f|w)/i.test(rapi(k[0].JENIS_KELAMIN)) ? 'F' : '';
    const js = /^(m|l|boy)/i.test(b.sex) ? 'M' : /^(f|p|girl)/i.test(b.sex) ? 'F' : '';
    if (jk && js && jk !== js) b.catat.push(['cek', `Sex di HLR: ${jk}`]);
    if (!js && jk) { const u = usia(b.lahir); b.sex = u !== '' && u < 18 ? (jk === 'M' ? 'Boy' : 'Girl') : jk; }
    const dari = sebulanLalu();
    const order = k.map((r) => ({ r, w: waktu(r.TGL_ORDER) })).filter((x) => x.w && x.w.k >= dari)
      .sort((x, y) => y.w.k - x.w.k || y.w.j - x.w.j);
    let buka = order.filter((x) => String(x.r.IS_HASIL) !== '0');
    const ant = order.length - buka.length;
    if (buka.length > MAKS_ORDER) { b.catat.push(['salah', `Ada ${buka.length} order, hanya ${MAKS_ORDER} terbaru yang dibuka`]); buka = buka.slice(0, MAKS_ORDER); }
    const d = [], lain = new Set(); let tunggu = 0, belum = 0, n = 0;
    await Promise.all(Array.from({ length: Math.min(PARALEL_ORDER, buka.length) }, async () => {
      while (n < buka.length) {
        if (o.henti()) return;
        const x = buka[n++], j = await post('/lab/lab/load_data_hasil_lab', { idKunj: x.r.ID_KUNJ });
        const dk = Array.isArray(j.dataKunjungan) ? j.dataKunjungan[0] : j.dataKunjungan;
        if (dk && dk.NO_RM && rmSah(dk.NO_RM) !== b.rm) throw new Error('Jawaban HLR untuk No RM lain, dibatalkan');
        const h = olah(j); tunggu += h.tunggu; belum += h.belum; h.lain.forEach((q) => lain.add(q));
        if (Object.keys(h.h).length) d.push({ ...x.w, h: h.h });
        h.poct.forEach((q) => { const w = q.w || x.w; if (w.k >= dari) d.push({ ...w, h: q.h }); });
      }
    }));
    if (o.henti()) return;
    const baru = perTanggal(d);
    b.teks = baru.flatMap((x, i) => (i ? [[' // ', ''], ...x.teks] : x.teks));
    b.hasil = polos(b.teks);

    const akhir = {};
    baru.forEach((x) => x.h.forEach((h) => Object.keys(h).forEach((q) => { if (!(q in akhir)) akhir[q] = { ...h[q], k: x.k }; })));
    // gula: hanya nilai dari pemeriksaan yang paling baru antara GDS dan GLU
    if (akhir.GDS && akhir.GLU) { const g = baru.flatMap((x) => x.h).find((h) => h.GDS || h.GLU); delete akhir[g.GLU ? 'GDS' : 'GLU']; }
    const kon = [];
    KONDISI.forEach(([q, l, t]) => { const x = akhir[q], y = x && (x.arah === 'L' ? l : x.arah === 'H' ? t : ''); if (y && !kon.includes(y)) kon.push(y); });
    [['HBsAg', 'HBsAg reaktif'], ['Anti HCV', 'Anti HCV reaktif']].forEach(([q, t]) => { if (akhir[q] && /^(reaktif|reactive|positif|pos)/i.test(akhir[q].v)) kon.push(t); });
    b.kondisi = kon.join(', ');
    const tt = KONDISI.filter(([q]) => akhir[q] && akhir[q].taktahu).map(([q]) => q);

    const kritis = baru.flatMap((x) => x.h.flatMap((h) => Object.keys(h).filter((q) => h[q].kritis).map((q) => `${tglPendek(x.k)} ${q} ${h[q].v}`)));
    if (kritis.length) b.catat.push(['salah', 'Kritis: ' + kritis.slice(0, 6).join(', ') + (kritis.length > 6 ? `, dan ${kritis.length - 6} lainnya` : '')]);
    if (!baru.length) b.catat.push(['info', 'Tidak ada hasil lab 1 bulan terakhir']);
    if (tt.length) b.catat.push(['cek', 'Tidak normal menurut HLR, kondisi dinilai sendiri: ' + tt.join(', ')]);
    if (belum) b.catat.push(['cek', `${belum} hasil belum diverifikasi dokter lab`]);
    if (ant) b.catat.push(['info', `${ant} order belum ada hasil`]);
    if (tunggu) b.catat.push(['info', `${tunggu} hasil belum keluar`]);
    if (lain.size) b.catat.push(['info', 'Tidak ikut ditulis: ' + [...lain].slice(0, 12).join(', ') + (lain.size > 12 ? ', dll.' : '')]);
    b.status = bedaNama || !b.hasil ? 'tahan' : 'siap';
  }

  /* ---------- Tampilan ---------- */
  const host = document.createElement('div');
  const R = host.attachShadow({ mode: 'open' });
  R.innerHTML = `<style>
    :host{all:initial;display:block} *{box-sizing:border-box;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif}
    #p{color:#222;font-size:13px;line-height:1.45}
    [hidden]{display:none!important}
    textarea{width:100%;height:92px;border:1px solid #bbb;border-radius:6px;padding:8px;font-size:13px;resize:vertical;color:#222;background:#fff}
    .b{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:10px 0}
    input[type=number]{width:52px;padding:4px;font-size:14px;border:1px solid #bbb;border-radius:4px;color:#222;background:#fff}
    button.u{background:#2e7d32;color:#fff;border:0;border-radius:6px;padding:9px 16px;font-size:14px;font-weight:600;cursor:pointer}
    button.u:disabled{background:#aaa;cursor:default} button.d{background:#fff;color:#333;border:1px solid #aaa;border-radius:6px;padding:8px 14px;font-size:14px;cursor:pointer}
    #st{padding:8px 10px;background:#eef6f0;border-radius:6px;margin:8px 0} #st.e{background:#fde8e6;color:#8f1d14}
    #ls{overflow-x:auto} table{border-collapse:collapse;width:100%;font-size:13px}
    th{background:#eef6f0;text-align:left;padding:7px 8px;border:1px solid #d5d5d5;font-weight:600;white-space:nowrap}
    td{padding:7px 8px;border:1px solid #ddd;vertical-align:top} tr.tahan td{background:#fff3f1}
    td.rm{white-space:nowrap} td.nm{min-width:130px;font-weight:600} td.lb{min-width:300px;word-break:break-word} td.ct{min-width:190px}
    .merah{color:#c00000;font-weight:700} td.kd{min-width:130px}
    .c{font-size:13px;margin-top:3px} .salah{color:#b52b21;font-weight:600} .cek{color:#222;font-weight:600} .info{color:#222}
    footer{position:sticky;bottom:-12px;background:#fff;border-top:1px solid #ddd;padding:10px 0 12px;margin-top:10px;display:flex;gap:10px;align-items:center;flex-wrap:wrap}
    small{color:#555;font-size:13px}
    #p:not(.luas) table{table-layout:fixed;font-size:12.5px} #p:not(.luas) th,#p:not(.luas) td{padding:6px;min-width:0;overflow-wrap:break-word}
    #p:not(.luas) th:nth-child(1){width:30px} #p:not(.luas) th:nth-child(2){width:24%} #p:not(.luas) th:nth-child(4){width:31%} #p:not(.luas) td.kd{font-size:12px;padding:6px 4px}
    #p:not(.luas) td:first-child{text-align:center} .k{color:#555;font-size:12px} .nmr{font-weight:600}
    #p:not(.luas) footer .u,#p:not(.luas) footer .d{padding:8px 11px;font-size:13px}
  </style>
  <div id="p">
    <main>
      <div>Tempel <b>kolom No RM</b> (G) dari sheet. Supaya nama ikut dicocokkan, tempel <b>kolom C sampai V</b>.</div>
      <textarea id="in" placeholder="Tempel di sini" spellcheck="false"></textarea>
      <div class="b"><button class="u" id="go">Ambil lab</button><button class="d" id="stop" hidden>Hentikan</button><button class="d" id="bersih">Kosongkan</button><label><input type="checkbox" id="fil"> Hanya yang perlu dicek</label><button class="d" id="lbr" hidden>Tabel lengkap</button></div>
      <div id="st" hidden></div><div id="ket" class="c" hidden>Data 1 bulan terakhir. <span class="merah">Merah</span>: di bawah atau di atas nilai rujukan. Kondisi dihitung dari nilai terbaru, bukan diagnosis.</div><div id="ls"></div>
    </main>
    <footer><button class="u" id="salin" disabled>Salin kolom Laboratorium</button><button class="d" id="xls" disabled>Unduh untuk Google Sheet</button><button class="d" id="tbl" disabled>Salin tabel</button><small id="kaki" style="flex-basis:100%"></small></footer>
  </div>`;
  const $ = (i) => R.getElementById(i);
  ['keydown', 'keyup', 'keypress', 'paste', 'copy', 'cut', 'mousedown'].forEach((e) => host.addEventListener(e, (x) => x.stopPropagation()));

  let data = null, jalan = false, henti = false, luas = false;
  const status = (t, e) => { $('st').hidden = !t; $('st').textContent = t || ''; $('st').className = e ? 'e' : ''; };
  const el = (t, c, s) => { const x = document.createElement(t); if (c) x.className = c; if (s != null) x.textContent = s; return x; };

  const warnai = (t) => t.map((x) => (x[1] ? el('span', x[1], x[0]) : document.createTextNode(x[0])));
  const pasien = () => (data ? data.baris.filter((b) => !b.kosong && !b.judul) : []);
  const tombol = () => { const m = jalan || !pasien().some((b) => b.pakai); ['salin', 'xls', 'tbl'].forEach((i) => { $(i).disabled = m; }); };
  function gambar() {
    const L = $('ls'), P = pasien(); L.textContent = '';
    $('ket').hidden = !P.some((b) => b.status);
    $('lbr').hidden = $('ket').hidden || innerWidth < 900; if ($('ket').hidden) atur(false);
    if ($('ket').hidden) return;
    const T = el('table'), H = el('tr');
    (luas ? ['No', 'Pakai', 'Nama', 'Sex', 'DOB', 'Usia', 'No RM', 'Laboratorium', 'Kondisi', 'Catatan'] : ['', 'Pasien', 'Laboratorium', 'Kondisi']).forEach((h) => H.append(el('th', '', h)));
    T.append(H);
    P.forEach((b, i) => {
      if (!b.status) return;
      if ($('fil').checked && b.status !== 'tahan' && !b.catat.some((c) => c[0] !== 'info')) return;
      const r = el('tr', b.status), p = el('td'), l = el('td', 'lb'), c = el('td', 'ct');
      if (b.hasil) {
        const q = el('input'); q.type = 'checkbox'; q.checked = b.pakai; q.setAttribute('aria-label', 'Pakai hasil ' + (b.nama || b.hlr));
        q.onchange = () => { b.pakai = q.checked; tombol(); ringkas(); };
        p.append(q); l.append(...warnai(b.teks));
      } else l.textContent = '-';
      b.catat.forEach((x) => c.append(el('div', 'c ' + x[0], x[1])));
      if (!luas) {   // tabel ringkas selebar sidebar: identitas jadi satu kolom, catatan di bawah lab
        const n = el('td'), u = usia(b.lahir);
        n.append(el('div', 'nmr', formatNama(b.nama || b.hlr) || '-'), el('div', '', b.rm || b.asli), el('div', 'k', [b.sex, u === '' ? '' : u + ' th'].filter(Boolean).join(', ')), el('div', 'k', tglLahir(b.lahir)));
        l.append(...c.childNodes); r.append(p, n, l, el('td', 'kd', b.hasil ? b.kondisi || '-' : '-')); T.append(r); return;
      }
      r.append(el('td', '', i + 1), p, el('td', 'nm', formatNama(b.nama || b.hlr) || '-'), el('td', '', b.sex || '-'), el('td', 'rm', tglLahir(b.lahir) || '-'), el('td', '', usia(b.lahir) === '' ? '-' : usia(b.lahir)),
        el('td', 'rm', b.rm || b.asli), l, el('td', 'kd', b.hasil ? b.kondisi || '-' : '-'), c);
      T.append(r);
    });
    L.append(T);
  }
  function ringkas() {
    const a = data.baris.filter((b) => !b.kosong && !b.judul), p = a.filter((b) => b.pakai).length;
    const s = a.length - p;
    $('kaki').textContent = `${p} dari ${a.length} pasien diisi.` + (s ? (data.adaLab ? ` ${s} lainnya tetap memakai isi lama.` : ` ${s} lainnya akan tertulis "CEK HLR".`) : '') + ' Menempel ke sensus menimpa isi lab lama.';
  }

  async function ambil() {
    if (jalan) return;
    status('');
    let d;
    try { d = susunBaris($('in').value); } catch (e) { status(e.message, true); return; }
    data = d; jalan = true; henti = false;
    $('go').disabled = true; tombol(); $('stop').hidden = false; gambar();
    const o = { henti: () => henti };
    const a = d.baris.filter((b) => !b.kosong && !b.judul);
    const hit = {}; a.forEach((b) => { if (b.rm) (hit[b.rm] = hit[b.rm] || []).push(b); });
    Object.values(hit).forEach((x) => { if (x.length > 1) x.forEach((b) => b.catat.push(['cek', `No RM ini muncul ${x.length} kali di tempelan`])); });
    let n = 0, i = 0, galat = null;
    const kerja = async () => {
      while (i < a.length && !henti) {
        const b = a[i++], awal = b.catat.slice();
        for (let coba = 0; coba < 2; coba++) {
          try { await prosesPasien(b, o); break; } catch (e) {
            b.catat = awal.slice(); b.hasil = ''; b.teks = []; b.kondisi = '';
            if (e.sesi) { galat = e.message; henti = true; }
            if (e.sesi || coba) { b.status = 'tahan'; b.catat.push(['salah', 'Gagal diambil: ' + e.message]); break; }
          }
        }
        b.pakai = b.status === 'siap'; n++;
        if (!galat) status(`Mengambil lab ${n} dari ${a.length} pasien`);
        gambar();
      }
    };
    await Promise.all(Array.from({ length: Math.min(PARALEL, a.length) }, kerja));
    a.forEach((b) => { if (!b.status) { b.status = 'tahan'; b.pakai = false; b.hasil = ''; b.catat.push(['salah', 'Belum diambil']); } });
    // hasil persis sama pada dua No RM berbeda
    const sama = {};
    a.forEach((b) => (b.hasil || '').split(' // ').forEach((s) => { const m = s.match(/AE \S+ HB \S+ HCT \S+ AL \S+ AT \S+/i); if (m) (sama[m[0].toUpperCase()] = sama[m[0].toUpperCase()] || new Set()).add(b); }));
    Object.values(sama).forEach((x) => { const y = [...x]; if (new Set(y.map((b) => b.rm)).size > 1) y.forEach((b) => b.catat.push(['salah', 'Darah rutin persis sama dengan ' + y.filter((q) => q !== b).map((q) => formatNama(q.nama || q.hlr) || q.rm).join(', ')])); });
    jalan = false; $('go').disabled = false; $('stop').hidden = true; tombol();
    const th = a.filter((b) => b.status === 'tahan').length, ck = a.filter((b) => b.status === 'siap' && b.catat.some((c) => c[0] !== 'info')).length;
    status(galat || `${henti ? 'Dihentikan' : 'Selesai'}. ${a.length - th} siap, ${th} ditahan, ${ck} siap tetapi perlu dicek.` + (d.adaNama ? '' : ' Nama diambil dari HLR, cocokkan sendiri dengan sensus.'), !!galat);
    gambar(); ringkas();
  }

  const sel = (s) => { s = String(s); return /[\t\n"]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : /^[=+@]/.test(s) ? "'" + s : s; };
  function kolom() {
    return data.baris.map((b) => sel(b.kosong || b.judul ? b.lama : b.pakai ? b.hasil : data.adaLab ? b.lama : 'CEK HLR')).join('\n');
  }
  /* ---------- Ekspor ---------- */
  const esc = (t) => String(t).replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const JUDUL = ['No', 'Nama', 'Sex', 'DOB', 'Usia', 'No RM', 'Laboratorium', 'Kondisi', 'Catatan'];
  const barisEkspor = () => pasien().map((b, i) => [i + 1, formatNama(b.nama || b.hlr), b.sex, tglLahir(b.lahir), usia(b.lahir), b.rm || b.asli, b.pakai ? b.teks : 'CEK HLR', b.pakai ? b.kondisi : '',
    b.catat.filter((c) => b.pakai ? c[0] !== 'info' : true).map((c) => c[1]).join('; ')]);
  const WARNA = { merah: 'C00000' };
  // format sel sheet sensus: Calibri 14, tengah mendatar & tegak, dibungkus, bergaris
  const SEL = 'text-align:center;vertical-align:middle;font-family:Calibri;font-size:14pt;white-space:normal;wrap-strategy:4;overflow-wrap:break-word;border:1px solid #000000';

  function zip(berkas) {
    const E = new TextEncoder(), tab = Array.from({ length: 256 }, (_, n) => { for (let i = 0; i < 8; i++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
    const crc = (u) => { let c = 0xffffffff; for (const x of u) c = tab[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
    const isi = [], pusat = []; let pos = 0;
    const angkaB = (d) => { const u = new Uint8Array(d.reduce((a, x) => a + x[1], 0)), v = new DataView(u.buffer); let p = 0; d.forEach(([n, l]) => { if (l === 2) v.setUint16(p, n, true); else v.setUint32(p, n, true); p += l; }); return u; };
    Object.entries(berkas).forEach(([nama, t]) => {
      const n = E.encode(nama), u = E.encode(t), umum = [[20, 2], [0x800, 2], [0, 2], [0, 2], [33, 2], [crc(u), 4], [u.length, 4], [u.length, 4], [n.length, 2], [0, 2]];
      const h = angkaB([[0x04034b50, 4], ...umum]);
      pusat.push(angkaB([[0x02014b50, 4], [20, 2], ...umum, [0, 2], [0, 2], [0, 2], [0, 4], [pos, 4]]), n);
      isi.push(h, n, u); pos += h.length + n.length + u.length;
    });
    const pj = pusat.reduce((a, x) => a + x.length, 0), m = Object.keys(berkas).length;
    return new Blob([...isi, ...pusat, angkaB([[0x06054b50, 4], [0, 2], [0, 2], [m, 2], [m, 2], [pj, 4], [pos, 4], [0, 2]])], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  }
  function buatXlsx() {
    const X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n', M = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main', O = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships', P = 'http://schemas.openxmlformats.org/package/2006/';
    const ss = [], S = (t) => ss.push(Array.isArray(t)
      ? t.map(([q, w]) => `<r><rPr>${w ? '<b/>' : ''}<sz val="14"/><color rgb="FF${WARNA[w] || '000000'}"/><rFont val="Calibri"/></rPr><t xml:space="preserve">${esc(q)}</t></r>`).join('')
      : `<t xml:space="preserve">${esc(t)}</t>`) - 1;
    const sel = (v, c, r, g) => { const a = 'ABCDEFGHI'[c] + r; return typeof v === 'number' ? `<c r="${a}" s="${g}"><v>${v}</v></c>` : `<c r="${a}" s="${g}" t="s"><v>${S(v)}</v></c>`; };
    const rows = [JUDUL, ...barisEkspor()].map((b, i) => `<row r="${i + 1}">${b.map((v, c) => sel(v, c, i + 1, i ? 2 : 1)).join('')}</row>`).join('');
    const n = pasien().length + 1;
    return zip({
      '[Content_Types].xml': X + `<Types xmlns="${P}content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>` + [['workbook', 'sheet.main'], ['worksheets/sheet1', 'worksheet'], ['styles', 'styles'], ['sharedStrings', 'sharedStrings']].map(([f, t]) => `<Override PartName="/xl/${f}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.${t}+xml"/>`).join('') + '</Types>',
      '_rels/.rels': X + `<Relationships xmlns="${P}relationships"><Relationship Id="rId1" Type="${O}/officeDocument" Target="xl/workbook.xml"/></Relationships>`,
      'xl/workbook.xml': X + `<workbook xmlns="${M}" xmlns:r="${O}"><sheets><sheet name="Lab Sensus" sheetId="1" r:id="rId1"/></sheets></workbook>`,
      'xl/_rels/workbook.xml.rels': X + `<Relationships xmlns="${P}relationships">` + [['worksheet', 'worksheets/sheet1'], ['styles', 'styles'], ['sharedStrings', 'sharedStrings']].map(([t, f], i) => `<Relationship Id="rId${i + 1}" Type="${O}/${t}" Target="${f}.xml"/>`).join('') + '</Relationships>',
      'xl/styles.xml': X + `<styleSheet xmlns="${M}"><fonts count="2"><font><sz val="14"/><name val="Calibri"/></font><font><b/><sz val="14"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFDDEEE1"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border>${['left', 'right', 'top', 'bottom'].map((q) => `<${q} style="thin"><color rgb="FF000000"/></${q}>`).join('')}<diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="3"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="49" fontId="1" fillId="2" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf><xf numFmtId="49" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`,
      'xl/worksheets/sheet1.xml': X + `<worksheet xmlns="${M}"><dimension ref="A1:I${n}"/><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${[7, 45, 11, 18, 12, 18, 90, 45, 50].map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join('')}</cols><sheetData>${rows}</sheetData></worksheet>`,
      'xl/sharedStrings.xml': X + `<sst xmlns="${M}" count="${ss.length}" uniqueCount="${ss.length}">${ss.map((q) => `<si>${q}</si>`).join('')}</sst>`
    });
  }
  function unduh() {
    const d = new Date(), a = el('a'), u = URL.createObjectURL(buatXlsx());
    a.href = u; a.download = `Lab_Sensus_${d.getFullYear()}-${dua(d.getMonth() + 1)}-${dua(d.getDate())}.xlsx`;
    R.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 30000);
    status('File terunduh. Di Google Sheet: File, Import, Upload, pilih file ini.');
  }
  async function salinTabel() {
    const B = barisEkspor(), t = [JUDUL, ...B].map((r) => r.map((v) => sel(Array.isArray(v) ? polos(v) : v)).join('\t')).join('\n');
    const td = (v, c) => `<td style="${SEL}"${c === 3 || c === 5 ? ` data-sheets-value="${esc(JSON.stringify({ 1: 2, 2: String(v) }))}"` : ''}>` + (Array.isArray(v) ? v.map(([q, w]) => w ? `<span style="color:#${WARNA[w]};font-weight:bold">${esc(q)}</span>` : esc(q)).join('') : esc(v)) + '</td>';
    const h = `<google-sheets-html-origin><table border="1"><tr>${JUDUL.map((q) => `<td style="${SEL};font-weight:bold">${q}</td>`).join('')}</tr>${B.map((r) => `<tr>${r.map(td).join('')}</tr>`).join('')}</table>`;
    try {
      await navigator.clipboard.write([new ClipboardItem({ 'text/html': new Blob([h], { type: 'text/html' }), 'text/plain': new Blob([t], { type: 'text/plain' }) })]);
      status('Tabel tersalin. Tempel di Google Sheet baru.');
    } catch (e) { status('Gagal menyalin tabel. Pakai tombol Unduh.', true); }
  }
  const berwarna = (t) => t.map(([q, w]) => w ? `<span style="color:#${WARNA[w]};font-weight:bold">${esc(q)}</span>` : esc(q)).join('');
  async function salin() {
    const t = kolom(); let ok = false;
    try {
      const h = '<google-sheets-html-origin><table>' + data.baris.map((b) => `<tr><td style="${SEL}">` + (!b.kosong && !b.judul && b.pakai ? berwarna(b.teks) : esc(b.kosong || b.judul || data.adaLab ? b.lama : 'CEK HLR').replace(/\n/g, '<br>')) + '</td></tr>').join('') + '</table>';
      await navigator.clipboard.write([new ClipboardItem({ 'text/html': new Blob([h], { type: 'text/html' }), 'text/plain': new Blob([t], { type: 'text/plain' }) })]); ok = true;
    } catch (e0) {
    try { await navigator.clipboard.writeText(t); ok = true; } catch (e) {
      const x = el('textarea'); x.value = t; x.style.cssText = 'position:fixed;left:-9999px'; R.append(x); x.select();
      try { ok = document.execCommand('copy'); } catch (f) { /* ditangani di bawah */ } x.remove();
    }
    }
    status(ok ? `Tersalin ${data.baris.length} baris. Tempel di kolom Laboratorium, mulai dari baris pertama yang tadi disalin.` : 'Gagal menyalin. Klik halaman ini sekali lalu coba lagi.', !ok);
  }

  $('go').onclick = ambil; $('stop').onclick = () => { henti = true; };
  $('xls').onclick = unduh; $('tbl').onclick = salinTabel;
  $('salin').onclick = salin; $('fil').onchange = gambar;
  $('bersih').onclick = () => { if (jalan) return; $('in').value = ''; data = null; gambar(); status(''); tombol(); $('kaki').textContent = ''; };
  // biasa: tabel ringkas selebar sidebar (halaman tidak tertutup). Diperlebar: tabel penuh, hanya bila diminta
  function atur(v) { luas = v; $('p').classList.toggle('luas', v); $('lbr').textContent = v ? 'Kecilkan' : 'Tabel lengkap'; lebar(v); }
  $('lbr').onclick = () => { atur(!luas); gambar(); };
  return { node: host, luas: () => luas };
  }
  function initLab() {
    window.__labSensus = true;   // script Lab Sensus HLR yang berdiri sendiri tidak ikut muncul dua kali
    const SITE = 'RSS';

    // [kode, label format daftar, label format baris, pencocok nama komponen (huruf kecil)]
    const PARAMS = [
      ['AE', 'AE', 'AE', n => /^eritrosit\b/.test(n)],
      ['HB', 'Hb', 'HB', n => /^h(a)?emoglobin\b/.test(n) && !/a1c|glik|glyc/.test(n)],
      ['HCT', 'Ht', 'HCT', n => /^h(a)?ematokrit\b/.test(n)],
      ['AL', 'AL', 'AL', n => /^leukosit\b/.test(n)],
      ['AT', 'AT', 'AT', n => /^trombosit\b/.test(n)],
      ['PPT', 'PPT', 'PPT', n => /^(ppt|pt)\b/.test(n) && !/kontrol|control/.test(n)],
      ['INR', 'INR', 'INR', n => /^inr\b/.test(n)],
      ['APTT', 'APTT', 'APTT', n => /^aptt\b/.test(n) && !/kontrol|control/.test(n)],
      ['ALB', 'Alb', 'ALB', n => /^albumin\b/.test(n) && !/urin|kreatinin|creatinin|rasio|ratio|cairan/.test(n)],
      ['GOT', 'SGOT', 'GOT', n => /sgot|^ast\b/.test(n)],
      ['GPT', 'SGPT', 'GPT', n => /sgpt|^alt\b/.test(n)],
      ['BUN', 'BUN', 'BUN', n => /^bun\b|^ureum\b/.test(n)],
      ['CR', 'Cr', 'CR', n => /^kreatinin\b|^creatinin/.test(n)],
      ['GDS', 'GDS', 'GDS', n => /glukosa sewaktu|^gds\b|^glukosa\b(?!.*(puasa|2 ?jam|pp))/.test(n)],
      ['NA', 'Na', 'NA', n => /natrium|^na\b|sodium/.test(n)],
      ['K', 'K', 'K', n => /kalium|^k\b|potassium/.test(n)],
      ['CL', 'Cl', 'CL', n => /klorida|chlorid|^cl\b/.test(n)],
      // tambahan (hanya ditulis bila ada)
      ['CA', 'Ca', 'CA', n => /^kalsium\b|^calcium|^ca\b/.test(n)],
      ['MG', 'Mg', 'MG', n => /^magnesium|^mg\b/.test(n)],
      ['FOSFAT', 'Fosfat', 'FOSFAT', n => /^fosfat|^fosfor|^phosph/.test(n)],
      ['CRP', 'CRP', 'CRP', n => /\bcrp\b|c-reactive/.test(n)],
      ['PROCALC', 'PCT', 'PCT', n => /prokalsitonin|procalcitonin/.test(n)],
      ['DDIMER', 'D-Dimer', 'D-DIMER', n => /d-?\s?dimer/.test(n)],
      ['BILT', 'BilTot', 'BilTot', n => /bilirubin total/.test(n)],
      ['BILD', 'BilDirek', 'BilDirek', n => /bilirubin dire[ck]t/.test(n)],
      ['BILI', 'BilIndirek', 'BilIndirek', n => /bilirubin indire[ck]t/.test(n)],
      ['PROT', 'Protein Total', 'Protein Total', n => /^protein total|^total protein/.test(n)],
      ['GLOB', 'Globulin', 'Globulin', n => /^globulin/.test(n)],
      ['HBSAG', 'HBsAg', 'HBsAg', n => /^hbsag\b/.test(n)]
    ];
    const CORE_LIST = ['AE', 'HB', 'HCT', 'AL', 'AT', 'PPT', 'APTT', 'INR', 'ALB', 'GOT', 'GPT', 'BUN', 'CR', 'GDS', 'NA', 'K', 'CL'];
    const AGD = [
      ['FIO2', 'FiO2', n => /^fi\s*o2\b/.test(n)],
      ['PH', 'pH', n => /^ph\b/.test(n)],
      ['PCO2', 'pCO2', n => /^p\s*co2\b/.test(n)],
      ['PO2', 'pO2', n => /^p\s*o2\b/.test(n) && !/fio2|\/|ratio/.test(n)],
      ['SO2', 'SO2%', n => /^(c|f)?s\s*o2\b/.test(n)],
      ['HCO3', 'HCO3', n => /hco3/.test(n) && !/std|standar/.test(n)],
      ['BE', 'BE', n => /^be\b|^be\s*\(|^beecf|^beb\b|base excess/.test(n)],
      ['LAKTAT', 'Lactat', n => /^lakt|^lact|^lac\b/.test(n)],
      ['PF', 'P/F ratio', n => /p\s*\/\s*f|po2\s*\/\s*fio2|pf ratio/.test(n)]
    ];
    // rujukan cadangan bila SIMETRIS tidak memberi rentang (mis. AGD/POCT)
    const DEF_REF = { PH: [7.35, 7.45], PCO2: [35, 45], PO2: [80, 100], SO2: [95, 100], HCO3: [22, 26], BE: [-2, 2], LAKTAT: [0, 2], PF: [300, Infinity] };
    const isAgdProduct = p => /gas darah|agd|bga|blood gas|astrup/i.test(p || '');

    let orders = [];
    const results = {};
    const selected = new Set();
    const MODES = ['sensus', 'list', 'mini', 'slide'];   // Lab Sensus, daftar per tanggal, Hb & Albumin, Slide Lab
    let mode = 'list', LS = null;
    try { const m = localStorage.getItem('reconLabTab'); if (MODES.includes(m)) mode = m; } catch (e) { }
    let edited = false;

    const norm = s => String(s == null ? '' : s).toLowerCase().replace(/\s+/g, ' ').trim();
    const val = v => String(v == null ? '' : v).trim();
    const num = v => { const m = String(v).replace(',', '.').match(/-?\d+(\.\d+)?/); return m ? parseFloat(m[0]) : NaN; };
    const dmy = t => { const m = String(t || '').match(/(\d{2})-(\d{2})-(\d{4})/); return m ? `${m[1]}/${m[2]}/${m[3]}` : ''; };
    const dm = t => { const m = String(t || '').match(/(\d{2})-(\d{2})-(\d{4})/); return m ? `${m[1]}/${m[2]}` : ''; };
    const ts = t => { const m = String(t || '').match(/(\d{2})-(\d{2})-(\d{4})\s*(\d{2})?:?(\d{2})?:?(\d{2})?/); return m ? new Date(+m[3], m[2] - 1, +m[1], +(m[4] || 0), +(m[5] || 0), +(m[6] || 0)).getTime() : 0; };

    // status abnormal: 'H' tinggi, 'L' rendah, 'A' abnormal (tanpa arah), '' normal
    function flagOf(value, ref, statusNormal, code) {
      const v = num(value);
      const r = String(ref || '').replace(/,/g, '.');
      let m;
      if (!isNaN(v)) {
        if ((m = r.match(/(-?\d+(?:\.\d+)?)\s*-\s*(-?\d+(?:\.\d+)?)/))) { if (v < +m[1]) return 'L'; if (v > +m[2]) return 'H'; return ''; }
        if ((m = r.match(/^\s*<=?\s*(-?\d+(?:\.\d+)?)/))) return v > +m[1] ? 'H' : '';
        if ((m = r.match(/^\s*>=?\s*(-?\d+(?:\.\d+)?)/))) return v < +m[1] ? 'L' : '';
        if (!r && DEF_REF[code]) { const [lo, hi] = DEF_REF[code]; return v < lo ? 'L' : v > hi ? 'H' : ''; }
      }
      if (/^\s*(reaktif|positif|positive|reactive)\b/i.test(value) && /non|neg/i.test(r || 'non')) return 'A';
      if (statusNormal !== undefined && statusNormal !== null && String(statusNormal) === '0') return 'A';
      return '';
    }

    function rowsOf(res) {
      const out = [];
      (res.dataKlinik || []).forEach(d => {
        if (+d.IS_GROUP === 1) return;
        out.push({ name: norm(d.NAMA_KOMPONEN), value: val(d.HASIL), unit: val(d.SATUAN), ref: d.NILAI_RUJUKAN, sn: d.STATUS_NORMAL, agd: isAgdProduct(d.NAMA_PRODUK) });
      });
      (res.dataPoct || []).forEach(d => {
        let sn;
        if (/^(h|l|hh|ll|high|low|abn)/i.test(val(d.FLAG) || val(d.STATUS))) sn = '0';
        out.push({ name: norm(d.NAMA_KOMPONEN), value: val(d.NILAI), ref: d.NILAI_NORMAL, sn, agd: true });
      });
      return out.filter(r => r.name && r.value !== '');
    }

    // ambil semua nilai satu order -> { CODE: {value, flag} }
    function valuesOf(o) {
      const res = results[o.ID_KUNJ]; if (!res) return null;
      const rows = rowsOf(res), core = rows.filter(r => !r.agd), gas = rows.filter(r => r.agd);
      const V = {};
      PARAMS.forEach(([code, , , t]) => {
        const r = core.find(r => t(r.name));
        if (r) V[code] = { value: r.value, unit: r.unit, flag: flagOf(r.value, r.ref, r.sn, code) };
      });
      const abo = core.find(r => /golongan darah abo|^abo\b|gol(ongan)? darah$/.test(r.name));
      const rh = core.find(r => /rhesus/.test(r.name));
      if (abo) V.GOLDAR = { value: abo.value + (rh ? (/pos|\+/i.test(rh.value) ? '+' : /neg|-/i.test(rh.value) ? '-' : ' ' + rh.value) : ''), flag: '' };
      AGD.forEach(([code, , t]) => {
        const r = gas.find(r => t(r.name));
        if (r) V[code] = { value: r.value, flag: flagOf(r.value, r.ref, r.sn, code) };
      });
      if (V.FIO2) { const f = num(V.FIO2.value); if (f > 1) V.FIO2.value = String(+(f / 100).toFixed(2)); V.FIO2.flag = ''; }
      if (!V.PF && V.FIO2 && V.PO2) {
        const f = num(V.FIO2.value), p = num(V.PO2.value);
        if (f > 0 && p > 0) { const pf = Math.round(p / f); V.PF = { value: String(pf), flag: pf < 300 ? 'L' : '' }; }
      }
      return V;
    }

    // ---------- format daftar (yang lama) ----------
    function listBlock(o, V) {
      const date = dmy(o.TGL_ORDER), blocks = [];
      const lines = [`Hasil lab ${SITE}, ${date}`];
      CORE_LIST.forEach(code => { if (V[code]) lines.push(`${PARAMS.find(p => p[0] === code)[1]} ${V[code].value}`); });
      if (V.GOLDAR) lines.push(`Gol. Darah ${V.GOLDAR.value.replace(/([+-])$/, ' ($1)')}`);
      if (lines.length > 1) blocks.push(lines.join('\n'));
      const g = [`AGD ${SITE}, ${date}`];
      AGD.forEach(([code, lab]) => { if (V[code]) g.push(`${lab} ${V[code].value}`); });
      if (AGD.some(([c]) => c !== 'FIO2' && V[c])) blocks.push(g.join('\n'));
      return blocks.join('\n\n');
    }

    // hanya order 1 bulan terakhir (dihitung dari order terbaru), maksimal 10 order
    const MAX_ORDERS = 10, MAX_DAYS = 31;
    function recentOrders() {
      const sorted = orders.slice().sort((a, b) => ts(b.TGL_ORDER) - ts(a.TGL_ORDER));
      if (!sorted.length) return [];
      const anchor = ts(sorted[0].TGL_ORDER);
      return sorted.filter(o => anchor - ts(o.TGL_ORDER) <= MAX_DAYS * 864e5).slice(0, MAX_ORDERS);
    }

    function chosenOrders() {
      const recent = new Set(recentOrders().map(o => o.ID_KUNJ));
      return orders.filter(o => recent.has(o.ID_KUNJ) && selected.has(o.ID_KUNJ) && results[o.ID_KUNJ])
        .sort((a, b) => ts(b.TGL_ORDER) - ts(a.TGL_ORDER))
        .map(o => ({ o, V: valuesOf(o) }))
        .filter(x => x.V && Object.keys(x.V).length);
    }

    function buildList() { return chosenOrders().map(({ o, V }) => listBlock(o, V)).filter(Boolean).join('\n\n'); }

    // ---------- format Hb & Albumin (hasil terbaru dari order yang dicentang) ----------
    // Nama, M, 26 y.o., MR / Hasil lab dd/mm/yyyy : / Hb : .. g/dL / Alb : .. g/dL
    function buildHbAlb() {
      const byRm = new Map();   // dipisah per pasien agar hasil tidak tercampur
      chosenOrders().forEach(x => { const k = val(x.o.NO_RM); if (!byRm.has(k)) byRm.set(k, []); byRm.get(k).push(x); });
      const out = [];
      byRm.forEach((list, rm) => {
        const dates = new Map();   // bila tanggal Hb dan Alb berbeda, masing-masing ditulis di tanggalnya
        [['HB', 'Hb'], ['ALB', 'Alb']].forEach(([code, lab]) => {
          const x = list.find(y => y.V[code]); if (!x) return;   // list urut terbaru dulu
          const d = dmy(x.o.TGL_ORDER); if (!dates.has(d)) dates.set(d, { t: ts(x.o.TGL_ORDER), lines: [] });
          dates.get(d).lines.push(`${lab} : ${x.V[code].value} ${x.V[code].unit || 'g/dL'}`);
        });
        if (!dates.size) return;
        const p = list[0].o, u = usia(p.TGL_LAHIR, p.TGL_ORDER);
        const age = u.replace(/^(\d+)([YMD]).*$/, (_, n, c) => `${n} ${c.toLowerCase()}.o.`);
        const head = [val(p.NAMA_PASIEN), sexFull(p.JENIS_KELAMIN).charAt(0), age, rm].filter(Boolean).join(', ');
        out.push([head, ...[...dates].sort((a, b) => b[1].t - a[1].t).map(([d, x]) => `Hasil lab ${d} :\n${x.lines.join('\n')}`)].join('\n'));
      });
      return out.join('\n\n');
    }

    // ---------- hook data ----------
    function hookLab() {
      const $j = window.jQuery;
      if (!$j) return setTimeout(hookLab, 300);
      $j(document).ajaxSuccess(function (_e, xhr, settings) {
        const url = settings.url || '';
        let res = xhr.responseJSON;
        if (!res) { try { res = JSON.parse(xhr.responseText); } catch (e) { return; } }
        if (url.indexOf('cari_data_kunjungan') !== -1) {
          orders = (res && res.data) || [];
          selected.clear(); edited = false; lastRm = '';
          if (orders.length && new Set(orders.map(o => o.NO_RM)).size === 1) fetchAll();
          render();
        } else if (url.indexOf('load_data_hasil_lab') !== -1) {
          const id = new URLSearchParams(typeof settings.data === 'string' ? settings.data : '').get('idKunj');
          const oo = orders.find(o => String(o.ID_KUNJ) === String(id)); if (oo) lastRm = val(oo.NO_RM);
          if (id && res) { results[id] = res; selected.add(id); edited = false; render(); }
        }
      });
    }
    function fetchAll() {
      const $j = window.jQuery;
      recentOrders().forEach(o => {
        if (results[o.ID_KUNJ]) { selected.add(o.ID_KUNJ); return; }
        $j.ajax({ type: 'POST', url: location.origin + '/lab/lab/load_data_hasil_lab', data: { idKunj: o.ID_KUNJ }, dataType: 'json', global: false })
          .done(r => { results[o.ID_KUNJ] = r; selected.add(o.ID_KUNJ); render(); });
      });
    }

    // ---------- UI ----------
    const host = document.createElement('div');
    host.style.cssText = 'position:fixed;right:0;bottom:0;z-index:2147483647;';
    document.body.appendChild(host);
    const root = host.attachShadow({ mode: 'open' });
    root.innerHTML = `
    <style>
      :host{all:initial}
      *{box-sizing:border-box;margin:0;letter-spacing:normal;text-transform:none;text-align:left;font-style:normal;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;font-size:13px;line-height:1.4;color:#222}
      #btn{position:fixed;right:0;top:50%;transform:translateY(-50%);writing-mode:vertical-rl;background:#2e7d32;color:#fff;border:0;border-radius:10px 0 0 10px;padding:18px 9px;font-weight:600;font-size:14px;box-shadow:-2px 0 8px rgba(0,0,0,.25);cursor:pointer}
#btn.hide{display:none}
      #panel{position:fixed;right:0;top:0;bottom:0;width:420px;display:none;flex-direction:column;background:#fff;border-left:1px solid #cfd8cf;overflow:hidden}
      #panel.open{display:flex}
      header{background:#2e7d32;padding:10px 14px;display:flex;justify-content:space-between;align-items:center}
      header b{color:#fff;font-size:14px} header button{background:none;border:0;color:#fff;font-size:18px;cursor:pointer;line-height:1}
      header,footer{flex:none}
#body{flex:1;min-height:0;padding:12px 14px;overflow:auto;display:flex;flex-direction:column;gap:8px}
      .muted{color:#666;font-size:12px}
      .ord{display:flex;gap:8px;align-items:center;padding:4px 0;border-top:1px solid #eee}
      .ord span{font-size:12.5px}
      #body>*{flex:none}
      .tabs{display:flex;border:1px solid #2e7d32;border-radius:7px;overflow:hidden}
      .tabs button{flex:1;padding:6px 4px;font-size:12.5px;line-height:1.25;border:0;background:#fff;color:#2e7d32;font-weight:600;cursor:pointer;text-align:center}
      .tabs button.on{background:#2e7d32;color:#fff}
      textarea{width:100%;min-height:240px;font-family:Menlo,Consolas,monospace;font-size:12.5px;line-height:1.45;border:1px solid #ccc;border-radius:6px;padding:8px;resize:vertical}
      table{border-collapse:collapse;width:100%}
      th,td{border:1px solid #ccc;padding:6px;vertical-align:top;font-size:12.5px}
      th{background:#f1f8e9;font-weight:700}
      .red{color:#d50000;font-weight:700}
      footer{padding:10px 14px 12px;border-top:1px solid #eee}
      #acts{display:flex;gap:8px}
      #acts button{flex:1;text-align:center;padding:10px;border:0;border-radius:6px;font-weight:700;font-size:14px;cursor:pointer;color:#fff}
      #cp{background:#1565c0} #rf{background:#757575} #dl{background:#2e7d32}
      .slide{display:flex;flex-direction:column;gap:8px}
      .slide .opt{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center}
      .slide .opt label{display:flex;gap:6px;align-items:center}
      .slide .ttl{width:190px;padding:5px;border:1px solid #bbb;border-radius:4px}
      .nsel{display:flex;gap:8px;align-items:center} .nsel select{flex:1;padding:5px;border:1px solid #bbb;border-radius:4px}
      .lcd-lab table{table-layout:fixed} .lcd-lab th,.lcd-lab td{border:0;border-bottom:1px solid #eee;padding:1px 2px;vertical-align:middle}
      .lcd-lab th{background:#111;color:#fff;font-weight:600;font-size:12px;padding:5px 2px;text-align:center}
      .lcd-lab th:first-child{width:22px!important} .lcd-lab th:nth-child(2){width:27%!important} .lcd-lab th:nth-child(3){width:24%!important}
      .lcd-lab input[type=text]{width:100%;border:1px solid transparent;padding:4px 2px;font-size:12px;background:transparent}
      .lcd-lab input[type=text]:focus{border-color:#888;background:#fff}
      .lcd-lab tr.off td{opacity:.4} .lcd-lab input.v.f{color:#b00020;font-weight:700}
      .lcd-lab .sep td{background:#f3f3f3;font-size:12px;color:#555;padding:4px 6px}
      .lcd-kesan{border:1px solid #ccc;border-radius:6px;padding:8px 10px;margin-bottom:8px}
      .lcd-kesan .hd{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px} .lcd-kesan .hd span{font-size:12px;color:#555}
      .lcd-kesan ul{padding-left:18px} .lcd-kesan-copy{border:1px solid #2e7d32;color:#2e7d32;background:#fff;border-radius:5px;padding:3px 9px;cursor:pointer}
      #st{margin-top:6px;color:#555;font-size:12px;min-height:16px}
    </style>
    <button id="btn">Recon Lab</button>
    <div id="panel"><header><b>Recon Lab</b><button id="x" title="Tutup sidebar">✕</button></header>
      <div id="body"></div>
      <footer><div id="acts"><button id="dl">Unduh PPTX</button><button id="cp">Copy Lab</button><button id="rf" title="Susun ulang dari data">Susun ulang</button></div><div id="st"></div></footer></div>`;
    const q = s => root.querySelector(s);
    const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const setSt = t => { q('#st').textContent = t; };

    const refit = dock(host, root, () => render());
    const setWide = on => { if (!!host.dataset.wide === !!on) return; if (on) host.dataset.wide = '1'; else delete host.dataset.wide; refit(); };
    q('#rf').onclick = () => { edited = false; render(true); };
    q('#dl').onclick = downloadSlide;
    q('#cp').onclick = copyList;

    function copyList() {
      const t = q('#txt') ? q('#txt').value : '';
      if (!t) return setSt('Belum ada teks.');
      writeClip(t, null, 'Tersalin. Tempel (Cmd+V / Ctrl+V) di catatan / WhatsApp.');
    }

    function writeClip(plain, html, okMsg) {
      const done = () => setSt(okMsg);
      if (html && window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) {
        navigator.clipboard.write([new ClipboardItem({
          'text/html': new Blob([html], { type: 'text/html' }),
          'text/plain': new Blob([plain], { type: 'text/plain' })
        })]).then(done, () => legacyCopy(plain, html, done));
      } else if (navigator.clipboard && navigator.clipboard.writeText && !html) {
        navigator.clipboard.writeText(plain).then(done, () => legacyCopy(plain, null, done));
      } else legacyCopy(plain, html, done);
    }
    function legacyCopy(plain, html, done) {
      const h = e => { e.preventDefault(); e.clipboardData.setData('text/plain', plain); if (html) e.clipboardData.setData('text/html', html); };
      document.addEventListener('copy', h); try { document.execCommand('copy'); } catch (e) { } document.removeEventListener('copy', h); done();
    }

    // ---------- Slide Lab (PPTX) ----------
    let SL = null, slide = null, lastRm = '', nDates = 1;   // slide = { key, node, ed, data }
    try { nDates = Math.min(3, Math.max(1, +localStorage.getItem('reconSlideN') || 1)); } catch (e) { }
    const slideRm = () => { const rms = [...new Set(orders.map(o => val(o.NO_RM)))]; return rms.length === 1 ? rms[0] : rms.includes(lastRm) ? lastRm : ''; };
    const loadResult = o => new Promise((ok, no) => {
      if (results[o.ID_KUNJ]) return ok(results[o.ID_KUNJ]);
      window.jQuery.ajax({ type: 'POST', url: location.origin + '/lab/lab/load_data_hasil_lab', data: { idKunj: o.ID_KUNJ }, dataType: 'json', global: false,
        success: r => { results[o.ID_KUNJ] = r; ok(r); }, error: () => no(new Error('Hasil order ' + val(o.TGL_ORDER) + ' gagal dimuat. Klik "Susun ulang".')) });
    });
    const slideItems = res => ((res && res.dataKlinik) || []).map(d => ({
      name: SL.norm(d.NAMA_KOMPONEN).replace(/^[^A-Za-z0-9]+/, '').trim(), hasil: SL.norm(d.HASIL), unit: SL.norm(d.SATUAN), ruj: SL.norm(d.NILAI_RUJUKAN)
    })).filter(x => x.name && (x.hasil || x.ruj));
    // N tanggal terakhir yang punya hasil untuk slide; tanggal lama di kiri
    async function collectSlide(mine, n) {
      const byDay = new Map();
      mine.forEach(o => { const p = SL.parseTgl(o.TGL_ORDER), k = SL.dayKey(p); if (!byDay.has(k)) byDay.set(k, { p, list: [] }); byDay.get(k).list.push({ o, t: p ? p.t : 0 }); });
      const groups = [];
      for (const [, d] of [...byDay].sort((a, b) => b[0].localeCompare(a[0]))) {
        if (groups.length >= n) break;
        d.list.sort((a, b) => a.t - b.t);
        const got = (await Promise.all(d.list.map(x => loadResult(x.o)))).map(slideItems).filter(x => x.length);
        if (got.some(SL.usefulItems)) groups.push({ label: SL.dayLabel(d.p), p: d.p, orders: got });
      }
      return groups.reverse();
    }
    function slideNode(force) {
      const rm = slideRm(), mine = orders.filter(o => val(o.NO_RM) === rm);
      const id = [rm, nDates, mine.map(o => o.ID_KUNJ).join(',')].join('|');
      if (slide && slide.key === id && !force) return slide.node;
      const node = document.createElement('div'), me = slide = { key: id, node, ed: null, data: null, msg: 'Memuat hasil…' };
      node.className = 'slide';
      if (!SL) SL = slideLabModule();
      collectSlide(mine, nDates).then(groups => {
        if (slide !== me) return;   // pasien / pilihan sudah berganti
        if (!groups.length) { me.msg = 'Order ditemukan, tapi belum ada hasil pemeriksaan.'; return render(); }
        const p = mine[0], sex = val(p.JENIS_KELAMIN);
        me.data = { rm, nama: val(p.NAMA_PASIEN), groups };
        node.innerHTML = '<div class="opt"><label>Judul <input type="text" class="ttl" value="HASIL LABORATORIUM"></label><label><input type="checkbox" class="abn" checked> Nilai abnormal merah di PPTX</label></div><div class="ed"></div>';
        me.ed = SL.labEditor(node.querySelector('.ed'), { dates: groups.map(g => g.label), ps: groups.map(g => g.p), rows: SL.editorRows(SL.mergeResults(groups, sex)), sex, lahir: val(p.TGL_LAHIR) });
        me.msg = groups.length < nDates ? `Hanya ada ${groups.length} tanggal yang punya hasil.` : '';
        render();
      }).catch(e => { if (slide === me) { me.msg = e.message || String(e); render(); } });
      return node;
    }
    function downloadSlide() {
      if (!slide || !slide.ed) return setSt('Hasil belum siap.');
      const pk = slide.ed.picked(), D = slide.data;
      if (!pk.rows.length || !pk.dates.length) return setSt('Tidak ada hasil yang dicentang.');
      const bytes = SL.PPTX.buildLab({ title: slide.node.querySelector('.ttl').value.trim() || 'HASIL LABORATORIUM', dates: pk.dates, rows: pk.rows, markAbnormal: slide.node.querySelector('.abn').checked });
      const last = D.groups[pk.keep[pk.keep.length - 1]].p;
      const fn = `Lab ${D.nama} ${SL.digits(D.rm)} ${last ? SL.pad(last.d) + '-' + SL.pad(last.mo) + '-' + String(last.y).slice(-2) : ''}.pptx`;
      SL.downloadBytes(bytes, fn); setSt('Slide terunduh: ' + fn);
    }


    function renderSlide(h, force) {
      const body = q('#body'), top = body.scrollTop, rm = slideRm();
      const act = root.activeElement;   // jangan ganggu bila sedang mengetik di tabel slide
      if (!force && act && slide && slide.ed && slide.node.isConnected && slide.node.contains(act) && slide.key.split('|')[0] === rm) return;
      q('#cp').style.display = 'none'; q('#rf').style.display = rm ? '' : 'none'; q('#dl').style.display = rm ? '' : 'none';
      if (!rm) { body.innerHTML = h; wireTabs(); setSt('Klik dulu baris pasien yang mau dibuatkan slide.'); return; }
      h += `<label class="nsel">Kolom tanggal <select>${['Terbaru saja', '2 tanggal terakhir', '3 tanggal terakhir'].map((t, i) => `<option value="${i + 1}" ${nDates === i + 1 ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`;
      const p = orders.find(o => val(o.NO_RM) === rm);
      if (new Set(orders.map(o => o.NO_RM)).size > 1) h += `<div><b>${esc(p.NAMA_PASIEN)}</b> <span class="muted">${esc(rm)}</span></div>`;
      const node = slideNode(force);
      body.innerHTML = h; body.append(node); body.scrollTop = top; wireTabs();
      q('.nsel select').onchange = e => { nDates = +e.target.value; try { localStorage.setItem('reconSlideN', nDates); } catch (x) { } slide = null; render(); };
      q('#dl').disabled = !slide.ed; q('#dl').style.opacity = slide.ed ? 1 : .5;
      setSt(slide.msg);
    }
    const wireTabs = () => root.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { mode = b.dataset.m; edited = false; try { localStorage.setItem('reconLabTab', mode); } catch (e) { } render(); });

    const tabsHtml = () => `<div class="tabs">${[['sensus', 'Lab Sensus'], ['list', 'Daftar per tanggal'], ['mini', 'Hb &amp; Albumin'], ['slide', 'Slide Lab']].map(([m, t]) => `<button data-m="${m}" class="${mode === m ? 'on' : ''}">${t}</button>`).join('')}</div>`;

    function render(force) {
      if (!q('#panel').classList.contains('open')) return;
      const body = q('#body');
      if (mode === 'sensus') {   // berdiri sendiri: tidak tergantung pencarian pasien di halaman
        if (!LS) LS = labSensusModule(on => setWide(on && mode === 'sensus'));
        setWide(LS.luas()); q('#acts').style.display = 'none'; setSt('');
        if (LS.node.isConnected) return;   // jangan ganggu tempelan / proses yang sedang berjalan
        body.innerHTML = tabsHtml(); body.append(LS.node); wireTabs(); return;
      }
      setWide(false);
      q('#acts').style.display = orders.length ? '' : 'none';
      if (!orders.length) { body.innerHTML = tabsHtml() + '<p>Cari pasien (centang <b>No RM</b>, isi nomornya, klik <b>Cari</b>). Semua order lab pasien itu akan disusun otomatis di sini.</p>'; wireTabs(); setSt(''); return; }
      const keep = q('#txt') && edited && !force ? q('#txt').value : null;
      const p = orders[0], single = new Set(orders.map(o => o.NO_RM)).size === 1;
      const sorted = recentOrders(), hidden = orders.length - sorted.length;
      let h = single
        ? `<div><b>${esc(p.NAMA_PASIEN)}</b><div class="muted">${esc(p.NO_RM)} · ${esc(p.TGL_LAHIR)} · ${esc(p.JENIS_KELAMIN)}</div></div>`
        : `<div class="muted">Hasil pencarian berisi beberapa pasien. Klik baris pasien di tabel untuk memasukkan hasilnya.</div>`;
      h += tabsHtml();
      if (mode === 'slide') return renderSlide(h, force);
      h += `<div>${sorted.map(o => {
        const loaded = !!results[o.ID_KUNJ];
        return `<div class="ord"><input type="checkbox" data-id="${esc(o.ID_KUNJ)}" ${selected.has(o.ID_KUNJ) ? 'checked' : ''} ${loaded ? '' : 'disabled'}>
          <span>${esc(o.TGL_ORDER)} · ${esc(o.INSTALASI_ASAL || '')}${loaded ? '' : ' · <i>belum dimuat</i>'}</span></div>`;
      }).join('')}${hidden > 0 ? `<div class="muted" style="padding-top:4px">${hidden} order lebih lama tidak dipakai (hanya 1 bulan terakhir, maks. 10 order).</div>` : ''}</div>`;
      h += `<textarea id="txt" spellcheck="false"></textarea>`;
      body.innerHTML = h;
      {
        const txt = q('#txt');
        txt.value = keep != null ? keep : (mode === 'mini' ? buildHbAlb() : buildList());
        if (mode === 'mini') { txt.style.minHeight = '130px'; txt.placeholder = 'Tidak ada hasil Hb / Albumin pada order yang dicentang.'; }
        txt.oninput = () => { edited = true; };
      }
      wireTabs(); q('#dl').style.display = 'none'; q('#cp').style.display = '';
      root.querySelectorAll('.ord input').forEach(c => c.onchange = () => { c.checked ? selected.add(c.dataset.id) : selected.delete(c.dataset.id); edited = false; render(); });
      q('#rf').style.display = '';
      q('#cp').textContent = 'Copy';
      const pending = sorted.filter(o => !results[o.ID_KUNJ]).length;
      setSt(pending && single ? `Memuat hasil… (${pending} order lagi)` : (edited ? 'Teks sudah diedit. Klik "Susun ulang" untuk kembali ke data asli.' : ''));
    }

    hookLab();
  }
  // =====================================================================
  //                 SS KESAN (/lab/expertise) -> PNG
  // =====================================================================
  function initExpertise() {
    const W = 1100, SCALE = 2;                 // lebar kartu (px CSS) x skala retina
    const FONT = '"Open Sans", "Helvetica Neue", Arial, sans-serif';

    let kunj = {};                              // ID_KUNJ -> baris Data Kunjungan
    let cur = null;                             // { k, items:[{...,on}] }
    let ver = 'kesan';                          // 'kesan' = kesan saja, 'full' = ekspertise lengkap

    const val = v => String(v == null ? '' : v).trim();
    function htmlToText(h) {
      const d = document.createElement('div');
      d.innerHTML = String(h || '').replace(/\r/g, '').replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|div|li)>/gi, '\n');
      return d.textContent.replace(/[ \t ]+/g, ' ').replace(/^ +| +$/gm, '').replace(/^-\s*/gm, '- ').replace(/\n{3,}/g, '\n\n').trim();
    }
    function ageAt(dob, when) {
      const a = String(dob || '').match(/(\d{2})[-\/](\d{2})[-\/](\d{4})/), b = String(when || '').match(/(\d{2})[-\/](\d{2})[-\/](\d{4})/);
      if (!a || !b) return '';
      let y = b[3] - a[3]; if (+b[2] < +a[2] || (+b[2] === +a[2] && +b[1] < +a[1])) y--;
      return y >= 0 ? y + ' th' : '';
    }

    function itemsOf(res) {
      return ((res && res.data) || []).map(d => {
        const pa = d.JENIS_PENUNJANG === 'anatomi';
        const txt = v => /^null$/i.test(val(v)) ? '' : htmlToText(v);
        const kesan = txt(pa ? (txt(d.KESIMPULAN) ? d.KESIMPULAN : d.DIAGNOSA) : d.KESAN);
        // sama seperti halaman SIMETRIS: hasil yang belum diverifikasi tidak ditampilkan
        const paVerif = typeof isInputVerifPA !== 'undefined' && +isInputVerifPA === 1;   // eslint-disable-line no-undef
        const sah = String(pa && !paVerif ? d.IS_HASIL : d.IS_VERIF) === '1';
        // urutan & label sama dengan tabel SIMETRIS; baris kosong tetap ditampilkan
        const full = (pa ? [
          ['Tanggal Hasil', d.TGL_HASIL], ['No PA', d.NO_PA], ['Dokter Pemeriksa', d.DOKTER_PEMERIKSA],
          ['Topologi', d.TOPOLOGI], ['Morfologi', d.MORFOLOGI], ['Lokalisasi', d.LOKALISASI], ['Keterangan', d.KETERANGAN],
          ['Diagnosa', d.DIAGNOSA], ['Pemeriksaan', d.PEMERIKSAAN], ['Makroskopik', d.MAKROSKOPIK], ['Mikroskopik', d.MIKROSKOPIK],
          ['Kesimpulan', d.KESIMPULAN], ['Anjuran', d.ANJURAN]
        ] : [
          ['Tanggal Hasil', d.TGL_HASIL], ['Tanggal Verif Hasil', d.TGL_VERIF_HASIL], ['Dokter Konsulen', d.DOKTER_KONSULEN],
          ['Dokter Pemeriksa', d.DOKTER_PEMERIKSA], ['Radiografer', d.DOKTER_RADIOGRAFER], ['Keterangan Klinis', d.KETERANGAN_KLINIS],
          ['Uraian', d.URAIAN], ['Kesan', d.KESAN]
        ]).map(([l, v]) => [l, txt(v)]);
        return {
          nama: val(d.NAMA_PRODUK), pa, kesan, full,
          tgl: val(d.TGL_HASIL) || val(d.TGL_VERIF_HASIL) || val(d.TGL_PERIKSA),   // tanggal hasil
          sah, on: sah
        };
      });
    }
    // baris yang dipakai sesuai versi yang dipilih
    const rowsFor = it => !it.sah ? [] : ver === 'full' ? it.full.filter(r => r[1]) : it.kesan ? [[it.pa ? 'Kesimpulan' : 'Kesan', it.kesan]] : [];
    const usable = it => rowsFor(it).length > 0;

    // ---------- hook data ----------
    function hook() {
      const $j = window.jQuery;
      if (!$j) return setTimeout(hook, 300);
      $j(document).ajaxSuccess(function (_e, xhr, settings) {
        const url = settings.url || '';
        let res = xhr.responseJSON;
        if (!res) { try { res = JSON.parse(xhr.responseText); } catch (e) { return; } }
        if (url.indexOf('cari_data_kunjungan_expertise') !== -1) {
          kunj = {}; ((res && res.data) || []).forEach(k => { kunj[k.ID_KUNJ] = k; });
        } else if (url.indexOf('load_data_uraian_expertise') !== -1) {
          const id = new URLSearchParams(typeof settings.data === 'string' ? settings.data : '').get('idKunj');
          const d0 = res && res.data && res.data[0];
          const k = kunj[id] || (d0 ? { NO_RM: d0.NO_RM, NAMA_PASIEN: (document.getElementById('labelNamaExpertiseRad') || {}).textContent || '', TGL_REG: '' } : null);
          cur = k ? { k, items: itemsOf(res) } : null;
          render();
        }
      });
    }

    // ---------- gambar kartu ----------
    function wrap(ctx, text, maxW, noHang) {
      const out = [];
      String(text).split('\n').forEach(par => {
        if (!par.trim()) { out.push(''); return; }
        const hang = !noHang && /^- /.test(par) ? ctx.measureText('- ').width : 0;
        let line = '', first = true;
        par.split(' ').forEach(word => {
          const test = line ? line + ' ' + word : word;
          const lim = first ? maxW : maxW - hang;
          if (ctx.measureText(test).width <= lim || !line) { line = test; }
          else { out.push({ t: line, indent: first ? 0 : hang }); first = false; line = word; }
        });
        out.push({ t: line, indent: first ? 0 : hang });
      });
      return out;
    }

    // tampilan meniru tabel ekspertise SIMETRIS: hitam-putih, label "Kesan :" di kiri (tengah vertikal),
    // teks di kanan, garis tipis atas-bawah. Di atasnya 1 baris identitas singkat.
    function draw(canvas, scale) {
      const k = cur.k, list = cur.items.filter(it => it.on && usable(it));
      if (!list.length) return false;
      if (ver === 'full') return drawFull(canvas, scale, k, list);
      const PAD = 20, LBL = 118, fs = 16, lh = Math.round(fs * 1.32);
      const colonX = PAD + LBL, tx = colonX + 22, tw = W - tx - PAD;
      const m = document.createElement('canvas').getContext('2d');
      // urutan: Nama · MR · DOB · Sex - usia · tindakan · tanggal hasil (dd-mm-yyyy)
      const sexAge = [sexFull(k.JENIS_KELAMIN), usia(k.TGL_LAHIR, list[0].tgl)].filter(Boolean).join(' - ');
      const secs = list.map(it => {
        const head = [[val(k.NAMA_PASIEN).toUpperCase(), true], ['  ·  ' + val(k.NO_RM), false], ['  ·  ' + slash(k.TGL_LAHIR), false],
          ['  ·  ' + sexAge, false], ['  ·  ' + it.nama, true], ['  ·  ' + slash(it.tgl), false]]
          .filter(([t]) => t.replace(/[\s·]/g, ''));
        m.font = `${fs}px ${FONT}`;
        return { it, head, rows: rowsFor(it).map(([label, t]) => ({ label, lines: wrap(m, t, tw) })) };
      });
      const headFs = secs.map(sc => {
        let f = fs;
        const width = f2 => sc.head.reduce((w, [t, b]) => { m.font = `${b ? 'bold ' : ''}${f2}px ${FONT}`; return w + m.measureText(t).width; }, 0);
        while (f > 11 && width(f) > W - 2 * PAD) f -= 0.5;
        return f;
      });
      const headH = 34, padV = 6;
      let H = 8;
      secs.forEach((sc, i) => { H += (i ? 14 : 0) + headH + sc.rows.reduce((h, r) => h + padV * 2 + r.lines.length * lh, 0) + 2; });
      H += 8;
      canvas.width = Math.round(W * scale); canvas.height = Math.round(H * scale);
      const c = canvas.getContext('2d');
      c.setTransform(scale, 0, 0, scale, 0, 0);
      c.fillStyle = '#fff'; c.fillRect(0, 0, W, H);
      c.textBaseline = 'top'; c.textAlign = 'left'; c.fillStyle = '#000';
      const rule = yy => { c.fillStyle = '#555'; c.fillRect(PAD, Math.round(yy), W - 2 * PAD, 1); c.fillStyle = '#000'; };
      let y = 8;
      secs.forEach((sc, i) => {
        if (i) y += 14;
        // baris identitas
        let x = PAD; const f = headFs[i];
        sc.head.forEach(([t, b]) => { c.font = `${b ? 'bold ' : ''}${f}px ${FONT}`; c.fillText(t, x, y + (headH - f * 1.3) / 2); x += c.measureText(t).width; });
        y += headH;
        // baris isi (label di tengah vertikal, garis di antara baris)
        sc.rows.forEach(r => {
          rule(y);
          const top = y + padV, blockH = r.lines.length * lh;
          c.font = `${fs}px ${FONT}`;
          const mid = top + blockH / 2 - fs * 0.65;
          c.fillText(r.label, PAD + 8, mid);
          c.fillText(':', colonX, mid);
          r.lines.forEach((ln, n) => { if (ln && ln.t) c.fillText(ln.t, tx + (ln.indent || 0), top + n * lh); });
          y = top + blockH + padV;
        });
        rule(y); y += 2;
      });
      return true;
    }

    // versi "Lengkap": meniru halaman ekspertise SIMETRIS (ukuran & warna diambil dari tampilan aslinya)
    function drawFull(canvas, scale, k, list) {
      const FW = 1440, fs = 15, lh = 18.75, TX = '#222', LX = 498, RX = 1428, CX = 648, VX = 660;
      const m = document.createElement('canvas').getContext('2d');
      const reg = `${fs}px ${FONT}`, bold = `bold ${fs}px ${FONT}`;
      m.font = reg;
      const secs = list.map(it => ({ it, rows: it.full.map(([l, t]) => ({ l, lines: wrap(m, t, RX - VX, true) })) }));
      const left = list.map(it => wrap(m, it.nama, 424, true));
      const rowH = n => Math.max(1, n) * lh + 1.25, leftH = n => n * lh + 23;
      const hR = secs.reduce((h, x, i) => h + (i ? 22 : 0) + 18 + x.rows.reduce((a, r) => a + rowH(r.lines.length), 0), 67);
      const hL = left.reduce((h, l) => h + leftH(l.length), 110);
      const H = Math.ceil(Math.max(hR, hL)) + 4;
      canvas.width = Math.round(FW * scale); canvas.height = Math.round(H * scale);
      const c = canvas.getContext('2d');
      c.setTransform(scale, 0, 0, scale, 0, 0);
      c.fillStyle = '#fafafa'; c.fillRect(0, 0, FW, H);
      c.textBaseline = 'alphabetic';
      const box = (x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
      const txt = (t, x, base, f, al) => { c.font = f || reg; c.textAlign = al || 'left'; c.fillStyle = TX; c.fillText(t, x, base); return c.measureText(t).width; };
      // baris identitas, nilainya bergaris bawah
      let x = 0;
      [['No Rm : ', val(k.NO_RM), 25], ['Nama Pasien : ', val(k.NAMA_PASIEN), 336], ['Tgl Reg : ', val(k.TGL_REG), 968]].forEach(([l, v, at]) => {
        x = Math.max(at, x); const a = txt(l, x, 25), b = txt(v, x + a, 25);
        box(x + a, 29.5, b, 1, TX); x += a + b + 30;
      });
      // kolom kiri: Nama Tindakan
      const LW = 445; box(15, 66.5, LW, 43, '#ddd'); box(16, 67.5, LW - 2, 41, '#d3d3d3');
      txt('Nama Tindakan', 15 + LW / 2, 93, bold, 'center');
      let y = 109.5;
      left.forEach(ls => {
        const h = leftH(ls.length); box(15, y, LW, h + 1, '#ddd'); box(16, y + 1, LW - 2, h - 1, '#95d9ed');
        ls.forEach((ln, n) => { if (ln && ln.t) txt(ln.t, 26, y + 27 + n * lh); }); y += h;
      });
      // kolom kanan: tabel hasil
      y = 66.5;
      secs.forEach((sc, i) => {
        if (i) y += 22;
        box(LX, y, RX - LX, 18, '#d3d3d3');
        txt('Hasil Expertise :' + sc.it.nama, (LX + RX) / 2, y + 14.4, bold, 'center'); y += 18;
        sc.rows.forEach(r => {
          const n = Math.max(1, r.lines.length), h = rowH(n), mid = y + (n - 1) * lh / 2 + 14.7;
          txt(r.l, LX + 0.5, mid); txt(':', CX, mid);
          r.lines.forEach((ln, q2) => { if (ln && ln.t) txt(ln.t, VX, y + 14.7 + q2 * lh); });
          y += h; box(LX, y - 1, RX - LX, 1, '#555');
        });
      });
      return true;
    }

    // ---------- UI ----------
    const host = document.createElement('div');
    host.style.cssText = 'position:fixed;right:0;bottom:0;z-index:2147483647;';
    document.body.appendChild(host);
    const root = host.attachShadow({ mode: 'open' });
    root.innerHTML = `
    <style>
      :host{all:initial}
      *{box-sizing:border-box;margin:0;letter-spacing:normal;text-transform:none;text-align:left;font-style:normal;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;font-size:13px;line-height:1.4;color:#222}
      #btn{position:fixed;right:0;top:50%;transform:translateY(-50%);writing-mode:vertical-rl;background:#2e7d32;color:#fff;border:0;border-radius:10px 0 0 10px;padding:18px 9px;font-weight:600;font-size:14px;box-shadow:-2px 0 8px rgba(0,0,0,.25);cursor:pointer}
#btn.hide{display:none}
      #panel{position:fixed;right:0;top:0;bottom:0;width:420px;display:none;flex-direction:column;background:#fff;border-left:1px solid #cfd8cf;overflow:hidden}
      #panel.open{display:flex}
      header{background:#2e7d32;padding:10px 14px;display:flex;justify-content:space-between;align-items:center}
      header b{color:#fff;font-size:14px} header button{background:none;border:0;color:#fff;font-size:18px;cursor:pointer;line-height:1}
      header,footer{flex:none}
#body{flex:1;min-height:0;padding:12px 14px;overflow:auto;display:flex;flex-direction:column;gap:8px}
      .muted{color:#666;font-size:12px}
      .tabs{display:flex;flex:none;border:1px solid #2e7d32;border-radius:7px;overflow:hidden}
      .tabs button{flex:1;padding:6px;border:0;background:#fff;color:#2e7d32;font-weight:600;cursor:pointer;text-align:center}
      .tabs button.on{background:#2e7d32;color:#fff}
      .it{display:flex;gap:8px;align-items:flex-start;padding:5px 0;border-top:1px solid #eee}
      .it span{font-size:12.5px} .it i{color:#999}
      #pv{width:100%;height:auto;border:1px solid #ddd;border-radius:6px;display:block}
      footer{padding:10px 14px 12px;border-top:1px solid #eee}
      #acts{display:flex;gap:8px}
      #acts button{flex:1;text-align:center;padding:10px;border:0;border-radius:6px;font-weight:700;font-size:14px;cursor:pointer;color:#fff}
      #go{background:#2e7d32} #cp{background:#1565c0} #tx{background:#455a64}
      #st{margin-top:6px;color:#555;font-size:12px;min-height:16px}
    </style>
    <button id="btn">SS Kesan</button>
    <div id="panel"><header><b>SS Ekspertise</b><button id="x" title="Tutup sidebar">✕</button></header>
      <div id="body"></div>
      <footer><div id="acts"><button id="tx">Copy Teks</button><button id="cp">Copy Gambar</button><button id="go">Unduh PNG</button></div><div id="st"></div></footer></div>`;
    const q = s => root.querySelector(s);
    const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
    const setSt = t => { q('#st').textContent = t; };

    dock(host, root, () => render());

    function fileName() {
      const k = cur.k, it = cur.items.find(i => i.on && usable(i)) || {};
      const d = (String(it.tgl).match(/(\d{2})[-\/](\d{2})[-\/](\d{4})/) || []).slice(1).join('-');
      return `${ver === 'full' ? 'Ekspertise' : 'Kesan'}_${val(k.NO_RM)}_${val(k.NAMA_PASIEN).replace(/[^A-Za-z0-9]+/g, '_')}_${d}.png`;
    }
    // teks tanpa identitas, mengikuti versi yang dipilih:  "Kesan :\n- ...\n- ..."
    function kesanText() {
      return cur.items.filter(it => it.on && usable(it))
        .map(it => (ver === 'full' ? it.nama + '\n' : '') + rowsFor(it).map(([l, t]) => ver === 'full' && !/\n/.test(t) ? `${l} : ${t}` : `${l} :\n${t}`).join('\n')).join('\n\n');
    }
    q('#tx').onclick = () => {
      if (!cur) return;
      const t = kesanText();
      if (!t) return setSt('Pilih minimal satu tindakan yang sudah ada hasilnya.');
      const done = () => setSt('Teks tersalin. Tempel (Cmd+V / Ctrl+V).');
      const legacy = () => { const ta = document.createElement('textarea'); ta.value = t; ta.style.cssText = 'position:fixed;left:-9999px'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) { } ta.remove(); done(); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, legacy); else legacy();
    };
    q('#go').onclick = () => {
      if (!cur) return;
      const cv = document.createElement('canvas');
      if (!draw(cv, SCALE)) return setSt('Pilih minimal satu tindakan yang sudah ada hasilnya.');
      const fn = fileName();
      cv.toBlob(b => {
        const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = fn;
        document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
        setSt('Tersimpan: ' + fn);
      }, 'image/png');
    };
    q('#cp').onclick = () => {
      if (!cur) return;
      if (!navigator.clipboard || !window.ClipboardItem) return setSt('Browser ini tidak mendukung copy gambar. Pakai Unduh PNG.');
      const cv = document.createElement('canvas');
      if (!draw(cv, SCALE)) return setSt('Pilih minimal satu tindakan yang sudah ada hasilnya.');
      const blob = new Promise(res => cv.toBlob(res, 'image/png'));
      navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })])
        .then(() => setSt('Gambar tersalin. Tempel (Cmd+V / Ctrl+V) di WhatsApp, slide, dll.'))
        .catch(e => setSt('Gagal copy: ' + e.message));
    };

    function render() {
      if (!q('#panel').classList.contains('open')) return;
      const body = q('#body');
      q('#acts').style.display = cur ? '' : 'none';
      if (!cur) { body.innerHTML = '<p>Cari pasien, lalu klik baris di tabel <b>Data Kunjungan</b>. Kesan ekspertisenya akan muncul di sini.</p>'; setSt(''); return; }
      const k = cur.k;
      let h = `<div><b>${esc(k.NAMA_PASIEN)}</b><div class="muted">${esc(k.NO_RM)} · ${esc(k.JENIS_KELAMIN || '')} · ${esc(k.TGL_LAHIR || '')} · Reg ${esc(k.TGL_REG || '')}</div></div>
        <div class="tabs"><button data-v="kesan" class="${ver === 'kesan' ? 'on' : ''}">Kesan saja</button><button data-v="full" class="${ver === 'full' ? 'on' : ''}">Lengkap</button></div><div>`;
      cur.items.forEach((it, i) => {
        h += `<div class="it"><input type="checkbox" data-i="${i}" ${it.on && usable(it) ? 'checked' : ''} ${usable(it) ? '' : 'disabled'}>
          <span><b>${esc(it.nama)}</b><br>${esc(it.tgl)}${usable(it) ? '' : ' · <i>belum ada / belum verif hasil</i>'}</span></div>`;
      });
      h += `</div><canvas id="pv"></canvas>`;
      body.innerHTML = h;
      root.querySelectorAll('.it input').forEach(cb => cb.onchange = () => { cur.items[+cb.dataset.i].on = cb.checked; render(); });
      root.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { ver = b.dataset.v; render(); });
      const ok = draw(q('#pv'), Math.max(1, window.devicePixelRatio || 1));
      if (!ok) { q('#pv').style.display = 'none'; setSt(cur.items.some(usable) ? 'Pilih minimal satu tindakan.' : 'Kunjungan ini belum punya hasil yang terverifikasi.'); }
      else setSt('');
    }

    hook();
  }
})();
