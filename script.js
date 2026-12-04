
// ===================================
// ELEMEN HTML
// ===================================

const bagianKoneksi = document.getElementById("bagianKoneksi");
const bagianTransaksi = document.getElementById("bagianTransaksi");

const btnHubungkan = document.getElementById("btnHubungkan");
const btnPutus = document.getElementById("btnPutus");
//const btnTesCetak = document.getElementById("btnTesCetak");

const inputNamaData = document.getElementById("inputNamaData")

const btnMenu = document.getElementById("btnMenu");
const btnBagiAplikasi = document.getElementById("btnBagiAplikasi");
const btnPengaturan = document.getElementById("btnPengaturan");
const modalPengaturan = document.getElementById("modalPengaturan");
const btnTutupPengaturan = document.getElementById("btnTutupPengaturan");
const namaToko = document.getElementById("namaToko");
const namaAdmin = document.getElementById("namaAdmin");
const alamatToko = document.getElementById("alamatToko");
const teleponToko = document.getElementById("teleponToko");

const btnCetakStruk = document.getElementById("btnCetakStruk");

const btnKosongkan = document.getElementById("btnKosongkan");

const statusPrinter = document.getElementById("statusPrinter");
//const hasilKoneksi = document.getElementById("hasilKoneksi");

const namaBarang = document.getElementById("namaBarang");
const hargaBarang = document.getElementById("hargaBarang");
const jumlahBarang = document.getElementById("jumlahBarang");

const btnTambahBarang = document.getElementById("btnTambahBarang");

const daftarBarang = document.getElementById("daftarBarang");
const totalBelanja = document.getElementById("totalBelanja");

const uangTunai = document.getElementById("uangTunai");
const uangKembalian = document.getElementById("uangKembalian");

const btnDataBarang = document.getElementById("btnDataBarang");
const modalDataBarang = document.getElementById("modalDataBarang");
const btnTutupDataBarang = document.getElementById("btnTutupDataBarang");

const hasilAutocomplete = document.getElementById("hasilAutocomplete");
  
const cariDataBarang = document.getElementById("cariDataBarang");
  
namaBarang.addEventListener("focusin", () => {
  namaBarang.select();
});

document.addEventListener("click", (event) => {
  if (
    !event.target.closest(".autocomplete-container")
  ) {
    hasilAutocomplete.style.display = "none";
  }
});
  
namaBarang.addEventListener("input", () => {
  
  const kataKunci = namaBarang.value.trim().toLowerCase();
  
  hasilAutocomplete.innerHTML = "";
  hasilAutocomplete.style.display = "none";
  
  if (kataKunci.length < 2) return;
  /*
  const hasil = dataBarang.filter((barang) =>
    barang.nama.toLowerCase().includes(kataKunci)
  );*/
  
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
    hargaBarang.value = barang.harga;
    
    hasilAutocomplete.innerHTML = "";
    hasilAutocomplete.style.display = "none";
    
    jumlahBarang.focus();
    jumlahBarang.select();
  });
  
  hasilAutocomplete.appendChild(item);
});
  
  hasilAutocomplete.style.display = "block";
});

/*
function bunyiScanner() {
  const audio = new(window.AudioContext || window.webkitAudioContext)();
  
  const oscillator = audio.createOscillator();
  const volume = audio.createGain();
  
  oscillator.type = "sine";
  oscillator.frequency.value = 2200;
  
  volume.gain.setValueAtTime(0.3, audio.currentTime);
  volume.gain.exponentialRampToValueAtTime(
    0.01,
    audio.currentTime + 0.12
  );
  
  oscillator.connect(volume);
  volume.connect(audio.destination);
  
  oscillator.start();
  oscillator.stop(audio.currentTime + 0.12);
  
  oscillator.onended = () => audio.close();
}
*/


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
  formatTeks(namab);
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

