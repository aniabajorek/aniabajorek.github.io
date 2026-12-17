/* =====================================================================
   LISTA PROJEKTÓW: to jedyny plik, który musisz edytować.

   Każdy projekt to jedna linijka { ... }. Pola:
     cat    – "teledyski", "reklamy", "kampanie", "foto" albo "art"
              (projekty "art" pokazują się tylko na osobnej podstronie Art)
     type   – "video" albo "foto"
     artist – artysta / marka
     title  – tytuł (pokazuje się po najechaniu myszką i w podglądzie)
     note   – opcjonalnie, np. "director's cut"
     thumb  – miniaturka z folderu thumbs/
     full   – (dla zdjęć, opcjonalnie) większa wersja zdjęcia do podglądu
     r      – proporcje: 2.39 (kino), 16/9 (poziom), 3/4 lub 9/16 (pion), 4/5, 1 ...
     project – (opcjonalnie) id projektu z listy ART na dole pliku, np. "zodrak"
     wideIn – (opcjonalnie) duży tylko w wybranych zakładkach, np. ["teledyski"]
     hideInWork – (opcjonalnie) true = nie pokazuj w „work”, tylko w swojej kategorii
     wide   – (opcjonalnie) true = kafelek na całą szerokość strony
     video  – link do filmu: bezpośredni link z pCloud (Public Folder),
              Vimeo albo YouTube. Puste "" = po kliknięciu pokaże się kadr.

   Kolejność na liście = kolejność w siatce. Zdjęcia i filmy mieszaj dowolnie.
   Pamiętaj o przecinku na końcu każdej linijki (oprócz ostatniej).
   ===================================================================== */
