import type { BusinessSettings, Category, Product } from '../types';

const STORAGE_KEY = 'murtikala_data_v2';
const AUTH_KEY = 'murtikala_admin_auth';

export interface StoreData {
  categories: Category[];
  products: Product[];
  settings: BusinessSettings;
}

export const ADMIN_EMAIL = 'admin@murtikala.com';
export const ADMIN_PASSWORD = 'admin123';

const categories: Category[] = [
  {
    id: 'cat-ganpati',
    name: 'गणपती बाप्पा',
    slug: 'ganpati-bappa',
    image: 'https://images.pexels.com/photos/2430288/pexels-photo-2430288.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'मंगलमूर्ती गणपतीच्या अनुलेखनीय पितळी मूर्ती',
    is_active: true,
    created_at: '2024-01-10T09:00:00.000Z',
    name_en: 'Ganpati Bappa',
    name_hi: 'गणपती बाप्पा',
    description_en: 'Exquisite brass idols of Lord Ganesha',
    description_hi: 'मंगलमूर्ति गणपति की अद्भुत पीतल मूर्तियाँ',
  },
  {
    id: 'cat-vitthal',
    name: 'विठ्ठल-रुक्मिणी',
    slug: 'vitthal-rukmini',
    image: 'https://images.pexels.com/photos/8651868/pexels-photo-8651868.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'पंढरपूरचे विठ्ठल-रुक्मिणी, भक्तिभाव जागवणाऱ्या मूर्ती',
    is_active: true,
    created_at: '2024-01-10T09:01:00.000Z',
    name_en: 'Vitthal-Rukmini',
    name_hi: 'विठ्ठल-रुक्मिणी',
    description_en: 'Vitthal-Rukmini of Pandharpur — idols that kindle devotion',
    description_hi: 'पंढरपूर के विठ्ठल-रुक्मिणी — भक्तिभाव जगाने वाली मूर्तियाँ',
  },
  {
    id: 'cat-swami',
    name: 'स्वामी समर्थ',
    slug: 'swami-samarth',
    image: 'https://images.pexels.com/photos/33360798/pexels-photo-33360798.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'श्री स्वामी समर्थ यांच्या पितळी मूर्ती',
    is_active: true,
    created_at: '2024-01-10T09:02:00.000Z',
    name_en: 'Swami Samarth',
    name_hi: 'स्वामी समर्थ',
    description_en: 'Brass idols of Shri Swami Samarth',
    description_hi: 'श्री स्वामी समर्थ की पीतल मूर्तियाँ',
  },
  {
    id: 'cat-mahadev',
    name: 'महादेव',
    slug: 'mahadev',
    image: 'https://images.pexels.com/photos/37169113/pexels-photo-37169113.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'भोलेनाथ महादेव, शिवलिंग व नंदी मूर्ती',
    is_active: true,
    created_at: '2024-01-10T09:03:00.000Z',
    name_en: 'Mahadev',
    name_hi: 'महादेव',
    description_en: 'Lord Shiva, Shivling and Nandi idols',
    description_hi: 'भोलेनाथ महादेव, शिवलिंग और नंदी मूर्तियाँ',
  },
  {
    id: 'cat-lakshmi',
    name: 'लक्ष्मी माता',
    slug: 'lakshmi-mata',
    image: 'https://images.pexels.com/photos/40909265/pexels-photo-40909265.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'धनलक्ष्मी व अष्टलक्ष्मी मूर्ती',
    is_active: true,
    created_at: '2024-01-10T09:04:00.000Z',
    name_en: 'Goddess Lakshmi',
    name_hi: 'लक्ष्मी माता',
    description_en: 'Dhanlakshmi and Ashtalakshmi idols',
    description_hi: 'धनलक्ष्मी और अष्टलक्ष्मी मूर्तियाँ',
  },
  {
    id: 'cat-datta',
    name: 'दत्तगुरू',
    slug: 'dattaguru',
    image: 'https://images.pexels.com/photos/31477842/pexels-photo-31477842.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'श्री दत्तात्रेय दत्तगुरू पितळी मूर्ती',
    is_active: true,
    created_at: '2024-01-10T09:05:00.000Z',
    name_en: 'Dattaguru',
    name_hi: 'दत्तगुरू',
    description_en: 'Brass idols of Shri Dattatreya Dattaguru',
    description_hi: 'श्री दत्तात्रेय दत्तगुरू की पीतल मूर्तियाँ',
  },
  {
    id: 'cat-other',
    name: 'इतर पितळी मूर्ती',
    slug: 'itar-pitali-murti',
    image: 'https://images.pexels.com/photos/34056592/pexels-photo-34056592.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'समारंभाच्या तेवढ्या दिव्यांपासून अनेक इतर पितळी वस्तू',
    is_active: true,
    created_at: '2024-01-10T09:06:00.000Z',
    name_en: 'Other Brass Items',
    name_hi: 'अन्य पीतल मूर्तियाँ',
    description_en: 'Ceremonial lamps and many other brass articles',
    description_hi: 'समारोह के दीपों सहित अनेक अन्य पीतल वस्तुएँ',
  },
];

