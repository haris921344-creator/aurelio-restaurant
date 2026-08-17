/* =========================================================
   AURELIO — Static content data
   Menu items, gallery images, Instagram posts
========================================================= */

const MENU_ITEMS = [
  { id: 'm1', name: 'Burrata Pugliese', cat: 'antipasti', price: 24, desc: 'Heirloom tomato, basil oil, aged balsamic', img: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=600&auto=format&fit=crop' },
  { id: 'm2', name: 'Carpaccio di Manzo', cat: 'antipasti', price: 26, desc: 'Thin-sliced beef, arugula, shaved grana', img: 'https://images.unsplash.com/photo-1432139555190-58524dae6a55?q=80&w=600&auto=format&fit=crop' },
  { id: 'm3', name: 'Vitello Tonnato', cat: 'antipasti', price: 28, desc: 'Veal, tuna caper cream, crisp capers', img: 'https://images.unsplash.com/photo-1541014741259-de529411b96a?q=80&w=600&auto=format&fit=crop' },
  { id: 'm4', name: 'Bruschetta Trio', cat: 'antipasti', price: 18, desc: 'Tomato basil, mushroom truffle, ricotta honey', img: 'https://images.unsplash.com/photo-1572695157360-fdc93ec7f0f2?q=80&w=600&auto=format&fit=crop' },
  { id: 'm5', name: 'Tartufo Nero Risotto', cat: 'pasta', price: 42, desc: 'Carnaroli rice, black truffle, parmigiano', img: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?q=80&w=600&auto=format&fit=crop' },
  { id: 'm6', name: 'Tagliatelle al Ragù', cat: 'pasta', price: 34, desc: 'Slow-braised beef ragù, hand-cut pasta', img: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=600&auto=format&fit=crop' },
  { id: 'm7', name: 'Cacio e Pepe', cat: 'pasta', price: 29, desc: 'Pecorino romano, cracked black pepper', img: 'https://images.unsplash.com/photo-1608219992759-8d74ed8d76eb?q=80&w=600&auto=format&fit=crop' },
  { id: 'm8', name: 'Pappardelle al Cinghiale', cat: 'pasta', price: 38, desc: 'Wild boar ragù, juniper, pappardelle', img: 'https://images.unsplash.com/photo-1600335895229-6e75511892c8?q=80&w=600&auto=format&fit=crop' },
  { id: 'm9', name: 'Ravioli di Zucca', cat: 'pasta', price: 32, desc: 'Butternut squash, brown butter, sage', img: 'https://images.unsplash.com/photo-1587740908075-9e245070dfaa?q=80&w=600&auto=format&fit=crop' },
  { id: 'm10', name: 'Osso Buco alla Milanese', cat: 'mains', price: 58, desc: 'Braised veal shank, saffron risotto', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600&auto=format&fit=crop' },
  { id: 'm11', name: 'Branzino al Sale', cat: 'mains', price: 46, desc: 'Salt-crusted sea bass, citrus oil', img: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=600&auto=format&fit=crop' },
  { id: 'm12', name: 'Bistecca alla Fiorentina', cat: 'mains', price: 84, desc: 'Dry-aged Chianina T-bone, rosemary', img: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=600&auto=format&fit=crop' },
  { id: 'm13', name: 'Agnello Scottadito', cat: 'mains', price: 52, desc: 'Grilled lamb chops, salsa verde', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600&auto=format&fit=crop' },
  { id: 'm14', name: 'Pollo alla Cacciatora', cat: 'mains', price: 36, desc: 'Hunter-style chicken, olives, tomato', img: 'https://images.unsplash.com/photo-1598515213692-5f252e6c05c1?q=80&w=600&auto=format&fit=crop' },
  { id: 'm15', name: 'Margherita D.O.C.', cat: 'pizza', price: 22, desc: 'San Marzano, fior di latte, basil', img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600&auto=format&fit=crop' },
  { id: 'm16', name: 'Tartufo e Funghi', cat: 'pizza', price: 30, desc: 'Truffle cream, wild mushroom, fontina', img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600&auto=format&fit=crop' },
  { id: 'm17', name: 'Diavola Piccante', cat: 'pizza', price: 25, desc: "'Nduja, spicy salami, chili honey", img: 'https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?q=80&w=600&auto=format&fit=crop' },
  { id: 'm18', name: 'Quattro Formaggi', cat: 'pizza', price: 27, desc: 'Gorgonzola, fontina, taleggio, parmigiano', img: 'https://images.unsplash.com/photo-1548365328-9f547fb0953b?q=80&w=600&auto=format&fit=crop' },
  { id: 'm19', name: 'Tiramisù della Casa', cat: 'dolci', price: 16, desc: 'Espresso-soaked ladyfingers, mascarpone', img: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=600&auto=format&fit=crop' },
  { id: 'm20', name: 'Panna Cotta ai Frutti', cat: 'dolci', price: 14, desc: 'Vanilla bean, forest berry coulis', img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=600&auto=format&fit=crop' },
  { id: 'm21', name: 'Cannoli Siciliani', cat: 'dolci', price: 15, desc: 'Ricotta, candied orange, pistachio', img: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=600&auto=format&fit=crop' },
  { id: 'm22', name: 'Affogato al Caffè', cat: 'dolci', price: 12, desc: 'Vanilla gelato drowned in espresso', img: 'https://images.unsplash.com/photo-1517578239113-b03992dcdd25?q=80&w=600&auto=format&fit=crop' },
];

const GALLERY_IMAGES = [
  { img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=700&auto=format&fit=crop', h: 1 },
  { img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=700&auto=format&fit=crop', h: 2 },
  { img: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=700&auto=format&fit=crop', h: 1 },
  { img: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=700&auto=format&fit=crop', h: 2 },
  { img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=700&auto=format&fit=crop', h: 1 },
  { img: 'https://images.unsplash.com/photo-1432139555190-58524dae6a55?q=80&w=700&auto=format&fit=crop', h: 2 },
  { img: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?q=80&w=700&auto=format&fit=crop', h: 1 },
  { img: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=700&auto=format&fit=crop', h: 2 },
  { img: 'https://images.unsplash.com/photo-1600335895229-6e75511892c8?q=80&w=700&auto=format&fit=crop', h: 1 },
  { img: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=700&auto=format&fit=crop', h: 2 },
  { img: 'https://images.unsplash.com/photo-1608219992759-8d74ed8d76eb?q=80&w=700&auto=format&fit=crop', h: 1 },
  { img: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=700&auto=format&fit=crop', h: 2 },
  { img: 'https://images.unsplash.com/photo-1556910633-5099dc3971e8?q=80&w=700&auto=format&fit=crop', h: 1 },
  { img: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=700&auto=format&fit=crop', h: 2 },
  { img: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?q=80&w=700&auto=format&fit=crop', h: 1 },
  { img: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=700&auto=format&fit=crop', h: 2 },
  { img: 'https://images.unsplash.com/photo-1481931098730-318b6f776db0?q=80&w=700&auto=format&fit=crop', h: 1 },
  { img: 'https://images.unsplash.com/photo-1607532941433-304659e8198a?q=80&w=700&auto=format&fit=crop', h: 2 },
  { img: 'https://images.unsplash.com/photo-1618164436241-4473940d1f5c?q=80&w=700&auto=format&fit=crop', h: 1 },
  { img: 'https://images.unsplash.com/photo-1452195100486-9cc805987862?q=80&w=700&auto=format&fit=crop', h: 2 },
];

const INSTAGRAM_POSTS = [
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=500&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=500&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1476124369491-e7addf5db371?q=80&w=500&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=500&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=500&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=500&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1608219992759-8d74ed8d76eb?q=80&w=500&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1600335895229-6e75511892c8?q=80&w=500&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=500&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=500&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=500&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1432139555190-58524dae6a55?q=80&w=500&auto=format&fit=crop',
];
