// ===================================
// ELEMEN HTML
// ===================================

const modalAlert = document.getElementById("modalAlert");
const alertJudul = document.getElementById("alertJudul");
const alertPesan = document.getElementById("alertPesan");
const btnAlertOK = document.getElementById("btnAlertOK");
const btnAlertBatal = document.getElementById("btnAlertBatal");

const bagianKoneksi = document.getElementById("bagianKoneksi");
const bagianTransaksi = document.getElementById("bagianTransaksi");
const bagianTombol = document.getElementById("bagianTombol");
const bagianUangTunai = document.getElementById("bagianUangTunai");
const sertakanCatatan = document.getElementById("sertakanCatatan");

const btnHubungkan = document.getElementById("btnHubungkan");
const btnPutus = document.getElementById("btnPutus");

const inputNamaData = document.getElementById("inputNamaData")

const btnMenu = document.getElementById("btnMenu");
const btnBagiAplikasi = document.getElementById("btnBagiAplikasi");

const btnPengaturan = document.getElementById("btnPengaturan");
const modalPengaturan = document.getElementById("modalPengaturan");
const btnTutupPengaturan = document.getElementById("btnTutupPengaturan");

const btnPengaturanPrinter = document.getElementById("btnPengaturanPrinter");
const modalPengaturanPrinter = document.getElementById("modalPengaturanPrinter");
const btnTutupPengaturanPrinter = document.getElementById("btnTutupPengaturanPrinter");
const ukuranKertas = document.getElementById("ukuranKertas");
const jenisFont = document.getElementById("jenisFont");
const btnSimpanPengaturanPrinter = document.getElementById("btnSimpanPengaturanPrinter");

const btnTentang = document.getElementById("btnTentang");
const modalTentang = document.getElementById("modalTentang");
const btnTutupTentang = document.getElementById("btnTutupTentang");
const versiAplikasi = document.getElementById("versiAplikasi");

const btnBukaPanduan = document.getElementById("btnBukaPanduan");
const btnMenuPanduan = document.getElementById("btnMenuPanduan");
const modalPanduan = document.getElementById("modalPanduan");
const btnTutupPanduan = document.getElementById("btnTutupPanduan");
const panduanSingkat = document.getElementById("panduanSingkat");

const btnDukungan = document.getElementById("btnDukungan");
const modalDukungan = document.getElementById("modalDukungan");
const btnTutupDukungan = document.getElementById("btnTutupDukungan");
const btnDukungSaweria = document.getElementById("btnDukungSaweria");

const namaToko = document.getElementById("namaToko");
const namaAdmin = document.getElementById("namaAdmin");
const alamatToko = document.getElementById("alamatToko");
const teleponToko = document.getElementById("teleponToko");

const btnCetakStruk = document.getElementById("btnCetakStruk");

const btnKosongkan = document.getElementById("btnKosongkan");

const statusPrinter = document.getElementById("statusPrinter");

const namaBarang = document.getElementById("namaBarang");
const hargaBarang = document.getElementById("hargaBarang");
const jumlahBarang = document.getElementById("jumlahBarang");

const btnTambahBarang = document.getElementById("btnTambahBarang");

const daftarBarang = document.getElementById("daftarBarang");
const totalBelanja = document.getElementById("totalBelanja");

const pIlihUangPas = document.getElementById("pilihUangPas");
const uangTunai = document.getElementById("uangTunai");
const uangKembalian = document.getElementById("uangKembalian");

const btnDataBarang = document.getElementById("btnDataBarang");
const modalDataBarang = document.getElementById("modalDataBarang");
const btnTutupDataBarang = document.getElementById("btnTutupDataBarang");

const hasilAutocomplete = document.getElementById("hasilAutocomplete");
  
const cariDataBarang = document.getElementById("cariDataBarang");

pIlihUangPas.addEventListener("click", uangPas);
  
namaBarang.addEventListener("focusin", () => {
  namaBarang.select();
});

uangTunai.addEventListener("focusin", () => {
  uangTunai.select();
  bagianTransaksi.hidden = true;
  btnKosongkan.hidden = true;
});

uangTunai.addEventListener("focusout", () => {
  setTimeout(() => {
    bagianTransaksi.hidden = false;
    btnKosongkan.hidden = false;
  }, 50);
});
  
namaBarang.addEventListener("input", () => {
  
  const kataKunci = namaBarang.value.trim().toLowerCase();
  
  hasilAutocomplete.innerHTML = "";
  hasilAutocomplete.style.display = "none";
  
  if (kataKunci.length < 2) return;
  
  const hasil = dataBarang.filter((barang) => {
    const nama = barang.nama.toLowerCase();
    
    const kata = kataKunci.split(/\s+/);
    
    return kata.every((k) => nama.includes(k));
  });
  
  if (hasil.length === 0) return;
  
  hasil.forEach((barang) => {
  const item = document.createElement("li");
  
  item.innerHTML = `
    <strong>${barang.nama}</strong><!--
    <div>${barang.ukuran} · ${formatRupiah(barang.harga)}</div>-->
  `;
  
  item.addEventListener("click", () => {
    namaBarang.value = barang.nama;
    hargaBarang.value = formatRupiah(barang.harga).replace("Rp", "");
    
    hasilAutocomplete.innerHTML = "";
    hasilAutocomplete.style.display = "none";
    
    jumlahBarang.focus();
    jumlahBarang.select();
  });
  
  hasilAutocomplete.appendChild(item);
});
  
  hasilAutocomplete.style.display = "block";
});

