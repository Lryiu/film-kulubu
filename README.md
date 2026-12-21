# MESAFE Seans Defteri — çalışma notları

MESAFE Film Kulübü'nün sitesi: https://film.lryiu.com
Kurucu ve ana moderatör: Lryiu (Gamze Güçkıran Chartrand Cossette).
Bu dosya sitede yayımlanmaz; bu depoda çalışacak her yeni sohbet için bir defterdir. İş bitince buradaki "Bekleyen işler" ve ilgili bölümler güncellenmelidir.

## Nasıl çalışıyoruz

- Lryiu linkleri ve metinleri sohbete verir, güncellemeleri Claude yapar. Admin sayfası (kulup-giris.html) da vardır ama seanslar genelde sohbet üzerinden eklenir.
- Büyük değişiklikler önce ayrı bir dalda (önizleme) hazırlanır, Lryiu onaylayınca `main`e alınır. `main`e giden her şey Vercel'de birkaç dakikada yayına girer.
- Küçük veri güncellemeleri (üye listesi gibi) onaylandıktan sonra doğrudan `main`e gönderilebilir.
- Lryiu tabloları okumakta zorlanır; açıklamalar düz anlatımla ya da somut örnekle yapılmalı. Acele etmeden, onun temposunda ilerlenmeli.

## Sitenin yapısı

