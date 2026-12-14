"use strict";

const KATALOG_URL = "data/kumaslar.json";
const SEPET_ANAHTARI = "marmaraSepet";
let kumaslar = [];
let secilenKategori = "all";
let sepet = sepetiOku();

function sepetiOku() {
    try {
        const kayitli = JSON.parse(localStorage.getItem(SEPET_ANAHTARI) || "[]");
        return Array.isArray(kayitli) ? kayitli.filter(kod => typeof kod === "string") : [];
    } catch (hata) {
        return [];
    }
}

function guvenliMetin(deger) {
    return String(deger).replace(/[&<>"']/g, karakter => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[karakter]);
}

function urunleriFiltrele() {
    return kumaslar.filter(urun => secilenKategori === "all" || urun.kategori === secilenKategori);
}

function urunleriListele() {
    const liste = document.getElementById("urunListesi");
    if (!liste) return;
    const urunler = urunleriFiltrele();
    liste.innerHTML = urunler.map(urun => {
        const secili = sepet.includes(urun.kod);
        return `<article class="urun-kart">
            <div class="urun-resim"><img src="${guvenliMetin(urun.resim)}" alt="${guvenliMetin(urun.ad)} kumaş dokusu" loading="lazy"><span class="kategori-rozet">${guvenliMetin(urun.kategori)}</span></div>
            <div class="urun-icerik"><span class="urun-kod">${guvenliMetin(urun.kod)}</span><h3>${guvenliMetin(urun.ad)}</h3>
            <p class="urun-aciklama">${guvenliMetin(urun.ozellik)}</p><div class="urun-ozellikler"><span><strong>${Number(urun.gramaj)}</strong> g/m²</span><span><strong>${guvenliMetin(urun.en)}</strong></span></div>
            <button class="sepete-ekle-btn ${secili ? "secildi" : ""}" type="button" data-sepet-kodu="${guvenliMetin(urun.kod)}" aria-pressed="${secili}">${secili ? "✓ Seçildi" : "+ Projeme Ekle"}</button></div>
        </article>`;
    }).join("");
    teknikTabloyuYaz(urunler);
}

function teknikTabloyuYaz(urunler) {
    const govde = document.getElementById("teknikTabloGovde");
    if (!govde) return;
    govde.innerHTML = urunler.map(urun => `<tr>
        <th scope="row">${guvenliMetin(urun.kod)} · ${guvenliMetin(urun.ad)}</th>
        <td>${guvenliMetin(urun.kategori)}</td><td>${guvenliMetin(urun.ozellik)}</td>
        <td>${Number(urun.gramaj)} g/m²</td><td>${guvenliMetin(urun.en)}</td>
    </tr>`).join("");
}

function sepetiGuncelle(kod) {
    if (sepet.includes(kod)) sepet = sepet.filter(secim => secim !== kod);
    else sepet.push(kod);
    try { localStorage.setItem(SEPET_ANAHTARI, JSON.stringify(sepet)); } catch (hata) { /* Depolama kapalıysa geçerli oturum sürer. */ }
    sepetSayacGuncelle();
    secilenListesiniYaz();
    urunleriListele();
}

function sepetSayacGuncelle() {
    const sayac = document.getElementById("sepetSayac");
    if (sayac) sayac.textContent = String(sepet.length);
}

function secilenListesiniYaz() {
    const ozet = document.getElementById("secilenKumaslarOzeti");
    if (!ozet) return;
    const secilenler = kumaslar.filter(urun => sepet.includes(urun.kod));
    ozet.textContent = secilenler.length
        ? `Seçilen kumaşlar: ${secilenler.map(urun => `${urun.kod} – ${urun.ad}`).join(", ")}`
        : "Seçili kumaş bulunmuyor. Katalog sayfasından kumaş ekleyebilirsiniz.";
}

async function kataloguYukle() {
    const durum = document.getElementById("katalogDurum");
    if (!document.getElementById("urunListesi")) return;
    try {
        const yanit = await fetch(KATALOG_URL, { headers: { Accept: "application/json" } });
        if (!yanit.ok) throw new Error(`HTTP ${yanit.status}`);
        const veri = await yanit.json();
        if (!Array.isArray(veri)) throw new Error("Katalog JSON biçimi geçersiz.");
        kumaslar = veri;
        if (durum) durum.hidden = true;
        urunleriListele();
        secilenListesiniYaz();
    } catch (hata) {
        if (durum) {
            durum.hidden = false;
            durum.textContent = "Katalog yüklenemedi. Fetch API, tarayıcı güvenliği nedeniyle dosyaya çift tıklayarak açıldığında çalışmaz. Projeyi VS Code Live Server veya yerel HTTP sunucusuyla açın.";
        }
        console.error("Katalog yükleme hatası:", hata);
    }
}

function kategoriSec(kategori, buton) {
    secilenKategori = kategori;
    document.querySelectorAll(".filtre-btn").forEach(eleman => eleman.classList.toggle("aktif", eleman === buton));
    urunleriListele();
}

function metrajHesapla() {
    const gramaj = Number(document.getElementById("gramaj")?.value);
    const en = Number(document.getElementById("en")?.value);
    const kilo = Number(document.getElementById("kilo")?.value);
    const sonuc = document.getElementById("sonucMetre");
    if (!sonuc) return;
    sonuc.textContent = gramaj > 0 && en > 0 && kilo > 0
        ? `${((kilo * 1000) / (gramaj * (en / 100))).toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} m`
        : "—";
}

function menuyuAcKapa() {
    const menu = document.getElementById("menuLinkleri");
    const dugme = document.querySelector(".mobil-menu-btn");
    if (!menu || !dugme) return;
    const acik = menu.classList.toggle("acik");
    dugme.setAttribute("aria-expanded", String(acik));
    dugme.setAttribute("aria-label", acik ? "Menüyü kapat" : "Menüyü aç");
}

function iletisimKontrolVeGonder(event) {
    event.preventDefault();
    const alan = id => document.getElementById(id)?.value.trim() || "";
    const ad = alan("adSoyad"), telefon = alan("telefon"), eposta = alan("eposta");
    const kurum = alan("kurum"), konu = alan("konu"), mesaj = alan("mesaj");
    const onay = document.getElementById("onayKutusu")?.checked;
    const uyari = document.getElementById("uyariKutusu"), basari = document.getElementById("basariKutusu");
    const hatalar = [];
    if (ad.split(/\s+/).filter(parca => parca.length >= 2).length < 2) hatalar.push("Adınızı ve soyadınızı birlikte giriniz.");
    if (telefon.replace(/\D/g, "").length < 10) hatalar.push("En az 10 haneli geçerli bir telefon numarası giriniz.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(eposta)) hatalar.push("Geçerli bir e-posta adresi giriniz.");
    if (!onay) hatalar.push("İletişim bilgilerinizin işlenmesine onay veriniz.");
    basari.hidden = true;
    if (hatalar.length) {
        uyari.replaceChildren();
        const baslik = document.createElement("strong"); baslik.textContent = "Lütfen şu alanları düzeltin:"; uyari.append(baslik);
        const liste = document.createElement("ul");
        hatalar.forEach(hata => { const satir = document.createElement("li"); satir.textContent = hata; liste.append(satir); });
        uyari.append(liste); uyari.hidden = false; uyari.focus(); return;
    }
    uyari.hidden = true;
    const secilenler = kumaslar.filter(urun => sepet.includes(urun.kod)).map(urun => `${urun.kod} ${urun.ad}`).join(", ") || "Seçili kumaş yok";
    basari.textContent = "Bilgileriniz kontrol edildi. E-posta uygulamanızda talep taslağı açılıyor.";
    basari.hidden = false; basari.focus();
    const govde = `Ad Soyad: ${ad}\nTelefon: ${telefon}\nE-posta: ${eposta}\nFirma/Kurum: ${kurum || "-"}\nKonu: ${konu}\nSeçilen kumaşlar: ${secilenler}\n\n${mesaj || "Mesaj yazılmadı."}`;
    window.location.href = `mailto:info@marmaraorme.com?subject=${encodeURIComponent(`Teklif / İletişim: ${konu}`)}&body=${encodeURIComponent(govde)}`;
}

document.addEventListener("click", event => {
    const filtre = event.target.closest("[data-kategori]");
    if (filtre) kategoriSec(filtre.dataset.kategori, filtre);
    const sepetDugmesi = event.target.closest("[data-sepet-kodu]");
    if (sepetDugmesi) sepetiGuncelle(sepetDugmesi.dataset.sepetKodu);
    if (event.target.closest(".mobil-menu-btn")) menuyuAcKapa();
});

document.getElementById("iletisimFormu")?.addEventListener("submit", iletisimKontrolVeGonder);
["gramaj", "en", "kilo"].forEach(id => document.getElementById(id)?.addEventListener("input", metrajHesapla));
document.querySelectorAll(".menu-linkleri a").forEach(link => link.addEventListener("click", () => {
    document.getElementById("menuLinkleri")?.classList.remove("acik");
    document.querySelector(".mobil-menu-btn")?.setAttribute("aria-expanded", "false");
}));
const yil = document.getElementById("yil");
if (yil) yil.textContent = String(new Date().getFullYear());
sepetSayacGuncelle();
secilenListesiniYaz();
kataloguYukle();
metrajHesapla();