function tambahDataBarang() {D
  const nama = inputNamaData .value.trim();
  const ukuran = document.getElementById("inputUkuranData").value.trim();
  const harga = Number(document.getElementById("inputHargaData").value);
  
  if (!nama || !ukuran || !harga) {
    alert("Lengkapi semua data barang!");
    return;
  }
  
  const barang = {
    id: Date.now(),
    nama: nama + " " + ukuran,
    ukuran: ukuran,
    harga: harga
  };
  /*
  dataBarang.push(barang);

simpanDataBarang();

tampilkanDataBarang();

alert("Barang berhasil disimpan!");*/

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
  
  alert("Data barang berhasil diperbarui!");
} else {
  dataBarang.push(barang);
  //alert("Barang berhasil disimpan!");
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
/*
const hasilPencarian = dataBarang.filter((barang) => {
  return barang.nama.toLowerCase().includes(kataKunci);
});*/

const hasilPencarian = dataBarang.filter((barang) => {
  const nama = barang.nama.toLowerCase();
  
  const kata = kataKunci.split(/\s+/);
  
  return kata.every((k) => nama.includes(k));
});

hasilPencarian.forEach((barang) => {
    const item = document.createElement("li");
    
    /*item.innerHTML = `
      <div>
        <strong>${barang.nama}</strong>
        <!--<div>${barang.ukuran}</div>-->
        <div>${formatRupiah(barang.harga)}</div>
      </div>
    `;*/
    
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

  <!--<div class="aksi-data-barang">
    <button type="button" class="btn-edit">
      Edit
    </button>

    <button type="button" class="btn-hapus-data">
      Hapus
    </button>
  </div>-->
`;

const btnEdit = item.querySelector(".btn-edit");
const btnHapus = item.querySelector(".btn-hapus-data");

btnEdit.addEventListener("click", () => {
  indexEditBarang = barang.id;
  
  inputNamaData.value = barang.nama.replace(` ${barang.ukuran}`, "");
  inputUkuranData.value = barang.ukuran;
  inputHargaData.value = barang.harga;
  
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

function hapusDataBarang(id) {
  const yakin = confirm("Yakin ingin menghapus barang ini?");
  
  if (!yakin) return;
  
  dataBarang = dataBarang.filter((barang) => {
    return barang.id !== id;
  });
  
  simpanDataBarang();
  tampilkanDataBarang();
  
  alert("Data barang berhasil dihapus!");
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
// MENCARI PRINTER YANG PERNAH DIIZINKAN
// ===================================

async function cariPrinterTersimpan() {
  
  if (!navigator.bluetooth) {
    return null;
  }
  
  try {
    
    const daftarPerangkat =
      await navigator.bluetooth.getDevices();
    
    const printer = daftarPerangkat.find(device =>
      device.name &&
      device.name.startsWith("RPP02N")
    );
    
    return printer || null;
    
  } catch (error) {
    
    console.error(
      "Gagal mencari printer tersimpan:",
      error
    );
    
    return null;
    
  }
  
}

// ===================================
// KONEKSI OTOMATIS PRINTER
// ===================================

async function koneksiOtomatis() {
  
  try {
    
    const printer = await cariPrinterTersimpan();
    
    // Jika printer belum pernah diizinkan
    if (!printer) {
      return false;
    }
    
    statusPrinter.textContent =
      "Menghubungkan ke printer...";
    
    perangkatPrinter = printer;
    
    // Menghubungkan printer
    serverPrinter = await perangkatPrinter.gatt.connect();
    
    // Mengambil layanan BLE
    const layanan =
      await serverPrinter.getPrimaryServices();
    
    karakteristikCetak = null;
    
    // Mencari karakteristik untuk mencetak
    for (const service of layanan) {
      
      const karakteristik =
        await service.getCharacteristics();
      
      for (const char of karakteristik) {
        
        if (
          char.uuid.includes("00002af1") &&
          (
            char.properties.write ||
            char.properties.writeWithoutResponse
          )
        ) {
          
          karakteristikCetak = char;
          
        }
        
      }
      
    }
    
    // Jika jalur cetak tidak ditemukan
    if (!karakteristikCetak) {
      throw new Error("Karakteristik cetak tidak ditemukan");
    }
    
    // Memperbarui tampilan
    statusPrinter.textContent =
      "Printer terhubung!";
    
    bagianKoneksi.hidden = true;
    bagianTransaksi.hidden = false;
    
    btnHubungkan.disabled = true;
    btnPutus.disabled = false;
    //btnTesCetak.disabled = false;
    
    // Memantau koneksi terputus
    perangkatPrinter.addEventListener(
      "gattserverdisconnected",
      aturStatusTerputus
    );
    
    return true;
    
  } catch (error) {
    
    console.error(
      "Koneksi otomatis gagal:",
      error
    );
    
    perangkatPrinter = null;
    serverPrinter = null;
    karakteristikCetak = null;
    
    bagianKoneksi.hidden = false;
    bagianTransaksi.hidden = true;
    
    statusPrinter.textContent =
      "Printer belum terhubung";
    
    return false;
    
  }
  
}


// ===================================
// FUNGSI MENGATUR STATUS KONEKSI
// ===================================

function aturStatusTerputus() {
  
bagianKoneksi.hidden = false;
bagianTransaksi.hidden = true;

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
    
bagianKoneksi.hidden = true;
bagianTransaksi.hidden = false;

    /*hasilKoneksi.innerHTML =
      "<b>Nama perangkat:</b> " +
      perangkatPrinter.name +
      "<br>" + hasil;*/

    btnHubungkan.disabled = true;
    btnPutus.disabled = false;
    //btnTesCetak.disabled = !karakteristikCetak;

    // Memantau koneksi terputus
    perangkatPrinter.addEventListener(
      "gattserverdisconnected",
      aturStatusTerputus
    );

  } catch (error) {

    statusPrinter.textContent =
      "Gagal menghubungkan printer";

    //hasilKoneksi.textContent = error.name + ": " + error.message;

    btnHubungkan.disabled = false;
    btnPutus.disabled = true;
    //btnTesCetak.disabled = true;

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
  
  alert("Pengaturan toko berhasil disimpan!");
  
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

    const tunai = Number(uangTunai.value) || 0;

    if (tunai < total) {
      throw new Error("Uang tunai masih kurang");
    }

    btnCetakStruk.disabled = true;
    btnCetakStruk.textContent = "Mencetak...";
    
    //mulaiSuaraPrinter();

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
    
    
    // Kirim isi struk
    const teks = buatIsiStruk();
    const data = new TextEncoder().encode(teks);

    await kirimDataPrinter(data);

    // Potong kertas / maju beberapa baris
    await kirimDataPrinter(new Uint8Array([
      0x1B, 0x64, 0x03
    ]));
    
    // Kosongkan transaksi setelah cetak berhasil
    dataTransaksi = [];
    
    nomorTransaksiAktif = null;
    
    uangTunai.value = "";
    
    tampilkanDaftarBarang();
    
    alert("Struk berhasil dicetak!");
    

  } catch (error) {

    alert("Gagal mencetak: " + error.message);
    console.error(error);

  } finally {

    btnCetakStruk.disabled = false;
    btnCetakStruk.textContent = "Cetak Struk";

  }

});

btnKosongkan.addEventListener("click", () => {
  
  const yakin = confirm(
    "Yakin ingin mengosongkan semua barang dalam transaksi ini?"
  );
  
  if (!yakin) return;
  
  // Kosongkan daftar barang
  dataTransaksi = [];
  
  // Kosongkan uang tunai
  uangTunai.value = "";
  
  namaBarang.value = "";
  hargaBarang.value = "";
  jumlahBarang.value = "";
  
  // Perbarui tampilan
  tampilkanDaftarBarang();
  
});



// ===================================
// TES CETAK
// ===================================

/*
btnTesCetak.addEventListener("click", async () => {

  try {

    if (
      !perangkatPrinter ||
      !perangkatPrinter.gatt.connected ||
      !karakteristikCetak
    ) {
      throw new Error("Printer belum terhubung");
    }

    btnTesCetak.disabled = true;
    btnTesCetak.textContent = "Menguji printer...";

    // Perintah ESC/POS:
    // ESC d 3 = maju 3 baris kertas
    const perintah = new Uint8Array([
      0x1B,
      0x64,
      0x03
    ]);

    await karakteristikCetak.writeValueWithoutResponse(
      perintah
    );

    statusPrinter.textContent =
      "Perintah feed berhasil dikirim!";

  } catch (error) {

    statusPrinter.textContent =
      "Gagal mengirim perintah";

    hasilKoneksi.textContent =
      error.name + ": " + error.message;

    console.error(error);

  } finally {

    btnTesCetak.disabled =
      !karakteristikCetak ||
      !perangkatPrinter ||
      !perangkatPrinter.gatt.connected;

    btnTesCetak.textContent = "Tes Cetak";

  }

});
*/


/*
btnTesCetak.addEventListener("click", async () => {

  try {

    if (!karakteristikCetak) {

      throw new Error(
        "Karakteristik cetak tidak ditemukan"
      );

    }

    btnTesCetak.disabled = true;
    btnTesCetak.textContent = "Sedang mencetak...";

    const encoder = new TextEncoder();

    // Inisialisasi ESC/POS
    await kirimDataPrinter(
      new Uint8Array([0x1B, 0x40])
    );

    // Membuat tulisan percobaan
    const teks = encoder.encode(

      "========================\n" +
      "       HB PRINT\n" +
      "========================\n" +
      "\n" +
      "    TEST PRINT BERHASIL!\n" +
      "\n" +
      "    PRINTER RPP02N\n" +
      "\n" +
      "========================\n" +
      "\n\n\n"

    );

    // Mengirim tulisan ke printer
    await kirimDataPrinter(teks);

    statusPrinter.textContent =
      "Perintah cetak berhasil dikirim!";

  } catch (error) {

    statusPrinter.textContent =
      "Gagal mencetak";

    hasilKoneksi.textContent =
      error.name + ": " + error.message;

    console.error(error);

  } finally {

    btnTesCetak.disabled =
      !karakteristikCetak ||
      !perangkatPrinter ||
      !perangkatPrinter.gatt.connected;

    btnTesCetak.textContent = "Tes Cetak";

  }

});
*/

// ===================================
// DATA TRANSAKSI
// ===================================

let dataTransaksi = [];

let nomorTransaksiAktif = null;

// ===================================
// FORMAT RUPIAH
// ===================================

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


function buatIsiStruk() {
  const lebar = 40;
  let isi = "";

  // Ambil pengaturan toko dari LocalStorage
  const pengaturan = JSON.parse(
    localStorage.getItem("pengaturanToko") || "{}"
  );

  const toko = pengaturan.namaToko || "HB MART";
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
  /*
  function tengah(teks) {
    return teks.padStart(
      Math.floor((lebar + teks.length) / 2)
    ) + "\n";
  }
  */

  function barisKanan(kiri, kanan) {
    const spasi = Math.max(
      1,
      lebar - kiri.length - kanan.length
    );

    return kiri + " ".repeat(spasi) + kanan + "\n";
  }

  // Header toko
  isi += tengah(`.:::${toko}:::.`);
  
  if (alamat) isi += tengah(alamat);
  if (telepon) isi += tengah(telepon);

  isi += garis + "\n";
  
  // Nomor transaksi
const nomorTransaksi = buatNomorTransaksi();

//isi += barisKanan("No. Transaksi :", nomorTransaksi);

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

  /*isi += "Tanggal : " + tanggal + "\n";
  isi += "Waktu   : " + waktu + "\n";*/
isi += barisKanan("No.TRX  :", nomorTransaksi);
isi += barisKanan("Tanggal :", tanggal);
isi += barisKanan("Waktu   :", waktu);

  if (admin) {
    //isi += "Kasir   : " + admin + "\n";
isi += barisKanan("Kasir   : ", admin);
  }

  isi += garis + "\n";

  // Daftar barang
  dataTransaksi.forEach((barang, index) => {
    const subtotal = barang.harga * barang.jumlah;

    isi += barang.nama + "\n";

    const rincian =
      "  " + Number(barang.harga).toLocaleString("id-ID") +
      " x " + barang.jumlah;

    const nominal =
      Number(subtotal).toLocaleString("id-ID");

    isi += barisKanan(rincian, nominal);
  });

  // Perhitungan pembayaran
  const total = dataTransaksi.reduce(
    (jumlah, barang) =>
      jumlah + barang.harga * barang.jumlah,
    0
  );

  const tunai = Number(uangTunai.value) || 0;
  const kembalian = Math.max(0, tunai - total);

  isi += garis + "\n";
  isi += barisKanan("TOTAL", formatRupiah(total));
  isi += barisKanan("TUNAI", formatRupiah(tunai));
  isi += barisKanan("KEMBALI", formatRupiah(kembalian));
  isi += garis + "\n";

  isi += tengah("Terima kasih") + "\n";

  // Geser isi struk ke tengah kertas
  return isi
    .split("\n")
    .map(baris => "    " + baris)
    .join("\n");
}


/*
function buatIsiStruk() {

  //const lebar = 48;
  const lebar = 40;
  let isi = "";

  // Membuat garis sepanjang lebar cetak
  const garis = "-".repeat(lebar);

  // Membuat baris dengan nominal rata kanan
  function barisKanan(kiri, kanan) {

    const spasi = Math.max(
      1,
      lebar - kiri.length - kanan.length
    );

    return kiri + " ".repeat(spasi) + kanan + "\n";

  }

  // Judul toko rata tengah
  const namaToko = "HB MART";
  isi += namaToko.padStart(
    Math.floor((lebar + namaToko.length) / 2)
  ) + "\n";

  isi += garis + "\n";

  // Daftar barang
  dataTransaksi.forEach((barang) => {

    const subtotal = barang.harga * barang.jumlah;

    //isi += barang.nama + "\n";
    // Matikan mode huruf tebal
    isi += "\x1B\x45\x00";
    
    // Cetak nama barang
    isi += barang.nama + "\n";

    const rincian =
      Number(barang.harga).toLocaleString("id-ID") +
      " x " +
      barang.jumlah;

    const nominal =
      Number(subtotal).toLocaleString("id-ID");

    isi += barisKanan(rincian, nominal);

  });

  const total = dataTransaksi.reduce((jumlah, barang) => {
    return jumlah + (barang.harga * barang.jumlah);
  }, 0);

  const tunai = Number(uangTunai.value) || 0;
  const kembalian = Math.max(0, tunai - total);

  isi += garis + "\n";

  isi += barisKanan(
    "TOTAL",
    formatRupiah(total)
  );

  isi += barisKanan(
    "TUNAI",
    formatRupiah(tunai)
  );

  isi += barisKanan(
    "KEMBALI",
    formatRupiah(kembalian)
  );

  isi += garis + "\n";

  const terimaKasih = "Terima kasih";

  isi += terimaKasih.padStart(
    Math.floor((lebar + terimaKasih.length) / 2)
  ) + "\n\n";

  //return isi;
  // Geser seluruh area cetak 4 karakter ke kanan
  return isi
    .split("\n")
    .map(baris => "    " + baris)
    .join("\n");

}
*/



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
    /*
    item.appendChild(nomi);
    
    daftarBarang.appendChild(item);*/
//item.appendChild(nomi);

// Tombol hapus barang
const btnHapus = document.createElement("button");
btnHapus.type = "button";
btnHapus.className = "btn-hapus";
btnHapus.innerHTML = '<i class="fa-solid fa-xmark"></i>';
btnHapus.title = "Hapus barang";

btnHapus.addEventListener("click", () => {
  hapusBarang(index);
});

item.appendChild(btnHapus);

item.appendChild(nomi); //dari atas

daftarBarang.appendChild(item);
    
  });
  
  // Memperbarui total belanja
  //totalBelanja.textContent = formatRupiah(total);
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
  
  const tunai = Number(uangTunai.value) || 0;
  
  const kembalian = Math.max(0, tunai - total);
  
  uangKembalian.textContent = `${kembalian ? `Kembalian\n ${formatRupiah(kembalian)}` : "Kembalian Rp0"}`;
  
}

uangTunai.addEventListener("input", hitungKembalian);

// ===================================
// TAMBAH BARANG
// ===================================

btnTambahBarang.addEventListener("click", () => {
  
  const nama = namaBarang.value.trim();
  
  const harga = Number(hargaBarang.value);
  
  const jumlah = Number(jumlahBarang.value);
  
  // Memeriksa input
  if (!nama) {
    
    //alert("Nama barang harus diisi");
    
    namaBarang.focus();
    
    return;
    
  }
  
  if (!hargaBarang.value || harga <= 0) {
    
    //alert("Harga barang harus lebih dari 0");
    
    hargaBarang.focus();
    
    return;
    
  }
  
  if (!jumlahBarang.value || jumlah <= 0) {
    
    //alert("Jumlah barang harus lebih dari 0");
    
    jumlahBarang.focus();
    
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
// PEMERIKSAAN SAAT APLIKASI DIBUKA
// ===================================

document.addEventListener("DOMContentLoaded", async () => {
  
  // Awalnya tampilkan bagian koneksi
  /*
  bagianKoneksi.hidden = true;
  bagianTransaksi.hidden = false;
  
  /**/
  bagianKoneksi.hidden = false;
  bagianTransaksi.hidden = true;
  
  // Coba hubungkan printer yang pernah diizinkan
  await koneksiOtomatis();
  
});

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
        title: "KasirCetak",
        text: pesan
      });
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error(error);
      }
    }
  } else {
    await navigator.clipboard.writeText(pesan);
    //modalAlert("Berhasil disalin", "Link aplikasi KasirCetak berhasil disalin dan siap dibagikan!", "Tutup");
  }
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", async () => {
    try {
      await navigator.serviceWorker.register("./sw.js");
      console.log("Service Worker berhasil didaftarkan!");
    } catch (error) {
      console.error("Service Worker gagal:", error);
    }
  });
}