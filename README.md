Seesaw Simulation

Bu proje, tamamen Pure JavaScript, HTML ve CSS kullanılarak geliştirilmiş interaktif bir tahterevalli simülasyonudur. Kullanıcı, tahtanın üzerine tıklayarak rastgele ağırlıklarda objeler bırakabilir ve tahterevallinin bu ağırlıklara nasıl tepki verdiğini gerçekçi bir şekilde gözlemleyebilir.

Özellikler

Tahterevalli üzerine tıklayarak obje bırakma

Her obje için 1–10 kg arasında rastgele ağırlık üretimi

Tork (torque) hesaplamalarına dayalı denge sistemi

Yumuşak eğim animasyonları

Maksimum ±30° açı sınırı

LocalStorage ile veri kaydı (sayfa yenilense bile durum korunur)

Reset ve Pause butonları

Bir sonraki geleceğin ağırlığı için görsel gösterge

Obje düşme ve denge ses efektleri

Gerçek zamanlı sol/sağ ağırlık, açı ve obje bilgisi

Event log ile kaydedilen objelerin listesi

Kullanım

Projeyi indirin veya klonlayın.

index.html dosyasını tarayıcıda açın.

Tahterevalli tahtasına tıklayarak objeleri yerleştirmeye başlayın.

Ağırlıkların tahterevalliyi nasıl etkilediğini izleyin.

Teknik Detaylar
Fizik Mantığı

Simülasyon, basit ama mantıklı fizik hesaplamaları üzerine kuruludur:

Tork hesaplama:
torque = weight × distance

Denge hesaplama:
Sol ve sağ torkların farkına göre açı güncellenir.

Açı formülü:

angle = Math.max(-30, Math.min(30, (rightTorque - leftTorque) / 10));

Kullanılan Teknolojiler

HTML5 – Yapı

CSS3 – Stil ve animasyonlar

JavaScript (Canvas API) – Çizim, fizik işlemleri, animasyon

Mimari Yapı

Projenin ana mantığı SeesawSimulation sınıfında toplanmıştır:

Başlatma işlemleri (canvas, UI elementleri)

Tıklama event’leri

Tork ve açı hesaplamaları

Canvas çizim fonksiyonları

LocalStorage üzerinden durum kaydetme

Görsel Detaylar

Mobil ve masaüstü uyumlu tasarım

Objeler ağırlıklarına göre renklendirilir

Smooth animasyonlar (requestAnimationFrame)

Bir sonraki ağırlık için gradient skala

Modern, sade UI tasarımı

Hover efektli butonlar

Geliştirme Notları
Neden Canvas?

Döndürme ve animasyon işlemlerinde daha esnek bir yapı sağladığı için

Performans açısından daha verimli olduğu için

Pure JS ile tam kontrol sunması

Animasyon

60 FPS hedefi ile requestAnimationFrame kullanıldı

Easing fonksiyonları sayesinde daha doğal hareket elde edildi

LocalStorage

Objeler, açı ve event log saklanır

Sayfa yenilendiğinde kaldığı yerden devam eder

Sesler

Basit Web Audio API ile objenin ağırlığına göre farklı sesler üretildi

Sınırlamalar

Açı maksimum ±30° ile sınırlı

Objelerin boyutu ağırlığa göre değişiyor (görsel geri bildirim için)

Tıklama sadece plank üzerinde algılanıyor

Gereksinimler

Pure JavaScript (kütüphane yok)

Canvas üzerinde tahterevalli çizimi

Tork ve açı hesaplamaları

Obje ekleme, liste gösterme

Pause/Reset fonksiyonları

Smooth tilt animasyonu

Proje Yapısı
seesaw-simulation/
├── index.html
├── styles.css
├── script.js
└── README.md

Demo

GitHub Pages üzerinde yayınlayarak proje canlı olarak görüntülenebilir:
https://github.com/berkhans/Project

Bu projede AI araçları yalnızca: - Syntax kontrolü - Kod formatı kontrolü - Hata ayıklama yardımı için kullanılmıştır. Tüm mantık, algoritma ve implementasyon tamamen tarafımca yazılmıştır.
