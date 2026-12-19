Bugünkü Planım
Günlük görevlerini ekleyebileceğin, tamamladıklarını işaretleyebileceğin ve listeden silebileceğin küçük bir web uygulaması. Bu projeyi JavaScript ile sayfadaki öğeleri yönetmeyi ve görevleri localStorage ile tarayıcıda saklamayı öğrenmek için geliştirdim.
Çalıştırma
1. Proje klasörünü VS Code’da aç.
2. Live Server eklentisini yükle.
3. index.html dosyasına sağ tıkla ve Open with Live Server seçeneğini seç.
Uygulama paket kurulumu gerektirmez. Bootstrap 5.3.3 stil dosyası CDN üzerinden yüklendiği için ilk açılışta internet bağlantısı gerekir.
Kullanım
İşlem	Nasıl yapılır?
Görev ekleme	Görevi yazıp Ekle düğmesine tıkla veya Enter tuşuna bas.
Tamamlama	Görevin yanındaki ✓ düğmesine tıkla. Tamamlanan görevin üzeri çizilir.
Geri alma	Çizgiyi kaldırmak için ✓ düğmesine tekrar tıkla.
Silme	Kaldırmak istediğin görevin yanındaki X düğmesine tıkla.
Uygulama, metnin başındaki ve sonundaki boşlukları temizler. Alan boşsa veya yalnızca boşluk içeriyorsa görev eklemez.
Görevler nasıl saklanıyor?
Her görev, metnini ve tamamlanma durumunu tutan bir JavaScript nesnesidir. Örneğin biri tamamlanmış iki görev tarayıcıda şöyle görünür.
[
  { "text": "Ders çalış", "completed": true },
  { "text": "Spora git", "completed": false }
]
Uygulama her değişiklikten sonra görev dizisini JSON.stringify() ile metne dönüştürür ve localStorage içindeki tasks anahtarına kaydeder. Sayfa açıldığında JSON.parse() ile diziyi geri okur. forEach() ile her görev için bir liste öğesi oluşturur ve tamamlanan görevlerin üzerini çizer.

Görevler aynı tarayıcı profilinde ve aynı site adresinde saklanır. Örneğin localhost:5500 ve 127.0.0.1:5500 ayrı depolama alanları kullanır. Site verilerini temizlersen görevler de silinir.
Proje dosyaları
Dosya	Görevi
[index.html](./index.html)	Görev giriş alanını, ekleme düğmesini ve listeyi tanımlar.
[css/style.css](./css/style.css)	Bootstrap stillerini tamamlar ve biten görevlerin üzerini çizer.
[js/script.js](./js/script.js)	Tıklama ve klavye olaylarını işler, listeyi ve tarayıcıdaki kaydı günceller.
Hızlı kontrol
Aynı isimle iki görev ekle. İlkini tamamla, ikincisini sil ve sayfayı yenile. Listede yalnızca üzeri çizili görev kalmalı. Ardından ✓ düğmesine tekrar tıkla ve sayfayı yenile. Bu kez görev çizgisiz görünmeli.
