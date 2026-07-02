// -------------------------------------------------------------
// L'Aura Café & Bistro - QR Menu Logic
// -------------------------------------------------------------

// Comprehensive Menu Items Database
const MENU_DATA = [
    // --- KAHVELER (COFFEES) ---
    {
        id: "cof-espresso",
        category: "coffees",
        name: {
            tr: "Espresso",
            en: "Espresso"
        },
        description: {
            tr: "Yoğun ve zengin gövdeli İtalyan klasiği, %100 Arabica çekirdeklerinden.",
            en: "Bold and full-bodied Italian classic, brewed from 100% Arabica beans."
        },
        price: 75.00,
        image: "https://images.unsplash.com/photo-1510707577719-0d758b65ec9a?q=80&w=600&auto=format&fit=crop",
        tags: ["chef"],
        specs: {
            calories: "5 kcal",
            prepTime: "2 dk",
            caffeine: "Yüksek / High"
        },
        customizations: [
            {
                id: "milk",
                title: { tr: "Süt Tercihi", en: "Milk Choice" },
                type: "radio",
                options: [
                    { name: { tr: "Sütsüz (Siyah)", en: "No Milk (Black)" }, price: 0 },
                    { name: { tr: "Normal Süt", en: "Regular Milk" }, price: 0 },
                    { name: { tr: "Laktozsuz Süt", en: "Lactose-Free Milk" }, price: 8.00 },
                    { name: { tr: "Badem Sütü (Alerjen)", en: "Almond Milk (Allergen)" }, price: 20.00 },
                    { name: { tr: "Yulaf Sütü", en: "Oat Milk" }, price: 20.00 }
                ]
            },
            {
                id: "extras",
                title: { tr: "Ekstralar", en: "Extras" },
                type: "checkbox",
                options: [
                    { name: { tr: "Ekstra Shot Espresso", en: "Extra Shot Espresso" }, price: 25.00 },
                    { name: { tr: "Karamel Şurubu", en: "Caramel Syrup" }, price: 12.00 },
                    { name: { tr: "Vanilya Şurubu", en: "Vanilla Syrup" }, price: 12.00 }
                ]
            }
        ]
    },
    {
        id: "cof-cappuccino",
        category: "coffees",
        name: {
            tr: "Cappuccino",
            en: "Cappuccino"
        },
        description: {
            tr: "Espresso, buharla ısıtılmış süt ve kadifemsi süt köpüğünün mükemmel uyumu.",
            en: "Perfect harmony of espresso, steamed milk, and velvety micro-foam."
        },
        price: 90.00,
        image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=600&auto=format&fit=crop",
        tags: [],
        specs: {
            calories: "120 kcal",
            prepTime: "3 dk",
            caffeine: "Orta / Medium"
        },
        customizations: [
            {
                id: "milk",
                title: { tr: "Süt Tercihi", en: "Milk Choice" },
                type: "radio",
                options: [
                    { name: { tr: "Normal Süt", en: "Regular Milk" }, price: 0 },
                    { name: { tr: "Laktozsuz Süt", en: "Lactose-Free Milk" }, price: 8.00 },
                    { name: { tr: "Badem Sütü", en: "Almond Milk" }, price: 20.00 },
                    { name: { tr: "Yulaf Sütü", en: "Oat Milk" }, price: 20.00 }
                ]
            },
            {
                id: "extras",
                title: { tr: "Ekstralar", en: "Extras" },
                type: "checkbox",
                options: [
                    { name: { tr: "Ekstra Shot Espresso", en: "Extra Shot Espresso" }, price: 25.00 },
                    { name: { tr: "Karamel Şurubu", en: "Caramel Syrup" }, price: 12.00 }
                ]
            }
        ]
    },
    {
        id: "cof-latte",
        category: "coffees",
        name: {
            tr: "Latte Macchiato",
            en: "Latte Macchiato"
        },
        description: {
            tr: "Üç katmanlı görsel şölen: Sıcak süt, espresso shot ve pürüzsüz süt köpüğü.",
            en: "A beautiful triple-layered aesthetic: Hot milk, espresso shot, and smooth milk foam."
        },
        price: 95.00,
        image: "https://images.unsplash.com/photo-1570968915860-54d5c301fc9f?q=80&w=600&auto=format&fit=crop",
        tags: [],
        specs: {
            calories: "150 kcal",
            prepTime: "3 dk",
            caffeine: "Orta / Medium"
        },
        customizations: [
            {
                id: "milk",
                title: { tr: "Süt Tercihi", en: "Milk Choice" },
                type: "radio",
                options: [
                    { name: { tr: "Normal Süt", en: "Regular Milk" }, price: 0 },
                    { name: { tr: "Laktozsuz Süt", en: "Lactose-Free Milk" }, price: 8.00 },
                    { name: { tr: "Badem Sütü", en: "Almond Milk" }, price: 20.00 },
                    { name: { tr: "Yulaf Sütü", en: "Oat Milk" }, price: 20.00 }
                ]
            },
            {
                id: "extras",
                title: { tr: "Ekstralar", en: "Extras" },
                type: "checkbox",
                options: [
                    { name: { tr: "Ekstra Shot Espresso", en: "Extra Shot Espresso" }, price: 25.00 },
                    { name: { tr: "Karamel Şurubu", en: "Caramel Syrup" }, price: 12.00 },
                    { name: { tr: "Vanilya Şurubu", en: "Vanilla Syrup" }, price: 12.00 }
                ]
            }
        ]
    },
    {
        id: "cof-flatwhite",
        category: "coffees",
        name: {
            tr: "Flat White",
            en: "Flat White"
        },
        description: {
            tr: "Çift shot espresso ristretto ve yoğun kıvamlı süt mikro köpüğünün harika birlikteliği.",
            en: "Double shot espresso ristretto meets rich, velvety micro-foamed milk."
        },
        price: 100.00,
        image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?q=80&w=600&auto=format&fit=crop",
        tags: [],
        specs: {
            calories: "110 kcal",
            prepTime: "3 dk",
            caffeine: "Yüksek / High"
        },
        customizations: [
            {
                id: "milk",
                title: { tr: "Süt Tercihi", en: "Milk Choice" },
                type: "radio",
                options: [
                    { name: { tr: "Normal Süt", en: "Regular Milk" }, price: 0 },
                    { name: { tr: "Laktozsuz Süt", en: "Lactose-Free Milk" }, price: 8.00 },
                    { name: { tr: "Badem Sütü", en: "Almond Milk" }, price: 20.00 },
                    { name: { tr: "Yulaf Sütü", en: "Oat Milk" }, price: 20.00 }
                ]
            }
        ]
    },
    {
        id: "cof-caramelmacc",
        category: "coffees",
        name: {
            tr: "Karamel Macchiato",
            en: "Caramel Macchiato"
        },
        description: {
            tr: "Vanilya şurubu, espresso, krema kıvamında süt ve üzerine enfes karamel sos.",
            en: "Vanilla syrup, freshly pulled espresso, steamed milk, and rich caramel sauce drizzle."
        },
        price: 105.00,
        image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?q=80&w=600&auto=format&fit=crop",
        tags: ["chef"],
        specs: {
            calories: "240 kcal",
            prepTime: "3 dk",
            caffeine: "Orta / Medium"
        },
        customizations: [
            {
                id: "milk",
                title: { tr: "Süt Tercihi", en: "Milk Choice" },
                type: "radio",
                options: [
                    { name: { tr: "Normal Süt", en: "Regular Milk" }, price: 0 },
                    { name: { tr: "Laktozsuz Süt", en: "Lactose-Free Milk" }, price: 8.00 },
                    { name: { tr: "Badem Sütü", en: "Almond Milk" }, price: 20.00 }
                ]
            },
            {
                id: "extras",
                title: { tr: "Ekstralar", en: "Extras" },
                type: "checkbox",
                options: [
                    { name: { tr: "Ekstra Karamel Sos", en: "Extra Caramel Drizzle" }, price: 10.00 },
                    { name: { tr: "Ekstra Shot Espresso", en: "Extra Shot Espresso" }, price: 25.00 }
                ]
            }
        ]
    },
    {
        id: "cof-coldbrew",
        category: "coffees",
        name: {
            tr: "Cold Brew",
            en: "Cold Brew"
        },
        description: {
            tr: "Özel harman çekirdeklerin 18 saat boyunca damla damla soğuk demlenmesiyle elde edilen ferahlatıcı lezzet.",
            en: "Refreshing cold coffee slow-steeped in cold water for 18 hours using premium single-origin beans."
        },
        price: 95.00,
        image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=600&auto=format&fit=crop",
        tags: ["vegan"],
        specs: {
            calories: "3 kcal",
            prepTime: "1 dk",
            caffeine: "Yüksek / High"
        },
        customizations: [
            {
                id: "milk",
                title: { tr: "Süt İlavesi", en: "Add Milk" },
                type: "radio",
                options: [
                    { name: { tr: "Sade", en: "Plain" }, price: 0 },
                    { name: { tr: "Normal Süt", en: "Regular Milk" }, price: 5.00 },
                    { name: { tr: "Badem Sütü", en: "Almond Milk" }, price: 15.00 },
                    { name: { tr: "Yulaf Sütü", en: "Oat Milk" }, price: 15.00 }
                ]
            }
        ]
    },

    // --- ÇAYLAR (TEAS) ---
    {
        id: "tea-turkish",
        category: "teas",
        name: {
            tr: "Türk Çayı",
            en: "Traditional Turkish Tea"
        },
        description: {
            tr: "Rize'nin seçkin bahçelerinden harmanlanmış, geleneksel bakır demlikte taze demlenmiş çay.",
            en: "Freshly brewed traditional black tea from select gardens in Rize, served in double pots."
        },
        price: 35.00,
        image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=600&auto=format&fit=crop",
        tags: ["vegan"],
        specs: {
            calories: "0 kcal",
            prepTime: "2 dk",
            caffeine: "Düşük / Low"
        },
        customizations: []
    },
    {
        id: "tea-greentea",
        category: "teas",
        name: {
            tr: "Yaseminli Yeşil Çay",
            en: "Jasmine Green Tea"
        },
        description: {
            tr: "Yasemin çiçekleriyle aromalandırılmış, antioksidan deposu hafif ve ferahlatıcı bitki çayı.",
            en: "Light green tea scented with sweet jasmine blossoms, packed with natural antioxidants."
        },
        price: 70.00,
        image: "https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?q=80&w=600&auto=format&fit=crop",
        tags: ["vegan"],
        specs: {
            calories: "2 kcal",
            prepTime: "4 dk",
            caffeine: "Düşük / Low"
        },
        customizations: []
    },
    {
        id: "tea-redforest",
        category: "teas",
        name: {
            tr: "Kırmızı Orman Meyveleri",
            en: "Forest Berry Herbal Tea"
        },
        description: {
            tr: "Hibiskus, böğürtlen, yaban mersini ve ahududu harmanından oluşan, kafeinsiz tatlı ve aromatik kış çayı.",
            en: "Caffeine-free herbal tea with a deep red color, blending hibiscus, blackberry, blueberry, and raspberry."
        },
        price: 75.00,
        image: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?q=80&w=600&auto=format&fit=crop",
        tags: ["vegan"],
        specs: {
            calories: "0 kcal",
            prepTime: "4 dk",
            caffeine: "Yok / None"
        },
        customizations: []
    },
    {
        id: "tea-rooibos",
        category: "teas",
        name: {
            tr: "Vanilyalı Rooibos Çayı",
            en: "Rooibos Vanilla Tea"
        },
        description: {
            tr: "Güney Afrika kökenli rooibos yapraklarının doğal vanilya çubuklarıyla eşsiz harmanı. Kafeinsizdir.",
            en: "Caffeine-free South African red bush leaves infused with real, sweet Madagascar vanilla pods."
        },
        price: 80.00,
        image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=600&auto=format&fit=crop",
        tags: ["vegan"],
        specs: {
            calories: "1 kcal",
            prepTime: "4 dk",
            caffeine: "Yok / None"
        },
        customizations: []
    },

    // --- TATLILAR (DESSERTS) ---
    {
        id: "des-sansebastian",
        category: "desserts",
        name: {
            tr: "San Sebastian Cheesecake",
            en: "San Sebastian Cheesecake"
        },
        description: {
            tr: "Yanık dış kabuğu, kremsi kıvamı ve içi akışkan İspanyol klasiği cheesecake. İsteğe bağlı çikolata soslu.",
            en: "Caramelized burnt top Basque cheesecake with a rich, creamy, and gooey melt-in-the-mouth center."
        },
        price: 150.00,
        image: "https://images.unsplash.com/photo-1524351199679-46cddf530c04?q=80&w=600&auto=format&fit=crop",
        tags: ["chef"],
        specs: {
            calories: "450 kcal",
            prepTime: "1 dk",
            sugar: "Orta / Medium"
        },
        customizations: [
            {
                id: "sauces",
                title: { tr: "Sos Seçimi", en: "Sauce Selection" },
                type: "radio",
                options: [
                    { name: { tr: "Sade", en: "Plain" }, price: 0 },
                    { name: { tr: "Belçika Sütlü Çikolatası", en: "Belgian Milk Chocolate" }, price: 30.00 },
                    { name: { tr: "Belçika Bitter Çikolatası", en: "Belgian Dark Chocolate" }, price: 30.00 },
                    { name: { tr: "Karamel Sos", en: "Caramel Sauce" }, price: 20.00 },
                    { name: { tr: "Orman Meyveli Sıcak Sos", en: "Hot Forest Berry Sauce" }, price: 25.00 }
                ]
            }
        ]
    },
    {
        id: "des-tiramisu",
        category: "desserts",
        name: {
            tr: "Orijinal Tiramisu",
            en: "Original Tiramisu"
        },
        description: {
            tr: "İtalyan mascarpone peyniri, espresso ile ıslatılmış savoyer kedidili bisküvileri ve kakao tozu.",
            en: "Authentic Italian mascarpone cheese layered with espresso-soaked ladyfingers, dusted with fine cocoa."
        },
        price: 140.00,
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=600&auto=format&fit=crop",
        tags: [],
        specs: {
            calories: "380 kcal",
            prepTime: "1 dk",
            sugar: "Orta / Medium"
        },
        customizations: []
    },
    {
        id: "des-souffle",
        category: "desserts",
        name: {
            tr: "Çikolatalı Sufle",
            en: "Chocolate Soufflé"
        },
        description: {
            tr: "Belçika çikolatası ile hazırlanan akışkan sıcak sufle, vanilyalı dondurma eşliğinde servis edilir.",
            en: "Warm lava cake made with real Belgian chocolate, served with a scoop of premium vanilla ice cream."
        },
        price: 145.00,
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=600&auto=format&fit=crop",
        tags: ["chef"],
        specs: {
            calories: "510 kcal",
            prepTime: "10 dk",
            sugar: "Yüksek / High"
        },
        customizations: [
            {
                id: "extras",
                title: { tr: "Ekstralar", en: "Extras" },
                type: "checkbox",
                options: [
                    { name: { tr: "Ekstra Dondurma (1 Top)", en: "Extra Ice Cream (1 Scoop)" }, price: 30.00 }
                ]
            }
        ]
    },
    {
        id: "des-tart",
        category: "desserts",
        name: {
            tr: "Fıstıklı Ahududulu Tart",
            en: "Pistachio & Raspberry Tart"
        },
        description: {
            tr: "Çıtır tart hamuru içerisinde Antep fıstığı ezmeli özel pastacı kreması ve taze ahududu taneleri.",
            en: "Crispy tart shell filled with gourmet Turkish pistachio cream, topped with fresh wild raspberries."
        },
        price: 135.00,
        image: "https://images.unsplash.com/photo-1519869325930-281384150729?q=80&w=600&auto=format&fit=crop",
        tags: ["gluten-free"],
        specs: {
            calories: "320 kcal",
            prepTime: "2 dk",
            sugar: "Orta / Medium"
        },
        customizations: []
    },

    // --- SANDVİÇLER (SANDWICHES) ---
    {
        id: "snd-salmon",
        category: "sandwiches",
        name: {
            tr: "Füme Somonlu Ekşi Mayalı",
            en: "Smoked Salmon Sourdough"
        },
        description: {
            tr: "Ekşi mayalı ekmek üzerine labne kreması, Norveç somon füme, kapari taneleri, kırmızı soğan ve dereotu.",
            en: "Smoked Norwegian salmon on grilled sourdough bread with cream cheese, capers, red onion slices, and fresh dill."
        },
        price: 180.00,
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600&auto=format&fit=crop",
        tags: ["chef"],
        specs: {
            calories: "410 kcal",
            prepTime: "5 dk",
            protein: "24g"
        },
        customizations: [
            {
                id: "bread",
                title: { tr: "Ekmek Tercihi", en: "Bread Preference" },
                type: "radio",
                options: [
                    { name: { tr: "Ekşi Mayalı Ekmek", en: "Sourdough Bread" }, price: 0 },
                    { name: { tr: "Kepekli Baget", en: "Whole Wheat Baguette" }, price: 0 },
                    { name: { tr: "Glutensiz Ekmek", en: "Gluten-Free Bread" }, price: 20.00 }
                ]
            },
            {
                id: "extras",
                title: { tr: "Ekstralar", en: "Extras" },
                type: "checkbox",
                options: [
                    { name: { tr: "Ekstra Füme Somon (50g)", en: "Extra Smoked Salmon (50g)" }, price: 60.00 },
                    { name: { tr: "Avokado Dilimleri", en: "Sliced Avocado" }, price: 30.00 }
                ]
            }
        ]
    },
    {
        id: "snd-avocado",
        category: "sandwiches",
        name: {
            tr: "Avokadolu Hellimli Sandviç",
            en: "Avocado & Halloumi Sandwich"
        },
        description: {
            tr: "Izgara hellim peyniri, taze avokado ezmesi, kurutulmuş domates ve ev yapımı fesleğen pesto sos.",
            en: "Grilled Cypriot halloumi, mashed fresh avocado, sun-dried tomatoes, and homemade basil pesto."
        },
        price: 155.00,
        image: "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?q=80&w=600&auto=format&fit=crop",
        tags: ["vegan"],
        specs: {
            calories: "480 kcal",
            prepTime: "6 dk",
            protein: "18g"
        },
        customizations: [
            {
                id: "bread",
                title: { tr: "Ekmek Tercihi", en: "Bread Preference" },
                type: "radio",
                options: [
                    { name: { tr: "Çavdarlı Ekmek", en: "Rye Bread" }, price: 0 },
                    { name: { tr: "Ekşi Mayalı Ekmek", en: "Sourdough Bread" }, price: 0 },
                    { name: { tr: "Glutensiz Ekmek", en: "Gluten-Free Bread" }, price: 20.00 }
                ]
            },
            {
                id: "extras",
                title: { tr: "Ekstralar", en: "Extras" },
                type: "checkbox",
                options: [
                    { name: { tr: "Ekstra Izgara Hellim (2 dilim)", en: "Extra Grilled Halloumi (2 slices)" }, price: 40.00 },
                    { name: { tr: "Çılbır (Haşlanmış Yumurta)", en: "Poached Egg" }, price: 20.00 }
                ]
            }
        ]
    },
    {
        id: "snd-roastbeef",
        category: "sandwiches",
        name: {
            tr: "Rozbifli & Cheddarlı Baget",
            en: "Roast Beef & Cheddar Baguette"
        },
        description: {
            tr: "Fırınlanmış ince rozbif dilimleri, eritilmiş cheddar peyniri, karamelize soğan, roka ve ballı hardal sos.",
            en: "Oven-roasted beef slices, melted mature cheddar, caramelized onions, wild arugula, and honey mustard sauce."
        },
        price: 175.00,
        image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?q=80&w=600&auto=format&fit=crop",
        tags: [],
        specs: {
            calories: "530 kcal",
            prepTime: "6 dk",
            protein: "32g"
        },
        customizations: [
            {
                id: "bread",
                title: { tr: "Ekmek Tercihi", en: "Bread Preference" },
                type: "radio",
                options: [
                    { name: { tr: "Beyaz Baget Ekmek", en: "White Baguette" }, price: 0 },
                    { name: { tr: "Kepekli Baget Ekmek", en: "Whole Wheat Baguette" }, price: 0 },
                    { name: { tr: "Glutensiz Ekmek", en: "Gluten-Free Bread" }, price: 20.00 }
                ]
            },
            {
                id: "extras",
                title: { tr: "Ekstralar", en: "Extras" },
                type: "checkbox",
                options: [
                    { name: { tr: "Ekstra Cheddar Peyniri", en: "Extra Cheddar Cheese" }, price: 25.00 },
                    { name: { tr: "Karamelize Soğan", en: "Caramelized Onions" }, price: 15.00 }
                ]
            }
        ]
    },
    {
        id: "snd-trufflemushroom",
        category: "sandwiches",
        name: {
            tr: "Trüflü Mantar & Mozzarella Tost",
            en: "Truffle Mushroom Mozzarella Toast"
        },
        description: {
            tr: "Trüf yağı ile sotelenmiş kestane mantarları, taze mozzarella, kekik ve fesleğenli köy ekmeğinde sıcak tost.",
            en: "Chestnut mushrooms sautéed with white truffle oil, fresh mozzarella, thyme, and basil on grilled rustic bread."
        },
        price: 160.00,
        image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=600&auto=format&fit=crop",
        tags: ["vegan"],
        specs: {
            calories: "440 kcal",
            prepTime: "5 dk",
            protein: "15g"
        },
        customizations: [
            {
                id: "bread",
                title: { tr: "Ekmek Tercihi", en: "Bread Preference" },
                type: "radio",
                options: [
                    { name: { tr: "Köy Ekmeği", en: "Rustic Village Bread" }, price: 0 },
                    { name: { tr: "Glutensiz Ekmek", en: "Gluten-Free Bread" }, price: 20.00 }
                ]
            },
            {
                id: "extras",
                title: { tr: "Ekstralar", en: "Extras" },
                type: "checkbox",
                options: [
                    { name: { tr: "Ekstra Mozzarella", en: "Extra Mozzarella" }, price: 30.00 },
                    { name: { tr: "Kurutulmuş Domates", en: "Sun-dried Tomatoes" }, price: 15.00 }
                ]
            }
        ]
    }
];