- `index.html`: ana sayfa ve arşiv. Arşiv `data/seanslar.json`dan okunur.
- `data/seanslar.json`: her okumanın kaydı (no, film, tarih, katılımcı sayısı, süre, `kulupPuani`, `imdbPuani`, Spotify linki, görsel, metin). Puanlar kartlarda ve seans sayfalarında "Kulüp · IMDb" olarak görünür; metinlerin sonunda kısa bir "Puan turu" paragrafı var (Buğday'da "Biz mi, IMDb mi?"). Metinlerin imzası "~ MESAFE Film Kulübü".
- `build-seans.js`: her yayında her seans için `/seans/<film-adi>/` sayfasını ve `sitemap.xml`i üretir. Yeni bir statik sayfa eklenirse sitemap listesine de eklenmeli.
- `rehber/`, `manifesto/`, `uyelerimiz/`: statik sayfalar. Menü bu sayfaların her birinde ve `index.html`de elle yazılıdır; menü değişirse hepsi güncellenmeli.
- `data/uyeler.json`: üye listesi (aşağıda).

## Kulübün kuralları (rehberde yazılı)

- Okuma takvimi: sorular buluşmadan en geç 3 gün önce filmi seçen üyeye gönderilir, o da listeyi 2 gün önce grupta paylaşır; katılım en geç 1 gün önce bildirilir.
- Haber veren üye o okumada "izinli" sayılır ve hiçbir şey kaybetmez.
- Konuşma: her söz alışta en fazla iki dakika (serbest tartışmada da), söz kesilmez, sıra dışı söz Meet'teki el kaldır düğmesiyle istenir.
- Siteye "buluşma" denir; üye listesinde sayılan şey "okuma"dır (her buluşma bir filmin okuması).

## Üye listesi ve unvanlar

`data/uyeler.json` her okumadan sonra güncellenir. Her üyenin `durum` alanında okuma numarasına göre: `k` katıldı, `i` izinli, `d` dönüş yapmadı. Kaydı olmayan okumalar, üye henüz kulüpte değilken yapılmıştır (bu yüzden yeni üyelere geçmiş okumalar yazılmaz). Unvanlar, kupa ve "Dönüş bekleniyor" sayfada kendiliğinden hesaplanır.

- Unvanlar (katılım sayısıyla): Davetli 0, Seyirci 1–2, Müdavim 3–4, Sinefil 5–9, Loca 10+. Kurucu yalnızca Lryiu.
- Haklar birikir: Seyirci film önerir (havuza girer); Müdavim havuzdan film seçip eş-moderatör olur, bu iş müdavimler arasında sırayla döner; Sinefil yeni üye davet eder; Loca sezonda bir kez "ara seans" koyar ve sezon sonunda yılın filmini seçer.
- Tam kadro kupası: katıldığından beri hiç kaçırmayan üyede olur; kupa sahibi puan turunu açar.
- Son iki okumanın birinde `d` olan üye silik halde "Dönüş bekleniyor"a iner, hakları askıdadır. İkisinde de `d` olan listeden (ve WhatsApp grubundan) düşer. Döndüğünde geçmişiyle geri gelir.
- `sonSans: true`: kurallar 30 Ekim 2026'da yayına girdiği için bir kereye mahsus düşmeyip "Dönüş bekleniyor"da kalır.
- Mehdi Doğan ve Habibe Bıyıklı artık kulüpte değil; listede adları geçmez.
- Liste sırası: unvan, sonra katılım sayısı, sonra alfabe. Sitede tablo yok; kartlar ve ikonlar (bilet: katıldı, fincan: izinli, üstü çizili mesaj: dönüş yapmadı).

## Bekleyen işler

- **Sıradaki filmler (rehber)**: Aralık 2026'da önerenleriyle yeniden sıralandı. Kural: hiç filmi gösterilmemiş olan öne, sonra ikinci filmler (ilk filmi daha erken gösterilen önce), arka arkaya aynı kişi ve arka arkaya Türk filmi olmasın. Seyirci önerir (havuza), müdavim seçer. Mert'in önerisi Kağıt (Sinan Çetin, 2010) şimdilik bekletiliyor. Öneri beklenenler: Ayşe Melis, Emrah.

- **Mommy (5. okuma)**: 29 Ekim 2026'da yapıldı, seans sayfası eklendi.
- **Witness for the Prosecution (6. okuma)**: 18 Kasım 2026'da yapıldı (7 kişi, 67 dk.), seans sayfası eklendi. Filmi Çağlar seçti (`sectigi: [6]`), kulüp puanı 9,8 (IMDb 8,4). Katılım işlendi (Elif Sıla ve Mert izinli, Gülpembe dönüş yok); Spotify bölüm linki eklendi.
- **Beynelmilel (7. okuma)**: 21 Aralık 2026'da yapıldı (5 kişi: Emrah, Yusuf, Ozan, Çağlar, Lryiu; Ayşe, Elif ve Mert haber verdi, izinli). Kulüp puanı 7,2 (IMDb 7,2). Seans sayfası eklendi, rehberdeki sıradan çıkarıldı. Filmi Taha önermişti. Bekleyen: Spotify linki ve süre, `uyeler.json` katılım işlemesi (Lryiu isteyince).
- **Yeni öneriler (Aralık 2026, sonra sıraya eklenecek)**: Emrah, La Haine ve Bencil Dev (The Selfish Giant, Clio Barnard, 2013); Çağlar, Kum Kadın (Suna no onna, 1964). Lryiu'nun onayladığı taslak sıra: Apocalypse Now (Yusuf), Perfect Days (Gamze), La Haine (Emrah), Karanlıkta Islık Çalanlar (Ozan), Hour of the Wolf (Elif), Gölge Oyunu (Çağlar), Holy Motors (Gamze), Sen Aydınlatırsın Geceyi (Yusuf), Aşk Üzerine Kısa Bir Film (Taha), Bencil Dev (Emrah), Kum Kadın (Çağlar). Emrah öneri beklenenlerden çıkacak.
- **Gülpembe Aydın**: 6. okumada da dönüş yapmadı; `sonSans` kaldırıldı, listeden düştü (kaydı duruyor, dönerse geçmişiyle geri gelir).
- **Filmi kimin seçtiği**: geçmiş okumalarda bilinmiyor. Lryiu söylerse `sectigi` alanıyla kartlarda gösterilebilir (henüz sayfada gösterimi yok, eklenmesi gerekir).
