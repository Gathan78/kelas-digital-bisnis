// =========================================================
// Script.js – Logika Lengkap Kelas Digital Bisnis (Kelompok 5)
// =========================================================

// Format angka ke Rupiah (contoh: Rp 150.000)
function formatRupiah(angka) {
    return "Rp " + angka.toLocaleString("id-ID");
}

// =========================================================
// F1 & F2: HALAMAN DAFTAR KELAS (kelas.html)
// =========================================================
function renderKelas(filterLevel = "Semua") {
    const wadahKelas = document.getElementById("daftar-kelas");
    const pesanKosong = document.getElementById("pesan-kosong");
    if (!wadahKelas) return;

    wadahKelas.innerHTML = "";
    let jumlahTampil = 0;

    namaKelas.forEach((nama, index) => {
        if (filterLevel !== "Semua" && levelKelas[index] !== filterLevel) {
            return;
        }

        jumlahTampil++;
        const sisaKuota = kuotaKelas[index] - terisiKelas[index];
        const habis = sisaKuota <= 0;

        const kolom = document.createElement("div");
        kolom.className = "col-md-6 col-lg-4";

        kolom.innerHTML = `
            <div class="card h-100 kartu-kelas">
                <div class="card-body d-flex flex-column">
                    <span class="label-level">${levelKelas[index]}</span>
                    <h2 class="h5 card-title">${nama}</h2>
                    <p class="harga">${formatRupiah(hargaKelas[index])}</p>
                    <ul class="info-kelas mb-4">
                        <li><strong>Pertemuan:</strong> ${pertemuanKelas[index]} kali</li>
                        <li><strong>Jadwal:</strong> ${jadwalKelas[index]}</li>
                        <li><strong>Sisa kuota:</strong> ${habis ? '<span class="text-danger fw-bold">Penuh</span>' : sisaKuota + " dari " + kuotaKelas[index] + " peserta"}</li>
                    </ul>
                    <a href="daftar.html?kelas=${index}" 
                       class="btn btn-kdb mt-auto w-100 ${habis ? "disabled" : ""}"
                       ${habis ? 'aria-disabled="true" tabindex="-1"' : ""}>
                        ${habis ? "Kuota Penuh" : "Daftar kelas ini"}
                    </a>
                </div>
            </div>
        `;

        wadahKelas.appendChild(kolom);
    });

    if (pesanKosong) {
        pesanKosong.classList.toggle("d-none", jumlahTampil > 0);
    }
}

function pasangFilter() {
    const tombolFilter = document.querySelectorAll(".tombol-filter");
    if (tombolFilter.length === 0) return;

    tombolFilter.forEach((tombol) => {
        tombol.addEventListener("click", function () {
            tombolFilter.forEach((btn) => btn.classList.remove("active"));
            this.classList.add("active");
            const level = this.getAttribute("data-level");
            renderKelas(level);
        });
    });
}

// =========================================================
// F3: HALAMAN JADWAL (jadwal.html)
// =========================================================
function renderJadwal() {
    const isiJadwal = document.getElementById("isi-jadwal");
    const totalSisaEl = document.getElementById("total-sisa");
    if (!isiJadwal) return;

    isiJadwal.innerHTML = "";
    let totalSisa = 0;

    namaKelas.forEach((nama, index) => {
        const sisa = kuotaKelas[index] - terisiKelas[index];
        totalSisa += sisa;

        const baris = document.createElement("tr");
        baris.innerHTML = `
            <td>
                <strong>${nama}</strong><br>
                <small class="text-muted">${levelKelas[index]}</small>
            </td>
            <td>${jadwalKelas[index]}</td>
            <td class="text-end">${pertemuanKelas[index]}x</td>
            <td class="text-end">${formatRupiah(hargaKelas[index])}</td>
            <td class="text-end">${sisa <= 0 ? '<span class="badge bg-danger">Penuh</span>' : sisa + " peserta"}</td>
        `;
        isiJadwal.appendChild(baris);
    });

    if (totalSisaEl) {
        totalSisaEl.textContent = totalSisa + " peserta";
    }
}