// App Configuration & State Management
let appState = {
    lang: localStorage.getItem("laura_lang") || "tr", // "tr" or "en"
    theme: localStorage.getItem("laura_theme") || "dark", // "dark" or "light"
    currentCategory: "all",
    searchQuery: "",
    cart: JSON.parse(localStorage.getItem("laura_cart")) || [],
    selectedItemForModal: null,
    modalQty: 1
};

// UI Cache elements
const elements = {
    body: document.body,
    langToggle: document.getElementById("lang-toggle"),
    themeToggle: document.getElementById("theme-toggle"),
    menuSearch: document.getElementById("menu-search"),
    searchClear: document.getElementById("search-clear"),
    categoryBtns: document.querySelectorAll(".category-btn"),
    menuGrid: document.getElementById("menu-items-grid"),
    emptyState: document.getElementById("empty-state-view"),
    
    // Modal selectors
    detailModal: document.getElementById("detail-modal"),
    modalClose: document.getElementById("modal-close"),
    modalItemImg: document.getElementById("modal-item-img"),
    modalItemTags: document.getElementById("modal-item-tags"),
    modalItemName: document.getElementById("modal-item-name"),
    modalItemPrice: document.getElementById("modal-item-price"),
    modalItemDesc: document.getElementById("modal-item-description"),
    modalItemSpecs: document.getElementById("modal-item-specs"),
    modalCustomization: document.getElementById("modal-customization"),
    customOptionsList: document.getElementById("custom-options-list"),
    customerNote: document.getElementById("item-customer-note"),
    modalQtyMinus: document.getElementById("modal-qty-minus"),
    modalQtyPlus: document.getElementById("modal-qty-plus"),
    modalQtyNumber: document.getElementById("modal-qty-number"),
    modalAddToCartBtn: document.getElementById("modal-add-to-cart-btn"),
    modalBtnSubtotal: document.getElementById("modal-btn-subtotal"),

    // Cart elements
    floatingCart: document.getElementById("floating-cart"),
    cartBadgeCount: document.getElementById("cart-badge-count"),
    cartDrawer: document.getElementById("cart-drawer"),
    cartDrawerOverlay: document.getElementById("cart-drawer-overlay"),
    drawerClose: document.getElementById("drawer-close"),
    drawerEmpty: document.getElementById("drawer-empty"),
    cartItemsList: document.getElementById("cart-items-list"),
    cartSummarySection: document.getElementById("cart-summary-section"),
    summarySubtotal: document.getElementById("summary-subtotal"),
    summaryTotal: document.getElementById("summary-total"),
    drawerTableSection: document.getElementById("drawer-table-section"),
    tableNumberInput: document.getElementById("table-number-input"),
    drawerFooterSection: document.getElementById("drawer-footer-section"),
    drawerClearAll: document.getElementById("drawer-clear-all"),
    drawerSubmitBtn: document.getElementById("drawer-submit-btn"),
    drawerItemCountSub: document.getElementById("drawer-item-count-sub"),

    // Toast elements
    toastNotif: document.getElementById("toast-notif"),
    toastMsg: document.getElementById("toast-msg")
};

