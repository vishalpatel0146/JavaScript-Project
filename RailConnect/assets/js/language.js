const translations = {
  en: {
    navHome:"Home", navExplore:"Explore", navLive:"Live status", navFood:"Food",
    heroEyebrow:"A BETTER WAY TO TRAVEL", heroTitle:'Every journey<br>starts <span>smarter.</span>',
    heroDescription:"Find trains, follow your journey and make every stop count — all from one simple place.",
    heroTrust:"Made for easier railway journeys", searchKicker:"PLAN YOUR JOURNEY", searchTitle:"Where are you headed?",
    fromLabel:"FROM", toLabel:"TO", dateLabel:"JOURNEY DATE", fromPlaceholder:"e.g. Surat", toPlaceholder:"e.g. Mumbai Central",
    searchButton:"Search trains", searchNote:"Demo search for now. Live railway data will be connected in a later phase.",
    heroBottom:"YOUR TRAVEL COMPANION"
  },
  hi: {
    navHome:"होम", navExplore:"देखें", navLive:"लाइव स्थिति", navFood:"खाना",
    heroEyebrow:"यात्रा करने का बेहतर तरीका", heroTitle:'हर सफ़र<br><span>हो और आसान।</span>',
    heroDescription:"ट्रेन खोजें, अपनी यात्रा की जानकारी देखें और हर पड़ाव को आसान बनाएं।",
    heroTrust:"आसान रेल यात्रा के लिए", searchKicker:"अपनी यात्रा की योजना बनाएं", searchTitle:"आप कहाँ जाना चाहते हैं?",
    fromLabel:"कहाँ से", toLabel:"कहाँ तक", dateLabel:"यात्रा की तारीख", fromPlaceholder:"जैसे सूरत", toPlaceholder:"जैसे मुंबई सेंट्रल",
    searchButton:"ट्रेन खोजें", searchNote:"अभी डेमो सर्च है। लाइव रेलवे डेटा अगले चरण में जोड़ा जाएगा।",
    heroBottom:"आपका यात्रा साथी"
  },
  gu: {
    navHome:"હોમ", navExplore:"શોધો", navLive:"લાઇવ સ્થિતિ", navFood:"ખોરાક",
    heroEyebrow:"મુસાફરી કરવાની વધુ સારી રીત", heroTitle:'દરેક મુસાફરી<br><span>હવે વધુ સરળ.</span>',
    heroDescription:"ટ્રેન શોધો, તમારી મુસાફરીની માહિતી મેળવો અને દરેક સ્ટેશનને સરળ બનાવો.",
    heroTrust:"સરળ રેલ મુસાફરી માટે", searchKicker:"તમારી મુસાફરીની યોજના બનાવો", searchTitle:"તમારે ક્યાં જવું છે?",
    fromLabel:"ક્યાંથી", toLabel:"ક્યાં સુધી", dateLabel:"મુસાફરીની તારીખ", fromPlaceholder:"જેમ કે સુરત", toPlaceholder:"જેમ કે મુંબઈ સેન્ટ્રલ",
    searchButton:"ટ્રેન શોધો", searchNote:"હાલમાં ડેમો સર્ચ છે. લાઇવ રેલવે ડેટા પછીના તબક્કામાં ઉમેરાશે.",
    heroBottom:"તમારો મુસાફરી સાથી"
  }
};
function setLanguage(language) {
  const selected = translations[language] ? language : "en";
  document.documentElement.lang = selected;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[selected][key]) element.innerHTML = translations[selected][key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    if (translations[selected][key]) element.placeholder = translations[selected][key];
  });
  RailStorage.set("railconnect-language", selected);
}
