document.getElementById("hesapla").addEventListener("click", function () {

    let vize = Number(document.getElementById("vize").value);
    let calisma = Number(document.getElementById("calisma").value);
    let finalNot = Number(document.getElementById("final").value);

    // Basit doğrulama
    if (isNaN(vize) || isNaN(calisma) || isNaN(finalNot)) {
        alert("Lütfen tüm alanları doldurun!");
        return;
    }

    // --- KBÜ hesaplama kuralları ---
    // Yıl içi = vize ve çalışmalar → %40
    // Final/Bütünleme = %60
    let yilIci = (vize + calisma) / 2;
    let basariNotu = yilIci * 0.40 + finalNot * 0.60;

    // Geçme şartı:
    // (i) Final/Bütünleme ≥ 50
    // (ii) Başarı Notu ≥ 60
    let gectiMi = finalNot >= 50 && basariNotu >= 60;

    let harfNotu = "";

    if (!gectiMi) {
        // F sınıfları
        if (finalNot < 50 && basariNotu < 60) {
            harfNotu = "F3";
        } else if (finalNot < 50) {
            harfNotu = "F3";
        } else {
            harfNotu = "F2";
        }
    } else {
        // Geçer notlar
        if (basariNotu >= 90) harfNotu = "A1";
        else if (basariNotu >= 80) harfNotu = "A2";
        else if (basariNotu >= 70) harfNotu = "B1";
        else if (basariNotu >= 65) harfNotu = "B2";
        else if (basariNotu >= 60) harfNotu = "C";
    }

    // DOM'a yazdırma
    document.getElementById("basari").innerText = basariNotu.toFixed(2);
    document.getElementById("durum").innerText = gectiMi ? "Geçti" : "Kaldı";
    document.getElementById("harf").innerText = harfNotu;
});
