function simpanPengaturan() {
    const namaMerah = document.getElementById('namaMerah').value;
    const namaBiru = document.getElementById('namaBiru').value;
    const durasi = parseInt(document.getElementById('durasiWaktu').value);

    localStorage.setItem('namaMerah', namaMerah);
    localStorage.setItem('namaBiru', namaBiru);
    localStorage.setItem('durasiWaktu', durasi);

    alert("Pengaturan disimpan. Silakan buka atau refresh scoreboard.");
  }