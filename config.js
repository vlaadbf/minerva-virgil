// ============================================================
//  DETALIILE INVITAȚIEI. Modifică doar acest fișier.
// ============================================================
window.INVITATIE = {
  mireasa: "Minerva",
  mire: "Virgil",

  // Data și ora evenimentului principal (format: AAAA-LL-ZZTHH:MM)
  data: "2027-05-22T17:30",

  // Orașul (apare sub dată, pe prima pagină)
  oras: "Întorsura Buzăului",

  // Secțiunea de introducere: titlul și paragrafele
  titluIntro: "Un moment mult așteptat",
  mesaj: [
    "Cu multă bucurie în suflet, ne pregătim pentru una dintre cele mai frumoase zile din viața noastră, o zi pe care ne dorim să o trăim alături de oamenii dragi.",
    "Am adunat aici toate detaliile acestei zile speciale, pentru ca voi să ne puteți fi alături în cele mai frumoase momente.",
    "Vă mulțumim că faceți parte din povestea noastră și abia așteptăm să sărbătorim împreună, să ne bucurăm și să creăm amintiri de neuitat!",
  ],

  // „Povestea noastră”: fiecare element e un paragraf
  poveste: [
    "Povestea noastră a început într-o seară de noiembrie, în 2018, când întâmplarea a făcut ca două drumuri aparent fără nicio legătură să se întâlnească. Două orașe diferite, două lumi diferite, fără prieteni comuni și fără vreun motiv care să ne fi adus împreună. Și totuși, dintre atâtea posibilități, viața a ales să ne întâlnim.",
    "Ceea ce a început cu zâmbete, conversații nesfârșite și plimbări lungi s-a transformat, firesc, într-o iubire construită pe prietenie, încredere și nenumărate aventuri.",
    "De-a lungul anilor, am crescut împreună, am descoperit locuri noi, am împărtășit visuri și ne-am fost alături în fiecare etapă a vieții. De la călătorii prin locuri fermecătoare până la diminețile liniștite petrecute în doi, am descoperit că „acasă” nu este un loc, ci omul pe care îl ai alături.",
    "Astăzi, întâlnirea aceea întâmplătoare ne aduce în fața unuia dintre cele mai frumoase momente ale vieții noastre. Cu sufletele pline de bucurie și înconjurați de oamenii dragi, suntem pregătiți să scriem următorul capitol al poveștii noastre.",
  ],

  // Fotografii (se afișează alb-negru). Pune pozele voastre în folderul
  // images/ și scrie aici căile, de ex. "images/poza1.jpg".
  // galerie = cele 3 poze de sub nume; povesteFoto = poza de lângă poveste;
  // fotoFinal = poza mare de deasupra confirmării (lasă "" ca să nu apară).
  galerie: [
    "images/foto1.jpg",
    "images/foto2.jpg",
    "images/foto3.jpg",
  ],
  povesteFoto: "images/foto4.jpg",
  fotoFinal: "images/foto5.jpg",

  // Nașii și părinții: fiecare familie pe rândul ei (lasă [] dacă nu vrei să apară)
  nasi: ["Diana & Adrian Todor"],
  parinti: ["Adriana & Ștefan Cioiu", "Carmen & Nicu Neagoe"],

  // Momentele zilei
  evenimente: [
    {
      titlu: "Cununia religioasă",
      ora: "17:30",
      loc: "Catedrala Ortodoxă „Sfânta Treime”",
      adresa: "Întorsura Buzăului, jud. Covasna",
      harta: "https://www.google.com/maps/search/?api=1&query=Catedrala+Ortodoxa+Sfanta+Treime+Intorsura+Buzaului",
    },
    {
      titlu: "Petrecerea",
      ora: "19:00",
      loc: "Salon Noblesse",
      adresa: "Barcani, jud. Covasna",
      harta: "https://www.google.com/maps/search/?api=1&query=Salon+Noblesse+Barcani",
    },
  ],

  // Până când se pot trimite confirmările (apare în text)
  rsvpPanaLa: "1 mai 2027",

  // Linkul Google Apps Script (vezi README, pasul 2).
  // Cât timp e gol, formularul funcționează în mod demo și nu salvează nimic.
  // Muzica de fundal: pune fișierul în folderul audio/ și scrie aici calea.
  // Lasă "" ca să nu existe muzică (butonul nu mai apare).
  muzica: "audio/melodie.mp3",
  volumMuzica: 0.5, // între 0 și 1
  muzicaStart: 0, // secunda de la care pornește (melodia e deja tăiată de la secunda 18)

  rsvpUrl: "https://script.google.com/macros/s/AKfycbz3P_a4MyIEpPThQ5OrQsl0dOzf4i7ECc3FotWgQnGSU1MvfHeWLVA1Ea2UYagnqd4Z5w/exec",
};