document.addEventListener("click", (event) => {
  if (
    !event.target.closest(".autocomplete-container")
  ) {
    hasilAutocomplete.style.display = "none";
  }
});

formatInputRupiah(hargaBarang);
formatInputRupiah(uangTunai);
formatInputRupiah(inputHargaData);

let audioContext;

function bunyiScanner() {
  if (!audioContext) {
    audioContext = new(
      window.AudioContext || window.webkitAudioContext
    )();
  }
  
  if (audioContext.state === "suspended") {
    audioContext.resume();
  }
  
  const oscillator = audioContext.createOscillator();
  const volume = audioContext.createGain();
  
  oscillator.type = "sine";
  oscillator.frequency.value = 2200;
  
  volume.gain.setValueAtTime(0.3, audioContext.currentTime);
  
  volume.gain.exponentialRampToValueAtTime(
    0.01,
    audioContext.currentTime + 0.15
  );
  
  oscillator.connect(volume);
  volume.connect(audioContext.destination);
  
  oscillator.start();
  oscillator.stop(audioContext.currentTime + 0.15);
}


btnDataBarang.addEventListener("click", () => {
  
  // Ambil data terbaru dari LocalStorage
  muatDataBarang();
  
  // Tampilkan daftar barang
  tampilkanDataBarang();
  
  // Buka modal
  modalDataBarang.classList.add("aktif");
  
  // Tutup menu dropdown
  document
    .getElementById("menuDropdown")
    .classList.remove("aktif");
  
});

btnTutupDataBarang.addEventListener("click", () => {
  inputNamaData.value = "";
  inputUkuranData.value = "";
  inputHargaData.value = "";
  modalDataBarang.classList.remove("aktif");
});

modalDataBarang.addEventListener("click", (event) => {
  if (event.target === modalDataBarang) {
    modalDataBarang.classList.remove("aktif");
  }
});

let dataBarang = [];

muatDataBarang();

let indexEditBarang = null;

function muatDataBarang() {
  const data = localStorage.getItem("dataBarang");
  
  dataBarang = data ? JSON.parse(data) : [];
}

function simpanDataBarang() {
  localStorage.setItem(
    "dataBarang",
    JSON.stringify(dataBarang)
  );
}

//localStorage.removeItem("dataBarang")

namaBarang.addEventListener("input", () => {
  formatTeks(namaBarang);
});

inputNamaData.addEventListener("input", () => {
  formatTeks(inputNamaData);
});

namaToko.addEventListener("input", () => {
  formatTeks(namaToko);
});

namaAdmin.addEventListener("input", () => {
  formatTeks(namaAdmin);
});

alamatToko.addEventListener("input", () => {
  formatTeks(alamatToko);
});

function tambahDataBarang() {
  const nama = inputNamaData .value.trim();
  const ukuran = document.getElementById("inputUkuranData").value.trim();
  const harga = Number(document.getElementById("inputHargaData").value.replace(/\./g, ""));
  
  if (!nama) {
    inputNamaData.focus();
    tampilkanAlert("Masukkan nama barang!");
    return;
  }
  
  if (!ukuran) {
    inputUkuranData.focus();
    tampilkanAlert("Masukkan ukiran barang!");
    return;
  }
  
  if (!harga) {
    inputHargaData.focus();
    tampilkanAlert("Masukkan harga barang!");
    return;
  }
  
  const barang = {
    id: Date.now(),
    nama: nama + " " + ukuran,
    ukuran: ukuran,
    harga: harga
  };

  if (indexEditBarang !== null) {
    const index = dataBarang.findIndex((item) => {
      return item.id === indexEditBarang;
    });
    
    if (index !== -1) {
      dataBarang[index] = {
        ...dataBarang[index],
        nama: nama + " " + ukuran,
        ukuran: ukuran,
        harga: harga
      };
    }
    
    indexEditBarang = null;
    btnSimpanDataBarang.textContent = "Simpan";
    
    tampilkanAlert("Data barang berhasil diperbarui!", "Informasi", "Oke, siap");
  } else {
    dataBarang.unshift(barang);
    tampilkanAlert("Barang berhasil disimpan!");
  }

  simpanDataBarang();
  tampilkanDataBarang();
  
  document.getElementById("inputNamaData").value = "";
  document.getElementById("inputUkuranData").value = "";
  document.getElementById("inputHargaData").value = "";
  
  indexEditBarang = null;
  btnSimpanDataBarang.textContent = "Simpan";

}

function tampilkanDataBarang() {
  const daftar = document.getElementById("daftarDataBarang");
  
  daftar.innerHTML = "";
  
  //dataBarang.forEach((barang) => {
  
  const kataKunci = cariDataBarang.value.trim().toLowerCase();
  
  const hasilPencarian = dataBarang.filter((barang) => {
    const nama = barang.nama.toLowerCase();
    
    const kata = kataKunci.split(/\s+/);
    
    return kata.every((k) => nama.includes(k));
  });

  hasilPencarian.forEach((barang) => {
    const item = document.createElement("li");
    
    item.innerHTML = `
      <div>
      <div class="col">
        
        <div>
        <strong>${barang.nama}</strong>
        <!--<div>${barang.ukuran}</div>-->
        <div>${formatRupiah(barang.harga)}</div>
        </div>
        
        <div class="col btn-aksi">
        <button id="btnEdit" class="btn-edit">
        <i class="fa-solid fa-pencil"></i>
        </button>
        <button id="btnHapus" class="btn-hapus-data">
        <i class="fa-solid fa-trash"></i>
        </button>
        </div>
        
      </div>
      </div>
    `;

    const btnEdit = item.querySelector(".btn-edit");
    const btnHapus = item.querySelector(".btn-hapus-data");

    btnEdit.addEventListener("click", () => {
      indexEditBarang = barang.id;
      
      inputNamaData.value = barang.nama.replace(` ${barang.ukuran}`, "");
      inputUkuranData.value = barang.ukuran;
      inputHargaData.value = formatRupiah(barang.harga).replace("Rp", "");
      
      inputNamaData.focus();
      
      btnSimpanDataBarang.textContent = "Perbarui";
    });

    btnHapus.addEventListener("click", () => {
      hapusDataBarang(barang.id);
    });
    
    daftar.appendChild(item);
  });
}

