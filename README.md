<div align="center">

<img src="screenshots/tr/home.jpg" alt="RandoMovie HTML Template" width="100%">

# RandoMovie — HTML Template

Kırmızı vurgulu, koyu temalı ve ortalanmış kutu düzenine sahip bir film, dizi ve anime platformu için hazırlanmış; saf HTML, CSS ve JavaScript ile yazılmış responsive arayüz şablonu.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Template](https://img.shields.io/badge/t%C3%BCr-HTML%20template-111111?style=flat-square)
![Bağımlılık yok](https://img.shields.io/badge/ba%C4%9F%C4%B1ml%C4%B1l%C4%B1k-yok-111111?style=flat-square)
![Lisans](https://img.shields.io/badge/lisans-MIT-111111?style=flat-square)

**[Canlı önizleme](https://canmedet.github.io/ddizipallorrandomoivee/)**

**Türkçe** · [English](README.en.md)

</div>

---

> [!IMPORTANT]
> **Bu proje bir uygulama değil, bir arayüz şablonudur.**
> Backend, veritabanı, kullanıcı hesabı ya da gerçek video yayını içermez. Sayfalardaki tüm içerik örnek veridir ve etkileşimler yalnızca arayüzü göstermek amacıyla tarayıcı içinde taklit edilir. Oynatıcı alanı bir yer tutucudur. Kendi projeniz için bir başlangıç noktası olarak kullanılmak üzere hazırlanmıştır.

## Hakkında

Bu şablon; üst menü, kırmızı duyuru şeridi, türe göre aramalı geniş arama kutusu, 01–10 numaralı "en çok izlenenler" şeritleri, platform sekmeli güncel bölümler ve afiş ızgaralarından oluşan modern bir izleme platformu düzenini masaüstü ve mobil uyumlu statik sayfalar olarak sunar.

Şablonda neler var:

- Bir film / dizi / anime platformunda ihtiyaç duyulan ekranları kapsayan **14 statik HTML sayfası**
- Tek stil dosyası, tek veri dosyası ve ortak bileşenler
- Çalışan filtreler: ülke, kategori, yıl aralığı, IMDb puanı, dil; sıralama ve sayfalama
- Canlı arama önerileri (klavye ile gezinme), sekmeler, sezon seçimi, takip / izledim işaretleri
- Masaüstü, tablet ve mobil uyumlu düzen (mobilde alt gezinme çubuğu)
- Arayüzün nasıl çalışacağını gösteren örnek film, dizi ve anime verisi
- İki dil: Türkçe (varsayılan) ve İngilizce — footer'daki TR / EN seçici veya `?lang=en` parametresi

Şablonda neler yok:

- Sunucu, API veya veritabanı
- Gerçek kayıt, giriş ve kimlik doğrulama
- Video oynatma (oynatıcı alanı yalnızca arayüzdür)
- Harici kaynak: ikonlar satır içi SVG, yazı tipleri sistem fontlarıdır

## Ekran görüntüleri

| Dizi detayı | Bölüm sayfası |
|:---:|:---:|
| ![Dizi detayı](screenshots/tr/series.jpg) | ![Bölüm sayfası](screenshots/tr/episode.jpg) |
| **Film sayfası** | **Dizi arşivi** |
| ![Film sayfası](screenshots/tr/film.jpg) | ![Dizi arşivi](screenshots/tr/archive.jpg) |
| **Trendler** | **Giriş** |
| ![Trendler](screenshots/tr/trends.jpg) | ![Giriş](screenshots/tr/signin.jpg) |

<div align="center">
<img src="screenshots/tr/mobile.jpg" alt="Mobil görünüm" width="720">
</div>

## Sayfalar

| Sayfa | Dosya | İçerik |
|---|---|---|
| Ana sayfa | `index.html` | Duyuru şeridi, türe göre arama, haftanın en çok izlenen dizileri ve filmleri (01–10), platform sekmeli güncel bölümler, son eklenen filmler, tanıtım metni |
| Trendler | `trendler.html` | Bugünkü trendler ve aylık sıralama listesi (yorum sayısı, puan) |
| Diziler / Filmler / Anime | `diziler.html`, `filmler.html`, `anime.html` | Arşiv: kenar çubuğu filtreleri, sıralama, IMDb rozetli kartlar, sayfalama (`?tur=Gizem`) |
| Yeni bölümler | `yeni-bolumler.html` | Son eklenen bölümler (`?platform=Max`) |
| Dizi detayı | `dizi.html` | Kapak alanı, ilk / son bölüm, takip et, dizi hakkında, sezon seçimli bölüm listesi, oyuncular (`?id=...`) |
| Bölüm sayfası | `bolum.html` | Oynatıcı alanı, sorun bildir, bölümü izledim, sezon / bölüm listesi, önceki / sonraki, yorumlar (`?id=...&s=1&e=1`) |
| Film sayfası | `film.html` | Oynatıcı alanı, yorumlar / film bilgileri sekmeleri, afiş ve künye (`?id=...`) |
| Arama | `arama.html` | Tür seçimli arama sonuçları (`?q=...&t=film`) |
| Giriş / Kayıt | `giris.html`, `kayit.html` | Form doğrulama, örnek oturum |
| Profil | `profil.html` | Takip ettiklerim, izlediklerim, çıkış |
| Hata sayfası | `404.html` | Sayfa bulunamadı |

## Arayüz bileşenleri

Sayfalarda kullanılan bileşenler `css/style.css` ve `js/app.js` içinde ortak olarak tanımlıdır:

- Üst menü (aktif sayfa, kullanıcı avatarı), duyuru şeridi, footer ve mobil alt menü
- Tür seçimli canlı arama (ok tuşları + Enter ile gezinme)
- Dış hatlı numaralı ve bulanık ışıltılı "en çok izlenenler" kartları, kaydırma okları
- Bölüm kartları, afiş kartları (Dublaj / Altyazı rozetleri), IMDb rozetli arşiv kartları, sıralama satırları
- Akordeon filtreler, sıralama seçicileri, sayfalama, sekmeler
- Yer tutucu oynatıcı, sorun bildirme penceresi, bildirim (toast)
- Yorumlar (beğeni, yanıt, "devamını gör", spoiler gizleme, daha fazla yükle)

## Kullanım

Kurulum gerektirmez; `index.html` dosyası doğrudan tarayıcıda açılabilir.

```bash
git clone https://github.com/canmedet/ddizipallorrandomoivee.git
cd ddizipallorrandomoivee
```

Yerel sunucu ile çalıştırmak için:

```bash
python -m http.server 8080
```

Proje göreceli yollar kullandığı için GitHub Pages veya herhangi bir statik barındırma hizmetinde ek ayar olmadan yayınlanabilir.

## Kendi projenize uyarlama

| Ne değiştirilecek | Nerede |
|---|---|
| Örnek dizi, film, bölüm ve yorum verileri | `js/data.js` |
| Marka adı | `js/app.js` → `BRAND` |
| Logo ve favicon | `assets/logo.svg`, `assets/favicon.svg` |
| Renkler ve ölçüler | `css/style.css` başındaki değişkenler (`--red`, `--surface`, `--card`, `--shell`) |
| Menü öğeleri | `js/app.js` → `header()` ve `mobileNav()` |
| Sayfa çizimleri ve sayfaya özel davranışlar | `js/app.js` → `R.<sayfa>` |
| Çeviriler | `js/lang-en.js` (birebir metinler + kalıp kuralları), İngilizce başlık / açıklamalar `js/data.js` sonunda; yeni dil için aynı yapıda `lang-xx.js` ekleyin |

Gerçek bir ürüne dönüştürmek için örnek verinin bir API ile, tarayıcı depolamasının bir backend ile, `.player` alanının da bir `<video>` elemanı veya lisanslı bir oynatıcıyla değiştirilmesi gerekir.

> Kullanıcı işlemleri (giriş, takip, izlenen bölümler, yorumlar) yalnızca `localStorage` üzerinde `rm_` önekiyle saklanır.

## Proje yapısı

```
ddizipallorrandomoivee/
├── *.html                 Şablon sayfaları (her biri <body data-page="...">)
├── css/style.css          Tasarım değişkenleri, bileşenler, responsive kurallar
├── js/
│   ├── i18n.js            Hafif çeviri katmanı (TR / EN)
│   ├── lang-en.js         İngilizce sözlük
│   ├── data.js            Örnek içerik verisi
│   └── app.js             İkonlar, ortak bileşenler, sayfa çizimleri
├── assets/
│   ├── logo.svg, favicon.svg
│   └── img/               Örnek afiş (p-*), geniş görsel (b-*), oyuncu (a-*) ve kullanıcı (u-*) görselleri
└── screenshots/           README görselleri
```

## Tarayıcı desteği

Chrome, Edge, Safari ve Firefox'un güncel sürümleri; mobilde iOS Safari ve Android Chrome.

## Lisans

Kod [MIT lisansı](LICENSE) ile dağıtılmaktadır.

## Yasal uyarı

Bu şablon eğitim ve portfolyo amaçlıdır. Örnek olarak kullanılan afiş, görsel ve içerik adları ilgili hak sahiplerine aittir. Şablon kendi projenizde kullanılacaksa bu görsellerin kendi içeriklerinizle değiştirilmesi ve yalnızca yayın hakkına sahip olduğunuz içeriklerin kullanılması gerekir.
