<<<<<<< HEAD
# Seesaw Simulation

Pure JavaScript ile geliştirilmiş interaktif tahterevalli simülasyonu. Kullanıcılar tahterevalliye tıklayarak rastgele ağırlıklarda objeler bırakabilir ve gerçek fizik kurallarına göre tahterevallinin nasıl dengelendiğini gözlemleyebilir.

## 🎯 Özellikler

- **İnteraktif Tıklama**: Tahterevalli tahtasına tıklayarak obje bırakma
- **Rastgele Ağırlıklar**: Her obje 1-10 kg arası rastgele ağırlığa sahip
- **Gerçek Fizik Hesaplamaları**: Torque (tork) hesaplamalarına dayalı denge sistemi
- **Yumuşak Animasyonlar**: Easing fonksiyonları ile akıcı eğilme animasyonları
- **Açı Limiti**: Maksimum ±30 derece eğim açısı
- **Durum Saklama**: Local Storage ile sayfa yenilendiğinde durumun korunması
- **Reset Butonu**: Tahterevalliyi sıfırlama özelliği
- **Pause Butonu**: Animasyonu durdurma/devam ettirme özelliği
- **Görsel Ağırlık Skalası**: Bir sonraki ağırlığın görsel olarak gösterilmesi
- **Ses Efektleri**: Obje düşme, denge ve reset sesleri
- **Canlı Güncellemeler**: Sol/sağ ağırlık, eğim açısı ve bir sonraki ağırlık gösterimi
- **Event Log**: Bırakılan objelerin detaylı kaydı

## 🚀 Kullanım

1. Projeyi klonlayın veya indirin
2. `index.html` dosyasını bir web tarayıcısında açın
3. Tahterevalli tahtasına tıklayarak objeler bırakın
4. Tahterevallinin fizik kurallarına göre nasıl dengelendiğini gözlemleyin

## 📐 Teknik Detaylar

### Fizik Hesaplamaları

Simülasyon, gerçek fizik kurallarına dayanmaktadır:

- **Torque (Tork) Hesaplama**: Her obje için `torque = weight × distance` formülü kullanılır
- **Denge Hesaplama**: Sol ve sağ taraftaki toplam torklar karşılaştırılır
- **Açı Hesaplama**: 
  ```javascript
  angle = max(-30, min(30, (rightTorque - leftTorque) / 10))
  ```

### Teknoloji Stack

- **HTML5**: Yapı ve içerik
- **CSS3**: Stil ve animasyonlar
- **Pure JavaScript**: Tüm mantık ve görselleştirme (Canvas API)

### Mimari

Kod, `SeesawSimulation` sınıfı etrafında yapılandırılmıştır:

- **Constructor**: Canvas ve UI elementlerinin başlatılması
- **Event Listeners**: Tıklama ve reset butonu olayları
- **Physics Methods**: Torque ve açı hesaplamaları
- **Rendering Methods**: Canvas üzerinde çizim işlemleri
- **State Management**: Local Storage ile durum yönetimi

## 🎨 Görsel Özellikler

- **Responsive Tasarım**: Mobil ve masaüstü uyumlu
- **Renk Kodlaması**: Objeler ağırlıklarına göre renklendirilmiş (turuncu: hafif, yeşil: ağır)
- **Smooth Animations**: RequestAnimationFrame ile easing fonksiyonları kullanılarak akıcı animasyonlar
- **Görsel Ağırlık Skalası**: Gradient renkli skala ile bir sonraki ağırlığın görsel gösterimi
- **Modern UI**: Gradient arka plan ve kart tabanlı tasarım
- **İnteraktif Butonlar**: Hover efektleri ve animasyonlu ikonlar

## 📝 Geliştirme Notları

### Tasarım Kararları