window.PROJEKTY = [
  /* cat: "teledyski", "reklamy", "kampanie", "foto" albo "art" (art = osobna podstrona).
     type: "video" albo "foto". Kolejność = kolejność w siatce. */
  {cat:"teledyski", type:"video", artist:"Natalia Przybysz", title:"Ogień", thumb:"thumbs/ogien.jpg", r:2.39, wide:true, video:"https://vimeo.com/369581893"}, // pCloud: https://filedn.eu/liFl4DsfQDlb6Ula1NCBo4y/Natalia_Przybysz_OGIEN_1920x1080_BEZcenzury_online_ProResHQ-20Mbps_napisy_v2_handbrake.mp4
  {cat:"teledyski", type:"video", artist:"Kalina", title:"Nawet jeśli", thumb:"thumbs/kalina.jpg", r:2.39, video:"https://vimeo.com/207103421"},
  {cat:"foto", type:"foto", artist:"photo", title:"Karolina", thumb:"thumbs/foto-portret.jpg", full:"photos/portret.jpg", r:0.7985},
  {cat:"foto", type:"foto", artist:"photo", title:"At teen", thumb:"thumbs/foto-tosia.jpg", full:"photos/tosia.jpg", r:0.7671},
  {cat:"kampanie",  type:"video", artist:"SWPS & Fundacja Uniqa", title:"Koło hejtu\nAgresorka", thumb:"thumbs/swps.jpg", r:3/4, video:"https://vimeo.com/956997255"},
  {cat:"foto", type:"foto", artist:"photo", title:"Japan", thumb:"thumbs/foto-japonia-wulkan.jpg", full:"photos/japonia-wulkan.jpg", r:1.2658},
  {cat:"reklamy",   type:"video", artist:"Coca-Cola", title:"Coraz bliżej święta", thumb:"thumbs/cocacola.jpg", r:2.39, video:"https://filedn.eu/liFl4DsfQDlb6Ula1NCBo4y/Coca_cola_swieta_16x9_handbrake.mp4"},
  {cat:"foto", type:"foto", artist:"photo", title:"Pocket pieces", thumb:"thumbs/foto-wlosy.jpg", full:"photos/wlosy.jpg", r:0.75},
  {cat:"reklamy",   type:"video", artist:"Reserved", title:"Reserved for Love", thumb:"thumbs/reserved.jpg", r:16/9, video:"https://vimeo.com/255361025"},
  {cat:"foto", type:"foto", artist:"photo", title:"Maciej Łagodziński", thumb:"thumbs/foto-maciek.jpg", full:"photos/maciek.jpg", r:0.7495},
  {cat:"foto", type:"foto", artist:"photo", title:"At teen", thumb:"thumbs/foto-lena-hela.jpg", full:"photos/lena-hela.jpg", r:0.7673},
  {cat:"reklamy",   type:"video", artist:"Sinsay", title:"#WhoIfNotMe", note:"director's cut", thumb:"thumbs/sinsay.jpg", r:2.39, wide:true, video:"https://vimeo.com/231055932"},
  {cat:"foto", type:"foto", artist:"photo", title:"At teen", thumb:"thumbs/foto-lena-hela-trawa.jpg", full:"photos/lena-hela-trawa.jpg", r:1.3032},
  {cat:"foto", type:"foto", artist:"photo", title:"Pocket pieces", thumb:"thumbs/foto-twarz.jpg", full:"photos/twarz.jpg", r:0.75},
  {cat:"reklamy",   type:"video", artist:"Sinsay", title:"#Who if not me\nDancehall", thumb:"thumbs/sinsay-seria.jpg", r:16/9, video:"https://vimeo.com/231082670"},
  {cat:"foto", type:"foto", artist:"photo", title:"At teen", thumb:"thumbs/foto-lena-hela-mostek.jpg", full:"photos/lena-hela-mostek.jpg", r:0.7673},
  {cat:"reklamy",   type:"video", artist:"Tic Tac", title:"Znajdź swój smak", thumb:"thumbs/tictac-smak.jpg", r:16/9, wideIn:["reklamy"], video:"https://vimeo.com/864430621"},
  {cat:"foto", type:"foto", artist:"photo", title:"Juice", thumb:"thumbs/foto-kwiat-juice.jpg", full:"photos/kwiat-juice.jpg", r:0.8},
  {cat:"teledyski", type:"video", artist:"Natalia Przybysz", title:"Nazywam się niebo", thumb:"thumbs/niebo.jpg", r:2.39, video:"https://vimeo.com/138330201"},
  {cat:"foto", type:"foto", artist:"photo", title:"Maciej Łagodziński", thumb:"thumbs/foto-maciek-pies.jpg", full:"photos/maciek-pies.jpg", r:0.7673},
  {cat:"foto", type:"foto", artist:"photo", title:"Wyganowscy", thumb:"thumbs/foto-kark.jpg", full:"photos/kark.jpg", r:0.6665},
  {cat:"kampanie",  type:"video", artist:"Amnesty International", title:"Nie daj sobie wcisnąć referendum", thumb:"thumbs/amnesty.jpg", r:16/9, wideIn:["kampanie"], video:"https://vimeo.com/884371989"},
  {cat:"kampanie",  type:"video", artist:"SWPS & Fundacja Uniqa", title:"Koło hejtu\nKibic", thumb:"thumbs/swps-kibic.jpg", r:1.7878, hideInWork:true, video:"https://vimeo.com/957047481"},
  {cat:"kampanie",  type:"video", artist:"HFPC", title:"Dołóż swoje 1,5%", note:"film 2", thumb:"thumbs/hfpc-film2.jpg", r:16/9, hideInWork:true, video:"https://vimeo.com/1058548819"},
  {cat:"kampanie",  type:"video", artist:"Fundacja PZU", title:"Czysty przekaz", note:"30s", thumb:"thumbs/pzu-30s.jpg", r:16/9, wideIn:["kampanie"], hideInWork:true, video:"https://vimeo.com/1077943093"},
  {cat:"foto", type:"foto", artist:"photo", title:"Paulina", thumb:"thumbs/foto-wpt.jpg", full:"photos/wpt.jpg", r:0.716},
  {cat:"reklamy",   type:"video", artist:"Yope", title:"Aqua", thumb:"thumbs/yope-aqua.jpg", r:9/16, hideIn:["reklamy"], video:"https://vimeo.com/1234371884"},
  {cat:"reklamy",   type:"video", artist:"Yope", title:"Aqua", thumb:"thumbs/yope-aqua-sq.jpg", r:1, hideInWork:true, video:"https://vimeo.com/1234371884"},
  {cat:"foto", type:"foto", artist:"photo", title:"Noriyo", thumb:"thumbs/foto-japonia-tokio.jpg", full:"photos/japonia-tokio.jpg", r:1.2265},
  {cat:"reklamy",   type:"video", artist:"Day Up", title:"Day Up Pearls", thumb:"thumbs/dayup.jpg", r:2.39, wideIn:["reklamy"], video:"https://vimeo.com/279985952"},
  {cat:"foto", type:"foto", artist:"photo", title:"Where the wild things are", thumb:"thumbs/foto-dziewczynka.jpg", full:"photos/dziewczynka.jpg", r:0.7617},
  {cat:"reklamy",   type:"video", artist:"Notus", title:"Wszyscy polecają Notus", note:"vertical", thumb:"thumbs/notus-pion.jpg", r:9/16, video:"https://vimeo.com/1234369406"},
  {cat:"foto", type:"foto", artist:"photo", title:"Zodrak", thumb:"thumbs/foto-hustawka.jpg", full:"photos/hustawka.jpg", r:0.7808},
  {cat:"foto", type:"foto", artist:"photo", title:"", thumb:"thumbs/foto-chmury.jpg", full:"photos/chmury.jpg", r:0.7195},
  {cat:"teledyski", type:"video", artist:"Natalia Przybysz", title:"Miód", thumb:"thumbs/miod.jpg", r:2.39, wide:true, video:"https://vimeo.com/170956086"},
  {cat:"kampanie",  type:"video", artist:"Fundacja PZU", title:"Czysty przekaz", thumb:"thumbs/pzu.jpg", r:9/16, hideInWork:true, video:"https://vimeo.com/1234375431"},
  {cat:"foto", type:"foto", artist:"photo", title:"At teen", thumb:"thumbs/foto-tosia-kwiat.jpg", full:"photos/tosia-kwiat.jpg", r:0.7671},
  {cat:"teledyski", type:"video", artist:"Natalia Przybysz", title:"Światło nocne", thumb:"thumbs/swiatlo.jpg", r:2.39, wide:true, video:"https://vimeo.com/216643815"},
  {cat:"foto", type:"foto", artist:"photo", title:"Zodrak", thumb:"thumbs/foto-cien.jpg", full:"photos/cien.jpg", r:0.7822},
  {cat:"reklamy",   type:"video", artist:"Biedronka", title:"Back to school Teens", thumb:"thumbs/biedronka.jpg", r:16/9, video:"https://vimeo.com/286002671"},
  {cat:"reklamy",   type:"video", artist:"Biedronka", title:"Back to school Kids", thumb:"thumbs/biedronka-kids.jpg", r:2.39, wideIn:["reklamy"], hideInWork:true, video:"https://vimeo.com/285997322"},
  {cat:"reklamy",   type:"video", artist:"Douglas", title:"Kiss Kit Douglas", note:"15s", thumb:"thumbs/douglas-kiss-kit.jpg", r:16/9, video:"https://vimeo.com/292939176"},
  {cat:"foto", type:"foto", artist:"photo", title:"Alicja Matusiak", thumb:"thumbs/foto-portret-kaptur.jpg", full:"photos/portret-kaptur.jpg", r:0.7495},
  {cat:"reklamy",   type:"video", artist:"Tic Tac", title:"Ciesz się muzyką", thumb:"thumbs/tictac.jpg", r:16/9, video:"https://vimeo.com/317053881"},
  {cat:"foto", type:"foto", artist:"photo", title:"Juice", thumb:"thumbs/foto-lilia.jpg", full:"photos/lilia.jpg", r:0.8},
  {cat:"foto", type:"foto", artist:"photo", title:"Japan", thumb:"thumbs/foto-japonia-auto.jpg", full:"photos/japonia-auto.jpg", r:1.2723},
  {cat:"foto", type:"foto", artist:"photo", title:"", thumb:"thumbs/foto-skora.jpg", full:"photos/skora.jpg", r:0.75},
  {cat:"reklamy",   type:"video", artist:"Coca-Cola", title:"Song promo", thumb:"thumbs/cocacola-promo.jpg", r:9/16, video:"https://filedn.eu/liFl4DsfQDlb6Ula1NCBo4y/coca_cola_song%20promo_9x16.mp4"},
  {cat:"foto", type:"foto", artist:"photo", title:"Baleeyn Eyewear", thumb:"thumbs/foto-baleeyn-eyewear.jpg", full:"photos/baleeyn-eyewear.jpg", r:0.6667},
  {cat:"reklamy",   type:"video", artist:"ING", title:"Trener finansowy", thumb:"thumbs/ing.jpg", r:2.39, video:"https://vimeo.com/236055157"},
  {cat:"foto", type:"foto", artist:"photo", title:"", thumb:"thumbs/foto-suche-kwiaty.jpg", full:"photos/suche-kwiaty.jpg", r:0.769},
  {cat:"foto", type:"foto", artist:"photo", title:"La casa violeta", thumb:"thumbs/foto-buenos-aires.jpg", full:"photos/buenos-aires.jpg", r:1.292},
  {cat:"reklamy",   type:"video", artist:"ING", title:"Trener finansowy", thumb:"thumbs/ing-siostra.jpg", r:2.39, wideIn:["reklamy"], video:"https://vimeo.com/216638705"},
  {cat:"foto", type:"foto", artist:"photo", title:"Makao i Misia", thumb:"thumbs/foto-ojciec-corka.jpg", full:"photos/ojciec-corka.jpg", r:0.7672},
  {cat:"reklamy",   type:"video", artist:"Papaya", title:"Good Looking Studio", thumb:"thumbs/papaya.jpg", r:1.8898, video:"https://filedn.eu/liFl4DsfQDlb6Ula1NCBo4y/PAPAYA_GLS_1920x1080_H264.mp4"},
  {cat:"foto", type:"foto", artist:"photo", title:"", thumb:"thumbs/foto-okno-swiatlo.jpg", full:"photos/okno-swiatlo.jpg", r:0.6696},
  {cat:"reklamy",   type:"video", artist:"Notus", title:"Wszyscy polecają Notus", thumb:"thumbs/notus.jpg", r:16/9, hideInWork:true, video:"https://vimeo.com/1066294436"},
  {cat:"foto", type:"foto", artist:"photo", title:"Zodrak", thumb:"thumbs/foto-okno.jpg", full:"photos/okno.jpg", r:1.3017},
  {cat:"foto", type:"foto", artist:"photo", title:"", thumb:"thumbs/foto-mju-1000003.jpg", full:"photos/foto-mju-1000003.jpg", r:1.4925, hideInWork:true},
  {cat:"foto", type:"foto", artist:"photo", title:"", thumb:"thumbs/foto-mju-1040031.jpg", full:"photos/foto-mju-1040031.jpg", r:1.4925, hideInWork:true},
  {cat:"foto", type:"foto", artist:"photo", title:"", thumb:"thumbs/foto-mju-1040006.jpg", full:"photos/foto-mju-1040006.jpg", r:0.6695, hideInWork:true},
  {cat:"foto", type:"foto", artist:"photo", title:"Resturchemistry", thumb:"thumbs/foto-858.jpg", full:"photos/foto-858.jpg", r:1.4925, hideInWork:true},
  {cat:"foto", type:"foto", artist:"photo", title:"Alicja", thumb:"thumbs/foto-p645-200001.jpg", full:"photos/foto-p645-200001.jpg", r:0.7672, hideInWork:true},
  {cat:"foto", type:"foto", artist:"photo", title:"Pocket pieces", thumb:"thumbs/foto-pocket-04.jpg", full:"photos/foto-pocket-04.jpg", r:0.75, hideInWork:true},
  {cat:"foto", type:"foto", artist:"photo", title:"Zodrak", thumb:"thumbs/foto-zodrak-02.jpg", full:"photos/zodrak-02.jpg", r:0.7994, hideInWork:true},
  {cat:"foto", type:"foto", artist:"photo", title:"Maja Głogowska", thumb:"thumbs/foto-b1064004.jpg", full:"photos/foto-b1064004.jpg", r:0.7495, hideInWork:true},
  {cat:"foto", type:"foto", artist:"photo", title:"Paula i Karol", thumb:"thumbs/foto-pik1.jpg", full:"photos/foto-pik1.jpg", r:0.7439, hideInWork:true},
  {cat:"foto", type:"foto", artist:"photo", title:"Jono McCleery\nT-Mobile Music", thumb:"thumbs/foto-pentax173.jpg", full:"photos/foto-pentax173.jpg", r:0.7944, hideInWork:true},
  {cat:"kampanie",  type:"video", artist:"HFPC", title:"Dołóż swoje 1,5%", thumb:"thumbs/hfpc.jpg", r:9/16, video:"https://vimeo.com/1234374660"},
  {cat:"art", type:"foto", project:"zodrak", artist:"Zodrak", title:"", thumb:"thumbs/zodrak-01.jpg", full:"photos/zodrak-01.jpg", r:0.7822},
  {cat:"art", type:"foto", project:"zodrak", artist:"Zodrak", title:"", thumb:"thumbs/zodrak-02.jpg", full:"photos/zodrak-02.jpg", r:0.7994},
  {cat:"art", type:"foto", project:"zodrak", artist:"Zodrak", title:"", thumb:"thumbs/zodrak-03.jpg", full:"photos/zodrak-03.jpg", r:1.2683},
  {cat:"art", type:"foto", project:"zodrak", artist:"Zodrak", title:"", thumb:"thumbs/zodrak-04.jpg", full:"photos/zodrak-04.jpg", r:1.2089},
  {cat:"art", type:"foto", project:"zodrak", artist:"Zodrak", title:"", thumb:"thumbs/zodrak-05.jpg", full:"photos/zodrak-05.jpg", r:0.7794},
  {cat:"art", type:"foto", project:"zodrak", artist:"Zodrak", title:"", thumb:"thumbs/zodrak-06.jpg", full:"photos/zodrak-06.jpg", r:1.3017},
  {cat:"art", type:"foto", project:"zodrak", artist:"Zodrak", title:"", thumb:"thumbs/zodrak-07.jpg", full:"photos/zodrak-07.jpg", r:0.7923},
  {cat:"art", type:"foto", project:"zodrak", artist:"Zodrak", title:"", thumb:"thumbs/zodrak-08.jpg", full:"photos/zodrak-08.jpg", r:0.769},
  {cat:"art", type:"foto", project:"zodrak", artist:"Zodrak", title:"", thumb:"thumbs/zodrak-09.jpg", full:"photos/zodrak-09.jpg", r:0.8379},
  {cat:"art", type:"foto", project:"zodrak", artist:"Zodrak", title:"", thumb:"thumbs/zodrak-10.jpg", full:"photos/zodrak-10.jpg", r:1.2504},
  {cat:"art", type:"foto", project:"zodrak", artist:"Zodrak", title:"", thumb:"thumbs/zodrak-11.jpg", full:"photos/zodrak-11.jpg", r:0.7977},
  {cat:"art", type:"foto", project:"zodrak", artist:"Zodrak", title:"", thumb:"thumbs/zodrak-12.jpg", full:"photos/zodrak-12.jpg", r:1.2611},
  {cat:"art", type:"foto", project:"zodrak", artist:"Zodrak", title:"", thumb:"thumbs/zodrak-13.jpg", full:"photos/zodrak-13.jpg", r:0.7697},
  {cat:"art", type:"foto", project:"zodrak", artist:"Zodrak", title:"", thumb:"thumbs/zodrak-14.jpg", full:"photos/zodrak-14.jpg", r:0.8026},
  {cat:"art", type:"foto", project:"zodrak", artist:"Zodrak", title:"", thumb:"thumbs/zodrak-15.jpg", full:"photos/zodrak-15.jpg", r:1.2769},
  {cat:"art", type:"foto", project:"zodrak", artist:"Zodrak", title:"", thumb:"thumbs/zodrak-16.jpg", full:"photos/zodrak-16.jpg", r:1.221},
  {cat:"art", type:"foto", project:"zodrak", artist:"Zodrak", title:"", thumb:"thumbs/zodrak-17.jpg", full:"photos/zodrak-17.jpg", r:1.2146},
  {cat:"art", type:"foto", project:"zodrak", artist:"Zodrak", title:"", thumb:"thumbs/zodrak-18.jpg", full:"photos/zodrak-18.jpg", r:1.2265},
  {cat:"art", type:"foto", project:"zodrak", artist:"Zodrak", title:"", thumb:"thumbs/zodrak-19.jpg", full:"photos/zodrak-19.jpg", r:1.2392}
];
/* PROJEKTY ART: osobne podstrony z galeriami.
   id: krótka nazwa do adresu (#art-zodrak), cover: okładka, r: proporcje okładki,
   text: opis pod tytułem (opcjonalnie). Zdjęcia/filmy projektu to pozycje z listy wyżej
   z polem project:"<id>" (cat:"art" = tylko w projekcie, inne cat = też w work). */
