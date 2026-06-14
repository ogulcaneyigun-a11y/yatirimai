# YatırımAI — Kurulum Rehberi
Bağımsız web uygulaması kurulumu. Süre: ~20 dakika. Maliyet: $5 tek seferlik.

---

## Paket içeriği (yatirim_app.zip)

| Dosya | Görev |
|---|---|
| `index.html` | Uygulamanın kendisi |
| `netlify/functions/claude-proxy.js` | AI isteklerini güvenli iletir (API key gizli kalır) |
| `manifest.json` + `icon-*.png` | Telefona uygulama olarak kurulum (PWA) |
| `sw.js` | Çevrimdışı önbellek |
| `netlify.toml` | Netlify ayarı |

---

## ADIM 1 — Anthropic API kredisi ($5)

1. https://console.anthropic.com → giriş yap (Claude hesabınla aynı e-posta olabilir)
2. Sol menü **Billing** → **Add credits** → **$5**
3. Sol menü **API Keys** → **Create Key** → adı `yatirimai` → çıkan `sk-ant-...` ile başlayan anahtarı KOPYALA ve bir yere kaydet (bir daha gösterilmez)

> $5 ≈ 150–500 analiz. Fiyat güncellemeleri Yahoo'dan geldiği için para yemez; sadece AI analiz/karar/makro harcar.

---

## ADIM 2 — Netlify'a yükle (ücretsiz)

1. https://app.netlify.com → giriş yap (hesabın zaten var)
2. **Sites** sekmesi → sayfanın altındaki kutuya `yatirim_app.zip` dosyasını **sürükle-bırak**
   - Mevcut siteyi güncellemek istersen: siteye gir → **Deploys** → zip'i oraya sürükle
3. Yükleme bitince sana bir link verir: `https://xxxx.netlify.app`

## ADIM 3 — API anahtarını tanıt

1. Netlify'da sitene gir → **Site configuration** → **Environment variables**
2. **Add a variable**:
   - Key: `ANTHROPIC_API_KEY`
   - Value: Adım 1'deki `sk-ant-...` anahtarın
3. Kaydet → **Deploys** sekmesi → **Trigger deploy → Deploy site** (env'in etkinleşmesi için)

---

## ADIM 4 — Test

Linki aç (`https://xxxx.netlify.app`) ve sırayla dene:

| Test | Beklenen |
|---|---|
| Sayfa açılıyor | Dashboard görünür |
| Sol altta sync | "✓ Bulut" yazar (Supabase bağlı) |
| Fiyatları güncelle | "✓ saat (Yahoo)" — gerçek zamanlı, 0 token |
| Hisse analizi | AI yanıtı gelir (proxy üzerinden) |

❗ Analiz "ANTHROPIC_API_KEY tanımlı değil" derse → Adım 3'ü kontrol et + yeniden deploy.

---

## ADIM 5 — Telefona uygulama olarak kur (PWA)

**Android (Chrome):** Linki aç → sağ üst ⋮ menü → **Ana ekrana ekle**
**iPhone (Safari):** Linki aç → paylaş düğmesi → **Ana Ekrana Ekle**

Artık telefonunda ikonu olan, tam ekran açılan bir uygulaman var. Mobil kısıtı YOK — AI dahil her şey çalışır çünkü artık Claude.ai içinde değilsin.

---

## Veri ve senkronizasyon

- **Netlify'da:** her değişiklik otomatik Supabase buluta yazılır → telefon ve bilgisayar AYNI portföyü görür
- **Yedek:** sol alt "Dışa" → JSON indir (ayda bir öneririm)
- **Claude.ai'daki eski verin:** Claude.ai'da aç → Dışa aktar → Netlify'da İçe aktar (tek seferlik taşıma)

## Maliyet özeti

| Kalem | Tutar |
|---|---|
| Netlify hosting | $0 (ücretsiz plan yeterli) |
| Supabase veritabanı | $0 (ücretsiz plan yeterli) |
| Yahoo Finance fiyatlar | $0 |
| Anthropic AI | $5 yükledin, analiz başına ~$0.01–0.03 |

## Sorun giderme

| Sorun | Çözüm |
|---|---|
| Analizler çalışmıyor | Netlify env'de `ANTHROPIC_API_KEY` var mı? Deploy'u yeniledin mi? |
| "credit balance too low" | console.anthropic.com → Billing → kredi ekle |
| Fiyatlar gelmiyor | Yahoo bazen yavaştır; 30 sn sonra tekrar dene. Claude fallback otomatik devreye girer |
| Sync "⚠ yerel" | Supabase uyuyor olabilir (ücretsiz plan 1 hafta kullanılmazsa uyur) → supabase.com → projeyi Resume et |
| TEFAS fonu (TCA) fiyatı | Yahoo'da yok; AI tefas.gov.tr'den çeker veya Manuel Fiyat panelinden gir |

## Güncelleme nasıl yapılır?

Uygulamada değişiklik istediğinde: Claude'a gel → değişikliği yaptır → yeni zip'i al → Netlify Deploys'a sürükle. 30 saniye.
