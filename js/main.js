// Structured Structured Data / Menu Database from Spec
const menuData = [
    {name: 'Zapečena teleća rebra (500gr)', description: null, price: '16,00 €', category: 'Najprodavanije'},
    {name: 'Teleći ribić sa pire krompirom (600gr)', description: null, price: '14,00 €', category: 'Najprodavanije'},
    {name: 'Risotto sa gamborima i šafranom (400gr)', description: null, price: '14,00 €', category: 'Najprodavanije'},
    {name: 'Lignje na žaru (550gr)', description: null, price: '14,00 €', category: 'Najprodavanije'},
    
    {name: 'Gurmanski doručak za 2 osobe (950gr)', description: 'Sastav: Dimljena kobasica, njeguška barena, pohovana piletina, svinjski file na žaru, kajgana na slanom wafflu, jaja pržena, mix zelene salate i cherry', price: '16,90 €', category: 'Doručak (do 12:30h)'},
    {name: 'Diplomat doručak za 2 osobe (600gr)', description: 'Sastav: Jaja, omlet sa tikvicama, slanina, dimljena kobasica, pohovani kačkavalj, šopska salata, pomfrit', price: '11,90 €', category: 'Doručak (do 12:30h)'},
    {name: 'Specijal doručak (550gr)', description: 'Sastav: Njeguška kobasica, jaja, pileći stapić, priganice, suvi svinjski vrat, sir, pomfrit, ajvar', price: '6,90 €', category: 'Doručak (do 12:30h)'},
    {name: 'Kajgana na slanom waflu sa cheddar sirom (300gr)', description: 'Sastav: Jaja, slana waffla, cheddar sir', price: '6,50 €', category: 'Doručak (do 12:30h)'},
    {name: 'Omlet sa pršutom i sirom (350gr)', description: 'Sastav: Jaja, sir, pršuta', price: '5,50 €', category: 'Doručak (do 12:30h)'},

    {name: 'Tartar biftek (200gr)', description: 'Sastav: Junetina, začini', price: '14,00 €', category: 'Hladna i topla predjela'},
    {name: 'Rolnice od bifteka prelivene puterom od bundeve (300gr)', description: 'Sastav: Rolnice od sočnog bifteka, punjene sirom, prelivene bogatim puterom od bundeve', price: '12,00 €', category: 'Hladna i topla predjela'},
    {name: 'Salata sa pohovanom piletinom (350gr)', description: 'Sastav: Zelena salata, krastavac, cherry, piletina', price: '9,00 €', category: 'Hladna i topla predjela'},
    {name: 'Caesar salata (350gr)', description: 'Sastav: Zelena salata, cherry paradajz, piletina, pančeta, Caesar dressing, krutoni', price: '9,00 €', category: 'Hladna i topla predjela'},
    {name: 'Grčka salata sa ćuretinom', description: 'Sastav: Ćuretina, paradajz, krastavac, luk crveni, masline, feta, origano', price: '9,00 €', category: 'Hladna i topla predjela'},
    {name: 'Pohovani kačkavalj (300gr)', description: 'Sastav: Kačkavalj, prezla, jaja, tartar sos', price: '6,00 €', category: 'Hladna i topla predjela'},
    {name: 'Lepinja', description: 'Sastav: Mekana, topla lepinja, sa hrskavom koricom', price: '1,00 €', category: 'Hladna i topla predjela'},

    {name: 'Riblja čorba (300ml)', description: 'Sastav: Ukusna i pikantna riblja čorba, kuvana od svježe ribe i povrća', price: '5,00 €', category: 'Supe i čorbe'},
    {name: 'Teleća čorba (300ml)', description: 'Sastav: Tradicionalna, gusta teleća čorba sa mekim mesom i povrćem', price: '4,90 €', category: 'Supe i čorbe'},
    {name: 'Potaž od povrća (300ml)', description: 'Sastav: Topla, kremasta supa od povrća, bogatog ukusa', price: '4,50 €', category: 'Supe i čorbe'},
    {name: 'Goveđa supa sa rezancima (300ml)', description: 'Sastav: Aromatična, topla goveđa supa sa domaćim rezancima', price: '4,00 €', category: 'Supe i čorbe'},

    {name: 'Pizza Quattro formaggio srednja (400gr)', description: 'Sastav: Gauda, gorgonzola, mozzarella, parmezan, pelat, origano', price: '7,50 €', category: 'Pizza'},
    {name: 'Pizza Diavolo srednja (400gr)', description: 'Sastav: Kulen, gauda, pelat, origano, feferonke', price: '7,50 €', category: 'Pizza'},
    {name: 'Pizza Capricciosa srednja (400gr)', description: 'Sastav: Šunka, šampinjoni gauda, pelat, origano', price: '6,50 €', category: 'Pizza'},

    {name: 'Biftek u maslinovom ulju i aceto balzamicu (500gr)', description: 'Prilog: Pečeni krompir', price: '27,00 €', category: 'Jela od mesa'},
    {name: 'Biftek na žaru (500gr)', description: 'Prilog: Pečeni krompir', price: '25,00 €', category: 'Jela od mesa'},
    {name: 'Teleći obrazi u vrancu vinu sa pire krompirom (600gr)', description: 'Sastav: Bogato i nježno jelo, teleći obrazi kuvani u crvenom vinu Vranac, servirani uz kremasti pire krompir', price: '16,00 €', category: 'Jela od mesa'},
    {name: 'Juneći repovi u sopstvenom sosu (600gr)', description: 'Prilog: Pire krompir', price: '16,00 €', category: 'Jela od mesa'},
    {name: 'Zapečena teleća rebra (500gr)', description: 'Prilog: Pire krompir', price: '16,00 €', category: 'Jela od mesa'},
    {name: 'Teleći ribić sa pire krompirom (600gr)', description: 'Sastav: Teleći ribić, pire, začini', price: '14,00 €', category: 'Jela od mesa'},
    {name: 'Svinjski file sa aromatičnim njokama (500gr)', description: 'Sastav: File svinjski, njoke, aromatični začini', price: '14,00 €', category: 'Jela od mesa'},
    {name: 'Njeguški steak punjen pršutom i sirom (500gr)', description: 'Prilog: Pečeni krompir', price: '13,90 €', category: 'Jela od mesa'},
    {name: 'Zapečeni svinjski vrat sa pire krompirom (500gr)', description: 'Sastav: Sočan svinjski vrat, zapečen u rerni sa začinima, serviran uz kremasti pire krompir', price: '13,50 €', category: 'Jela od mesa'},
    {name: 'Ćuretina sa mlincima', description: 'Sastav: Gorgonzola, mozzarella, parmezan, mlinci, ćuretina (450gr)', price: '12,50 €', category: 'Jela od mesa'},
    {name: 'Punjena piletina sa kulenom, ajvarom i feta sirom', description: 'Sastav: Prelivena gorgonzola sosom. Prilog: Pečeni krompir (450gr)', price: '12,00 €', category: 'Jela od mesa'},
    {name: 'Punjena piletina sa spanaćem i parmezan sirom', description: 'Sastav: Prelivena gorgonzola sosom. Prilog: Njoke (450gr)', price: '12,00 €', category: 'Jela od mesa'},

    {name: 'Punjene lignje sa gamborima i mozzarellom (550gr)', description: 'Prilog: Dalmatinsko varivo', price: '20,00 €', category: 'Jela od ribe'},
    {name: 'File brancina (550gr)', description: 'Prilog: Dalmatinsko varivo', price: '19,00 €', category: 'Jela od ribe'},
    {name: 'Tuna steak na kikiriki puteru (550gr)', description: 'Prilog: Grilovano povrće', price: '19,00 €', category: 'Jela od ribe'},
    {name: 'Losoos na žaru (400gr)', description: 'Prilog: Grilovano povrće', price: '19,00 €', category: 'Jela od ribe'},
    {name: 'Lignje na žaru (550gr)', description: 'Prilog: Dalmatinsko varivo', price: '14,00 €', category: 'Jela od ribe'},

    {name: 'Risotto sa gamborima i šafranom (400gr)', description: 'Sastav: Kremasti risotto sa sočnim gamborima i prefinjenim, aromatičnim šafranom', price: '14,00 €', category: 'Paste i risotta'},
    {name: 'Tagliarini sa morskim plodovima (400gr)', description: 'Sastav: Domaći, tanki tagliarini sa bogatom mješavinom svježih morskih plodova u aromatičnom sosu', price: '13,50 €', category: 'Paste i risotta'},
    {name: 'Risotto sa vrgnjem i teletinom (100gr)', description: 'Sastav: Teletina, povrće, pelat', price: '12,00 €', category: 'Paste i risotta'},
    {name: 'Penne sa piletinom (400gr)', description: 'Sastav: Povrće, piletina, penne, neutralna pavlaka', price: '10,00 €', category: 'Paste i risotta'},
    {name: 'Spaghetti carbonara (400gr)', description: 'Sastav: Pančeta, jaje, grano padano', price: '9,00 €', category: 'Paste i risotta'},

    {name: 'Tortilla sa lososom (450gr)', description: 'Sastav: Losos, posni sir, tikvice, pomfrit', price: '9,50 €', category: 'Street Food'},
    {name: 'Chicken nuggets (350gr)', description: 'Sastav: Piletina u panco prezli, pomfrit', price: '8,50 €', category: 'Street Food'},
    {name: 'Caesar tortilla (450gr)', description: 'Sastav: Zelena salata, cherry, piletina, slanina, dressing, pomfrit', price: '7,90 €', category: 'Street Food'},
    {name: 'Hamburger u tortilli (350gr)', description: 'Sastav: Tortilla, paradajz, zelena salata, pomfrit', price: '7,00 €', category: 'Street Food'},
    {name: 'Sendvič sa piletinom u pizza tijestu (450gr)', description: 'Sastav: Piletina, pančeta, gauda, pomfrit', price: '7,00 €', category: 'Street Food'},
    {name: 'Sendvič sa pršutom u pizza tijestu (450gr)', description: 'Sastav: Dressing, pršuta, zelena salata, paradajz, pomfrit', price: '6,50 €', category: 'Street Food'},

    {name: 'Šopska salata (300gr)', description: 'Sastav: Sočna kombinacija svježeg paradajza, krastavca, paprike i luka, sa bogatim slojem rendanog sira', price: '4,00 €', category: 'Salate'},
    {name: 'Paradajz salata (250gr)', description: 'Sastav: Sočna salata od svježeg paradajza, sa dodatkom luka i začina', price: '3,50 €', category: 'Salate'},
    {name: 'Svježi krastavac (250gr)', description: 'Sastav: Osvježavajući i hrskavi svježi krastavac', price: '3,50 €', category: 'Salate'},

    {name: 'Štrudla od jabuka i oraha sa krem karamelom (250gr)', description: 'Sastav: Lisnato tijesto, jabuke, orasi, krem karamel, sladoled od vanille', price: '4,00 €', category: 'Deserti'},
    {name: 'Bajadera (200gr)', description: 'Sastav: Plazma, čokolada, orasi', price: '4,00 €', category: 'Deserti'},
    {name: 'Krempita (200gr)', description: 'Sastav: Lisnato tijesto, krema od vanille, šumsko voće', price: '4,00 €', category: 'Deserti'}
];

