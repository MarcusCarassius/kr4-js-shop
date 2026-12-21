// Учебный объект для практической работы №15.
// Отдельный объект не заменяет массив каталога, используемый магазином.
const product = {
  id: 1,
  title: 'Кофемашина Barista Home',
  category: 'kitchen',
  price: 19990,
  discountPercent: 10,
  rating: 4.7,
  isAvailable: true
};

// Каталог загружается из JSON. Резервный массив позволяет открыть проект без сервера.
window.FALLBACK_PRODUCTS = [
  {
    "id": "mic-2009",
    "name": "Микрофон «2009»",
    "price": 100,
    "category": "audio",
    "categoryName": "Аудио",
    "image": "images/product1.png",
    "alt": "Настольный микрофон с подставкой, модель 2009",
    "description": "Настольный микрофон с подставкой для повседневного использования.",
    "featured": true,
    "stock": 12
  },
  {
    "id": "mic-2026",
    "name": "Микрофон «2026»",
    "price": 400,
    "category": "audio",
    "categoryName": "Аудио",
    "image": "images/product2.png",
    "alt": "Настольный микрофон с подставкой, модель 2026",
    "description": "Компактный настольный микрофон.",
    "featured": true,
    "stock": 8
  },
  {
    "id": "headphones-wired",
    "name": "Наушники проводные",
    "price": 500,
    "category": "audio",
    "categoryName": "Аудио",
    "image": "images/product3.png",
    "alt": "Проводные наушники",
    "description": "Проводные наушники для прослушивания музыки.",
    "featured": true,
    "stock": 15
  },
  {
    "id": "headphones-wireless",
    "name": "Наушники беспроводные",
    "price": 875,
    "category": "audio",
    "categoryName": "Аудио",
    "image": "images/product4.png",
    "alt": "Беспроводные наушники",
    "description": "Беспроводные наушники. Цена указана с учётом скидки.",
    "featured": true,
    "stock": 6
  },
  {
    "id": "pasta-regular",
    "name": "Макароны обычные",
    "price": 120,
    "category": "food",
    "categoryName": "Продукты",
    "image": "images/product5.png",
    "alt": "Упаковка обычных макарон",
    "description": "Макаронные изделия из твёрдых сортов пшеницы.",
    "featured": false,
    "stock": 30
  },
  {
    "id": "pasta-premium",
    "name": "Макароны премиум",
    "price": 190,
    "category": "food",
    "categoryName": "Продукты",
    "image": "images/product6.png",
    "alt": "Упаковка макарон премиум",
    "description": "Макаронные изделия премиальной линейки.",
    "featured": false,
    "stock": 22
  }
];
window.loadProducts = async function () {
  try {
    const response = await fetch('data/products.json');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    console.warn('Не удалось загрузить products.json; используется резервный каталог.', error);
    return window.FALLBACK_PRODUCTS;
  }
};