cariDataBarang.addEventListener("input", () => {
  tampilkanDataBarang();
});

async function hapusDataBarang(id) {
  const yakin = await tampilkanKonfirmasi("Yakin ingin menghapus barang ini?");
  
  if (!yakin) return;
  
  dataBarang = dataBarang.filter((barang) => {
    return barang.id !== id;
  });
  
  simpanDataBarang();
  tampilkanDataBarang();
  
  tampilkanAlert("Data barang berhasil dihapus!");
}

const btnSimpanDataBarang =
  document.getElementById("btnSimpanDataBarang");

btnSimpanDataBarang.addEventListener("click", tambahDataBarang);


// ===================================
// VARIABEL PRINTER
// ===================================

let perangkatPrinter = null;
let serverPrinter = null;
let karakteristikCetak = null;


// ===================================
// MEMERIKSA DUKUNGAN BLUETOOTH
// ===================================

if (!navigator.bluetooth) {

  statusPrinter.textContent =
    "Browser tidak mendukung Web Bluetooth";

  btnHubungkan.disabled = true;
}

// ===================================
// FUNGSI MENGATUR STATUS KONEKSI
// ===================================

function aturStatusTerputus() {
  
  panduanSingkat.hidden = false;
  bagianKoneksi.hidden = false;
  bagianTransaksi.hidden = true;
  bagianTombol.hidden = true;
  bagianUangTunai.hidden = true;

  statusPrinter.textContent = "Printer terputus";

  //hasilKoneksi.textContent = "";

  btnHubungkan.disabled = false;
  btnPutus.disabled = true;
  //btnTesCetak.disabled = true;

  serverPrinter = null;
  karakteristikCetak = null;
}


// ===================================
// MENCARI DAN MENGHUBUNGKAN PRINTER
// ===================================

btnHubungkan.addEventListener("click", async () => {

  try {

    statusPrinter.textContent = "Mencari printer...";
    //hasilKoneksi.textContent = "";

    btnHubungkan.disabled = true;
    //btnTesCetak.disabled = true;

    karakteristikCetak = null;

    // Memilih perangkat RPP02N
    perangkatPrinter = await navigator.bluetooth.requestDevice({

      filters: [
        { namePrefix: "RPP02N" }
      ],

      optionalServices: [
        0x18f0
      ]

    });

    statusPrinter.textContent = "Menghubungkan...";

    // Menghubungkan perangkat
    serverPrinter = await perangkatPrinter.gatt.connect();

    // Mengambil layanan BLE
    const layanan = await serverPrinter.getPrimaryServices();

    let hasil = "";

    // Memeriksa setiap layanan
    for (const service of layanan) {

      hasil += `
        <br><b>Service:</b><br>
        ${service.uuid}<br>
      `;

      const karakteristik =
        await service.getCharacteristics();

      // Memeriksa karakteristik
      for (const char of karakteristik) {

        // Menemukan jalur cetak
        if (
          char.uuid.includes("00002af1") &&
          (
            char.properties.write ||
            char.properties.writeWithoutResponse
          )
        ) {

          karakteristikCetak = char;

        }

        const properti = [];

        if (char.properties.read) {
          properti.push("READ");
        }

        if (char.properties.write) {
          properti.push("WRITE");
        }

        if (char.properties.writeWithoutResponse) {
          properti.push("WRITE WITHOUT RESPONSE");
        }

        if (char.properties.notify) {
          properti.push("NOTIFY");
        }

        if (char.properties.indicate) {
          properti.push("INDICATE");
        }

        hasil += `
          <br>Characteristic UUID:<br>
          ${char.uuid}<br>
          Properties: ${properti.join(", ")}<br>
          ------------------------<br>
        `;

      }

    }

    // Memperbarui tampilan
    statusPrinter.textContent = "Printer terhubung!";
    
    panduanSingkat.hidden = true;
    bagianKoneksi.hidden = true;
    bagianTransaksi.hidden = false;
    bagianTombol.hidden = false;
    bagianUangTunai.hidden = false;

    btnHubungkan.disabled = true;
    btnPutus.disabled = false;

    // Memantau koneksi terputus
    perangkatPrinter.addEventListener(
      "gattserverdisconnected",
      aturStatusTerputus
    );

  } catch (error) {

    statusPrinter.textContent =
      "Gagal menghubungkan printer";

    btnHubungkan.disabled = false;
    btnPutus.disabled = true;

    console.error(error);

  }

});


// ===================================
// MEMUTUSKAN KONEKSI PRINTER
// ===================================

