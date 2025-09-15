// Produk Dummy
const produkData = [
  {
    id: 1,
    nama: "Kaos Pria Keren",
    kategori: "pria",
    harga: 100000,
    img: "https://img.lazcdn.com/g/ff/kf/Sbc27506e9f844940b820b115a4826a14e.jpg_720x720q80.jpg", // ganti link gambar
  },
  {
    id: 2,
    nama: "Dress Wanita Elegan",
    kategori: "wanita",
    harga: 200000,
    img: "https://assets.promediateknologi.id/crop/0x168:711x889/750x500/webp/photo/2023/04/02/Screenshot_2023-04-02-18-13-52-47_680d03679600f7af0b4c700c6b270fe7-2780268692.jpg",
  },
  {
    id: 3,
    nama: "Baju Anak Lucu",
    kategori: "anak",
    harga: 80000,
    img: "https://i.pinimg.com/736x/bb/a7/42/bba7429e0daf69e5948e5a7a5bc3b002.jpg",
  },
];

// Render Produk
const produkContainer = document.querySelector(".produk-container");
const produkSelect = document.getElementById("produkSelect");

function renderProduk(list) {
  produkContainer.innerHTML = "";
  produkSelect.innerHTML = '<option value="">Pilih Produk</option>';
  list.forEach((p) => {
    produkContainer.innerHTML += `
      <div class="produk-card">
        <img src="${p.img}" alt="${p.nama}">
        <div class="produk-info">
          <h3>${p.nama}</h3>
          <p>Rp ${p.harga.toLocaleString()}</p>
        </div>
      </div>
    `;
    produkSelect.innerHTML += `<option value="${p.nama}">${p.nama}</option>`;
  });
}
renderProduk(produkData);

// Search & Filter
document.getElementById("searchBar").addEventListener("input", (e) => {
  const keyword = e.target.value.toLowerCase();
  const filtered = produkData.filter((p) =>
    p.nama.toLowerCase().includes(keyword)
  );
  renderProduk(filtered);
});

document.getElementById("filterKategori").addEventListener("change", (e) => {
  const kategori = e.target.value;
  const filtered =
    kategori === "all"
      ? produkData
      : produkData.filter((p) => p.kategori === kategori);
  renderProduk(filtered);
});

// Pesan via WhatsApp
document.getElementById("orderForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const nama = document.getElementById("nama").value;
  const alamat = document.getElementById("alamat").value;
  const wa = document.getElementById("wa").value;
  const produk = document.getElementById("produkSelect").value;
  const jumlah = document.getElementById("jumlah").value;

  const pesan = `Halo, saya ingin pesan:\nNama: ${nama}\nAlamat: ${alamat}\nProduk: ${produk}\nJumlah: ${jumlah}`;
  const url = `https://wa.me/${wa}?text=${encodeURIComponent(pesan)}`;
  window.open(url, "_blank");
});

// Newsletter
document.getElementById("newsletterForm").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Terima kasih sudah berlangganan!");
});

// Testimoni
const testimoniList = document.getElementById("testimoniList");
document.getElementById("testimoniForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const nama = document.getElementById("namaTesti").value;
  const rating = document.getElementById("rating").value;
  const komentar = document.getElementById("komentar").value;

  const div = document.createElement("div");
  div.classList.add("testi-card");
  div.innerHTML = `<strong>${nama}</strong> - ${rating}<p>${komentar}</p>`;
  testimoniList.appendChild(div);
  e.target.reset();
});

// Modal Login/Register
const modal = document.getElementById("authModal");
document
  .getElementById("loginBtn")
  .addEventListener("click", () => alert("Login berhasil!"));
document
  .getElementById("registerBtn")
  .addEventListener("click", () => alert("Register berhasil!"));
document
  .getElementById("closeModal")
  .addEventListener("click", () => (modal.style.display = "none"));
window.onclick = (e) => {
  if (e.target === modal) modal.style.display = "none";
};
