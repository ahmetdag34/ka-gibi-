# 📅 Kaç Gibi? (Appointment & Event Scheduler)

Bu proje, kullanıcıların önemli etkinliklerini, toplantılarını veya randevularını kolayca planlamasını ve yaklaşan tarihleri takip etmesini sağlayan basit ve etkili bir etkinlik yönetim uygulamasıdır. Karmaşık tarih hesaplamalarını ortadan kaldırarak planlama sürecini basitleştirmeyi hedefler.

---

## ✨ Temel Özellikler

* **Randevu Kaydı:** Etkinlik adı, tarihi, saati ve detayları ile yeni kayıt oluşturma.
* **Etkinlik Takibi:** Kaydedilmiş tüm randevuların kronolojik sırada listelenmesi.
* **Geçmiş/Gelecek Görünümü:** Etkinliklerin durumuna göre (tamamlanan/bekleyen) ayrıştırılarak görüntülenmesi.
* **Kullanıcı Dostu Arayüz:** Hızlı kayıt ve basit takip için optimize edilmiş minimal arayüz tasarımı.

---

## 🛠️ Kullanılan Teknolojiler

Bu uygulama aşağıdaki teknolojiler kullanılarak geliştirilmiştir:

| Kategori | Teknoloji | Açıklama |
| :--- | :--- | :--- |
| **Ana Dil** | **Python** | Projenin ana mantığını ve backend işlevlerini yönetir. |
| **Veritabanı** | **SQLite** | Tüm randevu verilerini (tarih, saat, açıklama) yerel olarak depolama. |
| **Arayüz (UI)** | **Tkinter / Flask** |  HTML , TYPESCRIPT|
| **Zaman İşleme** | `datetime` | Tarih ve zaman nesneleriyle çalışarak randevu sürelerini hesaplama. |

---

## 🚀 Kurulum ve Çalıştırma

Bu projeyi yerel ortamınızda çalıştırmak için aşağıdaki adımları takip edin:

### Ön Gereksinimler

* Python 3.x

### 1. Depoyu Klonlama

Proje dosyalarını yerel bilgisayarınıza indirin:

```bash
git clone [https://github.com/ahmetdag34/kac-gibi.git](https://github.com/ahmetdag34/kac-gibi.git)
cd kac-gibi

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
