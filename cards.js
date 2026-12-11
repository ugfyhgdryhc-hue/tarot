const TAROT_CARDS = [
  {
    "id": 0,
    "name": "Deli",
    "en": "The Fool",
    "symbol": "✧",
    "roman": "0",
    "meaning": "Yeni bir başlangıca yaklaşırken merakını koru; cesaretini küçük ve bilinçli adımlarla destekle.",
    "keywords": "Büyük Arkana · Dönüm noktası"
  },
  {
    "id": 1,
    "name": "Büyücü",
    "en": "The Magician",
    "symbol": "☿",
    "roman": "I",
    "meaning": "Elindeki becerileri ve imkânları bir araya getir. Bir fikri hayata geçirmek için düşündüğünden daha fazla aracın olabilir.",
    "keywords": "Büyük Arkana · Dönüm noktası"
  },
  {
    "id": 2,
    "name": "Başrahibe",
    "en": "The High Priestess",
    "symbol": "☾",
    "roman": "II",
    "meaning": "Her yanıt hemen görünmeyebilir. Biraz sessizlik, sezgilerini ve gözden kaçırdığın ayrıntıları duymana yardım edebilir.",
    "keywords": "Büyük Arkana · Dönüm noktası"
  },
  {
    "id": 3,
    "name": "İmparatoriçe",
    "en": "The Empress",
    "symbol": "❀",
    "roman": "III",
    "meaning": "Emek verdiğin şeylere zaman ve şefkat ayır. Büyüme, baskıyla değil besleyerek gerçekleşir.",
    "keywords": "Büyük Arkana · Dönüm noktası"
  },
  {
    "id": 4,
    "name": "İmparator",
    "en": "The Emperor",
    "symbol": "♜",
    "roman": "IV",
    "meaning": "Düzen kurmak, sınır çizmek ve sorumluluk almak gündemde. Sağlam bir plan sana güven verebilir.",
    "keywords": "Büyük Arkana · Dönüm noktası"
  },
  {
    "id": 5,
    "name": "Aziz",
    "en": "The Hierophant",
    "symbol": "✥",
    "roman": "V",
    "meaning": "Geleneklerden veya deneyimli birinden öğreneceğin bir şey olabilir. Duyduklarını kendi değerlerinle tart.",
    "keywords": "Büyük Arkana · Dönüm noktası"
  },
  {
    "id": 6,
    "name": "Âşıklar",
    "en": "The Lovers",
    "symbol": "♡",
    "roman": "VI",
    "meaning": "Bir seçimde neye değer verdiğini netleştir. Uyum, yalnızca çekim değil, ortak bir yön bulmaktır.",
    "keywords": "Büyük Arkana · Dönüm noktası"
  },
  {
    "id": 7,
    "name": "Savaş Arabası",
    "en": "The Chariot",
    "symbol": "✦",
    "roman": "VII",
    "meaning": "Enerjini tek bir hedefe yönelt. İlerlemek için kararlılık kadar ölçülü kontrol de gerekir.",
    "keywords": "Büyük Arkana · Dönüm noktası"
  },
  {
    "id": 8,
    "name": "Güç",
    "en": "Strength",
    "symbol": "∞",
    "roman": "VIII",
    "meaning": "Yumuşaklık da bir güç biçimidir. Sabır ve özdenetim, zor bir durumu daha iyi yönetmeni sağlayabilir.",
    "keywords": "Büyük Arkana · Dönüm noktası"
  },
  {
    "id": 9,
    "name": "Ermiş",
    "en": "The Hermit",
    "symbol": "☼",
    "roman": "IX",
    "meaning": "Biraz geri çekilip düşüncelerini dinle. Kendi cevabını bulmak için kendine alan tanı.",
    "keywords": "Büyük Arkana · Dönüm noktası"
  },
  {
    "id": 10,
    "name": "Kader Çarkı",
    "en": "Wheel of Fortune",
    "symbol": "◉",
    "roman": "X",
    "meaning": "Değişim hayatın doğal parçası. Kontrol edemediklerin yerine, değişime nasıl karşılık vereceğine odaklan.",
    "keywords": "Büyük Arkana · Dönüm noktası"
  },
  {
    "id": 11,
    "name": "Adalet",
    "en": "Justice",
    "symbol": "⚖",
    "roman": "XI",
    "meaning": "Bir konuyu olabildiğince dürüst ve dengeli değerlendir. Karar verirken hem duyguları hem sonuçları hesaba kat.",
    "keywords": "Büyük Arkana · Dönüm noktası"
  },
  {
    "id": 12,
    "name": "Asılan Adam",
    "en": "The Hanged Man",
    "symbol": "⟡",
    "roman": "XII",
    "meaning": "Beklemek bazen yeni bir bakış açısı kazandırır. Aynı konuya başka bir yerden bakmayı dene.",
    "keywords": "Büyük Arkana · Dönüm noktası"
  },
  {
    "id": 13,
    "name": "Ölüm",
    "en": "Death",
    "symbol": "✺",
    "roman": "XIII",
    "meaning": "Bir dönemin kapanması, yenisine yer açabilir. Artık sana hizmet etmeyen şeyleri fark et.",
    "keywords": "Büyük Arkana · Dönüm noktası"
  },
  {
    "id": 14,
    "name": "Denge",
    "en": "Temperance",
    "symbol": "⚗",
    "roman": "XIV",
    "meaning": "Acele yerine ölçüyü seç. Farklı ihtiyaçları uzlaştırmak daha sakin bir yol açabilir.",
    "keywords": "Büyük Arkana · Dönüm noktası"
  },
  {
    "id": 15,
    "name": "Şeytan",
    "en": "The Devil",
    "symbol": "♠",
    "roman": "XV",
    "meaning": "Seni sınırlayan alışkanlıkları veya bağları fark et. İstemekle mecbur hissetmek aynı şey değildir.",
    "keywords": "Büyük Arkana · Dönüm noktası"
  },
  {
    "id": 16,
    "name": "Kule",
    "en": "The Tower",
    "symbol": "ϟ",
    "roman": "XVI",
    "meaning": "Sarsılan bir düşünceyi yeniden değerlendirme zamanı olabilir. Gerçekleri görmek, yeniden kurmanın ilk adımıdır.",
    "keywords": "Büyük Arkana · Dönüm noktası"
  },
  {
    "id": 17,
    "name": "Yıldız",
    "en": "The Star",
    "symbol": "✷",
    "roman": "XVII",
    "meaning": "Umut ve yenilenme teması öne çıkıyor. Küçük bir adım bile içindeki güveni tazeleyebilir.",
    "keywords": "Büyük Arkana · Dönüm noktası"
  },
  {
    "id": 18,
    "name": "Ay",
    "en": "The Moon",
    "symbol": "☽",
    "roman": "XVIII",
    "meaning": "Belirsizlikleri hemen gerçek kabul etme. Sezgilerini dinlerken varsayımları kanıtlardan ayır.",
    "keywords": "Büyük Arkana · Dönüm noktası"
  },
  {
    "id": 19,
    "name": "Güneş",
    "en": "The Sun",
    "symbol": "☼",
    "roman": "XIX",
    "meaning": "Açıklık, neşe ve canlılık için kendine alan aç. İyi giden şeyleri fark etmek de önemlidir.",
    "keywords": "Büyük Arkana · Dönüm noktası"
  },
  {
    "id": 20,
    "name": "Mahkeme",
    "en": "Judgement",
    "symbol": "♢",
    "roman": "XX",
    "meaning": "Geçmişten gelen bir konuyu yeni bir bilinçle ele alabilirsin. Kendini yargılamak yerine öğrendiklerine bak.",
    "keywords": "Büyük Arkana · Dönüm noktası"
  },
  {
    "id": 21,
    "name": "Dünya",
    "en": "The World",
    "symbol": "◎",
    "roman": "XXI",
    "meaning": "Bir döngüyü tamamlama ve bütün resmi görme zamanı. Emeğini takdir et, ardından yeni ufka yönel.",
    "keywords": "Büyük Arkana · Dönüm noktası"
  },
  {
    "id": 22,
    "name": "As Değnek",
    "en": "Ace of Wands",
    "symbol": "🔥",
    "roman": "",
    "meaning": "Değnek serisinin bu kartı i̇lham temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Değnek · İlham"
  },
  {
    "id": 23,
    "name": "İki Değnek",
    "en": "Two of Wands",
    "symbol": "🔥",
    "roman": "",
    "meaning": "Değnek serisinin bu kartı atılım temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Değnek · Atılım"
  },
  {
    "id": 24,
    "name": "Üç Değnek",
    "en": "Three of Wands",
    "symbol": "🔥",
    "roman": "",
    "meaning": "Değnek serisinin bu kartı yaratıcılık temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Değnek · Yaratıcılık"
  },
  {
    "id": 25,
    "name": "Dört Değnek",
    "en": "Four of Wands",
    "symbol": "🔥",
    "roman": "",
    "meaning": "Değnek serisinin bu kartı cesaret temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Değnek · Cesaret"
  },
  {
    "id": 26,
    "name": "Beş Değnek",
    "en": "Five of Wands",
    "symbol": "🔥",
    "roman": "",
    "meaning": "Değnek serisinin bu kartı i̇lerleme temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Değnek · İlerleme"
  },
  {
    "id": 27,
    "name": "Altı Değnek",
    "en": "Six of Wands",
    "symbol": "🔥",
    "roman": "",
    "meaning": "Değnek serisinin bu kartı rekabet temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Değnek · Rekabet"
  },
  {
    "id": 28,
    "name": "Yedi Değnek",
    "en": "Seven of Wands",
    "symbol": "🔥",
    "roman": "",
    "meaning": "Değnek serisinin bu kartı dayanıklılık temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Değnek · Dayanıklılık"
  },
  {
    "id": 29,
    "name": "Sekiz Değnek",
    "en": "Eight of Wands",
    "symbol": "🔥",
    "roman": "",
    "meaning": "Değnek serisinin bu kartı hız temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Değnek · Hız"
  },
  {
    "id": 30,
    "name": "Dokuz Değnek",
    "en": "Nine of Wands",
    "symbol": "🔥",
    "roman": "",
    "meaning": "Değnek serisinin bu kartı yorgunluk temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Değnek · Yorgunluk"
  },
  {
    "id": 31,
    "name": "On Değnek",
    "en": "Ten of Wands",
    "symbol": "🔥",
    "roman": "",
    "meaning": "Değnek serisinin bu kartı tamamlanma temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Değnek · Tamamlanma"
  },
  {
    "id": 32,
    "name": "Vale Değnek",
    "en": "Page of Wands",
    "symbol": "🔥",
    "roman": "",
    "meaning": "Değnek serisinin bu kartı haber temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Değnek · Haber"
  },
  {
    "id": 33,
    "name": "Şövalye Değnek",
    "en": "Knight of Wands",
    "symbol": "🔥",
    "roman": "",
    "meaning": "Değnek serisinin bu kartı özgüven temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Değnek · Özgüven"
  },
  {
    "id": 34,
    "name": "Kraliçe Değnek",
    "en": "Queen of Wands",
    "symbol": "🔥",
    "roman": "",
    "meaning": "Değnek serisinin bu kartı merak temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Değnek · Merak"
  },
  {
    "id": 35,
    "name": "Kral Değnek",
    "en": "King of Wands",
    "symbol": "🔥",
    "roman": "",
    "meaning": "Değnek serisinin bu kartı tutku temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Değnek · Tutku"
  },
  {
    "id": 36,
    "name": "As Kupa",
    "en": "Ace of Cups",
    "symbol": "♡",
    "roman": "",
    "meaning": "Kupa serisinin bu kartı duygusal başlangıç temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Kupa · Duygusal başlangıç"
  },
  {
    "id": 37,
    "name": "İki Kupa",
    "en": "Two of Cups",
    "symbol": "♡",
    "roman": "",
    "meaning": "Kupa serisinin bu kartı bağ kurma temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Kupa · Bağ kurma"
  },
  {
    "id": 38,
    "name": "Üç Kupa",
    "en": "Three of Cups",
    "symbol": "♡",
    "roman": "",
    "meaning": "Kupa serisinin bu kartı kutlama temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Kupa · Kutlama"
  },
  {
    "id": 39,
    "name": "Dört Kupa",
    "en": "Four of Cups",
    "symbol": "♡",
    "roman": "",
    "meaning": "Kupa serisinin bu kartı doyum temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Kupa · Doyum"
  },
  {
    "id": 40,
    "name": "Beş Kupa",
    "en": "Five of Cups",
    "symbol": "♡",
    "roman": "",
    "meaning": "Kupa serisinin bu kartı hayal kırıklığı temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Kupa · Hayal kırıklığı"
  },
  {
    "id": 41,
    "name": "Altı Kupa",
    "en": "Six of Cups",
    "symbol": "♡",
    "roman": "",
    "meaning": "Kupa serisinin bu kartı geçmiş temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Kupa · Geçmiş"
  },
  {
    "id": 42,
    "name": "Yedi Kupa",
    "en": "Seven of Cups",
    "symbol": "♡",
    "roman": "",
    "meaning": "Kupa serisinin bu kartı hayal kurma temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Kupa · Hayal kurma"
  },
  {
    "id": 43,
    "name": "Sekiz Kupa",
    "en": "Eight of Cups",
    "symbol": "♡",
    "roman": "",
    "meaning": "Kupa serisinin bu kartı uzaklaşma temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Kupa · Uzaklaşma"
  },
  {
    "id": 44,
    "name": "Dokuz Kupa",
    "en": "Nine of Cups",
    "symbol": "♡",
    "roman": "",
    "meaning": "Kupa serisinin bu kartı i̇ç gözlem temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Kupa · İç gözlem"
  },
  {
    "id": 45,
    "name": "On Kupa",
    "en": "Ten of Cups",
    "symbol": "♡",
    "roman": "",
    "meaning": "Kupa serisinin bu kartı duygusal tamamlanma temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Kupa · Duygusal tamamlanma"
  },
  {
    "id": 46,
    "name": "Vale Kupa",
    "en": "Page of Cups",
    "symbol": "♡",
    "roman": "",
    "meaning": "Kupa serisinin bu kartı duyarlı haber temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Kupa · Duyarlı haber"
  },
  {
    "id": 47,
    "name": "Şövalye Kupa",
    "en": "Knight of Cups",
    "symbol": "♡",
    "roman": "",
    "meaning": "Kupa serisinin bu kartı şefkat temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Kupa · Şefkat"
  },
  {
    "id": 48,
    "name": "Kraliçe Kupa",
    "en": "Queen of Cups",
    "symbol": "♡",
    "roman": "",
    "meaning": "Kupa serisinin bu kartı sezgi temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Kupa · Sezgi"
  },
  {
    "id": 49,
    "name": "Kral Kupa",
    "en": "King of Cups",
    "symbol": "♡",
    "roman": "",
    "meaning": "Kupa serisinin bu kartı olgunluk temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Kupa · Olgunluk"
  },
  {
    "id": 50,
    "name": "As Kılıç",
    "en": "Ace of Swords",
    "symbol": "⚔",
    "roman": "",
    "meaning": "Kılıç serisinin bu kartı zihinsel berraklık temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Kılıç · Zihinsel berraklık"
  },
  {
    "id": 51,
    "name": "İki Kılıç",
    "en": "Two of Swords",
    "symbol": "⚔",
    "roman": "",
    "meaning": "Kılıç serisinin bu kartı i̇kilem temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Kılıç · İkilem"
  },
  {
    "id": 52,
    "name": "Üç Kılıç",
    "en": "Three of Swords",
    "symbol": "⚔",
    "roman": "",
    "meaning": "Kılıç serisinin bu kartı acı gerçek temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Kılıç · Acı gerçek"
  },
  {
    "id": 53,
    "name": "Dört Kılıç",
    "en": "Four of Swords",
    "symbol": "⚔",
    "roman": "",
    "meaning": "Kılıç serisinin bu kartı dinlenme temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Kılıç · Dinlenme"
  },
  {
    "id": 54,
    "name": "Beş Kılıç",
    "en": "Five of Swords",
    "symbol": "⚔",
    "roman": "",
    "meaning": "Kılıç serisinin bu kartı çatışma temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Kılıç · Çatışma"
  },
  {
    "id": 55,
    "name": "Altı Kılıç",
    "en": "Six of Swords",
    "symbol": "⚔",
    "roman": "",
    "meaning": "Kılıç serisinin bu kartı geçiş temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Kılıç · Geçiş"
  },
  {
    "id": 56,
    "name": "Yedi Kılıç",
    "en": "Seven of Swords",
    "symbol": "⚔",
    "roman": "",
    "meaning": "Kılıç serisinin bu kartı strateji temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Kılıç · Strateji"
  },
  {
    "id": 57,
    "name": "Sekiz Kılıç",
    "en": "Eight of Swords",
    "symbol": "⚔",
    "roman": "",
    "meaning": "Kılıç serisinin bu kartı kısıtlanma temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Kılıç · Kısıtlanma"
  },
  {
    "id": 58,
    "name": "Dokuz Kılıç",
    "en": "Nine of Swords",
    "symbol": "⚔",
    "roman": "",
    "meaning": "Kılıç serisinin bu kartı kaygı temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Kılıç · Kaygı"
  },
  {
    "id": 59,
    "name": "On Kılıç",
    "en": "Ten of Swords",
    "symbol": "⚔",
    "roman": "",
    "meaning": "Kılıç serisinin bu kartı zor bitiş temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Kılıç · Zor bitiş"
  },
  {
    "id": 60,
    "name": "Vale Kılıç",
    "en": "Page of Swords",
    "symbol": "⚔",
    "roman": "",
    "meaning": "Kılıç serisinin bu kartı huzursuz haber temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Kılıç · Huzursuz haber"
  },
  {
    "id": 61,
    "name": "Şövalye Kılıç",
    "en": "Knight of Swords",
    "symbol": "⚔",
    "roman": "",
    "meaning": "Kılıç serisinin bu kartı kararlılık temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Kılıç · Kararlılık"
  },
  {
    "id": 62,
    "name": "Kraliçe Kılıç",
    "en": "Queen of Swords",
    "symbol": "⚔",
    "roman": "",
    "meaning": "Kılıç serisinin bu kartı dikkat temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Kılıç · Dikkat"
  },
  {
    "id": 63,
    "name": "Kral Kılıç",
    "en": "King of Swords",
    "symbol": "⚔",
    "roman": "",
    "meaning": "Kılıç serisinin bu kartı zihinsel ustalık temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Kılıç · Zihinsel ustalık"
  },
  {
    "id": 64,
    "name": "As Tılsım",
    "en": "Ace of Pentacles",
    "symbol": "✧",
    "roman": "",
    "meaning": "Tılsım serisinin bu kartı yeni fırsat temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Tılsım · Yeni fırsat"
  },
  {
    "id": 65,
    "name": "İki Tılsım",
    "en": "Two of Pentacles",
    "symbol": "✧",
    "roman": "",
    "meaning": "Tılsım serisinin bu kartı denge temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Tılsım · Denge"
  },
  {
    "id": 66,
    "name": "Üç Tılsım",
    "en": "Three of Pentacles",
    "symbol": "✧",
    "roman": "",
    "meaning": "Tılsım serisinin bu kartı i̇ş birliği temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Tılsım · İş birliği"
  },
  {
    "id": 67,
    "name": "Dört Tılsım",
    "en": "Four of Pentacles",
    "symbol": "✧",
    "roman": "",
    "meaning": "Tılsım serisinin bu kartı tutunma temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Tılsım · Tutunma"
  },
  {
    "id": 68,
    "name": "Beş Tılsım",
    "en": "Five of Pentacles",
    "symbol": "✧",
    "roman": "",
    "meaning": "Tılsım serisinin bu kartı maddi kaygı temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Tılsım · Maddi kaygı"
  },
  {
    "id": 69,
    "name": "Altı Tılsım",
    "en": "Six of Pentacles",
    "symbol": "✧",
    "roman": "",
    "meaning": "Tılsım serisinin bu kartı cömertlik temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Tılsım · Cömertlik"
  },
  {
    "id": 70,
    "name": "Yedi Tılsım",
    "en": "Seven of Pentacles",
    "symbol": "✧",
    "roman": "",
    "meaning": "Tılsım serisinin bu kartı sabır temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Tılsım · Sabır"
  },
  {
    "id": 71,
    "name": "Sekiz Tılsım",
    "en": "Eight of Pentacles",
    "symbol": "✧",
    "roman": "",
    "meaning": "Tılsım serisinin bu kartı emek temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Tılsım · Emek"
  },
  {
    "id": 72,
    "name": "Dokuz Tılsım",
    "en": "Nine of Pentacles",
    "symbol": "✧",
    "roman": "",
    "meaning": "Tılsım serisinin bu kartı ustalık temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Tılsım · Ustalık"
  },
  {
    "id": 73,
    "name": "On Tılsım",
    "en": "Ten of Pentacles",
    "symbol": "✧",
    "roman": "",
    "meaning": "Tılsım serisinin bu kartı miras temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Tılsım · Miras"
  },
  {
    "id": 74,
    "name": "Vale Tılsım",
    "en": "Page of Pentacles",
    "symbol": "✧",
    "roman": "",
    "meaning": "Tılsım serisinin bu kartı pratik haber temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Tılsım · Pratik haber"
  },
  {
    "id": 75,
    "name": "Şövalye Tılsım",
    "en": "Knight of Pentacles",
    "symbol": "✧",
    "roman": "",
    "meaning": "Tılsım serisinin bu kartı güvenilirlik temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Tılsım · Güvenilirlik"
  },
  {
    "id": 76,
    "name": "Kraliçe Tılsım",
    "en": "Queen of Pentacles",
    "symbol": "✧",
    "roman": "",
    "meaning": "Tılsım serisinin bu kartı öğrenme temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Tılsım · Öğrenme"
  },
  {
    "id": 77,
    "name": "Kral Tılsım",
    "en": "King of Pentacles",
    "symbol": "✧",
    "roman": "",
    "meaning": "Tılsım serisinin bu kartı bereket temasını öne çıkarıyor. Bu konunun hayatındaki yerini, şu anki koşullarını ve atabileceğin gerçekçi adımları düşün.",
    "keywords": "Tılsım · Bereket"
  }
];
