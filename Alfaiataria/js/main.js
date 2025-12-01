// Animações AOS
AOS.init({
  duration: 1200,
  easing: 'ease-out-cubic',
  once: true
});

// Header scroll
window.addEventListener('scroll', () => {
  document.getElementById('header').classList.toggle('scrolled', window.scrollY > 80);
});

// Menu mobile
document.querySelector('.menu-toggle').addEventListener('click', () => {
  document.querySelector('.nav').classList.toggle('active');
  document.querySelector('.menu-toggle').classList.toggle('active');
});

// Traduções
const translations = {
  pt: { /* mesmo conteúdo do exemplo anterior */ 
    subtitle: "Alta Alfaiataria Turca desde 1987",
    heranca: "Herança Turca, Elegância Global",
    "about-text": "Desde Istambul, MUSAB cria peças sob medida com os mais finos fios do mundo. Cada costura carrega a alma de mestres alfaiates que dominam o ofício há gerações.",
    colecao: "Coleção", sobre: "Sobre", contato: "Contato",
    "terno-marinho": "TERNO MARINHO", "feito-mao": "Feito à mão • Lã Super 150’s",
    "camisa-branca": "CAMISA BRANCA", "algodao-egipcio": "Algodão Egípcio • 200/2",
    smoking: "SMOKING", "noite-perfeita": "Para a noite perfeita"
  },
  en: {
    subtitle: "Turkish Bespoke Tailoring since 1987",
    heranca: "Turkish Heritage, Global Elegance",
    "about-text": "From Istanbul, MUSAB crafts bespoke garments using the finest threads in the world. Every stitch carries the soul of master tailors who have perfected the craft for generations.",
    colecao: "Collection", sobre: "About", contato: "Contact",
    "terno-marinho": "NAVY SUIT", "feito-mao": "Handmade • Super 150’s Wool",
    "camisa-branca": "WHITE SHIRT", "algodao-egipcio": "Egyptian Cotton • 200/2",
    smoking: "TUXEDO", "noite-perfeita": "For the perfect night"
  },
  tr: {
    subtitle: "1987'den beri Türk Yüksek Terzi",
    heranca: "Türk Mirası, Küresel Zarafet",
    "about-text": "İstanbul’dan MUSAB, dünyanın en ince iplikleriyle özel dikim kıyafetler üretir. Her dikiş, nesillerdir ustalığı zirvede yaşayan terzi ustalarının ruhunu taşır.",
    colecao: "Koleksiyon", sobre: "Hakkımızda", contato: "İletişim",
    "terno-marinho": "LACİVERT TAKIM", "feito-mao": "El Yapımı • Super 150’s Yün",
    "camisa-branca": "BEYAZ GÖMLEK", "algodao-egipcio": "Mısır Pamuğu • 200/2",
    smoking: "SMOKİN", "noite-perfeita": "Mükemmel gece için"
  }
};

document.querySelectorAll('.lang-switch span').forEach(btn => {
  btn.addEventListener('click', () => {
    const lang = btn.dataset.lang;
    
    document.querySelectorAll('.lang-switch span').forEach(s => s.classList.remove('active'));
    btn.classList.add('active');

    document.querySelectorAll('[data-tr]').forEach(el => {
      const key = el.dataset.tr;
      if (translations[lang][key]) el.textContent = translations[lang][key];
    });

    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang;
  });
});