btnPutus.addEventListener("click", () => {

  if (
    perangkatPrinter &&
    perangkatPrinter.gatt.connected
  ) {

    perangkatPrinter.gatt.disconnect();

  }

});


// ===================================
// FUNGSI MENGIRIM DATA KE PRINTER
// ===================================


async function kirimDataPrinter(data) {

  if (
    !perangkatPrinter ||
    !perangkatPrinter.gatt.connected ||
    !karakteristikCetak
  ) {
    throw new Error("Printer belum terhubung");
  }

  if (!karakteristikCetak.properties.writeWithoutResponse) {
    throw new Error("Printer tidak mendukung WRITE WITHOUT RESPONSE");
  }

  // Pastikan data berbentuk Uint8Array
  const bytes = new Uint8Array(data);

  // Kirim data per 20 byte
  for (let i = 0; i < bytes.length; i += 20) {

    const potongan = bytes.slice(i, i + 20);

    await karakteristikCetak.writeValueWithoutResponse(
      potongan
    );

    // Jeda agar printer menerima data dengan stabil
    await new Promise(resolve => setTimeout(resolve, 30));

  }

}

function openMenu() {
  
  const menu = document.getElementById("menuDropdown");
  
  menu.classList.toggle("aktif");
  
}


function simpanPengaturan() {
  
  const pengaturan = {
    namaToko: namaToko.value.trim(),
    namaAdmin: namaAdmin.value.trim(),
    alamatToko: alamatToko.value.trim(),
    teleponToko: teleponToko.value.trim()
  };
  
  localStorage.setItem(
    "pengaturanToko",
    JSON.stringify(pengaturan)
  );
  
  tampilkanAlert("Pengaturan toko berhasil disimpan!");
  
  modalPengaturan.classList.remove("aktif");
  
}


btnMenu.addEventListener("click", openMenu);

const btnSimpanPengaturan =
  document.getElementById("btnSimpanPengaturan");

btnSimpanPengaturan.addEventListener("click", simpanPengaturan);

btnCetakStruk.addEventListener("click", async () => {

  try {

    if (
      !perangkatPrinter ||
      !perangkatPrinter.gatt.connected ||
      !karakteristikCetak
    ) {
      throw new Error("Printer belum terhubung");
    }

    if (dataTransaksi.length === 0) {
      throw new Error("Belum ada barang untuk dicetak");
    }

    const total = dataTransaksi.reduce((jumlah, barang) => {
      return jumlah + (barang.harga * barang.jumlah);
    }, 0);

    const tunai = Number(uangTunai.value.replace(/\./g, "")) || 0;
    
    if (tunai === 0) {
      uangTunai.focus();
      return;
    }
      
    if (tunai < total) {
      throw new Error("Uang tunai masih kurang");
    }

    btnCetakStruk.disabled = true;
    btnCetakStruk.textContent = "Mencetak...";

    // ESC/POS: inisialisasi printer
    
    await kirimDataPrinter(new Uint8Array([0x1B, 0x40]));
    
    // Posisi tengah
    await kirimDataPrinter(new Uint8Array([0x1B, 0x61, 0x01]));
    
    // Buat dan kirim logo
    const pengaturan = JSON.parse(
      localStorage.getItem("pengaturanToko") || "{}"
    );

    await kirimDataPrinter(new Uint8Array([
      0x1B, 0x40
    ]));
    
    // Atur posisi cetak rata kiri
    await kirimDataPrinter(new Uint8Array([
      0x1B, 0x61, 0x00
    ]));
    
    // Pilih jenis font sesuai pengaturan
    const pengaturanPrinter = JSON.parse(
      localStorage.getItem("pengaturanPrinter") || "{}"
    );
    
    await kirimDataPrinter(new Uint8Array([
      0x1B,
      0x4D,
      Number(pengaturanPrinter.jenisFont || 0)
    ]));
    
    // Kirim isi struk
    const teks = buatIsiStruk();
    const data = new TextEncoder().encode(teks);

    await kirimDataPrinter(data);

    // Potong kertas / maju beberapa baris
    await kirimDataPrinter(new Uint8Array([
      0x1B, 0x64, 0x03
    ]));
    
    tampilkanAlert("Struk berhasil dicetak!");
    

  } catch (error) {

    tampilkanAlert("Gagal mencetak: " + error.message);
    console.error(error);

  } finally {

    btnCetakStruk.disabled = false;
    btnCetakStruk.innerHTML = `<i class="fa-solid fa-print"></i> Cetak Struk`;

  }

});

btnKosongkan.addEventListener("click", async () => {
  
  const yakin = await tampilkanKonfirmasi("Buat transaksi baru dan kosongkan transaksi saat ini.", "Transaksi Baru");
  
  if (!yakin) return;
  
  sertakanCatatan.checked = false;
  
  // Kosongkan daftar barang
  dataTransaksi = [];
  nomorTransaksiAktif = null;
  
  // Kosongkan uang tunai
  uangTunai.value = "";
  namaBarang.value = "";
  hargaBarang.value = "";
  
  // Perbarui tampilan
  tampilkanDaftarBarang();
  
  namaBarang.focus();
  
});

// ===================================
// DATA TRANSAKSI
// ===================================

let dataTransaksi = [];

let nomorTransaksiAktif = null;

// ===================================
// FORMAT RUPIAH
// ===================================

function formatInputRupiah(input) {
  input.addEventListener("input", () => {
    let angka = input.value.replace(/\D/g, "");
    
    input.value = angka ?
      Number(angka).toLocaleString("id-ID") :
      "";
  });
}

