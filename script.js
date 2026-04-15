let keranjang = {};

// tambah item
function tambah(nama, harga) {
    if (!keranjang[nama]) {
        keranjang[nama] = { harga: harga, qty: 1 };
    } else {
        keranjang[nama].qty++;
    }

    tampilkan();
}

// hapus item
function hapus(nama) {
    delete keranjang[nama];
    tampilkan();
}

// ubah jumlah
function ubah(nama, delta) {
    keranjang[nama].qty += delta;

    if (keranjang[nama].qty <= 0) {
        delete keranjang[nama];
    }

    tampilkan();
}

// tampilkan keranjang
function tampilkan() {
    let div = document.getElementById("keranjang");
    div.innerHTML = "";

    let total = 0;

    for (let nama in keranjang) {
        let item = keranjang[nama];
        let subtotal = item.harga * item.qty;
        total += subtotal;

        div.innerHTML += `
            <div class="item">
                ${nama} (${item.qty}) - Rp ${subtotal}
                <div>
                    <button onclick="ubah('${nama}',1)">+</button>
                    <button onclick="ubah('${nama}',-1)">-</button>
                    <button onclick="hapus('${nama}')">x</button>
                </div>
            </div>
        `;
    }

    document.getElementById("total").innerText = total;
}

// checkout
function checkout() {
    let total = document.getElementById("total").innerText;

    if (total == 0) {
        alert("Keranjang kosong!");
        return;
    }

    document.getElementById("popupQR").style.display = "block";
    document.getElementById("totalBayar").innerText = total;
}

// selesai
function selesai() {
    alert("Pembayaran berhasil!");
    keranjang = {};
    tampilkan();
    document.getElementById("popupQR").style.display = "none";
}

// struk
function cetakStruk() {
    let text = "=== STRUK TERAS KONCO ===\n";

    for (let nama in keranjang) {
        let item = keranjang[nama];
        text += `${nama} x${item.qty} = Rp ${item.harga * item.qty}\n`;
    }

    text += "\nTotal: Rp " + document.getElementById("total").innerText;

    alert(text);
}