// Initialize Application
function initApp() {
    setupTheme();
    setupLanguage();
    renderMenu();
    updateCartUI();
    setupEventListeners();
}

// -------------------------------------------------------------
// Core UI State Managers
// -------------------------------------------------------------

function setupTheme() {
    if (appState.theme === "light") {
        elements.body.classList.remove("dark-theme");
        elements.body.classList.add("light-theme");
    } else {
        elements.body.classList.remove("light-theme");
        elements.body.classList.add("dark-theme");
    }
}

function setupLanguage() {
    document.querySelectorAll("[data-tr], [data-en]").forEach(el => {
        const text = appState.lang === "tr" ? el.getAttribute("data-tr") : el.getAttribute("data-en");
        if (text) el.textContent = text;
    });

    document.querySelectorAll("[data-tr-placeholder], [data-en-placeholder]").forEach(el => {
        const placeholder = appState.lang === "tr" ? el.getAttribute("data-tr-placeholder") : el.getAttribute("data-en-placeholder");
        if (placeholder) el.setAttribute("placeholder", placeholder);
    });

    elements.langToggle.querySelector(".lang-text").textContent = appState.lang === "tr" ? "EN" : "TR";
    document.documentElement.lang = appState.lang;
}

// -------------------------------------------------------------
// Menu Rendering and Filtering
// -------------------------------------------------------------