window.ART = [
  {id:"zodrak", title:"Zodrak", year:"", text:"", cover:"thumbs/zodrak-05.jpg", r:0.7794}
];
/* UKŁAD SEKCJI: osobna kolejność i duże kafelki dla każdej zakładki.
   Klucze: work, teledyski, reklamy, kampanie, foto, art-<id>.
   order: lista miniaturek w kolejności, wide: lista miniaturek na całą szerokość.
   Generuje się sam przyciskiem "Copy layout" w trybie edycji. */
window.LAYOUT = {"reklamy": {"order": ["thumbs/sinsay.jpg", "thumbs/notus-pion.jpg", "thumbs/yope-aqua-sq.jpg", "thumbs/notus.jpg", "thumbs/sinsay-seria.jpg", "thumbs/tictac-smak.jpg", "thumbs/yope-aqua.jpg", "thumbs/dayup.jpg", "thumbs/biedronka.jpg", "thumbs/douglas-kiss-kit.jpg", "thumbs/tictac.jpg", "thumbs/cocacola-promo.jpg", "thumbs/ing.jpg", "thumbs/ing-siostra.jpg", "thumbs/papaya.jpg", "thumbs/reserved.jpg", "thumbs/cocacola.jpg", "thumbs/biedronka-kids.jpg"]}};
