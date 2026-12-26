# İZ SÜRÜCÜ — İnceleme Masası

Türkçe, mobil uyumlu PWA. Video dosyası yükleme, her saniye için bir küçük kare çıkarma, zaman damgalı gözlem, metin karşılaştırma, yerel dosya kayıtları ve dedektiflik dersleri içerir.

## Video inceleme
- Yalnızca cihazdan video dosyası seçilir; canlı kamera/mikrofonla kayıt özelliği yoktur.
- Video tarayıcıda yerel olarak açılır; sunucuya yüklenmez.
- Her tam saniye için 1 görsel kare çıkarılır. 30 dakikadan uzun videolarda telefon belleğini korumak için dosya parçalara ayrılmalıdır.
- Kareler zaman damgasıyla gösterilir; seçilince video o saniyeye gider.
- Dosya adı, boyutu, süre, çözünürlük ve uygun dosyalarda SHA-256 özeti gösterilir.
- Konuşma metni elle girilir. Bu sürümde otomatik konuşma tanıma veya yapay zekâ tabanlı görüntü/davranış analizi bağlı değildir.

## Bilimsel sınır
Uygulama bir kişinin yalan söylediğini yüz hareketinden, mikro ifadeden, göz temasından, ses tonundan veya beden dilinden kesin olarak belirleyemez. Kare çıkarımı görsel örnekleme işlemidir; yüz, duygu veya yalan sınıflandırması yapmaz. Metin taraması yalnızca tarih/saat/sayı ve bazı ifade kalıplarını görünür kılar. Doğruluk hükmü veya sahte olasılık puanı üretmez.

## Kullanım
1. Video İnceleme bölümünden video dosyasını seç.
2. Video açıldıktan sonra Her saniyeyi kare kare tara düğmesine bas.
3. Çıkarılan karelerden birine dokunarak ilgili zamana git.
4. Gözlemlerini zaman çizelgesine yaz.
5. Konuşma metnini mümkünse [00:15] biçiminde zaman damgasıyla ekle ve rapor oluştur.

## Yayın
GitHub Pages otomatik yayınlanır: https://usuuszyhshsh-debug.github.io/yalan-yakalama-/

## Test
GitHub Actions node --check app.js adımını çalıştırır. Tarayıcı/video codec uyumu ve bellek sınırları gerçek Android cihazında ayrıca test edilmelidir. Kamera izni gerekmez. Video dosyası yüklemeden çalışmaz.

## Araştırma kaynakları
- Brennen & Magnussen (2023), Lie Detection: What Works?: https://journals.sagepub.com/doi/10.1177/09637214231173095
- Sen & Deneckère (2024), Unmasking Lies: A Literature Review on Facial Expressions and Machine Learning for Deception Detection: https://doi.org/10.1016/j.procs.2024.09.710
- Vrij, Hartwig & Granhag (2019), Reading Lies: https://pubmed.ncbi.nlm.nih.gov/30609913/
- SWGDE 18-V-001-2.0 (10 December 2025), Best Practices for Digital Forensic Video Analysis: https://www.swgde.org/documents/published-complete-listing/18-v-001-2-0/
- SWGDE, Core Technical Concepts for Time-Based Analysis of Digital Video Files: https://www.swgde.org/documents/published-complete-listing/19-v-002-swgde-core-technical-concepts-for-time-based-analysis-of-digital-video-files/

## Gizlilik
Video dosyası tarayıcı içinde işlenir ve sunucuya yüklenmez. Notlar yerel tarayıcı depolamasında tutulur. Tarayıcı verileri silinirse yerel kayıtlar silinebilir.