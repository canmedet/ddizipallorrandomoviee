/* RandoMovie — English dictionary (Turkish → English). Loaded after i18n.js */
(function () {
  'use strict';
  const I = window.I18N; if (!I || I.lang !== 'en' || I.base === 'en') return;
  Object.assign(I.dict, {
    // menü & düzen
    "Anasayfa": "Home", "Ana Sayfa": "Home", "Trend": "Trending", "Diziler": "Series", "Filmler": "Movies", "Anime": "Anime",
    "Ara": "Search", "Arama": "Search", "Profil": "Profile", "Ana menü": "Main menu", "Mobil menü": "Mobile menu", "RandoMovie ana sayfa": "RandoMovie home",
    "Giriş yap": "Sign in", "Giriş Yap": "Sign In", "Giriş": "Sign In", "Üye Ol": "Sign Up", "Üye ol": "Sign up", "Hepsi": "All", "Tür": "Type", "Arama Yap...": "Search...",
    "HD film, yabancı dizi izle": "Watch HD movies and series", "RandoMovie | HD film, yabancı dizi izle": "RandoMovie | Watch HD movies and series", "Sayfa bulunamadı": "Page not found", "Dil": "Language",
    "RandoMovie ile dizi film izlemek, bir ayrıcalıktır.": "Watching series and movies on RandoMovie is a privilege.",
    "RandoMovie ile izlemek, bir ayrıcalıktır!": "Watching on RandoMovie is a privilege!",
    ", film ve dizi arşivini sade ve hızlı bir arayüzle sunan örnek bir platform şablonudur. Bu metin alanı, sitenizi tanıtan kısa bir açıklama veya duyuru için ayrılmıştır; kendi içeriğinizle değiştirebilir, arama motorları için anahtar kelimelerinizi burada kullanabilirsiniz.":
      " is a sample platform template that presents a movie and series archive with a clean, fast interface. This text area is reserved for a short description or announcement about your site; replace it with your own content and use your keywords for search engines here.",
    "RandoMovie tarafından tasarlandı.": "Designed by RandoMovie.",
    "Trend Diziler": "Trending Series", "Trend Filmler": "Trending Movies", "Yeni Filmler": "New Movies", "Kısayollar": "Shortcuts", "Yeni Bölümler": "New Episodes", "Trendler": "Trending",
    // ana sayfa & listeler
    "Bu Hafta En Çok İzlenenler": "Most Watched This Week", "Güncel Bölümler": "Latest Episodes", "Tümü": "All", "Tümünü Gör": "See All",
    "Son Eklenen Filmler": "Recently Added Movies", "Bugünkü Trendler": "Today's Trends", "Bu Ayki Trendler": "This Month's Trends",
    "Yeni Eklenen Bölümler": "Newly Added Episodes", "Bu platformda yeni bölüm yok.": "No new episodes on this platform.",
    // arşiv & filtreler
    "Dizi Arşivi": "Series Archive", "Film Arşivi": "Movie Archive", "Anime Arşivi": "Anime Archive",
    "Dizi Adı, imdb..": "Series title, imdb..", "Film Adı, imdb..": "Movie title, imdb..",
    "Ülke Seçimi": "Country", "Kategori Seçimi": "Category", "Yıl Aralığı": "Year Range", "Seçimleri Filtrele": "Apply Filters", "Seçimi Filtrele": "Apply Filter",
    "Seçimi": "Apply", "Filtrele": "Filter", "Sıralama": "Sort", "Sıralama Tipi": "Sort Order", "Sıralama tipi": "Sort order", "Artan": "Ascending", "Azalan": "Descending",
    "Seçimlerinize uygun içerik bulunamadı.": "No content matches your selection.", "Önceki": "Previous", "Sonraki": "Next", "İleri": "Next", "Geri": "Back",
    "IMDb Puanı": "IMDb Rating", "Yıl": "Year", "İzlenme": "Views", "İzlenen": "Most Viewed", "Yorum": "Comments", "Dizi": "Series", "Film": "Movie", "Sezon": "Season",
    // detay sayfaları
    "Dizi Hakkında": "About the Series", "Anime Hakkında": "About the Anime", "Hakkında": "About", "Oyuncular": "Cast", "İlk Yayın": "First Aired",
    "Platform": "Platform", "Takipçi": "Followers", "Ülke": "Country", "Bölümler": "Episodes", "İlk Bölümü İzle": "Watch First Episode", "Son Bölüm İzle": "Watch Latest Episode",
    "Takip Et": "Follow", "Takip Ediliyor": "Following", "Takip": "Follow", "Takipten çıkarıldı.": "Unfollowed.",
    "Dizi Sayfasına Git": "Go to Series Page", "Anime Sayfasına Git": "Go to Anime Page",
    "Bu bir arayüz şablonudur — oynatıcı yer tutucudur.": "This is a UI template — the player is a placeholder.", "Oynat": "Play", "Duraklat": "Pause",
    "DUYURU ALANI — KENDİ METNİNİZ VEYA BANNER’INIZ": "ANNOUNCEMENT AREA — YOUR OWN TEXT OR BANNER",
    "Sorun Bildir": "Report a Problem", "Sorun": "Report", "Bölümü İzledim": "Mark as Watched", "İzlendi": "Watched", "İzledim": "Watched", "izlendi": "watched",
    "Video açılmıyor": "Video won't play", "Ses / görüntü senkron değil": "Audio / video out of sync", "Altyazı hatalı": "Subtitle error", "Yanlış bölüm": "Wrong episode",
    "Diğer": "Other", "Gönder": "Send", "Vazgeç": "Cancel", "Bildiriminiz alındı, teşekkürler.": "Your report has been received, thank you.",
    "Bölüm izlendi olarak işaretlendi.": "Episode marked as watched.", "İşaret kaldırıldı.": "Mark removed.",
    "Film Bilgileri": "Movie Info", "Orijinal Ad": "Original Title", "Süre:": "Runtime:", "Yıl:": "Year:", "İzlenme:": "Views:", "IMDb:": "IMDb:", "RandoMovie Puanı:": "RandoMovie Rating:",
    "Dil Seçeneği": "Audio", "Dublaj": "Dubbed", "Altyazı": "Subtitled", "Türkçe Dublaj": "Turkish Dub", "Türkçe Altyazı": "Turkish Subtitles",
    // yorumlar
    "Yorumlar": "Comments", "Yorumlarınızı saygı çerçevesinde yapınız.Yorum yapabilmek için üye olmalısın.": "Please keep your comments respectful. You must be a member to comment.",
    "Spoiler içeriyor": "Contains spoilers", "Spoiler — görmek için tıkla": "Spoiler — click to reveal", "Beğen": "Like", "beğenme": "likes", "Yanıtla": "Reply",
    "Devamını gör..": "Read more..", "Daha Fazla Yorum Yükle": "Load More Comments", "Burada hiç yorum yok": "No comments here yet", "Seçenekler": "Options",
    "Beğenmek için giriş yapmalısın.": "You need to sign in to like.", "Yanıtlamak için giriş yapmalısın.": "You need to sign in to reply.",
    "Yorum çok kısa.": "Comment is too short.", "Yorumun eklendi.": "Your comment was added.", "az önce": "just now",
    // arama
    "Arama yapmak için yukarıdaki kutuya birkaç kelime yazabilirsiniz.": "Type a few words in the box above to search.",
    // giriş & kayıt
    "Tekrar hoşgeldin.": "Welcome back.", "Aramıza katıl.": "Join us.", "Kullanıcı Adın veya Mail Adresin": "Your username or email", "Şifren": "Your password",
    "Şifremi unuttum?": "Forgot my password?", "Kullanıcı Adı": "Username", "Mail Adresi": "Email Address", "İsim": "Name", "En az 4 karakter": "At least 4 characters",
    "Kullanım koşullarını ve gizlilik politikasını okudum, kabul ediyorum.": "I have read and accept the terms of use and privacy policy.",
    "Zaten üye misin? Giriş yap": "Already a member? Sign in", "kullanici_adi": "username", "sen@gmail.com": "you@gmail.com",
    "Geçerli bir mail adresi gir.": "Enter a valid email address.", "Giriş başarılı! Yönlendiriliyorsun...": "Signed in! Redirecting...",
    "Hesabın oluşturuldu! Yönlendiriliyorsun...": "Your account has been created! Redirecting...", "Kullanıcı adı en az 3 karakter olmalı.": "Username must be at least 3 characters.",
    "Şifre en az 4 karakter olmalı.": "Password must be at least 4 characters.", "Devam etmek için koşulları kabul et.": "Accept the terms to continue.",
    "Şifre sıfırlama bağlantısı mail adresine gönderildi (örnek).": "A password reset link has been sent to your email (sample).",
    // profil & 404
    "Profilini görmek için giriş yap": "Sign in to see your profile", "Takip Ettiklerim": "Following", "İzlediklerim": "Watched", "Çıkış Yap": "Sign Out",
    "Takip ettiğin diziler ve izlediklerin burada listelenir.": "Series you follow and what you've watched are listed here.",
    "Henüz takip ettiğin bir içerik yok. Dizi sayfalarındaki “Takip Et” düğmesini kullan.": "You're not following anything yet. Use the “Follow” button on series pages.",
    "İzlediğin bölümleri “Bölümü İzledim” ile işaretlediğinde burada görünür.": "Episodes you mark with “Mark as Watched” show up here.",
    "Ama üzülmeyin size hala yardımcı olabiliriz.": "But don't worry, we can still help you.", "Ana sayfaya dön": "Back to home",
    // türler
    "Aile": "Family", "Aksiyon": "Action", "Animasyon": "Animation", "Belgesel": "Documentary", "Bilim-Kurgu": "Sci-Fi", "Biyografi": "Biography", "Dram": "Drama",
    "Fantastik": "Fantasy", "Gençlik": "Teen", "Gerilim": "Thriller", "Gizem": "Mystery", "Komedi": "Comedy", "Korku": "Horror", "Macera": "Adventure",
    "Mini Dizi": "Miniseries", "Müzik": "Music", "Romantik": "Romance", "Savaş": "War", "Spor": "Sports", "Suç": "Crime", "Tarih": "History", "Western": "Western",
    // ülkeler & diller
    "ABD": "USA", "Almanya": "Germany", "Güney Kore": "South Korea", "Japonya": "Japan", "Kanada": "Canada", "Norveç": "Norway", "Türkiye": "Türkiye",
    "İngiltere": "UK", "İspanya": "Spain", "Almanca": "German", "Japonca": "Japanese", "Türkçe": "Turkish", "İngilizce": "English", "İspanyolca": "Spanish"
  });
  const t = (s) => I.t(s);
  const plural = (n, one, many) => n + ' ' + (+n === 1 ? one : many);
  const G = ['Mini Dizi', 'Bilim-Kurgu', 'Aile', 'Aksiyon', 'Animasyon', 'Belgesel', 'Biyografi', 'Dram', 'Fantastik', 'Gençlik', 'Gerilim', 'Gizem', 'Komedi', 'Korku', 'Macera', 'Müzik', 'Romantik', 'Savaş', 'Spor', 'Suç', 'Tarih', 'Western'];
  function genreRun(s) { // "Suç Dram Biyografi" gibi boşlukla birleşmiş tür listeleri
    const out = []; let r = s;
    while (r.length) { const g = G.find((x) => r === x || r.indexOf(x + ' ') === 0); if (!g) return null; out.push(I.dict[g]); r = r.slice(g.length).trim(); }
    return out.length > 1 ? out.join(' ') : null;
  }
  I.rules.push(
    [/^(.+) (\d+)\. Sezon (\d+)\. Bölüm$/, (m) => m[1] + ' Season ' + m[2] + ' Episode ' + m[3]],
    [/^(\d+)\. Sezon (\d+)\. Bölüm$/, 'Season $1 Episode $2'],
    [/^(\d+)\. Sezon$/, 'Season $1'],
    [/^(\d+)\. Bölüm$/, 'Episode $1'],
    [/^(\d+) Sezon$/, (m) => plural(m[1], 'Season', 'Seasons')],
    [/^(\d+) Bölüm$/, (m) => plural(m[1], 'Episode', 'Episodes')],
    [/^(\d+) sezon • (\d+) bölüm$/, (m) => plural(m[1], 'season', 'seasons') + ' • ' + plural(m[2], 'episode', 'episodes')],
    [/^(\d+) içerik$/, (m) => plural(m[1], 'title', 'titles')],
    [/^(\d+) dk$/, '$1 min'],
    [/^([\d.,]+)b$/, '$1k'],
    [/^(\d+)\+ puan$/, '$1+ rating'],
    [/^(\d+) dakika önce$/, (m) => plural(m[1], 'minute', 'minutes') + ' ago'],
    [/^(\d+) saat önce$/, (m) => plural(m[1], 'hour', 'hours') + ' ago'],
    [/^(\d+) gün önce$/, (m) => plural(m[1], 'day', 'days') + ' ago'],
    [/^(\d+) hafta önce$/, (m) => plural(m[1], 'week', 'weeks') + ' ago'],
    [/^(\d+) ay önce$/, (m) => plural(m[1], 'month', 'months') + ' ago'],
    [/^(\d+) yıl önce$/, (m) => plural(m[1], 'year', 'years') + ' ago'],
    [/^Üyelik: (.+)$/, 'Member since: $1'],
    [/^“(.+)” için (\d+) sonuç$/, (m) => plural(m[2], 'result', 'results') + ' for “' + m[1] + '”'],
    [/^“(.+)” için sonuç bulunamadı\.$/, 'No results found for “$1”.'],
    [/^Yorumunu yaz, (.+)\.\.\.$/, 'Write your comment, $1...'],
    [/^(.+) takip listene eklendi\.$/, '$1 was added to your follow list.'],
    [/^(.+) \((.+) (\d{4})\) izle$/, (m) => 'Watch ' + m[1] + (m[1] === m[2] ? ' (' + m[3] + ')' : ' (' + m[2] + ', ' + m[3] + ')')],
    [/^(.+) izle$/, (m) => 'Watch ' + t(m[1])],
    [/^(.+) \(ses\)$/, '$1 (voice)'],
    [/^(?!.* - )[A-Za-zÇĞİÖŞÜçğıöşü\- ]+$/, (m) => genreRun(m[0]) || m[0]]
  );
})();
