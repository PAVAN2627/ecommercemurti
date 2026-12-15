import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type Lang = 'mr' | 'en' | 'hi';

const LANG_KEY = 'murtikala_lang';

export const languageNames: Record<Lang, string> = {
  mr: 'मराठी',
  en: 'English',
  hi: 'हिंदी',
};

type Dict = Record<string, string>;

const mr: Dict = {
  'nav.home': 'मुख्यपृष्ठ',
  'nav.products': 'सर्व उत्पादने',
  'nav.about': 'आमच्याबद्दल',
  'nav.contact': 'संपर्क',
  'nav.whatsapp': 'WhatsApp वर संपर्क करा',
  'nav.location': 'पाली, सातारा',

  'footer.tagline':
    'पारंपरिक पितळी मूर्ती व धार्मिक वस्तूंचा विश्वसार्ह केंद्र. आपल्या देवघरासाठी दर्जेदार व सुंदर मूर्ती.',
  'footer.quickLinks': 'जलद दुवे',
  'footer.categories': 'उत्पादन श्रेणी',
  'footer.contact': 'संपर्क',
  'footer.rights': 'सर्व हक्क राखीव.',
  'footer.management': 'व्यवस्थापन',

  'card.off': 'सूट',
  'card.new': 'नवीन',
  'card.outOfStock': 'उपलब्ध नाही',
  'card.view': 'पहा',
  'card.order': 'ऑर्डर करा',

  'home.badge': 'पाली, सातारा | पारंपरिक पितळी मूर्ती',
  'home.title': 'श्रद्धा, परंपरा आणि कलेचा सुंदर संगम',
  'home.subtitle': 'आपल्या देवघरासाठी आकर्षक आणि दर्जेदार पितळी मूर्ती.',
  'home.ctaProducts': 'सर्व उत्पादने पहा',
  'home.categoriesTitle': 'उत्पादन श्रेणी',
  'home.categoriesSubtitle': 'आपल्या आवडत्या देवांच्या मूर्ती श्रेणीनुसार पहा',
  'home.featuredTitle': 'खास उत्पादने',
  'home.featuredSubtitle': 'आमच्या ग्राहकांमध्ये लोकप्रिय अशा मूर्ती',
  'home.viewAll': 'सर्व पहा',
  'home.newTitle': 'नवीन आगमन',
  'home.newSubtitle': 'अलीकडेच घडवलेल्या नव्या मूर्ती',
  'home.whyTitle': 'आमची वैशिष्ट्ये',
  'home.whySubtitle': 'आम्ही ग्राहकांच्या श्रद्धेला योग्य ती महत्त्व देत असतो',
  'home.f1t': 'दर्जेदार पितळी मूर्ती',
  'home.f1d': 'शुद्ध व दर्जेदार पितळ वापरून घडवलेल्या मूर्ती.',
  'home.f2t': 'पारंपरिक कलाकुसर',
  'home.f2d': 'पिढ्यान्पिढ्यांच्या कारागिरांची पारंपरिक नक्षीकाम.',
  'home.f3t': 'विश्वासार्ह सेवा',
  'home.f3d': 'महाराष्ट्रभर ग्राहकांचा विश्वास व चांगली सेवा.',
  'home.f4t': 'थेट WhatsApp संपर्क',
  'home.f4d': 'ऑर्डरसाठी व माहितीसाठी थेट WhatsApp वर संपर्क.',
  'home.aboutTitle': 'आमच्याबद्दल',
  'home.b1': 'पिढ्यान्पिढ्यांचा पारंपरिक व्यवसाय',
  'home.b2': 'दर्जेदार पितळ व कुशल कारागिर',
  'home.b3': 'महाराष्ट्रभर विश्वासार्ह सेवा',
  'home.aboutMore': 'अधिक वाचा',
  'home.ctaTitle': 'आपल्या आवडत्या मूर्तीसाठी आजच संपर्क करा',
  'home.ctaSubtitle': 'WhatsApp वर संपर्क करा — आम्ही लगेच उत्तर देऊ.',

  'products.title': 'सर्व उत्पादने',
  'products.subtitle': 'आपल्या देवघरासाठी आकर्षक व दर्जेदार पितळी मूर्ती येथे पहा',
  'products.search': 'उत्पादन शोधा...',
  'products.allCategories': 'सर्व श्रेणी',
  'products.sortNew': 'क्रमवारी: नवीन प्रथम',
  'products.sortAsc': 'किंमत: कमी ते जास्त',
  'products.sortDesc': 'किंमत: जास्त ते कमी',
  'products.onlyAvailable': 'फक्त उपलब्ध उत्पादने दाखवा',
  'products.found': 'सापडलेली उत्पादने',
  'products.noneTitle': 'कोणतीही उत्पादने सापडली नाहीत',
  'products.noneText': 'दुसरी शोध शब्द किंवा श्रेणी वापरून पहा.',
  'products.newArrivals': 'नवीन आगमन',
  'products.featured': 'खास उत्पादने',

  'product.back': 'मागे',
  'product.notFoundTitle': 'उत्पादन सापडले नाही',
  'product.notFoundText': 'माफ करा, हे उत्पादन उपलब्ध नाही किंवा काढले गेले आहे.',
  'product.allProducts': 'सर्व उत्पादने पहा',
  'product.id': 'उत्पादन ID',
  'product.available': 'उपलब्ध आहे',
  'product.unavailable': 'सध्या उपलब्ध नाही',
  'product.orderWhatsapp': 'WhatsApp वर ऑर्डर करा',
  'product.moreInfo': 'अधिक माहितीसाठी संपर्क करा',
  'product.whatsappNote':
    'ऑर्डरसाठी WhatsApp वर क्लिक करा — आपोआप माहितीसह संदेश तयार होईल.',
  'product.material': 'साहित्य',
  'product.dim': 'उंची × रुंदी',
  'product.weight': 'वजन',
  'product.related': 'समान उत्पादने',
  'product.imageView': 'मोठ्या आकारात पहा',
  'product.image': 'प्रतिमा',

  'delivery.badge': 'ऑनलाईन डिलिव्हरी · ३ ते ७ दिवसांत घरपोच',
  'delivery.paymentRule': 'आधी ऑनलाईन पेमेंट, नंतरच डिलिव्हरी (No COD)',
  'delivery.title': 'ऑनलाईन डिलिव्हरी व पेमेंट माहिती',
  'delivery.prepaid':
    'आधी ऑनलाईन पेमेंट करणे आवश्यक आहे, त्यानंतरच डिलिव्हरी केली जाईल (कॅश ऑन डिलिव्हरी / COD उपलब्ध नाही).',
  'delivery.timeline':
    'ऑर्डर दिल्यानंतर ३ ते ७ दिवसांत सुरक्षित डिलिव्हरी केली जाते.',

  'about.title': 'आमच्याबद्दल',
  'about.subtitle': 'श्रद्धा, परंपरा आणि कलेचा सुंदर संगम',
  'about.para2':
    'पाली, सातारा हे महाराष्ट्रातील धार्मिक वारसा जपणारे ठिकाण आहे. येथून आमची मूर्ती महाराष्ट्रभर ग्राहकांपर्यंत पोहोचतात. प्रत्येक मूर्ती पितळेच्या शुद्ध धातूपासून घडवली जाते व पारंपरिक नक्षीकामाने सुशोभित केली जाते.',
  'about.f1t': 'दर्जेदार पितळ',
  'about.f1d':
    'प्रत्येक मूर्ती शुद्ध व तपासलेल्या पितळीपासून घडवली जाते. चकाकी व टिकाऊपणा आमची ओळख आहे.',
  'about.f2t': 'कुशल कारागिर',
  'about.f2d':
    'पिढ्यान्पिढ्या चालत आलेल्या कलाकुसराचा वारसा आमच्या कारागिरांकडे आहे.',
  'about.f3t': 'विश्वासार्ह सेवा',
  'about.f3d':
    'महाराष्ट्रभर हजारो ग्राहकांचा विश्वास. WhatsApp वर थेट संपर्क — सोपी व पारदर्शक सेवा.',
  'about.ctaTitle': 'आमच्या मूर्तींबद्दल अधिक जाणून घ्या',
  'about.ctaSubtitle': 'WhatsApp वर संपर्क करा किंवा थेट आमच्या कार्यालयात भेट द्या.',

  'contact.title': 'संपर्क',
  'contact.subtitle': 'आपले सुचना किंवा प्रश्न असल्यास आमच्याशी संपर्क करा',
  'contact.whatsapp': 'WhatsApp',
  'contact.whatsappSub': 'ऑर्डरसाठी व माहितीसाठी',
  'contact.openWhatsapp': 'WhatsApp उघडा',
  'contact.phone': 'दूरध्वनी',
  'contact.phoneSub': 'कॉल करण्यासाठी',
  'contact.address': 'पत्ता',
  'contact.map': 'नकाशावर पहा',
  'contact.hours': 'व्यवसाय वेळ',
  'contact.mapTitle': 'आमचे स्थान - Google Maps',
  'contact.ctaTitle': 'आपल्या आवडत्या मूर्तीसाठी आजच संपर्क करा',
  'contact.ctaSubtitle': 'आम्ही आपल्या सेवेत सदैव उत्सुक आहोत.',
};