const products: Product[] = [
  {
    id: 'p1',
    sku: 'BR001',
    name: 'श्री गणेश पितळी मूर्ती',
    slug: 'shri-ganesh-pitali-murti',
    description:
      'सुसंस्कृत गणेश मूर्ती आपल्या घरात वातावरण भक्तिमय बनवते. ही गणेश मूर्ती पितळेच्या घट्ट धातूची बनवली गेली आहे. नक्षीकाम असलेली ही मूर्ती तुमच्या देवघराचे सौंदर्य वाढवते व शुभता आणते.',
    price: 1800,
    discount_price: 1500,
    category_id: 'cat-ganpati',
    images: [
      'https://images.pexels.com/photos/2430288/pexels-photo-2430288.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/21383559/pexels-photo-21383559.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/20224979/pexels-photo-20224979.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    material: 'पितळ (Brass)',
    height: '8 इंच',
    width: '5 इंच',
    weight: '1.2 किलो',
    is_featured: true,
    is_new_arrival: true,
    is_available: true,
    created_at: '2024-06-01T10:00:00.000Z',
    updated_at: '2024-06-01T10:00:00.000Z',
    name_en: 'Shri Ganesha Brass Idol',
    name_hi: 'श्री गणेश पीतल मूर्ति',
    description_en:
      'A beautifully crafted Ganesha idol that fills your home with devotion. Made from solid brass with intricate carving work, it enhances the beauty of your home temple and brings auspiciousness.',
    description_hi:
      'सुंदर ढंग से तैयार की गई गणेश मूर्ति आपके घर में भक्तिमय वातावरण बनाती है। मजबूत पीतल से बनी और नक्काशी से सजी यह मूर्ति आपके देवघर की सुंदरता बढ़ाती है और शुभता लाती है।',
  },
  {
    id: 'p2',
    sku: 'BR002',
    name: 'श्री विठ्ठल पितळी मूर्ती',
    slug: 'shri-vitthal-pitali-murti',
    description:
      'पंढरीचे विठ्ठल ही सुसंस्कृत पितळी मूर्ती आपल्या घरात पंढरीची भक्तिभाव आणते. खूपच सुंदर नक्षीकाम असलेली ही मूर्ती भक्तिमय वातावरण निर्माण करते.',
    price: 2200,
    discount_price: null,
    category_id: 'cat-vitthal',
    images: [
      'https://images.pexels.com/photos/8651868/pexels-photo-8651868.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/31413255/pexels-photo-31413255.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    material: 'पितळ (Brass)',
    height: '9 इंच',
    width: '5.5 इंच',
    weight: '1.5 किलो',
    is_featured: true,
    is_new_arrival: true,
    is_available: true,
    created_at: '2024-06-02T10:00:00.000Z',
    updated_at: '2024-06-02T10:00:00.000Z',
    name_en: 'Shri Vitthal Brass Idol',
    name_hi: 'श्री विठ्ठल पीतल मूर्ति',
    description_en:
      'This finely crafted brass idol of Vitthal of Pandharpur brings the devotion of Pandharpur into your home. Its beautiful carving creates a devotional atmosphere.',
    description_hi:
      'पंढरपूर के विठ्ठल की यह सुंदर पीतल मूर्ति आपके घर में पंढरी की भक्ति लाती है। इसकी मनोहर नक्काशी भक्तिमय वातावरण बनाती है।',
  },
  {
    id: 'p3',
    sku: 'BR003',
    name: 'श्री स्वामी समर्थ पितळी मूर्ती',
    slug: 'shri-swami-samarth-pitali-murti',
    description:
      'श्री स्वामी समर्थ यांची अतिशय सुंदर अशी पितळी मूर्ती. आशीर्वाद व विश्वास जागवणारी ही मूर्ती तुमच्या घरात सकारात्मक ऊर्जा आणते.',
    price: 1600,
    discount_price: 1350,
    category_id: 'cat-swami',
    images: [
      'https://images.pexels.com/photos/33360798/pexels-photo-33360798.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/20302339/pexels-photo-20302339.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    material: 'पितळ (Brass)',
    height: '7 इंच',
    width: '4.5 इंच',
    weight: '1.0 किलो',
    is_featured: true,
    is_new_arrival: false,
    is_available: true,
    created_at: '2024-06-03T10:00:00.000Z',
    updated_at: '2024-06-03T10:00:00.000Z',
    name_en: 'Shri Swami Samarth Brass Idol',
    name_hi: 'श्री स्वामी समर्थ पीतल मूर्ति',
    description_en:
      'A beautiful brass idol of Shri Swami Samarth. Evoking blessings and faith, it brings positive energy into your home.',
    description_hi:
      'श्री स्वामी समर्थ की अत्यंत सुंदर पीतल मूर्ति। आशीर्वाद और विश्वास जगाने वाली यह मूर्ति आपके घर में सकारात्मक ऊर्जा लाती है।',
  },
  {
    id: 'p4',
    sku: 'BR004',
    name: 'शिवलिंग पितळी मूर्ती',
    slug: 'shivling-pitali-murti',
    description:
      'भोलेनाथ महादेवाचे पितळी शिवलिंग. जलाभिषेकासाठी उत्तम अशी ही मूर्ती तुमच्या देवघरात शिवभक्तीचे वातावरण निर्माण करते.',
    price: 1400,
    discount_price: null,
    category_id: 'cat-mahadev',
    images: [
      'https://images.pexels.com/photos/37169113/pexels-photo-37169113.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/36230584/pexels-photo-36230584.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    material: 'पितळ (Brass)',
    height: '6 इंच',
    width: '4 इंच',
    weight: '0.9 किलो',
    is_featured: false,
    is_new_arrival: true,
    is_available: true,
    created_at: '2024-06-04T10:00:00.000Z',
    updated_at: '2024-06-04T10:00:00.000Z',
    name_en: 'Shivling Brass Idol',
    name_hi: 'शिवलिंग पीतल मूर्ति',
    description_en:
      'A brass Shivling of Lord Shiva. Ideal for abhishek rituals, it creates an atmosphere of Shiva devotion in your home temple.',
    description_hi:
      'भोलेनाथ महादेव का पीतल शिवलिंग। जलाभिषेक के लिए उत्तम, यह मूर्ति आपके देवघर में शिवभक्ति का वातावरण बनाती है।',
  },
  {
    id: 'p5',
    sku: 'BR005',
    name: 'श्री लक्ष्मी माता पितळी मूर्ती',
    slug: 'shri-lakshmi-mata-pitali-murti',
    description:
      'धनलक्ष्मी मातेची सुसंस्कृत पितळी मूर्ती. दिवाळी, लक्ष्मीपूजन व अन्य शुभ कार्यासाठी उत्तम अशी ही मूर्ती घरात समृद्धी आणते.',
    price: 2500,
    discount_price: 2100,
    category_id: 'cat-lakshmi',
    images: [
      'https://images.pexels.com/photos/40909265/pexels-photo-40909265.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/35785386/pexels-photo-35785386.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    material: 'पितळ (Brass)',
    height: '8.5 इंच',
    width: '5 इंच',
    weight: '1.4 किलो',
    is_featured: true,
    is_new_arrival: false,
    is_available: true,
    created_at: '2024-06-05T10:00:00.000Z',
    updated_at: '2024-06-05T10:00:00.000Z',
    name_en: 'Shri Lakshmi Mata Brass Idol',
    name_hi: 'श्री लक्ष्मी माता पीतल मूर्ति',
    description_en:
      'A finely crafted brass idol of Goddess Dhanlakshmi. Perfect for Diwali, Lakshmi puja and other auspicious occasions, it brings prosperity to the home.',
    description_hi:
      'धनलक्ष्मी माता की सुंदर पीतल मूर्ति। दिवाली, लक्ष्मी पूजन और अन्य शुभ अवसरों के लिए उत्तम, यह मूर्ति घर में समृद्धि लाती है।',
  },
  {
    id: 'p6',
    sku: 'BR006',
    name: 'श्री दत्तात्रेय पितळी मूर्ती',
    slug: 'shri-dattatreya-pitali-murti',
    description:
      'श्री दत्तात्रेय दत्तगुरू यांची अतिशय सुंदर पितळी मूर्ती. त्रिमूर्ती रूप असलेली ही मूर्ती भक्तिभाव जागवणारी व दर्जेदार आहे.',
    price: 2600,
    discount_price: null,
    category_id: 'cat-datta',
    images: [
      'https://images.pexels.com/photos/31477842/pexels-photo-31477842.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/33519707/pexels-photo-33519707.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    material: 'पितळ (Brass)',
    height: '9 इंच',
    width: '6 इंच',
    weight: '1.6 किलो',
    is_featured: false,
    is_new_arrival: true,
    is_available: true,
    created_at: '2024-06-06T10:00:00.000Z',
    updated_at: '2024-06-06T10:00:00.000Z',
    name_en: 'Shri Dattatreya Brass Idol',
    name_hi: 'श्री दत्तात्रेय पीतल मूर्ति',
    description_en:
      'A beautiful brass idol of Shri Dattatreya Dattaguru in his Trimurti form — devotional and premium in quality.',
    description_hi:
      'श्री दत्तात्रेय दत्तगुरू की अत्यंत सुंदर पीतल मूर्ति। त्रिमूर्ति रूप वाली यह मूर्ति भक्तिभाव जगाने वाली और बेहतरीन है।',
  },
  {
    id: 'p7',
    sku: 'BR007',
    name: 'समारंभाचा पितळी दिवा',
    slug: 'samarambhacha-pitali-diva',
    description:
      'पारंपरिक नक्षीकाम असलेला समारंभाचा पितळी दिवा. आरती, पूजा व अन्य शुभ प्रसंगी वापरण्यास उत्तम. दोन ज्योती असलेला दिवा.',
    price: 900,
    discount_price: 750,
    category_id: 'cat-other',
    images: [
      'https://images.pexels.com/photos/34056592/pexels-photo-34056592.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/32357382/pexels-photo-32357382.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    material: 'पितळ (Brass)',
    height: '5 इंच',
    width: '6 इंच',
    weight: '0.6 किलो',
    is_featured: false,
    is_new_arrival: false,
    is_available: true,
    created_at: '2024-06-07T10:00:00.000Z',
    updated_at: '2024-06-07T10:00:00.000Z',
    name_en: 'Ceremonial Brass Lamp',
    name_hi: 'समारोह का पीतल दीपक',
    description_en:
      'A ceremonial brass lamp with traditional carving. Ideal for aarti, puja and other auspicious occasions, with two wicks.',
    description_hi:
      'पारंपरिक नक्काशी वाला समारोह का पीतल दीपक। आरती, पूजा और अन्य शुभ अवसरों के लिए उत्तम। दो बातियों वाला दीपक।',
  },
  {
    id: 'p8',
    sku: 'BR008',
    name: 'नंदी पितळी मूर्ती',
    slug: 'nandi-pitali-murti',
    description:
      'महादेवाचे वाहन असलेल्या नंदी बैलाची सुसंस्कृत पितळी मूर्ती. शिवमंदिराच्या धार्मिक माहौलात उपयोगी अशी ही मूर्ती तुमच्या देवघरात देऊन जाते.',
    price: 1900,
    discount_price: null,
    category_id: 'cat-mahadev',
    images: [
      'https://images.pexels.com/photos/27024924/pexels-photo-27024924.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/13280505/pexels-photo-13280505.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    material: 'पितळ (Brass)',
    height: '4.5 इंच',
    width: '7 इंच',
    weight: '1.1 किलो',
    is_featured: false,
    is_new_arrival: false,
    is_available: true,
    created_at: '2024-06-08T10:00:00.000Z',
    updated_at: '2024-06-08T10:00:00.000Z',
    name_en: 'Nandi Brass Idol',
    name_hi: 'नंदी पीतल मूर्ति',
    description_en:
      'A finely crafted brass idol of Nandi, the mount of Lord Shiva. Perfect for recreating the dev ambience of a Shiva temple in your home shrine.',
    description_hi:
      'महादेव के वाहन नंदी बैल की सुंदर पीतल मूर्ति। शिव मंदिर के धार्मिक माहौल को आपके देवघर में लाती है।',
  },
  {
    id: 'p9',
    sku: 'BR009',
    name: 'श्री गणेश मोठी पितळी मूर्ती (12 इंच)',
    slug: 'shri-ganesh-mothi-pitali-murti',
    description:
      'मोठ्या आकाराची अनुलेखनीय गणेश मूर्ती. हॉटेल, ऑफिस, सतत कार्यालय अथवा मोठ्या देवघरासाठी उत्तम. खूपच सुंदर नक्षीकाम असलेली ही मूर्ती दर्जेदार आहे.',
    price: 4500,
    discount_price: 3900,
    category_id: 'cat-ganpati',
    images: [
      'https://images.pexels.com/photos/33289454/pexels-photo-33289454.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/33289449/pexels-photo-33289449.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/33289444/pexels-photo-33289444.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    material: 'पितळ (Brass)',
    height: '12 इंच',
    width: '8 इंच',
    weight: '3.2 किलो',
    is_featured: true,
    is_new_arrival: false,
    is_available: false,
    created_at: '2024-06-09T10:00:00.000Z',
    updated_at: '2024-06-09T10:00:00.000Z',
    name_en: 'Shri Ganesha Large Brass Idol (12 inch)',
    name_hi: 'श्री गणेश बड़ी पीतल मूर्ति (12 इंच)',
    description_en:
      'A magnificent large Ganesha idol. Ideal for hotels, offices or spacious home temples, with beautiful carving work and premium quality.',
    description_hi:
      'बड़े आकार की भव्य गणेश मूर्ति। होटल, ऑफिस या बड़े देवघर के लिए उत्तम। सुंदर नक्काशी और बेहतरीन गुणवत्ता वाली मूर्ति।',
  },
];

const settings: BusinessSettings = {
  business_name: 'श्री मूर्ती कला',
  logo: '',
  whatsapp_number: '919876543210',
  phone: '+91 98765 43210',
  address: 'पाली, सातारा, महाराष्ट्र, भारत',
  google_maps_url: 'https://maps.google.com/?q=Pali,Satara,Maharashtra',
  about_description:
    'पाली, सातारा येथील आमचे हे पारंपरिक व्यवसाय पिढ्यान्पिढ्या पितळी मूर्ती बनवत आलो आहोत. आमच्या कारागिरांच्या कुशल हाताने घडवलेल्या मूर्ती आपल्या घरात भक्ती व पारंपरिक सौंदर्य आणतात. प्रत्येक मूर्ती काळजीपूर्वक घडवली जाते व दर्जेदार पितळ वापरून बनवली जाते.',
  social_links: '',
  business_hours:
    'सकाळी 9:00 ते रात्री 8:00 (सोमवार ते शनिवार), रविवार - सकाळी 9:00 ते दुपारी 1:00',
  about_description_en:
    'Our traditional business in Pali, Satara has been crafting brass idols for generations. Idols shaped by the skilled hands of our artisans bring devotion and traditional beauty into your home. Every idol is carefully crafted using premium brass.',
  about_description_hi:
    'पाली, सतारा में हमारा पारंपरिक व्यवसाय पीढ़ियों से पीतल मूर्तियाँ बनाता आ रहा है। हमारे कारीगरों के कुशल हाथों से तैयार मूर्तियाँ आपके घर में भक्ति और पारंपरिक सौंदर्य लाती हैं। हर मूर्ति बेहतरीन पीतल से सावधानी से तैयार की जाती है।',
};

function seedData(): StoreData {
  return { categories, products, settings };
}

export function loadData(): StoreData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as StoreData;
      if (parsed && parsed.products && parsed.categories && parsed.settings) {
        return parsed;
      }
    }
  } catch {
    // corrupted storage falls through to seed
  }
  const fresh = seedData();
  saveData(fresh);
  return fresh;
}

export function saveData(data: StoreData) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function loadAuth(): boolean {
  return sessionStorage.getItem(AUTH_KEY) === 'yes';
}

export function saveAuth(loggedIn: boolean) {
  if (loggedIn) {
    sessionStorage.setItem(AUTH_KEY, 'yes');
  } else {
    sessionStorage.removeItem(AUTH_KEY);
  }
}
