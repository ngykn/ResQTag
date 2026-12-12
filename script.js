let cur = 1;

function goTo(p) {
  if (p === 2) {
    const name = document.getElementById('f-name').value.trim();
    const err  = document.getElementById('err-1');
    if (!name) {
      err.textContent = 'Please enter your full name to continue.';
      err.classList.add('show'); return;
    }
    err.classList.remove('show');
  }
  document.getElementById('page-' + cur).classList.remove('active');
  document.getElementById('page-' + p).classList.add('active');
  cur = p;
  updateTabs(p);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateTabs(p) {
  [1,2,3].forEach(i => {
    const t = document.getElementById('tab-' + i);
    t.classList.remove('active','done');
    if (i === p) t.classList.add('active');
    if (i < p)   t.classList.add('done');
  });
  document.getElementById('progress').style.width = ['33%','66%','100%'][p-1];
}

function getData() {
  return {
    name:       document.getElementById('f-name').value.trim(),
    blood:      document.getElementById('f-blood').value,
    dob:        document.getElementById('f-dob').value,
    c1name:     document.getElementById('f-c1name').value.trim(),
    c1rel:      document.getElementById('f-c1rel').value.trim(),
    c1phone:    document.getElementById('f-c1phone').value.trim(),
    c2name:     document.getElementById('f-c2name').value.trim(),
    c2rel:      document.getElementById('f-c2rel').value.trim(),
    c2phone:    document.getElementById('f-c2phone').value.trim(),
    allergies:  document.getElementById('f-allergies').value.trim(),
    conditions: document.getElementById('f-conditions').value.trim(),
    meds:       document.getElementById('f-meds').value.trim(),
    donor:      document.getElementById('f-donor').value,
    notes:      document.getElementById('f-notes').value.trim(),
  };
}

function buildText(d) {
  const L = ['=== RESQTAG EMERGENCY ==='];
  if (d.name)       L.push('NAME: '       + d.name);
  if (d.blood)      L.push('BLOOD: '      + d.blood);
  if (d.dob)        L.push('DOB: '        + d.dob);
  L.push('');
  if (d.c1name || d.c1phone)
    L.push('CONTACT 1: ' + [d.c1name, d.c1rel && '('+d.c1rel+')', d.c1phone].filter(Boolean).join(' '));
  if (d.c2name || d.c2phone)
    L.push('CONTACT 2: ' + [d.c2name, d.c2rel && '('+d.c2rel+')', d.c2phone].filter(Boolean).join(' '));
  L.push('');
  if (d.allergies)  L.push('ALLERGIES: '  + d.allergies);
  if (d.conditions) L.push('CONDITIONS: ' + d.conditions);
  if (d.meds)       L.push('MEDS: '       + d.meds);
  if (d.donor)      L.push('ORGAN DONOR: '+ d.donor);
  if (d.notes)      L.push('NOTES: '      + d.notes);
  return L.join('\n');
}

function generateQR() {
  const d = getData();
  const text = buildText(d);

  const el = document.getElementById('qr-output');
  el.innerHTML = '';
  new QRCode(el, {
    text, width: 210, height: 210,
    colorDark: '#000000', colorLight: '#ffffff',
    correctLevel: QRCode.CorrectLevel.H
  });

  document.getElementById('qr-name').textContent  = d.name  || '—';
  document.getElementById('qr-dob').textContent   = d.dob   ? 'DOB: ' + d.dob : '';
  document.getElementById('qr-blood').textContent = d.blood ? '🩸 ' + d.blood : '—';

  const chips = [
    d.allergies  && ['Allergies',   d.allergies],
    d.conditions && ['Conditions',  d.conditions],
    d.c1phone    && ['Contact 1',   [d.c1name, d.c1phone].filter(Boolean).join(' · ')],
    d.c2phone    && ['Contact 2',   [d.c2name, d.c2phone].filter(Boolean).join(' · ')],
    d.meds       && ['Medications', d.meds],
    d.donor      && ['Organ Donor', d.donor],
  ].filter(Boolean);

  document.getElementById('qr-chips').innerHTML = chips.map(([k,v]) =>
    `<div class="chip"><div class="chip-label">${k}</div><div class="chip-val">${v}</div></div>`
  ).join('');

  // print QR
  const pel = document.getElementById('print-qr');
  pel.innerHTML = '';
  new QRCode(pel, {
    text, width: 170, height: 170,
    colorDark: '#000000', colorLight: '#ffffff',
    correctLevel: QRCode.CorrectLevel.H
  });
  document.getElementById('pr-name').textContent  = d.name  || '';
  document.getElementById('pr-blood').textContent = d.blood || '';

  goTo(3);
  toast('QR generated — ready to download or print.');
}

function downloadQR() {
  const canvas = document.querySelector('#qr-output canvas');
  if (!canvas) { toast('No QR yet.'); return; }
  const d = getData();
  const pad = 28;
  const out = document.createElement('canvas');
  out.width  = canvas.width  + pad * 2;
  out.height = canvas.height + pad * 2;
  const ctx = out.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, out.width, out.height);
  ctx.drawImage(canvas, pad, pad);
  const a = document.createElement('a');
  a.download = (d.name || 'ResQTag').toLowerCase().replace(/\s+/g,'-') + '-qr.png';
  a.href = out.toDataURL('image/png');
  a.click();
  toast('Downloaded!');
}

function printQR() { window.print(); }

function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}