function renderMenu() {
    elements.menuGrid.innerHTML = "";
    
    // Filter items based on category and search query
    const filteredItems = MENU_DATA.filter(item => {
        const matchCategory = appState.currentCategory === "all" || item.category === appState.currentCategory;
        
        const trQuery = (item.name.tr + " " + item.description.tr).toLowerCase();
        const enQuery = (item.name.en + " " + item.description.en).toLowerCase();
        const query = appState.searchQuery.toLowerCase();
        
        const matchSearch = !query || trQuery.includes(query) || enQuery.includes(query);
        
        return matchCategory && matchSearch;
    });

    if (filteredItems.length === 0) {
        elements.emptyState.classList.remove("hidden");
        elements.menuGrid.classList.add("hidden");
        return;
    }

    elements.emptyState.classList.add("hidden");
    elements.menuGrid.classList.remove("hidden");

    filteredItems.forEach(item => {
        const card = document.createElement("div");
        card.className = "menu-card";
        card.setAttribute("data-id", item.id);
        card.style.animation = "slide-up 0.4s ease";

        // Badges HTML
        let badgesHtml = "";
        item.tags.forEach(tag => {
            const label = getTagLabel(tag);
            badgesHtml += `<span class="item-badge ${tag}">${label}</span>`;
        });

        // Price formatting
        const formattedPrice = `${item.price.toFixed(2)} ₺`;
        const name = appState.lang === "tr" ? item.name.tr : item.name.en;
        const description = appState.lang === "tr" ? item.description.tr : item.description.en;

        // Visual characteristics/metrics based on category
        let metricsHtml = "";
        if (item.category === "coffees") {
            metricsHtml = `
                <div class="metric-item"><i class="fa-solid fa-fire-flame-simple"></i> <span>${item.specs.calories}</span></div>
                <div class="metric-item"><i class="fa-solid fa-mug-hot"></i> <span>${item.specs.caffeine.split('/')[appState.lang === 'tr' ? 0 : 1].trim()}</span></div>
            `;
        } else if (item.category === "desserts") {
            metricsHtml = `
                <div class="metric-item"><i class="fa-solid fa-fire-flame-simple"></i> <span>${item.specs.calories}</span></div>
                <div class="metric-item"><i class="fa-solid fa-cubes-stacked"></i> <span>${item.specs.sugar.split('/')[appState.lang === 'tr' ? 0 : 1].trim()}</span></div>
            `;
        } else if (item.category === "sandwiches") {
            metricsHtml = `
                <div class="metric-item"><i class="fa-solid fa-fire-flame-simple"></i> <span>${item.specs.calories}</span></div>
                <div class="metric-item"><i class="fa-solid fa-dumbbell"></i> <span>${item.specs.protein} Pro</span></div>
            `;
        } else if (item.category === "teas") {
            metricsHtml = `
                <div class="metric-item"><i class="fa-solid fa-clock"></i> <span>${item.specs.prepTime}</span></div>
                <div class="metric-item"><i class="fa-solid fa-leaf"></i> <span>${item.specs.caffeine.split('/')[appState.lang === 'tr' ? 0 : 1].trim()}</span></div>
            `;
        }

        card.innerHTML = `
            <div class="menu-card-image">
                <div class="item-badge-wrapper">${badgesHtml}</div>
                <img src="${item.image}" alt="${name}" loading="lazy">
            </div>
            <div class="menu-card-details">
                <div class="menu-card-header">
                    <h3 class="menu-card-title">${name}</h3>
                    <span class="menu-card-price">${formattedPrice}</span>
                </div>
                <p class="menu-card-desc">${description}</p>
                <div class="menu-card-footer">
                    <div class="menu-card-metrics">${metricsHtml}</div>
                    <button class="add-quick-btn" aria-label="Quick Add to Cart">
                        <i class="fa-solid fa-plus"></i>
                    </button>
                </div>
            </div>
        `;

        // Card Click Listener (for details modal)
        card.addEventListener("click", (e) => {
            // Prevent modal opening when clicking the quick add button
            if (e.target.closest(".add-quick-btn")) {
                e.stopPropagation();
                addQuickToCart(item);
                return;
            }
            openItemModal(item);
        });

        elements.menuGrid.appendChild(card);
    });
}

