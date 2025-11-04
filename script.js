document.addEventListener("DOMContentLoaded", () => {
  const btnSimpan = document.getElementById("btnSimpan");

  // Simpan gejala yang dipilih
  if (btnSimpan) {
    btnSimpan.addEventListener("click", () => {
      const gejala = Array.from(document.querySelectorAll('input[type="checkbox"]:checked')).map(cb => cb.value);
      if (gejala.length === 0) {
        alert("Pilih minimal satu gejala terlebih dahulu!");
        return;
      }
      localStorage.setItem("gejala_terpilih", JSON.stringify(gejala));
      window.location.href = "hasil.html";
    });
  }

  // Tampilkan hasil diagnosa
  const hasilContainer = document.getElementById("hasilDiagnosa");
  const listGejala = document.getElementById("daftarGejala");
  if (hasilContainer && listGejala) {
    const data = JSON.parse(localStorage.getItem("gejala_terpilih") || "[]");
    if (data.length === 0) {
      hasilContainer.innerHTML = "⚠️ Tidak ada data gejala. Silakan kembali ke halaman sebelumnya.";
      return;
    }

    listGejala.innerHTML = data.map(d => `<li>${d}</li>`).join("");

    let hasilList = [];

    data.forEach(g => {
      switch (g) {
        case "starter": hasilList.push("Kemungkinan masalah pada aki, kabel starter, atau dinamo starter."); break;
        case "mati": hasilList.push("Kemungkinan busi rusak, CDI lemah, atau bahan bakar tersumbat."); break;
        case "asap": hasilList.push("Kemungkinan piston ring aus atau oli masuk ke ruang bakar."); break;
        case "boros": hasilList.push("Kemungkinan karburator tidak seimbang atau filter udara kotor."); break;
        case "rem": hasilList.push("Kemungkinan kampas rem aus atau minyak rem bocor."); break;
        case "oli": hasilList.push("Kemungkinan kebocoran pada seal atau gasket mesin."); break;
        case "getar": hasilList.push("Kemungkinan roda tidak seimbang atau shock absorber rusak."); break;
      }
    });

    const hasilText = hasilList.join(" ");
    hasilContainer.innerHTML = `<strong>Hasil Diagnosa:</strong> ${hasilText}`;
    localStorage.setItem("hasil_diagnosa", hasilText);
  }

  // Rekomendasi servis
  const rekom = document.getElementById("rekomendasi");
  if (rekom) {
    const hasil = localStorage.getItem("hasil_diagnosa") || "";
    let rekomList = [];

    if (hasil.includes("starter")) rekomList.push("Periksa aki dan sambungan kabel starter.");
    if (hasil.includes("busi")) rekomList.push("Periksa busi dan CDI, ganti bila lemah.");
    if (hasil.includes("karburator")) rekomList.push("Bersihkan karburator dan filter udara.");
    if (hasil.includes("rem")) rekomList.push("Periksa minyak rem dan kampas rem.");
    if (hasil.includes("oli")) rekomList.push("Periksa kemungkinan kebocoran oli di sekitar mesin.");
    if (hasil.includes("getar")) rekomList.push("Lakukan balancing roda dan periksa shock absorber.");

    if (rekomList.length === 0) rekomList.push("Lakukan servis umum di bengkel resmi.");

    rekom.innerHTML = `<ul>${rekomList.map(r => `<li>${r}</li>`).join("")}</ul>`;
  }
});