const en: Dict = {
  'nav.home': 'Home',
  'nav.products': 'All Products',
  'nav.about': 'About Us',
  'nav.contact': 'Contact',
  'nav.whatsapp': 'Contact on WhatsApp',
  'nav.location': 'Pali, Satara',

  'footer.tagline':
    'A trusted destination for traditional brass idols and religious articles. Premium, beautifully crafted idols for your home temple.',
  'footer.quickLinks': 'Quick Links',
  'footer.categories': 'Product Categories',
  'footer.contact': 'Contact',
  'footer.rights': 'All rights reserved.',
  'footer.management': 'Management',

  'card.off': 'OFF',
  'card.new': 'New',
  'card.outOfStock': 'Out of stock',
  'card.view': 'View',
  'card.order': 'Order',

  'home.badge': 'Pali, Satara | Traditional Brass Idols',
  'home.title': 'A Beautiful Blend of Faith, Tradition and Art',
  'home.subtitle': 'Attractive and premium brass idols for your home temple.',
  'home.ctaProducts': 'View All Products',
  'home.categoriesTitle': 'Product Categories',
  'home.categoriesSubtitle': 'Browse idols of your favourite deities by category',
  'home.featuredTitle': 'Featured Products',
  'home.featuredSubtitle': 'Popular picks among our customers',
  'home.viewAll': 'View All',
  'home.newTitle': 'New Arrivals',
  'home.newSubtitle': 'Idols crafted recently',
  'home.whyTitle': 'Why Choose Us',
  'home.whySubtitle':
    "We treat every customer's faith with the care it deserves",
  'home.f1t': 'Premium Brass Idols',
  'home.f1d': 'Crafted using pure, high-quality brass.',
  'home.f2t': 'Traditional Craftsmanship',
  'home.f2d': 'Traditional artisanship passed down through generations.',
  'home.f3t': 'Trusted Service',
  'home.f3d': 'Trusted by customers across Maharashtra.',
  'home.f4t': 'Direct WhatsApp Contact',
  'home.f4d': 'Order and enquire directly on WhatsApp.',
  'home.aboutTitle': 'About Us',
  'home.b1': 'A traditional business carried through generations',
  'home.b2': 'Quality brass and skilled artisans',
  'home.b3': 'Trusted service across Maharashtra',
  'home.aboutMore': 'Read More',
  'home.ctaTitle': 'Contact us today for your favourite idol',
  'home.ctaSubtitle': 'Reach us on WhatsApp — we respond promptly.',

  'products.title': 'All Products',
  'products.subtitle':
    'Browse attractive and premium brass idols for your home temple',
  'products.search': 'Search products...',
  'products.allCategories': 'All categories',
  'products.sortNew': 'Sort: Newest first',
  'products.sortAsc': 'Price: Low to High',
  'products.sortDesc': 'Price: High to Low',
  'products.onlyAvailable': 'Show only available products',
  'products.found': 'products found',
  'products.noneTitle': 'No products found',
  'products.noneText': 'Try a different search term or category.',
  'products.newArrivals': 'New Arrivals',
  'products.featured': 'Featured Products',

  'product.back': 'Back',
  'product.notFoundTitle': 'Product not found',
  'product.notFoundText':
    'Sorry, this product is unavailable or has been removed.',
  'product.allProducts': 'View all products',
  'product.id': 'Product ID',
  'product.available': 'In stock',
  'product.unavailable': 'Currently unavailable',
  'product.orderWhatsapp': 'Order on WhatsApp',
  'product.moreInfo': 'Contact for more information',
  'product.whatsappNote':
    'Click to order on WhatsApp — a message with the details is prepared automatically.',
  'product.material': 'Material',
  'product.dim': 'Height × Width',
  'product.weight': 'Weight',
  'product.related': 'Similar Products',
  'product.imageView': 'View larger',
  'product.image': 'Image',

  'delivery.badge': 'Online Delivery · 3–7 Days After Order',
  'delivery.paymentRule': 'Online Payment First, Then Delivery (No COD)',
  'delivery.title': 'Online Delivery & Payment Policy',
  'delivery.prepaid':
    'Online payment must be completed first before delivery. Cash on Delivery (No COD) is not available.',
  'delivery.timeline':
    'Delivery takes within 3 to 7 days after your order is placed.',

  'about.title': 'About Us',
  'about.subtitle': 'A beautiful blend of faith, tradition and art',
  'about.para2':
    "Pali in Satara is a place that preserves Maharashtra's religious heritage. From here our idols reach customers across the state. Every idol is crafted from pure brass and adorned with traditional carving work.",
  'about.f1t': 'Quality Brass',
  'about.f1d':
    'Every idol is crafted from pure, tested brass. Radiance and durability are our hallmark.',
  'about.f2t': 'Skilled Artisans',
  'about.f2d':
    'Our artisans carry the legacy of craftsmanship handed down through generations.',
  'about.f3t': 'Trusted Service',
  'about.f3d':
    'Thousands of customers across Maharashtra trust us. Direct WhatsApp contact — simple and transparent.',
  'about.ctaTitle': 'Learn more about our idols',
  'about.ctaSubtitle':
    'Contact us on WhatsApp or visit our workshop directly.',

  'contact.title': 'Contact',
  'contact.subtitle': 'Get in touch with us for any questions or enquiries',
  'contact.whatsapp': 'WhatsApp',
  'contact.whatsappSub': 'For orders & information',
  'contact.openWhatsapp': 'Open WhatsApp',
  'contact.phone': 'Phone',
  'contact.phoneSub': 'To call us',
  'contact.address': 'Address',
  'contact.map': 'See on map',
  'contact.hours': 'Business Hours',
  'contact.mapTitle': 'Our location - Google Maps',
  'contact.ctaTitle': 'Contact us today for your favourite idol',
  'contact.ctaSubtitle': 'We are always happy to serve you.',
};