function getTagLabel(tag) {
    const labels = {
        chef: { tr: "Şefin Seçimi", en: "Chef's Choice" },
        vegan: { tr: "Vegan", en: "Vegan" },
        "gluten-free": { tr: "Glutensiz", en: "Gluten-Free" },
        spicy: { tr: "Acı", en: "Spicy" }
    };
    return labels[tag] ? (appState.lang === "tr" ? labels[tag].tr : labels[tag].en) : tag;
}

// -------------------------------------------------------------
// Quick Add Feature
// -------------------------------------------------------------

function addQuickToCart(item) {
    // Generate order item with default first options
    const selectedCustomizations = [];
    
    if (item.customizations) {
        item.customizations.forEach(group => {
            if (group.type === "radio" && group.options.length > 0) {
                // Preselect the first radio option (typically free/default)
                selectedCustomizations.push({
                    groupId: group.id,
                    groupTitle: group.title,
                    optionName: group.options[0].name,
                    price: group.options[0].price
                });
            }
        });
    }

    const cartItem = {
        id: item.id + "_" + Date.now(), // Unique identifier in cart
        itemId: item.id,
        name: item.name,
        price: item.price,
        image: item.image,
        qty: 1,
        customizations: selectedCustomizations,
        note: ""
    };

    appState.cart.push(cartItem);
    saveCart();
    updateCartUI();
    showToast(
        appState.lang === "tr" ? `${item.name.tr} taslağa eklendi!` : `${item.name.en} added to draft!`,
        "success"
    );
}

