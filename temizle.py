import glob
import os
import re
from datetime import datetime

# İlk 4 parça 07.07.2026'ya kadar gittiği için buradan sonrasını alıyoruz
BASLANGIC_TARIHI = datetime(2026, 7, 7)
PARCA_BOYUTU = 45000  # Buraya tek seferde kesilmeden yüklemek için ideal boyut

# Klasördeki orijinal WhatsApp sohbet dosyasını bul
txt_dosyalari = [
    f for f in glob.glob("*.txt")
    if not f.startswith("temiz_")
]
if not txt_dosyalari:
    raise FileNotFoundError("Klasörde WhatsApp .txt dosyası bulunamadı!")

DOSYA_ADI = txt_dosyalari[0]
print(f"Okunan dosya: {DOSYA_ADI}")

tarih_baslangic_re = re.compile(r"^\d{1,2}\.\d{1,2}\.\d{4} \d{1,2}:\d{2} - ")
mesaj_re = re.compile(r"^(\d{1,2}\.\d{1,2}\.\d{4}) \d{1,2}:\d{2} - ([^:]+): ?(.*)$")

cop_mesajlar = {
    "<Medya dahil edilmedi>",
    "<Video note omitted>",
    "<Medya atlandı>",
    "Bu mesaj silindi",
    "Bu mesajı sildiniz",
    "null",
    "",
}

gunluk_mesajlar = {}
ham_satir = 0
ham_karakter = 0

with open(DOSYA_ADI, "r", encoding="utf-8", errors="replace") as f:
    aktif_tarih = None
    for satir in f:
        ham_satir += 1
        ham_karakter += len(satir)
        satir = satir.replace("\u200e", "").replace("\u200f", "").replace("\ufeff", "").strip()
        if not satir:
            continue

        eslesme = mesaj_re.match(satir)
        if eslesme:
            tarih_str, gonderen, mesaj = eslesme.groups()
            tarih_obj = datetime.strptime(tarih_str, "%d.%m.%Y")
            if tarih_obj < BASLANGIC_TARIHI:
                aktif_tarih = None
                continue

            mesaj = mesaj.replace("<Bu mesaj düzenlendi>", "").strip()
            if mesaj in cop_mesajlar:
                continue

            kisi = "E" if "Enes" in gonderen else "Z"
            aktif_tarih = tarih_str

            if tarih_str not in gunluk_mesajlar:
                gunluk_mesajlar[tarih_str] = []

            # Aynı kişinin peş peşe yazdıklarını tek satırda birleştir
            if gunluk_mesajlar[tarih_str] and gunluk_mesajlar[tarih_str][-1][0] == kisi:
                gunluk_mesajlar[tarih_str][-1][1] += " / " + mesaj
            else:
                gunluk_mesajlar[tarih_str].append([kisi, mesaj])

        elif tarih_baslangic_re.match(satir):
            # WhatsApp sistem mesajıysa (şifreleme uyarısı vb.) atla
            aktif_tarih = None
        elif aktif_tarih and gunluk_mesajlar.get(aktif_tarih):
            # Çok satırlı mesajın devamı
            gunluk_mesajlar[aktif_tarih][-1][1] += " " + satir

# Tek temiz dosya ve bölünmüş parçaları oluştur
tum_metin = []
parcalar = []
mevcut_parca = ""

for tarih, mesajlar in gunluk_mesajlar.items():
    gun_blogu = f"=== {tarih} ===\n" + "\n".join(f"{k}: {m}" for k, m in mesajlar) + "\n\n"
    tum_metin.append(gun_blogu)

    if len(mevcut_parca) + len(gun_blogu) > PARCA_BOYUTU and mevcut_parca:
        parcalar.append(mevcut_parca.strip())
        mevcut_parca = gun_blogu
    else:
        mevcut_parca += gun_blogu

if mevcut_parca:
    parcalar.append(mevcut_parca.strip())

tam_temiz_metin = "".join(tum_metin).strip()
with open("temiz_sohbet_temmuz_aralik.txt", "w", encoding="utf-8") as out:
    out.write(tam_temiz_metin)

os.makedirs("temiz_parcalar", exist_ok=True)
for i, icerik in enumerate(parcalar, 1):
    yol = os.path.join("temiz_parcalar", f"parca_{i}.txt")
    with open(yol, "w", encoding="utf-8") as out:
        out.write(icerik)

print("\n--- TEMİZLİK TAMAMLANDI ---")
print(f"Orijinal dosya: {ham_satir:,} satır | {ham_karakter:,} karakter")
print(f"Temiz Temmuz-Aralık: {len(gunluk_mesajlar)} gün | {len(tam_temiz_metin):,} karakter")
print(f"Oluşturulan tek dosya: temiz_sohbet_temmuz_aralik.txt")
print(f"Oluşturulan parça sayısı (temiz_parcalar klasörü): {len(parcalar)} adet")