// i18n Translations Dictionary
const translations = {
    sr: {
        nav_about: "O nama",
        nav_signatures: "Specijaliteti",
        nav_menu: "Meni",
        nav_reviews: "Recenzije",
        nav_contact: "Kontakt",
        hero_eyebrow: "Restoran u srcu Podgorice",
        hero_subtitle: "Vrhunska gastronomska iskustva i besprekorna usluga u najužem centru Podgorice.",
        hero_cta1: "Rezervišite sto",
        hero_cta2: "Pogledajte meni",
        about_quote: "Искусство высокой гастрономии и внимания к каждой детали",
        aspect_1_title: "Безупречный сервис и уважение",
        aspect_1_desc: "Ресторан серьезный, с официантами в костюмах, практикующими обращение на «Сэр».",
        aspect_2_title: "Комплименты от шеф-повара",
        aspect_2_desc: "Уникальные угощения и приятные гастрономические сюрпризы для каждого гостя.",
        aspect_3_title: "Удобная парковка прямо напротив",
        aspect_3_desc: "Напротив заведения есть большая платная парковка, что очень удобно.",
        sig_tag: "Chef's Signatures",
        sig_title: "Najprodavanije",
        menu_tag: "Gastronomski izbor",
        menu_title: "Meni restorana",
        cat_best: "Najprodavanije",
        cat_brunch: "Doručak",
        cat_starters: "Predjela",
        cat_soups: "Supe",
        cat_pizza: "Pizza",
        cat_meat: "Jela od mesa",
        cat_fish: "Jela od ribe",
        cat_pasta: "Paste i risotta",
        cat_street: "Street Food",
        cat_salads: "Salate",
        cat_desserts: "Deserti",
        rev_tag: "Utisci gostiju",
        rev_title: "Отзывы наших гостей",
        rev_count: "700+ отзывов в Google",
        contact_tag: "Rezervacije i lokacija",
        contact_title: "Posetite Diplomat",
        lbl_address: "Adresa:",
        lbl_phone: "Telefon:",
        lbl_social: "Instagram:",
        lbl_parking: "Parking:",
        val_parking: "Напротив заведения есть большая платная парковка",
        btn_call: "Pozovite odmah",
        btn_map: "Otvori mapu"
    },
    en: {
        nav_about: "About",
        nav_signatures: "Signatures",
        nav_menu: "Menu",
        nav_reviews: "Reviews",
        nav_contact: "Contact",
        hero_eyebrow: "Restaurant in the heart of Podgorica",
        hero_subtitle: "Exquisite dining experiences and impeccable service in the very center of Podgorica.",
        hero_cta1: "Book a table",
        hero_cta2: "View menu",
        about_quote: "The art of haute cuisine and attention to every detail.",
        aspect_1_title: "Impeccable service and respect",
        aspect_1_desc: "A serious restaurant with tuxedoed waiters addressing guests as 'Sir'.",
        aspect_2_title: "Chef's compliments",
        aspect_2_desc: "Unique treats and pleasant culinary surprises for every guest.",
        aspect_3_title: "Convenient parking right across",
        aspect_3_desc: "There is a large paid parking lot right across the establishment.",
        sig_tag: "Chef's Signatures",
        sig_title: "Best Sellers",
        menu_tag: "Gastronomic Selection",
        menu_title: "Restaurant Menu",
        cat_best: "Best Sellers",
        cat_brunch: "Breakfast",
        cat_starters: "Starters",
        cat_soups: "Soups",
        cat_pizza: "Pizza",
        cat_meat: "Meat Dishes",
        cat_fish: "Fish Dishes",
        cat_pasta: "Pasta & Risotto",
        cat_street: "Street Food",
        cat_salads: "Salads",
        cat_desserts: "Desserts",
        rev_tag: "Guest Impressions",
        rev_title: "Reviews from our guests",
        rev_count: "700+ reviews on Google",
        contact_tag: "Reservations & Location",
        contact_title: "Visit Diplomat",
        lbl_address: "Address:",
        lbl_phone: "Phone:",
        lbl_social: "Instagram:",
        lbl_parking: "Parking:",
        val_parking: "Large paid parking directly opposite",
        btn_call: "Call Now",
        btn_map: "Open Map"
    },
    ru: {
        nav_about: "О нас",
        nav_signatures: "Хиты",
        nav_menu: "Меню",
        nav_reviews: "Отзывы",
        nav_contact: "Контакты",
        hero_eyebrow: "Ресторан в самом сердце Подгорицы",
        hero_subtitle: "Изысканные гастрономические впечатления и безупречный сервис в самом центре Подгорицы.",
        hero_cta1: "Забронировать стол",
        hero_cta2: "Посмотреть меню",
        about_quote: "Искусство высокой гастрономии и внимания к каждой детали",
        aspect_1_title: "Безупречный сервис и уважение",
        aspect_1_desc: "Ресторан серьезный, с официантами в костюмах, практикующими обращение на «Сэр».",
        aspect_2_title: "Комплименты от шеф-повара",
        aspect_2_desc: "Уникальные угощения и приятные гастрономические сюрпризы для каждого гостя.",
        aspect_3_title: "Удобная парковка прямо напротив",
        aspect_3_desc: "Напротив заведения есть большая платная парковка, что очень удобно.",
        sig_tag: "Chef's Signatures",
        sig_title: "Главные хиты",
        menu_tag: "Гастрономический выбор",
        menu_title: "Меню ресторана",
        cat_best: "Хиты",
        cat_brunch: "Завтрак",
        cat_starters: "Предъяди",
        cat_soups: "Супы",
        cat_pizza: "Пицца",
        cat_meat: "Мясные блюда",
        cat_fish: "Рыбные блюда",
        cat_pasta: "Паста и ризотто",
        cat_street: "Street Food",
        cat_salads: "Салаты",
        cat_desserts: "Десерты",
        rev_tag: "Отзывы гостей",
        rev_title: "Отзывы наших гостей",
        rev_count: "700+ отзывов в Google",
        contact_tag: "Бронирование и локация",
        contact_title: "Посетите Diplomat",
        lbl_address: "Адрес:",
        lbl_phone: "Телефон:",
        lbl_social: "Instagram:",
        lbl_parking: "Парковка:",
        val_parking: "Напротив заведения есть большая платная парковка",
        btn_call: "Позвонить сейчас",
        btn_map: "Открыть карту"
    }
};

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const burgerToggle = document.getElementById('burgerToggle');
    const mobileNav = document.getElementById('mobileNav');
    
    burgerToggle.addEventListener('click', () => {
        mobileNav.classList.toggle('open');
    });

    document.querySelectorAll('.mob-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('open');
        });
    });

    // 2. Custom Cursor (Desktop WOW)
    const cursor = document.getElementById('customCursor');
    const interactiveElements = document.querySelectorAll('.sig-item, .hero-img-wrapper, .map-card-styled');

    window.addEventListener('mousemove', (e) => {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
    });

    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('active'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('active'));
    });

    // 3. WOW Section: Hover Image Switcher
    const sigItems = document.querySelectorAll('.sig-item');
    const activeSignatureImg = document.getElementById('activeSignatureImg');

    sigItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            sigItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            const newImg = item.getAttribute('data-img');
            activeSignatureImg.src = newImg;
        });
    });

    // 4. Menu Filtering & Rendering
    const menuItemsGrid = document.getElementById('menuItemsGrid');
    const tabButtons = document.querySelectorAll('.tab-btn');

    function renderMenu(category) {
        menuItemsGrid.innerHTML = '';
        const filtered = menuData.filter(item => item.category === category);
        
        filtered.forEach(dish => {
            const row = document.createElement('div');
            row.className = 'menu-item-row';
            
            const topDiv = document.createElement('div');
            topDiv.className = 'menu-item-top';
            
            const nameEl = document.createElement('span');
            nameEl.className = 'menu-item-name';
            nameEl.textContent = dish.name;
            
            const priceEl = document.createElement('span');
            priceEl.className = 'menu-item-price';
            priceEl.textContent = dish.price;
            
            topDiv.appendChild(nameEl);
            topDiv.appendChild(priceEl);
            row.appendChild(topDiv);

            if (dish.description) {
                const descEl = document.createElement('p');
                descEl.className = 'menu-item-desc';
                descEl.textContent = dish.description;
                row.appendChild(descEl);
            }

            menuItemsGrid.appendChild(row);
        });
    }

    // Initial render
    renderMenu('Najprodavanije');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderMenu(btn.getAttribute('data-category'));
        });
    });

    // 5. Desktop Reviews Slider
    const slides = document.querySelectorAll('.review-slide');
    const prevBtn = document.getElementById('prevReview');
    const nextBtn = document.getElementById('nextReview');
    let currentSlide = 0;

    function showSlide(index) {
        slides.forEach(s => s.classList.remove('active'));
        slides[index].classList.add('active');
    }

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            showSlide(currentSlide);
        });

        nextBtn.addEventListener('click', () => {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        });

        // Auto rotation every 7 seconds
        setInterval(() => {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        }, 7000);
    }

    // 6. Language Switcher
    const langButtons = document.querySelectorAll('[data-set-lang]');

    function setLanguage(lang) {
        document.documentElement.setAttribute('lang', lang);
        document.documentElement.setAttribute('data-lang', lang);
        
        langButtons.forEach(btn => {
            if (btn.getAttribute('data-set-lang') === lang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        const dict = translations[lang];
        if (!dict) return;

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (dict[key]) {
                el.textContent = dict[key];
            }
        });
    }

    langButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-set-lang');
            setLanguage(lang);
        });
    });
});