// -------------------------------------------------------------
// Detailed Item Modal
// -------------------------------------------------------------

function openItemModal(item) {
    appState.selectedItemForModal = item;
    appState.modalQty = 1;
    
    elements.modalItemImg.src = item.image;
    elements.modalItemImg.alt = appState.lang === "tr" ? item.name.tr : item.name.en;
    elements.modalItemName.textContent = appState.lang === "tr" ? item.name.tr : item.name.en;
    elements.modalItemDesc.textContent = appState.lang === "tr" ? item.description.tr : item.description.en;
    
    // Badges inside modal
    elements.modalItemTags.innerHTML = "";
    item.tags.forEach(tag => {
        const label = getTagLabel(tag);
        elements.modalItemTags.innerHTML += `<span class="item-badge ${tag}">${label}</span>`;
    });

    // Specs grid inside modal
    elements.modalItemSpecs.innerHTML = "";
    Object.entries(item.specs).forEach(([key, val]) => {
        let labelText = key;
        if (key === "calories") labelText = appState.lang === "tr" ? "Kalori" : "Calories";
        if (key === "prepTime") labelText = appState.lang === "tr" ? "Süre" : "Time";
        if (key === "caffeine") labelText = appState.lang === "tr" ? "Kafein" : "Caffeine";
        if (key === "sugar") labelText = appState.lang === "tr" ? "Şeker" : "Sugar";
        if (key === "protein") labelText = appState.lang === "tr" ? "Protein" : "Protein";

        const valText = val.includes("/") ? val.split("/")[appState.lang === "tr" ? 0 : 1].trim() : val;

        elements.modalItemSpecs.innerHTML += `
            <div class="spec-item">
                <span class="spec-val">${valText}</span>
                <span class="spec-lbl">${labelText}</span>
            </div>
        `;
    });

    // Customization Builder
    elements.customOptionsList.innerHTML = "";
    if (!item.customizations || item.customizations.length === 0) {
        elements.modalCustomization.classList.add("hidden");
    } else {
        elements.modalCustomization.classList.remove("hidden");
        
        // Translate Header
        elements.modalCustomization.querySelector("h3").textContent = appState.lang === "tr" ? "Tercihleriniz" : "Your Preferences";

        item.customizations.forEach(group => {
            const groupWrapper = document.createElement("div");
            groupWrapper.className = "custom-group-wrapper";
            groupWrapper.style.marginBottom = "14px";
            
            const groupTitle = appState.lang === "tr" ? group.title.tr : group.title.en;
            groupWrapper.innerHTML = `<h4 style="font-size: 0.82rem; margin-bottom: 6px; color: var(--text-secondary); text-transform: uppercase;">${groupTitle}</h4>`;
            
            group.options.forEach((opt, optIndex) => {
                const optName = appState.lang === "tr" ? opt.name.tr : opt.name.en;
                const priceFormatted = opt.price > 0 ? `+${opt.price.toFixed(2)} ₺` : (appState.lang === "tr" ? "Ücretsiz" : "Free");
                
                const customRow = document.createElement("label");
                customRow.className = "custom-row";
                
                const isSelected = group.type === "radio" && optIndex === 0 ? "checked" : "";
                
                customRow.innerHTML = `
                    <div class="custom-row-left">
                        <input type="${group.type}" 
                               name="custom_${group.id}" 
                               class="custom-input-option"
                               data-group-id="${group.id}"
                               data-group-title-tr="${group.title.tr}"
                               data-group-title-en="${group.title.en}"
                               data-opt-name-tr="${opt.name.tr}"
                               data-opt-name-en="${opt.name.en}"
                               data-price="${opt.price}"
                               ${isSelected}>
                        <span>${optName}</span>
                    </div>
                    <span class="custom-opt-price">${priceFormatted}</span>
                `;

                // Update pricing when option values change
                customRow.querySelector("input").addEventListener("change", calculateModalPrice);
                
                groupWrapper.appendChild(customRow);
            });

            elements.customOptionsList.appendChild(groupWrapper);
        });
    }

    elements.customerNote.value = "";
    elements.modalQtyNumber.textContent = appState.modalQty;

    calculateModalPrice();

    elements.detailModal.classList.remove("hidden");
    elements.body.style.overflow = "hidden"; // Prevent scrolling behind
}

function calculateModalPrice() {
    if (!appState.selectedItemForModal) return;
    
    let basePrice = appState.selectedItemForModal.price;
    let extraCosts = 0;

    // Sum options costs
    const optionInputs = elements.customOptionsList.querySelectorAll("input:checked");
    optionInputs.forEach(input => {
        extraCosts += parseFloat(input.getAttribute("data-price") || 0);
    });

    const itemUnitSubtotal = basePrice + extraCosts;
    const finalSubtotal = itemUnitSubtotal * appState.modalQty;

    elements.modalItemPrice.textContent = `${itemUnitSubtotal.toFixed(2)} ₺`;
    elements.modalBtnSubtotal.textContent = `${finalSubtotal.toFixed(2)} ₺`;
}

function closeModal() {
    elements.detailModal.classList.add("hidden");
    elements.body.style.overflow = "";
    appState.selectedItemForModal = null;
}

// -------------------------------------------------------------
// Cart / Order Draft Drawer Management
// -------------------------------------------------------------

function getSelectedModalCustomizations() {
    const selected = [];
    const optionInputs = elements.customOptionsList.querySelectorAll("input:checked");
    
    optionInputs.forEach(input => {
        selected.push({
            groupId: input.getAttribute("data-group-id"),
            groupTitle: {
                tr: input.getAttribute("data-group-title-tr"),
                en: input.getAttribute("data-group-title-en")
            },
            optionName: {
                tr: input.getAttribute("data-opt-name-tr"),
                en: input.getAttribute("data-opt-name-en")
            },
            price: parseFloat(input.getAttribute("data-price") || 0)
        });
    });

    return selected;
}

