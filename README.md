# İZ SÜRÜCÜ — İnceleme Masası

Türkçe, mobil uyumlu, kurulum gerektirmeyen bir PWA. Video oynatma/kamera kaydı, zaman damgalı gözlem notları, metin karşılaştırma, yerel dosya kayıtları ve kaynaklı dedektiflik dersleri içerir.

## Bilimsel sınır
Bu uygulama yalanı otomatik tespit ettiğini iddia etmez. Yüz hareketi, mikro ifade, göz teması, ses tonu, stres veya beden dili tek başına yalan göstergesi değildir. Metin taraması yalnızca tarih/saat/sayı ve bazı dil kalıplarını görünür kılar; doğruluk hükmü veya olasılık puanı üretmez.

## Özellikler
- Android Chrome'da çalışan mobil web uygulaması ve PWA.
- Video dosyası açma, kare yakalama ve zaman damgalı gözlem notları.
- Kamera/mikrofon izniyle WebM kayıt (tarayıcı/cihaz desteğine bağlı).
- Dosya adı, boyutu, süre, çözünürlük ve 100 MB'a kadar SHA-256 özeti.
- İki metindeki tarih/saat/sayı ayrıntılarını bulma.
- Türkçe ders kütüphanesi ve konuya dayalı soru-cevap yardımcısı.
- Kayıtların tarayıcı yerel depolamasında tutulması; video dosyaları sunucuya yüklenmez.
- Service Worker ile temel çevrimdışı kullanım.

## Çalıştırma
Statik dosyaları HTTPS web sunucusunda yayınla. index.html ana giriş dosyasıdır. Kamera ve mikrofon erişimi için HTTPS (veya localhost) ve kullanıcının izni gerekir.

## GitHub Pages
Depo ayarlarında Settings → Pages → Build and deployment → Source: GitHub Actions seç. Sonrasında main dalına gönderilen değişiklikler .github/workflows/pages.yml ile yayınlanır. Adres: https://usuuszyhshsh-debug.github.io/yalan-yakalama-/

## Test notları
Bu ortamda gerçek Android cihazı/emülatörü çalıştırılmadı. Kamera, video codec ve izin davranışları cihazda ayrıca denenmelidir. Üçüncü taraf API anahtarı gerekmez. Kamera/mikrofon için tarayıcı izni gerekir.

## Araştırma kaynakları
- Bond & DePaulo (2006), Accuracy of deception judgments: https://pubmed.ncbi.nlm.nih.gov/16859438/
- Vrij, Hartwig & Granhag (2019), Reading Lies: https://pubmed.ncbi.nlm.nih.gov/30609913/
- Brennen & Magnussen (2022), The Science of Lie Detection by Verbal Cues: https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2022.835285/full
- Brennen & Magnussen (2023), Lie Detection: What Works?: https://journals.sagepub.com/doi/10.1177/09637214231173095
- SWGDE, Best Practices for Digital Forensic Video Analysis: https://www.swgde.org/documents/published-complete-listing/18-v-001-best-practices-for-digital-forensic-video-analysis/
- SWGDE, Best Practices for Digital Video Authentication: https://www.swgde.org/documents/published-complete-listing/23-v-001-best-practices-for-digital-video-authentication/

## Gizlilik
İncelenen videolar sunucuya gönderilmez. Notlar ve metinler bu tarayıcıdaki yerel depolamada tutulur. Tarayıcı verileri silinirse yerel kayıtlar da silinebilir.