function formatRupiah(angka) {
  
  return "Rp" + Number(angka).toLocaleString("id-ID");
  
}

function buatNomorTransaksi() {
  const sekarang = new Date();
  
  const tanggal = sekarang.getFullYear() +
    String(sekarang.getMonth() + 1).padStart(2, "0") +
    String(sekarang.getDate()).padStart(2, "0");
  
  const waktu = String(sekarang.getHours()).padStart(2, "0") +
    String(sekarang.getMinutes()).padStart(2, "0") +
    String(sekarang.getSeconds()).padStart(2, "0");
  
  return `TRX-${tanggal}-${waktu}`;
}

function formatTeks(input) {
  const posisiKursor = input.selectionStart;
  
  input.value = input.value.replace(
    /(^|\s)(\p{L})/gu,
    (cocok, spasi, huruf) => {
      return spasi + huruf.toLocaleUpperCase("id-ID");
    }
  );
  
  input.setSelectionRange(posisiKursor, posisiKursor);
}

// ===================================
// MENAMPILKAN DAFTAR BARANG
// ===================================


function uangPas() {
  const totalUang = totalBelanja.textContent.split("Rp")[1];
  if (totalUang === "0") {
    tampilkanAlert("Belum ada traksaksi yang dapat diproses!");
    return;
  }
  uangTunai.value = totalUang;
  uangTunai.focus();
}

function buatIsiStruk() {
  const lebar = ambilLebarStruk();
  let isi = "";

  // Ambil pengaturan toko dari LocalStorage
  const pengaturan = JSON.parse(
    localStorage.getItem("pengaturanToko") || "{}"
  );

  const toko = pengaturan.namaToko || "APP KasirCetak";
  const admin = pengaturan.namaAdmin || "";
  const alamat = pengaturan.alamatToko || "";
  const telepon = pengaturan.teleponToko || "";

  const garis = "-".repeat(lebar);
  
  function tengah(teks) {
    const maksimal = lebar;
    const kata = teks.split(" ");
    const hasil = [];
    let baris = "";
    
    kata.forEach((item) => {
      const gabungan = baris ?
        baris + " " + item :
        item;
      
      if (gabungan.length > maksimal) {
        if (baris) hasil.push(baris);
        baris = item;
      } else {
        baris = gabungan;
      }
    });
    
    if (baris) hasil.push(baris);
    
    return hasil.map(teksBaris => {
      const spasi = Math.max(
        0,
        Math.floor((maksimal - teksBaris.length) / 2)
      );
      
      return " ".repeat(spasi) + teksBaris + "\n";
    }).join("");
  }

  function barisKanan(kiri, kanan) {
    const spasi = Math.max(
      1,
      lebar - kiri.length - kanan.length
    );

    return kiri + " ".repeat(spasi) + kanan + "\n";
  }

  // Header toko
  isi += tengah(`.::: ${toko} :::.`);
  
  if (alamat) isi += tengah(alamat);
  if (telepon) isi += tengah(telepon);

  isi += garis + "\n";
  
  // Nomor transaksi
  const nomorTransaksi = buatNomorTransaksi();

  // Tanggal dan waktu cetak
  const sekarang = new Date();

  const tanggal = sekarang.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  });

  const waktu = sekarang.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  });

  isi += barisKanan("No.TRX  :", nomorTransaksi);
  isi += barisKanan("Tanggal :", tanggal);
  isi += barisKanan("Waktu   :", waktu);

  if (admin) {
    isi += barisKanan("Kasir   : ", admin);
  }

  isi += garis + "\n";

  // Daftar barang
  dataTransaksi.forEach((barang, index) => {
    const subtotal = barang.harga * barang.jumlah;

    isi += barang.nama + "\n";

    const rincian = Number(barang.harga).toLocaleString("id-ID") +
      " x " + barang.jumlah;

    const nominal = Number(subtotal).toLocaleString("id-ID");

    isi += barisKanan(rincian, nominal);
  });

  // Perhitungan pembayaran
  const total = dataTransaksi.reduce(
    (jumlah, barang) =>
      jumlah + barang.harga * barang.jumlah,
    0
  );

  const tunai = Number(uangTunai.value.replace(/\./g, "")) || 0;
  const kembalian = Math.max(0, tunai - total);

  isi += garis + "\n";
  isi += barisKanan("TOTAL", formatRupiah(total));
  isi += barisKanan("TUNAI", formatRupiah(tunai));
  isi += barisKanan("KEMBALI", formatRupiah(kembalian));
  isi += garis + "\n";
  
  isi += tengah("(Siap antar minimal 10kg)") + "\n";
  
  if (sertakanCatatan.checked) {
    isi += garis + "\n";
    isi += tengah("Barang yang sudah dibeli");
    isi += tengah("boleh ditukar sesuai kesepakatan.") + "\n";
  }

  isi += tengah("Terima kasih") + "\n";

  // Geser isi struk ke tengah kertas
  // Atur margin kiri berdasarkan ukuran kertas dan font
  const pengaturanPrinter = JSON.parse(
    localStorage.getItem("pengaturanPrinter") || "{}"
  );
  
  const ukuran = pengaturanPrinter.ukuranKertas || "80";
  const font = pengaturanPrinter.jenisFont || "0";
  
  let spasiKiri = 0;
  
  if (ukuran === "80" && font === "0") spasiKiri = 4;
  if (ukuran === "80" && font === "1") spasiKiri = 7;
  
  if (ukuran === "58" && font === "0") spasiKiri = 1;
  if (ukuran === "58" && font === "1") spasiKiri = 3;
  
  // Tambahkan margin kiri pada setiap baris
  return isi
    .split("\n")
    .map(baris => " ".repeat(spasiKiri) + baris)
    .join("\n");
}