function saveCart() {
    localStorage.setItem("laura_cart", JSON.stringify(appState.cart));
}

function updateCartUI() {
    const totalCount = appState.cart.reduce((sum, item) => sum + item.qty, 0);
    
    // Floating button badge count
    if (totalCount > 0) {
        elements.cartBadgeCount.textContent = totalCount;
        elements.cartBadgeCount.classList.remove("hidden");
        elements.floatingCart.classList.add("active");
    } else {
        elements.cartBadgeCount.classList.add("hidden");
        elements.floatingCart.classList.remove("active");
    }

    elements.drawerItemCountSub.textContent = appState.lang === "tr" 
        ? `${totalCount} ürün seçildi` 
        : `${totalCount} items selected`;

    // Drawer list rendering
    if (appState.cart.length === 0) {
        elements.drawerEmpty.classList.remove("hidden");
        elements.cartItemsList.classList.add("hidden");
        elements.cartSummarySection.classList.add("hidden");
        elements.drawerTableSection.classList.add("hidden");
        elements.drawerFooterSection.classList.add("hidden");
        return;
    }

    elements.drawerEmpty.classList.add("hidden");
    elements.cartItemsList.classList.remove("hidden");
    elements.cartSummarySection.classList.remove("hidden");
    elements.drawerTableSection.classList.remove("hidden");
    elements.drawerFooterSection.classList.remove("hidden");

    elements.cartItemsList.innerHTML = "";
    
    let subtotal = 0;

    appState.cart.forEach(cartItem => {
        // Calculate unit price including options
        const unitOptionsPrice = cartItem.customizations.reduce((sum, opt) => sum + opt.price, 0);
        const itemUnitPrice = cartItem.price + unitOptionsPrice;
        const rowTotalPrice = itemUnitPrice * cartItem.qty;
        subtotal += rowTotalPrice;

        const row = document.createElement("div");
        row.className = "cart-item-row";
        
        // Customizations details line
        let customizationsText = "";
        if (cartItem.customizations && cartItem.customizations.length > 0) {
            customizationsText = cartItem.customizations.map(opt => {
                const optName = appState.lang === "tr" ? opt.optionName.tr : opt.optionName.en;
                return optName;
            }).join(", ");
        }

        const name = appState.lang === "tr" ? cartItem.name.tr : cartItem.name.en;
        const noteBadge = cartItem.note ? `<div class="cart-item-note"><i class="fa-regular fa-comment"></i> ${cartItem.note}</div>` : "";

        row.innerHTML = `
            <img src="${cartItem.image}" alt="${name}" class="cart-item-img">
            <div class="cart-item-details">
                <h4>${name}</h4>
                ${customizationsText ? `<div class="cart-item-customizations">${customizationsText}</div>` : ""}
                ${noteBadge}
                <div class="cart-item-price-qty">
                    <span class="cart-item-price">${rowTotalPrice.toFixed(2)} ₺</span>
                    <div class="cart-qty-ctrl">
                        <button class="cart-qty-btn minus-qty" data-id="${cartItem.id}"><i class="fa-solid fa-minus"></i></button>
                        <span class="cart-qty-num">${cartItem.qty}</span>
                        <button class="cart-qty-btn plus-qty" data-id="${cartItem.id}"><i class="fa-solid fa-plus"></i></button>
                    </div>
                </div>
            </div>
        `;

        elements.cartItemsList.appendChild(row);
    });

    elements.summarySubtotal.textContent = `${subtotal.toFixed(2)} ₺`;
    elements.summaryTotal.textContent = `${subtotal.toFixed(2)} ₺`;
}

function handleCartQuantity(cartItemId, increment) {
    const itemIndex = appState.cart.findIndex(i => i.id === cartItemId);
    if (itemIndex === -1) return;

    if (increment) {
        appState.cart[itemIndex].qty += 1;
    } else {
        appState.cart[itemIndex].qty -= 1;
        if (appState.cart[itemIndex].qty <= 0) {
            // Remove item
            appState.cart.splice(itemIndex, 1);
        }
    }

    saveCart();
    updateCartUI();
}

function toggleCartDrawer(open) {
    if (open) {
        elements.cartDrawer.classList.add("active");
        elements.cartDrawerOverlay.classList.add("active");
        elements.body.style.overflow = "hidden";
        updateCartUI();
    } else {
        elements.cartDrawer.classList.remove("active");
        elements.cartDrawerOverlay.classList.remove("active");
        elements.body.style.overflow = "";
    }
}

// -------------------------------------------------------------
// Toast Notification
// -------------------------------------------------------------

let toastTimeout1;
let toastTimeout2;

function showToast(message, type = "success") {
    elements.toastMsg.textContent = message;
    
    const icon = elements.toastNotif.querySelector(".toast-icon");
    if (type === "success") {
        icon.className = "fa-solid fa-circle-check toast-icon";
        icon.style.color = "var(--success)";
    } else if (type === "warning") {
        icon.className = "fa-solid fa-triangle-exclamation toast-icon";
        icon.style.color = "var(--accent)";
    } else {
        icon.className = "fa-solid fa-circle-info toast-icon";
        icon.style.color = "var(--text-secondary)";
    }

    elements.toastNotif.classList.remove("hidden");
    // Forces reflow for animation restart
    elements.toastNotif.offsetWidth;
    elements.toastNotif.classList.add("active");

    clearTimeout(toastTimeout1);
    clearTimeout(toastTimeout2);

    toastTimeout1 = setTimeout(() => {
        elements.toastNotif.classList.remove("active");
        toastTimeout2 = setTimeout(() => elements.toastNotif.classList.add("hidden"), 300);
    }, 2000);
}

// -------------------------------------------------------------
// WhatsApp Message Builder / Mock Sender
// -------------------------------------------------------------