1. **Canvas Kullanımı**: Görselleştirme için HTML5 Canvas API tercih edildi çünkü:
   - Döndürme ve transformasyon işlemlerini kolaylaştırır
   - Performanslı animasyonlar sağlar
   - Pure JavaScript ile tam kontrol imkanı verir

2. **Animasyon Yaklaşımı**: 
   - Easing fonksiyonları (ease-out cubic) kullanılarak yumuşak geçişler sağlandı
   - `requestAnimationFrame` ile 60 FPS animasyon hedeflendi
   - Interpolation faktörü optimize edilerek daha akıcı animasyonlar elde edildi

3. **State Management**:
   - Local Storage kullanılarak kullanıcı deneyimi iyileştirildi
   - Sayfa yenilendiğinde durum korunur (objeler, açı, event log)

4. **Ses Efektleri**:
   - Web Audio API kullanılarak programatik ses efektleri oluşturuldu
   - Obje ağırlığına göre farklı frekanslarda sesler üretildi
   - Denge durumunda subtle ses efektleri eklendi

5. **Görsel Skala**:
   - Bir sonraki ağırlığın görsel olarak gösterilmesi için gradient renkli skala eklendi
   - Skala göstergesi smooth animasyonlarla hareket eder

### Sınırlamalar ve Trade-off'lar

1. **Açı Limiti**: ±30 derece limiti, gerçekçi bir tahterevalli davranışı için eklendi
2. **Obje Boyutu**: Objelerin boyutu ağırlıklarına göre değişir (görsel geri bildirim için)
3. **Tıklama Algılama**: Sadece plank üzerindeki tıklamalar algılanır (basitleştirme için)

## 🤖 AI Kullanımı

Bu projede AI araçları yalnızca:
- Syntax kontrolü
- Kod formatı kontrolü
- Hata ayıklama yardımı

için kullanılmıştır. Tüm mantık, algoritma ve implementasyon tamamen geliştirici tarafından yazılmıştır.

## 📋 Task Gereksinimleri

### ✅ Core Logic
- ✅ Seesaw plank 400px uzunluğunda
- ✅ Pivot merkezde
- ✅ Tıklama ile obje ekleme (1-10 kg rastgele)
- ✅ Torque hesaplama: `torque = weight × distance`
- ✅ Açı hesaplama: `angle = max(-30, min(30, (rightTorque - leftTorque) / 10))`
- ✅ Local storage ile durum saklama

### ✅ Visualization
- ✅ Pure JavaScript, HTML, CSS (framework yok)
- ✅ Canvas ile görselleştirme
- ✅ Seesaw plank, pivot, objeler görünüyor
- ✅ Smooth tilt animasyonu
- ✅ Sadece plank üzerinde tıklama algılama

### ✅ Behavior
- ✅ Objeler tıklanan yerde görünüyor
- ✅ Her obje sonrası smooth rebalance
- ✅ Sol/sağ toplam ağırlık gösterimi
- ✅ Sürekli yanıt verme

### ✅ Bonus Features
- ✅ Reset butonu
- ✅ Pause butonu
- ✅ Ağırlık göstergesi (weight scale)
- ✅ Yumuşak animasyonlar
- ✅ Ses efektleri

## 📦 Dosya Yapısı

```
seesaw-simulation/
├── index.html      # Ana HTML dosyası
├── styles.css      # Stil dosyası
├── script.js       # JavaScript mantığı
└── README.md       # Bu dosya
```

## 🎬 Demo

Projeyi GitHub Pages üzerinden canlı olarak görüntüleyebilirsiniz:
`https://[username].github.io/seesaw-simulation`

## 📄 Lisans

Bu proje eğitim amaçlı geliştirilmiştir.

## 👨‍💻 Geliştirici

Bu proje, Insider için hazırlanmış bir teknik değerlendirme görevidir.

---

**Not**: Bu simülasyon, gerçek fizik kurallarını basitleştirilmiş bir şekilde uygular. Eğitim ve demonstrasyon amaçlıdır.