function tampilkanDaftarBarang() {
  
  // Mengosongkan tampilan sebelumnya
  daftarBarang.innerHTML = "";
  
  let total = 0;
  
  // Jika belum ada barang
  if (dataTransaksi.length === 0) {
    
    const pesan = document.createElement("p");
    
    pesan.className = "kosong";
    pesan.textContent = "Belum ada barang";
    
    daftarBarang.appendChild(pesan);
    
  }
  
  // Menampilkan setiap barang
  dataTransaksi.forEach((barang, index) => {
    
    const subtotal = barang.harga * barang.jumlah;
    
    total += subtotal;
    
    const item = document.createElement("li");
    item.id = "nama";
    item.textContent = barang.nama;
    
    const nomi = document.createElement("li");
    nomi.className = "nomi";
    
    const nomi1 = document.createElement("div");
    nomi1.className = "nomi-1";
    
    const harga = document.createElement("span");
    harga.id = "harga";
    harga.textContent =
      Number(barang.harga).toLocaleString("id-ID");
    
    const qty = document.createElement("span");
    qty.id = "qty";
    qty.textContent = barang.jumlah;
    
    nomi1.appendChild(harga);
    nomi1.appendChild(document.createTextNode(" x "));
    nomi1.appendChild(qty);
    
    const totalItem = document.createElement("div");
    totalItem.id = "total";
    totalItem.className = "nomi-3";
    totalItem.textContent =
      Number(subtotal).toLocaleString("id-ID");
    
    nomi.appendChild(nomi1);
    nomi.appendChild(totalItem);

    // Tombol hapus barang
    const btnHapus = document.createElement("button");
    btnHapus.type = "button";
    btnHapus.className = "btn-hapus";
    btnHapus.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    btnHapus.title = "Hapus barang";
    
    btnHapus.addEventListener("click", async () => {
      const yakin = await tampilkanKonfirmasi("Yakin ingin hapus item ini?");
      
      if (!yakin) return;
      
      hapusBarang(index);
    });

    item.appendChild(btnHapus);
    
    item.appendChild(nomi); //dari atas
    
    daftarBarang.appendChild(item);
    
  });
  
  // Memperbarui total belanja
  totalBelanja.textContent = `${total ? `Total Belanja\n ${formatRupiah(total)}` : "Total Belanja Rp0"}`;
  
  hitungKembalian();
  
}

function hapusBarang(index) {
  dataTransaksi.splice(index, 1);
  
  tampilkanDaftarBarang();
}

function hitungKembalian() {
  
  const total = dataTransaksi.reduce((jumlah, barang) => {
    return jumlah + (barang.harga * barang.jumlah);
  }, 0);
  
  const tunai = Number(uangTunai.value.replace(/\./g, "")) || 0;
  
  const kembalian = Math.max(0, tunai - total);
  
  uangKembalian.textContent = `${kembalian ? `Kembalian\n ${formatRupiah(kembalian)}` : "Kembalian Rp0"}`;
  
}

uangTunai.addEventListener("input", hitungKembalian);

// ===================================
// TAMBAH BARANG
// ===================================

btnTambahBarang.addEventListener("click", () => {
  
  const nama = namaBarang.value.trim();
  
  const harga = Number(hargaBarang.value.replace(/\./g, ""));
  
  const jumlah = Number(jumlahBarang.value);
  
  // Memeriksa input
  if (!nama) {
    
    namaBarang.focus();
    
    tampilkanAlert("Nama barang harus diisi");
    
    return;
    
  }
  
  if (!hargaBarang.value || harga <= 0) {
    
    hargaBarang.focus();
    
    tampilkanAlert("Harga barang harus lebih dari 0");
    
    return;
    
  }
  
  if (!jumlahBarang.value || jumlah <= 0) {
    
    jumlahBarang.focus();
    
    tampilkanAlert("Jumlah barang harus lebih dari 0");
    
    return;
    
  }
  
  // Buat nomor transaksi jika belum ada
if (!nomorTransaksiAktif) {
  nomorTransaksiAktif = buatNomorTransaksi();
}
  
  // Menambahkan barang ke data transaksi
  dataTransaksi.push({
    
    nama: nama,
    harga: harga,
    jumlah: jumlah
    
  });
  
  bunyiScanner();
  
  // Memperbarui preview
  tampilkanDaftarBarang();
  
  // Mengosongkan input untuk barang berikutnya
  namaBarang.value = "";
  hargaBarang.value = "";
  jumlahBarang.value = "1";
  
  namaBarang.focus();
  
});

function muatPengaturan() {
  
  const data = localStorage.getItem("pengaturanToko");
  
  if (!data) return;
  
  const pengaturan = JSON.parse(data);
  
  namaToko.value = pengaturan.namaToko || "";
  namaAdmin.value = pengaturan.namaAdmin || "";
  alamatToko.value = pengaturan.alamatToko || "";
  teleponToko.value = pengaturan.teleponToko || "";
  
}


