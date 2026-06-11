const tombolPesan = document.getElementById("pesanBtn");
const resetBtn = document.getElementById("resetBtn");

tombolPesan.addEventListener("click", function () {

    const nama = document.getElementById("nama").value;
    const pertandingan = document.getElementById("match").value;
    const harga = parseInt(document.getElementById("kategori").value);
    const jumlah = parseInt(document.getElementById("jumlah").value);
    const kursi = document.getElementById("kursi").value;

    if (nama === "") {
        alert("Nama pemesan harus diisi!");
        return;
    }

    let total = harga * jumlah;

    let pesanDiskon = "";

    if (jumlah >= 5) {
        total = total * 0.9;
        pesanDiskon = "<p><b>Diskon 10% diterapkan</b></p>";
    }

    const tanggal = new Date();

    document.getElementById("hasil").innerHTML = `
        <h3>Detail Pesanan</h3>

        <p><b>Nama:</b> ${nama}</p>

        <p><b>Pertandingan:</b> ${pertandingan}</p>

        <p><b>Kursi:</b> ${kursi}</p>

        <p><b>Jumlah Tiket:</b> ${jumlah}</p>

        ${pesanDiskon}

        <p><b>Total Harga:</b> Rp ${total.toLocaleString()}</p>

        <p><b>Waktu Pemesanan:</b> ${tanggal.toLocaleString()}</p>

        <h2>Pesanan Berhasil!</h2>
    `;
});

resetBtn.addEventListener("click", function () {

    document.getElementById("nama").value = "";
    document.getElementById("jumlah").value = 1;
    document.getElementById("hasil").innerHTML = "";

});