const hi: Dict = {
  'nav.home': 'मुख्यपृष्ठ',
  'nav.products': 'सभी उत्पाद',
  'nav.about': 'हमारे बारे में',
  'nav.contact': 'संपर्क',
  'nav.whatsapp': 'WhatsApp पर संपर्क करें',
  'nav.location': 'पाली, सतारा',

  'footer.tagline':
    'पारंपरिक पीतल मूर्तियों और धार्मिक वस्तुओं का विश्वसनीय केंद्र। आपके देवघर के लिए बेहतरीन और सुंदर मूर्तियाँ।',
  'footer.quickLinks': 'त्वरित लिंक',
  'footer.categories': 'उत्पाद श्रेणियाँ',
  'footer.contact': 'संपर्क',
  'footer.rights': 'सर्वाधिकार सुरक्षित.',
  'footer.management': 'प्रबंधन',

  'card.off': 'छूट',
  'card.new': 'नया',
  'card.outOfStock': 'उपलब्ध नहीं',
  'card.view': 'देखें',
  'card.order': 'ऑर्डर करें',

  'home.badge': 'पाली, सतारा | पारंपरिक पीतल मूर्तियाँ',
  'home.title': 'श्रद्धा, परंपरा और कला का सुंदर संगम',
  'home.subtitle': 'आपके देवघर के लिए आकर्षक और बेहतरीन पीतल मूर्तियाँ।',
  'home.ctaProducts': 'सभी उत्पाद देखें',
  'home.categoriesTitle': 'उत्पाद श्रेणियाँ',
  'home.categoriesSubtitle': 'अपने प्रिय देवताओं की मूर्तियाँ श्रेणी के अनुसार देखें',
  'home.featuredTitle': 'खास उत्पाद',
  'home.featuredSubtitle': 'हमारे ग्राहकों में लोकप्रिय मूर्तियाँ',
  'home.viewAll': 'सभी देखें',
  'home.newTitle': 'नए आगमन',
  'home.newSubtitle': 'हाल ही में तैयार की गई नई मूर्तियाँ',
  'home.whyTitle': 'हमारी विशेषताएँ',
  'home.whySubtitle': 'हम ग्राहकों की श्रद्धा को उचित महत्व देते हैं',
  'home.f1t': 'बेहतरीन पीतल मूर्तियाँ',
  'home.f1d': 'शुद्ध और गुणवत्तापूर्ण पीतल से तैयार मूर्तियाँ।',
  'home.f2t': 'पारंपरिक कारीगरी',
  'home.f2d': 'पीढ़ियों से चली आ रही पारंपरिक नक्काशी।',
  'home.f3t': 'विश्वसनीय सेवा',
  'home.f3d': 'महाराष्ट्र भर में ग्राहकों का भरोसा।',
  'home.f4t': 'सीधा WhatsApp संपर्क',
  'home.f4d': 'ऑर्डर और जानकारी के लिए सीधे WhatsApp पर संपर्क करें।',
  'home.aboutTitle': 'हमारे बारे में',
  'home.b1': 'पीढ़ियों से चला आ रहा पारंपरिक व्यवसाय',
  'home.b2': 'गुणवत्तापूर्ण पीतल और कुशल कारीगर',
  'home.b3': 'महाराष्ट्र भर में विश्वसनीय सेवा',
  'home.aboutMore': 'और पढ़ें',
  'home.ctaTitle': 'अपनी पसंदीदा मूर्ति के लिए आज ही संपर्क करें',
  'home.ctaSubtitle': 'WhatsApp पर संपर्क करें — हम तुरंत उत्तर देंगे।',

  'products.title': 'सभी उत्पाद',
  'products.subtitle':
    'अपने देवघर के लिए आकर्षक और बेहतरीन पीतल मूर्तियाँ यहाँ देखें',
  'products.search': 'उत्पाद खोजें...',
  'products.allCategories': 'सभी श्रेणियाँ',
  'products.sortNew': 'क्रम: नए पहले',
  'products.sortAsc': 'कीमत: कम से ज़्यादा',
  'products.sortDesc': 'कीमत: ज़्यादा से कम',
  'products.onlyAvailable': 'केवल उपलब्ध उत्पाद दिखाएँ',
  'products.found': 'उत्पाद मिले',
  'products.noneTitle': 'कोई उत्पाद नहीं मिला',
  'products.noneText': 'कोई दूसरी खोज शब्द या श्रेणी आज़माएँ।',
  'products.newArrivals': 'नए आगमन',
  'products.featured': 'खास उत्पाद',

  'product.back': 'वापस',
  'product.notFoundTitle': 'उत्पाद नहीं मिला',
  'product.notFoundText':
    'क्षमा करें, यह उत्पाद उपलब्ध नहीं है या हटा दिया गया है।',
  'product.allProducts': 'सभी उत्पाद देखें',
  'product.id': 'उत्पाद ID',
  'product.available': 'उपलब्ध है',
  'product.unavailable': 'फिलहाल उपलब्ध नहीं',
  'product.orderWhatsapp': 'WhatsApp पर ऑर्डर करें',
  'product.moreInfo': 'अधिक जानकारी के लिए संपर्क करें',
  'product.whatsappNote':
    'WhatsApp पर ऑर्डर करने के लिए क्लिक करें — विवरण सहित संदेश अपने आप तैयार हो जाएगा।',
  'product.material': 'सामग्री',
  'product.dim': 'ऊँचाई × चौड़ाई',
  'product.weight': 'वजन',
  'product.related': 'समान उत्पाद',
  'product.imageView': 'बड़ा देखें',
  'product.image': 'छवि',

  'delivery.badge': 'ऑनलाइन डिलीवरी · 3 से 7 दिनों में डिलीवरी',
  'delivery.paymentRule': 'पहले ऑनलाइन पेमेंट, फिर डिलीवरी (No COD)',
  'delivery.title': 'ऑनलाइन डिलीवरी और पेमेंट जानकारी',
  'delivery.prepaid':
    'पहले ऑनलाइन पेमेंट करना आवश्यक है, उसके बाद ही डिलीवरी की जाएगी (कैश ऑन डिलीवरी / No COD उपलब्ध नहीं है)।',
  'delivery.timeline':
    'ऑर्डर करने के बाद 3 से 7 दिनों के भीतर डिलीवरी की जाती है।',

  'about.title': 'हमारे बारे में',
  'about.subtitle': 'श्रद्धा, परंपरा और कला का सुंदर संगम',
  'about.para2':
    'पाली, सतारा महाराष्ट्र की धार्मिक विरासत को संजोने वाला स्थान है। यहीं से हमारी मूर्तियाँ पूरे राज्य के ग्राहकों तक पहुँचती हैं। हर मूर्ति शुद्ध पीतल से तैयार कर पारंपरिक नक्काशी से सजाई जाती है।',
  'about.f1t': 'गुणवत्तापूर्ण पीतल',
  'about.f1d':
    'हर मूर्ति शुद्ध और जाँचे-परखे पीतल से तैयार की जाती है। चमक और टिकाऊपण हमारी पहचान है।',
  'about.f2t': 'कुशल कारीगर',
  'about.f2d':
    'पीढ़ियों से चली आ रही कारीगरी की विरासत हमारे कारीगरों के पास है।',
  'about.f3t': 'विश्वसनीय सेवा',
  'about.f3d':
    'महाराष्ट्र भर में हजारों ग्राहकों का भरोसा। WhatsApp पर सीधा संपर्क — सरल और पारदर्शी सेवा।',
  'about.ctaTitle': 'हमारी मूर्तियों के बारे में और जानें',
  'about.ctaSubtitle':
    'WhatsApp पर संपर्क करें या सीधे हमारी कार्यशाला पर आएँ।',

  'contact.title': 'संपर्क',
  'contact.subtitle': 'किसी भी प्रश्न या जानकारी के लिए हमसे संपर्क करें',
  'contact.whatsapp': 'WhatsApp',
  'contact.whatsappSub': 'ऑर्डर और जानकारी के लिए',
  'contact.openWhatsapp': 'WhatsApp खोलें',
  'contact.phone': 'दूरभाष',
  'contact.phoneSub': 'कॉल करने के लिए',
  'contact.address': 'पता',
  'contact.map': 'नक्शे पर देखें',
  'contact.hours': 'व्यापार का समय',
  'contact.mapTitle': 'हमारा स्थान - Google Maps',
  'contact.ctaTitle': 'अपनी पसंदीदा मूर्ति के लिए आज ही संपर्क करें',
  'contact.ctaSubtitle': 'हम आपकी सेवा में सदैव तत्पर हैं।',
};

const dictionaries: Record<Lang, Dict> = { mr, en, hi };

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
  pick: (base: string, en?: string, hi?: string) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'mr',
  setLang: () => {},
  t: (key) => mr[key] ?? key,
  pick: (base) => base,
});

function detectLang(): Lang {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'mr' || saved === 'en' || saved === 'hi') return saved;
  } catch {
    // ignore storage errors
  }
  return 'mr';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => detectLang());

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch {
      // ignore storage errors
    }
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      t: (key: string) => dictionaries[lang][key] ?? dictionaries.mr[key] ?? key,
      pick: (base: string, enText?: string, hiText?: string) =>
        lang === 'en' ? enText || base : lang === 'hi' ? hiText || base : base,
    }),
    [lang, setLang]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export function pickName(
  lang: Lang,
  base: string,
  en?: string,
  hi?: string
): string {
  if (lang === 'en') return en || base;
  if (lang === 'hi') return hi || base;
  return base;
}