// Buka modal pengaturan
btnPengaturan.addEventListener("click", () => {
  
  muatPengaturan();
  
  modalPengaturan.classList.add("aktif");
  
  // Tutup dropdown menu
  document.getElementById("menuDropdown").classList.remove("aktif");
  
});

// Tutup modal melalui tombol X
btnTutupPengaturan.addEventListener("click", () => {
  
  modalPengaturan.classList.remove("aktif");
  
});

// Tutup modal jika area gelap di luar popup diklik
modalPengaturan.addEventListener("click", (event) => {
  
  if (event.target === modalPengaturan) {
    modalPengaturan.classList.remove("aktif");
  }
  
});

// ===================================
// MODAL PENGATURAN PRINTER
// ===================================

btnPengaturanPrinter.addEventListener("click", () => {
  
  muatPengaturanPrinter();
  
  modalPengaturanPrinter.classList.add("aktif");
  
  // Tutup dropdown menu
  document.getElementById("menuDropdown").classList.remove("aktif");
  
});

btnTutupPengaturanPrinter.addEventListener("click", () => {
  
  modalPengaturanPrinter.classList.remove("aktif");
  
});

modalPengaturanPrinter.addEventListener("click", (event) => {
  
  if (event.target === modalPengaturanPrinter) {
    modalPengaturanPrinter.classList.remove("aktif");
  }
  
});

// ===================================
// PENGATURAN PRINTER
// ===================================

function muatPengaturanPrinter() {
  
  const data = localStorage.getItem("pengaturanPrinter");
  
  const pengaturan = data ?
    JSON.parse(data) :
    {
      ukuranKertas: "80",
      jenisFont: "0"
    };
  
  ukuranKertas.value = pengaturan.ukuranKertas || "80";
  jenisFont.value = pengaturan.jenisFont ?? "0";
  
}


function simpanPengaturanPrinter() {
  
  const pengaturan = {
    ukuranKertas: ukuranKertas.value,
    jenisFont: jenisFont.value
  };
  
  localStorage.setItem(
    "pengaturanPrinter",
    JSON.stringify(pengaturan)
  );
  
  modalPengaturanPrinter.classList.remove("aktif");
  
  tampilkanAlert("Pengaturan printer berhasil disimpan!");
  
}

btnSimpanPengaturanPrinter.addEventListener(
  "click",
  simpanPengaturanPrinter
);

function ambilLebarStruk() {
  
  const data = localStorage.getItem("pengaturanPrinter");
  
  const pengaturan = data ?
    JSON.parse(data) :
    {
      ukuranKertas: "80",
      jenisFont: "0"
    };
  
  const ukuran = pengaturan.ukuranKertas;
  const font = pengaturan.jenisFont;
  
  if (ukuran === "58" && font === "0") return 32;
  if (ukuran === "58" && font === "1") return 40;
  
  if (ukuran === "80" && font === "0") return 40;
  if (ukuran === "80" && font === "1") return 50;
  
  return 40;
}


// ===================================
// TENTANG APLIKASI
// ===================================

btnTentang.addEventListener("click", () => {
  muatVersiAplikasi();
  modalTentang.classList.add("aktif");
  menuDropdown.classList.remove("aktif");
});

btnTutupTentang.addEventListener("click", () => {
  modalTentang.classList.remove("aktif");
});

modalTentang.addEventListener("click", (event) => {
  if (event.target === modalTentang) {
    modalTentang.classList.remove("aktif");
  }
});


// ===================================
// PANDUAN PENGGUNA
// ===================================

function bukaPanduan() {

  modalPanduan.classList.add("aktif");

  menuDropdown.classList.remove("aktif");

}

btnBukaPanduan.addEventListener("click", bukaPanduan);

btnMenuPanduan.addEventListener("click", bukaPanduan);

btnTutupPanduan.addEventListener("click", () => {

  modalPanduan.classList.remove("aktif");

});

modalPanduan.addEventListener("click", (event) => {

  if (event.target === modalPanduan) {

    modalPanduan.classList.remove("aktif");

  }

});

// ===================================
// DUKUNGAN ANDA
// ===================================

btnDukungan.addEventListener("click", () => {
  
  modalDukungan.classList.add("aktif");
  
  menuDropdown.classList.remove("aktif");
  
});

btnTutupDukungan.addEventListener("click", () => {
  
  modalDukungan.classList.remove("aktif");
  
});

modalDukungan.addEventListener("click", (event) => {
  
  if (event.target === modalDukungan) {
    
    modalDukungan.classList.remove("aktif");
    
  }
  
});

btnDukungSaweria.addEventListener("click", () => {
  
  window.open(
    "https://saweria.co/siapdan",
    "_blank",
    "noopener,noreferrer"
  );
  
});


// ===================================
// AMBIL VERSI APLIKASI
// ===================================