function sendOrderToWaiter() {
    if (appState.cart.length === 0) return;

    const tableNum = elements.tableNumberInput.value.trim();
    
    // Header for the message
    let message = appState.lang === "tr" 
        ? `*L'Aura Café & Bistro - Sipariş Taslağı*\n`
        : `*L'Aura Café & Bistro - Order Draft*\n`;

    if (tableNum) {
        message += appState.lang === "tr"
            ? `📍 *Masa No:* ${tableNum}\n`
            : `📍 *Table No:* ${tableNum}\n`;
    }
    
    message += `---------------------------------\n`;

    let total = 0;

    appState.cart.forEach(item => {
        const unitOptionsPrice = item.customizations.reduce((sum, opt) => sum + opt.price, 0);
        const itemUnitPrice = item.price + unitOptionsPrice;
        const itemTotalPrice = itemUnitPrice * item.qty;
        total += itemTotalPrice;

        const name = appState.lang === "tr" ? item.name.tr : item.name.en;
        message += `• *${item.qty}x ${name}* (${itemUnitPrice.toFixed(2)} ₺)\n`;
        
        // Custom options lines
        if (item.customizations.length > 0) {
            const optsLine = item.customizations.map(opt => {
                const optName = appState.lang === "tr" ? opt.optionName.tr : opt.optionName.en;
                return `  - ${optName}`;
            }).join("\n");
            message += `${optsLine}\n`;
        }

        // Add customer notes if they exist
        if (item.note) {
            message += appState.lang === "tr"
                ? `  _(Not: ${item.note})_\n`
                : `  _(Note: ${item.note})_\n`;
        }
    });

    message += `---------------------------------\n`;
    message += appState.lang === "tr"
        ? `💰 *Toplam Tutar:* ${total.toFixed(2)} ₺`
        : `💰 *Total Amount:* ${total.toFixed(2)} ₺`;

    // Encode message for URL
    const encodedMessage = encodeURIComponent(message);
    
    // Standard mock WhatsApp endpoint. 
    // In production, you'd send to the business phone. For GitHub demonstration, we link to a placeholder or API helper.
    const whatsappUrl = `https://api.whatsapp.com/send?text=${encodedMessage}`;
    
    window.open(whatsappUrl, "_blank");
}

// -------------------------------------------------------------
// Interactive Event Listeners
// -------------------------------------------------------------

function setupEventListeners() {
    // Language Toggle
    elements.langToggle.addEventListener("click", () => {
        appState.lang = appState.lang === "tr" ? "en" : "tr";
        localStorage.setItem("laura_lang", appState.lang);
        setupLanguage();
        renderMenu();
        updateCartUI();
        showToast(
            appState.lang === "tr" ? "Dil Türkçe olarak değiştirildi." : "Language changed to English.",
            "info"
        );
    });

    // Theme Toggle
    elements.themeToggle.addEventListener("click", () => {
        appState.theme = appState.theme === "dark" ? "light" : "dark";
        localStorage.setItem("laura_theme", appState.theme);
        setupTheme();
    });

    // Real-time Search
    elements.menuSearch.addEventListener("input", (e) => {
        appState.searchQuery = e.target.value;
        if (appState.searchQuery.trim().length > 0) {
            elements.searchClear.style.display = "block";
        } else {
            elements.searchClear.style.display = "none";
        }
        renderMenu();
    });

    // Clear Search Input
    elements.searchClear.addEventListener("click", () => {
        elements.menuSearch.value = "";
        appState.searchQuery = "";
        elements.searchClear.style.display = "none";
        renderMenu();
    });

    // Category button filters
    elements.categoryBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            elements.categoryBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            appState.currentCategory = btn.getAttribute("data-category");
            renderMenu();
        });
    });

    // Modal close triggers
    elements.modalClose.addEventListener("click", closeModal);
    elements.detailModal.addEventListener("click", (e) => {
        if (e.target === elements.detailModal) closeModal();
    });

    // Modal Qty adjustments
    elements.modalQtyMinus.addEventListener("click", () => {
        if (appState.modalQty > 1) {
            appState.modalQty -= 1;
            elements.modalQtyNumber.textContent = appState.modalQty;
            calculateModalPrice();
        }
    });

    elements.modalQtyPlus.addEventListener("click", () => {
        appState.modalQty += 1;
        elements.modalQtyNumber.textContent = appState.modalQty;
        calculateModalPrice();
    });

    // Add to Cart from Detail Modal
    elements.modalAddToCartBtn.addEventListener("click", () => {
        if (!appState.selectedItemForModal) return;

        const customizations = getSelectedModalCustomizations();
        
        // Sum prices
        const optionsSum = customizations.reduce((sum, opt) => sum + opt.price, 0);
        const item = appState.selectedItemForModal;

        const cartItem = {
            id: item.id + "_" + Date.now(), // unique item instance id
            itemId: item.id,
            name: item.name,
            price: item.price,
            image: item.image,
            qty: appState.modalQty,
            customizations: customizations,
            note: elements.customerNote.value.trim()
        };

        appState.cart.push(cartItem);
        saveCart();
        updateCartUI();
        closeModal();

        showToast(
            appState.lang === "tr" ? "Ürün taslağa eklendi!" : "Item added to draft!",
            "success"
        );
    });

    // Drawer triggers
    elements.floatingCart.addEventListener("click", () => toggleCartDrawer(true));
    elements.drawerClose.addEventListener("click", () => toggleCartDrawer(false));
    elements.cartDrawerOverlay.addEventListener("click", () => toggleCartDrawer(false));

    // Cart list quantity modifiers (Event delegation)
    elements.cartItemsList.addEventListener("click", (e) => {
        const minusBtn = e.target.closest(".minus-qty");
        const plusBtn = e.target.closest(".plus-qty");

        if (minusBtn) {
            const id = minusBtn.getAttribute("data-id");
            handleCartQuantity(id, false);
        }
        if (plusBtn) {
            const id = plusBtn.getAttribute("data-id");
            handleCartQuantity(id, true);
        }
    });

    // Clear entire cart
    elements.drawerClearAll.addEventListener("click", () => {
        if (confirm(appState.lang === "tr" ? "Sipariş taslağınızı temizlemek istediğinizden emin misiniz?" : "Are you sure you want to clear your order draft?")) {
            appState.cart = [];
            saveCart();
            updateCartUI();
            showToast(
                appState.lang === "tr" ? "Taslak temizlendi." : "Draft cleared.",
                "info"
            );
        }
    });

    // Order checkout trigger
    elements.drawerSubmitBtn.addEventListener("click", sendOrderToWaiter);
}

// Start App when script is loaded
document.addEventListener("DOMContentLoaded", initApp);
// Direct call for fail-safe initialization if DOMContentLoaded already fired
if (document.readyState === "interactive" || document.readyState === "complete") {
    initApp();
}
