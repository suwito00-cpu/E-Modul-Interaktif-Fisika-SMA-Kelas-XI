function showMsg(id, htmlText) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = htmlText;
}

function simpanRefleksi(babId, storageKey) {
    const nama = document.getElementById('nama_' + babId)?.value.trim() || 'Peserta Didik';
    const ide = document.getElementById('ide_' + babId)?.value.trim() || '';
    const analisis = document.getElementById('analisis_' + babId)?.value.trim() || '';
    if (!ide && !analisis) {
        showMsg('res_' + babId, 'Silakan isi rancangan solusi STEM atau analisis masalah terlebih dahulu.');
        return;
    }
    const payload = { nama, ide, analisis, waktu: new Date().toLocaleString('id-ID') };
    localStorage.setItem(storageKey, JSON.stringify(payload));
    showMsg('res_' + babId, `Tersimpan di perangkat untuk <strong>${nama}</strong> (${payload.waktu}).<br><strong>Rancangan STEM:</strong> ${ide || '-'}<br><strong>Analisis:</strong> ${analisis || '-'}`);
}