async function muatVersiAplikasi() {

  try {

    const registrasi =
      await navigator.serviceWorker.ready;

    const pekerjaAktif =
      navigator.serviceWorker.controller ||
      registrasi.active;

    if (!pekerjaAktif) {
      versiAplikasi.textContent = "Tidak tersedia";
      return;
    }

    const kanal = new MessageChannel();

    kanal.port1.onmessage = (event) => {

      const namaCache = event.data;

      const hasil = namaCache.match(
        /kasir-cetak-v([^"]+)/
      );

      versiAplikasi.textContent = hasil
        ? hasil[1]
        : "Tidak diketahui";

      kanal.port1.close();

    };

    pekerjaAktif.postMessage(
      "AMBIL_VERSI",
      [kanal.port2]
    );

    setTimeout(() => {

      if (versiAplikasi.textContent === "Memuat...") {
        versiAplikasi.textContent = "Tidak tersedia";
        kanal.port1.close();
      }

    }, 3000);

  } catch (error) {

    versiAplikasi.textContent = "Tidak tersedia";

    console.error("Gagal membaca versi aplikasi:", error);

  }

}



let elemenFokusSebelumnya = null;

function tampilkanAlert(pesan, judul = "Informasi", tombol = "Mengerti") {
  elemenFokusSebelumnya = document.activeElement;
  
  alertJudul.textContent = judul;
  alertPesan.textContent = pesan;
  btnAlertOK.textContent = tombol;
  
  modalAlert.classList.add("aktif");
  btnAlertBatal.hidden = true;
}

function tutupAlert() {
  modalAlert.classList.remove("aktif");
  btnAlertBatal.hidden = false;
  
  if (elemenFokusSebelumnya) {
    elemenFokusSebelumnya.focus();
  }
}

btnAlertOK.addEventListener("click", tutupAlert);

function tampilkanKonfirmasi(pesan, judul = "Konfirmasi") {
  return new Promise((resolve) => {
    alertJudul.textContent = judul;
    alertPesan.textContent = pesan;
    
    btnAlertOK.textContent = "Ya, lanjutkan";
    btnAlertBatal.style.display = "block";
    
    modalAlert.classList.add("aktif");
    
    btnAlertOK.onclick = () => {
      modalAlert.classList.remove("aktif");
      btnAlertBatal.style.display = "none";
      btnAlertOK.textContent = "Mengerti";
      resolve(true);
    };
    
    btnAlertBatal.onclick = () => {
      modalAlert.classList.remove("aktif");
      btnAlertBatal.style.display = "none";
      btnAlertOK.textContent = "Mengerti";
      resolve(false);
    };
  });
}

btnBagiAplikasi.addEventListener("click", () => {
  bagikanAplikasi();
  openMenu();
});

async function bagikanAplikasi() {
  const urlAplikasi =
    window.location.origin + window.location.pathname;
  
  const pesan =
    `${urlAplikasi}\n` +
    `Yuk gunakan KasirCetak untuk membantu menghitung dan cetak struk transaksi lebih mudah!`;
  
  if (navigator.share) {
    try {
      await navigator.share({
        title: "Aplikasi KasirCetak",
        text: pesan
      });
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error(error);
      }
    }
  } else {
    await navigator.clipboard.writeText(pesan);
    tampilkanAlert("Link aplikasi KasirCetak berhasil disalin dan siap dibagikan!");
  }
}

// ===================================
// PEMERIKSAAN SAAT APLIKASI DIBUKA
// ===================================

document.addEventListener("DOMContentLoaded", async () => {
  
  // Awalnya tampilkan bagian koneksi
  
  panduanSingkat.hidden = false;
  bagianKoneksi.hidden = false;
  bagianTransaksi.hidden = true;
  bagianTombol.hidden = true;
  bagianUangTunai.hidden = true;
  /*
  panduanSingkat.hidden = true;
  bagianKoneksi.hidden = true;
  bagianTransaksi.hidden = false;
  bagianTombol.hidden = false;
  bagianUangTunai.hidden = false;
  */
});

// ===================================
// PENDAFTARAN SERVICE WORKER
// DAN DETEKSI PEMBARUAN
// ===================================

if ("serviceWorker" in navigator) {

  let pembaruanDiterapkan = false;
  let sedangMemintaPersetujuan = false;

  navigator.serviceWorker.addEventListener(
    "controllerchange",
    () => {

      if (pembaruanDiterapkan) return;

      pembaruanDiterapkan = true;

      window.location.reload();

    }
  );

  window.addEventListener("load", async () => {

    try {

      const registrasi =
        await navigator.serviceWorker.register("./sw.js");

      console.log("Service Worker berhasil didaftarkan!");

      // ===================================
      // PERIKSA PEMBARUAN
      // ===================================

      async function periksaPembaruan() {

        if (pembaruanDiterapkan) return;

        if (sedangMemintaPersetujuan) return;

        if (!registrasi.waiting) return;

        if (!navigator.serviceWorker.controller) return;

        sedangMemintaPersetujuan = true;

        try {

          const setuju = await tampilkanKonfirmasi(
            "Pembaruan KasirCetak tersedia. Apakah Anda ingin memperbarui aplikasi sekarang?"
          );

          if (setuju) {

            registrasi.waiting.postMessage(
              "AKTIFKAN_PEMBARUAN"
            );

          }

        } finally {

          sedangMemintaPersetujuan = false;

        }

      }

      // ===================================
      // DETEKSI PEMBARUAN BARU
      // ===================================

      registrasi.addEventListener("updatefound", () => {

        const pekerjaBaru = registrasi.installing;

        if (!pekerjaBaru) return;

        pekerjaBaru.addEventListener("statechange", () => {

          if (
            pekerjaBaru.state === "installed" &&
            navigator.serviceWorker.controller
          ) {

            periksaPembaruan();

          }

        });

      });

      // ===================================
      // PERIKSA PEMBARUAN YANG SUDAH MENUNGGU
      // ===================================

      await periksaPembaruan();

      // ===================================
      // PERIKSA VERSI TERBARU DI SERVER
      // ===================================

      await registrasi.update();

    } catch (error) {

      console.error("Service Worker gagal:", error);

    }

  });

}