// =========================================================
// F6: HALAMAN MENTOR (mentor.html)
// =========================================================
function renderMentor() {
    const wadahMentor = document.getElementById("daftar-mentor");
    if (!wadahMentor) return;

    wadahMentor.innerHTML = "";

    namaMentor.forEach((nama, index) => {
        const inisial = nama.charAt(0).toUpperCase();
        const kolom = document.createElement("div");
        kolom.className = "col-md-4";

        kolom.innerHTML = `
            <div class="card h-100 kartu-mentor p-3">
                <div class="avatar" aria-hidden="true">${inisial}</div>
                <div class="card-body">
                    <h3 class="h5 card-title mb-1">${nama}</h3>
                    <p class="text-muted mb-0">${bidangMentor[index]}</p>
                </div>
            </div>
        `;
        wadahMentor.appendChild(kolom);
    });
}

// =========================================================
// F4 & F5: HALAMAN PENDAFTARAN (daftar.html)
// =========================================================
function inisialisasiPendaftaran() {
    const formDaftar = document.getElementById("form-daftar");
    if (!formDaftar) return;

    const selectKelas = document.getElementById("kelas");
    const inputPeserta = document.getElementById("peserta");
    const selectGelombang = document.getElementById("gelombang");
    const infoSisa = document.getElementById("info-sisa");
    const hasilTotal = document.getElementById("hasil-total");
    const hasilRincian = document.getElementById("hasil-rincian");
    const tombolReset = document.getElementById("tombol-reset");

    // 1. Isi dropdown kelas
    const opsiDefault = document.createElement("option");
    opsiDefault.value = "";
    opsiDefault.textContent = "-- Pilih kelas --";
    selectKelas.appendChild(opsiDefault);

    namaKelas.forEach((nama, index) => {
        const sisa = kuotaKelas[index] - terisiKelas[index];
        const option = document.createElement("option");
        option.value = index;
        option.textContent = `${nama} (${formatRupiah(hargaKelas[index])})${sisa <= 0 ? " - PENUH" : ""}`;
        if (sisa <= 0) option.disabled = true;
        selectKelas.appendChild(option);
    });

    // 2. Isi dropdown gelombang
    namaGelombang.forEach((nama, index) => {
        const option = document.createElement("option");
        option.value = index;
        option.textContent = `${nama} (Diskon ${diskonGelombang[index]}%)`;
        selectGelombang.appendChild(option);
    });

    // 3. Cek parameter URL (?kelas=0, dst)
    const params = new URLSearchParams(window.location.search);
    const kelasParam = params.get("kelas");
    if (
        kelasParam !== null &&
        kelasParam.trim() !== "" &&
        Number.isInteger(Number(kelasParam)) &&
        Number(kelasParam) >= 0 &&
        Number(kelasParam) < namaKelas.length
    ) {
        const idx = Number(kelasParam);
        if (kuotaKelas[idx] - terisiKelas[idx] > 0) {
            selectKelas.value = idx;
        }
    }

    // 4. Fungsi hitung biaya & diskon otomatis
    function hitungBiaya() {
        const idxKelas = selectKelas.value;
        const jumlah = parseInt(inputPeserta.value, 10) || 0;
        const idxGelombang = Number(selectGelombang.value);

        if (idxKelas === "") {
            infoSisa.textContent = "";
            hasilTotal.textContent = "Rp 0";
            hasilRincian.innerHTML = "<li><span>Pilih kelas untuk melihat rincian</span></li>";
            return null;
        }

        const kelas = Number(idxKelas);
        const sisa = kuotaKelas[kelas] - terisiKelas[kelas];
        infoSisa.textContent = `Sisa kuota: ${sisa} peserta`;

        const hargaSatuan = hargaKelas[kelas];
        const subtotal = hargaSatuan * Math.max(jumlah, 0);
        const persenGelombang = diskonGelombang[idxGelombang];

        // Diskon rombongan sesuai FAQ: 3-4 peserta = 5%, >=5 peserta = 10%
        let persenRombongan = 0;
        if (jumlah >= 5) {
            persenRombongan = 10;
        } else if (jumlah >= 3) {
            persenRombongan = 5;
        }

        const totalPersenDiskon = persenGelombang + persenRombongan;
        const nominalDiskon = Math.round((subtotal * totalPersenDiskon) / 100);
        const totalBayar = subtotal - nominalDiskon;

        hasilTotal.textContent = formatRupiah(totalBayar);
        hasilRincian.innerHTML = `
            <li><span>Harga per peserta</span><span>${formatRupiah(hargaSatuan)}</span></li>
            <li><span>Jumlah peserta</span><span>${jumlah} orang</span></li>
            <li><span>Subtotal</span><span>${formatRupiah(subtotal)}</span></li>
            <li><span>Diskon gelombang (${persenGelombang}%)</span><span>-${formatRupiah(Math.round((subtotal * persenGelombang) / 100))}</span></li>
            <li><span>Diskon rombongan (${persenRombongan}%)</span><span>-${formatRupiah(Math.round((subtotal * persenRombongan) / 100))}</span></li>
        `;

        return {
            kelas,
            jumlah,
            idxGelombang,
            sisa,
            totalPersenDiskon,
            totalBayar
        };
    }

    selectKelas.addEventListener("change", hitungBiaya);
    inputPeserta.addEventListener("input", hitungBiaya);
    selectGelombang.addEventListener("change", hitungBiaya);

    // 5. Tombol Reset
    if (tombolReset) {
        tombolReset.addEventListener("click", function () {
            formDaftar.reset();
            bersihkanPesanSalah();
            hitungBiaya();
        });
    }

    function bersihkanPesanSalah() {
        document.querySelectorAll(".pesan-salah").forEach((el) => (el.textContent = ""));
    }

    // 6. Validasi & Submit Form -> Tampilkan Modal Ringkasan
    formDaftar.addEventListener("submit", function (event) {
        event.preventDefault();
        bersihkanPesanSalah();

        const kalkulasi = hitungBiaya();
        const nama = document.getElementById("nama").value.trim();
        const email = document.getElementById("email").value.trim();
        const telepon = document.getElementById("telepon").value.trim();
        const metodeDipilih = document.querySelector('input[name="metode"]:checked');
        const setuju = document.getElementById("setuju").checked;

        let valid = true;

        if (!kalkulasi) {
            document.getElementById("salah-kelas").textContent = "Silakan pilih kelas terlebih dahulu.";
            valid = false;
        } else if (kalkulasi.jumlah < 1) {
            document.getElementById("salah-peserta").textContent = "Jumlah peserta minimal 1 orang.";
            valid = false;
        } else if (kalkulasi.jumlah > kalkulasi.sisa) {
            document.getElementById("salah-peserta").textContent = `Maksimal ${kalkulasi.sisa} peserta sesuai sisa kuota.`;
            valid = false;
        }

        if (nama.length < 3) {
            document.getElementById("salah-nama").textContent = "Nama lengkap minimal 3 karakter.";
            valid = false;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            document.getElementById("salah-email").textContent = "Format email tidak valid.";
            valid = false;
        }

        if (!/^08[0-9]{8,12}$/.test(telepon)) {
            document.getElementById("salah-telepon").textContent = "Nomor HP harus diawali 08 (10–14 digit).";
            valid = false;
        }

        if (!metodeDipilih) {
            document.getElementById("salah-metode").textContent = "Pilih salah satu metode pembayaran.";
            valid = false;
        }

        if (!setuju) {
            document.getElementById("salah-setuju").textContent = "Anda harus menyetujui ketentuan pendaftaran.";
            valid = false;
        }

        if (!valid) return;

        // Kurangi sisa kuota
        terisiKelas[kalkulasi.kelas] += kalkulasi.jumlah;

        // Isi tabel di dalam #modal-ringkasan
        document.getElementById("ringkas-nama").textContent = nama;
        document.getElementById("ringkas-kontak").textContent = `${email} / ${telepon}`;
        document.getElementById("ringkas-kelas").textContent = namaKelas[kalkulasi.kelas];
        document.getElementById("ringkas-peserta").textContent = `${kalkulasi.jumlah} orang`;
        document.getElementById("ringkas-gelombang").textContent = namaGelombang[kalkulasi.idxGelombang];
        document.getElementById("ringkas-diskon").textContent = `${kalkulasi.totalPersenDiskon}%`;
        document.getElementById("ringkas-metode").textContent = metodeDipilih.value;
        document.getElementById("ringkas-total").textContent = formatRupiah(kalkulasi.totalBayar);

        // Tampilkan Modal Bootstrap
        const modalEl = document.getElementById("modal-ringkasan");
        if (modalEl && typeof bootstrap !== "undefined") {
            const modal = new bootstrap.Modal(modalEl);
            modal.show();
        }

        // Reset form setelah berhasil daftar
        formDaftar.reset();
        hitungBiaya();
    });

    // Hitung tampilan awal saat halaman dibuka
    hitungBiaya();
}

// =========================================================
// INISIALISASI SEMUA HALAMAN
// =========================================================
document.addEventListener("DOMContentLoaded", function () {
    renderKelas("Semua");
    pasangFilter();
    renderJadwal();
    renderMentor();
    inisialisasiPendaftaran();
});
