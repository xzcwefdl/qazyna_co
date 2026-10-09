// =================================================================
// QazynaDelivery — Mini App
// Поддержка: RU/KK i18n, live-поиск, рекомендации, 21+, доставка в success
// =================================================================

const tg = window.Telegram.WebApp;
tg.expand();
tg.ready();


// ============ НАСТРОЙКИ ДОСТАВКИ ============
const FREE_DELIVERY_FROM = 5000;
const DELIVERY_FEE = 200;
const DELIVERY_OPEN_HOUR = 10;
const DELIVERY_CLOSE_HOUR = 23;

// Категории/товары, требующие подтверждения возраста 21+.
// Имя проверяется case-insensitive по подстроке.
const AGE_RESTRICTED_KEYWORDS = [
    'энергетик', 'энергет',   // энергетики (RU/KK)
    'energy',                  // energy drinks (EN)
    'алкоголь', 'алког',       // алкоголь
    'пиво', 'вино', 'водка', 'коньяк', 'шампанск', 'виски',  // виды алкоголя
    'табак', 'сигар',          // табак, сигареты
    'вейп', 'vape', 'tobacco', // вейп
    'снюс', 'snus'             // снюс
];

// Проверка имени товара/категории на 21+
function isAgeRestrictedName(name) {
    const n = (name || '').toLowerCase();
    return AGE_RESTRICTED_KEYWORDS.some(kw => n.includes(kw));
}

// ============ КОРПУСА (fallback) ============
const BUILDINGS_FALLBACK = [
    { id: 1, name: "Негізгі корпус", min_apt: 1, max_apt: 49 },
    { id: 2, name: "корпус 1", min_apt: 1, max_apt: 28 },
    { id: 3, name: "корпус 2", min_apt: 1, max_apt: 28 },
    { id: 4, name: "корпус 3", min_apt: 1, max_apt: 28 },
    { id: 5, name: "корпус 4", min_apt: 1, max_apt: 24 },
    { id: 6, name: "корпус 5", min_apt: 1, max_apt: 24 },
    { id: 7, name: "корпус 6", min_apt: 1, max_apt: 24 },
    { id: 8, name: "корпус 7", min_apt: 1, max_apt: 24 },
    { id: 9, name: "корпус 8", min_apt: 1, max_apt: 24 },
    { id: 10, name: "корпус 9", min_apt: 1, max_apt: 28 },
    { id: 11, name: "корпус 10", min_apt: 1, max_apt: 28 },
    { id: 12, name: "корпус 11", min_apt: 1, max_apt: 28 },
    { id: 13, name: "корпус 12", min_apt: 1, max_apt: 49 }
];

const COMPLEX_NAME = "«ҚАЙРАТ» ықшам ауданы, 135/4";


// ============ I18N: ПЕРЕВОДЫ ИНТЕРФЕЙСА ============
// Товары в БД остаются на русском — переводится только интерфейс.
const I18N = {
    ru: {
        greeting: "Привет, Сосед!",
        banner_title: "Доставка по нашему ЖК",
        banner_subtitle: "Свежие продукты у двери за 15-20 минут",
        search_placeholder: "Поиск товаров...",
        search_no_results: "Ничего не найдено",
        search_min_chars: "Введите хотя бы 2 символа",
        categories: "Категории",
        you_may_like: "Вас могут заинтересовать",
        back: "‹ Назад",
        load_more: "Показать ещё",
        cart_title: "Корзина",
        clear: "Очистить",
        cart_empty: "Ваша корзина пуста",
        choose_products: "Выбрать продукты",
        subtotal: "Товары:",
        delivery: "Доставка:",
        delivery_free: "Бесплатно",
        total: "Итого:",
        payment_method: "Способ оплаты",
        pay_kaspi: "Перевод Kaspi",
        pay_cash: "Наличными курьеру",
        delivery_time: "Время доставки",
        delivery_closed: "🌙 Приём заказов с 10:00 до 23:00",
        delivery_closed_now: "Доставка закрыта (открываемся в 10:00)",
        address_label: "Адрес в ЖК *",
        select_address: "Выбрать адрес",
        change_address: "Изменить адрес",
        phone_label: "Номер телефона *",
        comment_label: "Комментарий курьеру",
        comment_placeholder: "Например: позвонить за 5 минут",
        checkout: "Оформить заказ",
        my_orders: "Мои заказы",
        order_accepted: "Заказ принят!",
        order_number: "Номер вашего заказа:",
        success_hint: "Курьер уже собирает пакет. Статус заказа можно отслеживать в разделе «Мои заказы».",
        ok: "Отлично",
        support_title: "Поддержка",
        support_hint: "Опишите ваш вопрос — мы получим его и ответим в Telegram.",
        support_placeholder: "Например: курьер не привёз заказ...",
        cancel: "Отмена",
        send: "Отправить",
        nav_catalog: "Каталог",
        nav_cart: "Корзина",
        nav_orders: "Заказы",
        nav_support: "Поддержка",
        // 21+
        age_title: "Подтверждение возраста",
        age_question: "Вам исполнился 21 год?",
        age_yes: "Да, мне есть 21",
        age_no: "Нет",
        age_denied: "Доступ к этой категории только для лиц старше 21 года",
        // Адрес
        addr_step_1: "Шаг 1 из 3",
        addr_step_2: "Шаг 2 из 3",
        addr_step_3: "Шаг 3 из 3",
        addr_choose_building: "Выберите корпус",
        addr_choose_floor: "— выберите этаж",
        addr_choose_apt: "— выберите квартиру",
        addr_change_building: "← Сменить корпус",
        addr_change_floor: "← Сменить этаж",
        addr_confirm_title: "Подтвердите адрес",
        addr_change: "Изменить",
        addr_confirm: "Подтвердить",
        // Kaspi
        kaspi_pay_to: "Переведите на Kaspi:",
        kaspi_phone: "📱 Телефон",
        kaspi_holder: "👤 Получатель",
        kaspi_hint: "В комментарии к переводу укажите номер заказа.",
        // Корзина: товары
        in_cart: "В корзину",
        stopped: "Временно недоступен",
        stopped_overlay: "🚫 Стоп-лист",
        // Заметки
        catalog_empty: "Витрина пуста",
        category_empty: "В этой категории пока нет товаров",
        no_orders: "У вас ещё нет заказов",
        loading: "Загрузка...",
        // Алерты
        alert_select_address: "Пожалуйста, выберите адрес доставки",
        alert_invalid_phone: "Введите корректный номер телефона: +7 (XXX) XXX-XX-XX",
        alert_select_time: "Выберите время доставки",
        alert_select_payment: "Выберите способ оплаты",
        alert_delivery_closed: "Сейчас доставка закрыта. Мы принимаем заказы с 10:00 до 23:00.",
        alert_send_failed: "Не удалось оформить заказ. Попробуйте ещё раз.",
        alert_no_message: "Напишите сообщение",
        alert_send_msg_failed: "❌ Не удалось отправить. Попробуйте позже.",
        alert_msg_sent: "✅ Сообщение отправлено! Мы ответим в Telegram.",
        sending: "Отправка...",
        // Успех
        success_address: "📍 Адрес",
        success_time: "🕐 Время",
        success_payment: "💳 Оплата",
        success_items: "📦 Товары:",
        success_subtotal: "Сумма товаров",
        success_delivery: "Доставка",
        success_total: "Итого",
        success_kaspi_title: "💳 Оплатите через Kaspi:",
        success_kaspi_comment: "В комментарии к переводу укажите:",
        success_kaspi_wait: "⏳ Подтверждение занимает до 5 минут — мы напишем вам в Telegram.",
        // Время доставки
        time_asap: "⚡ Как можно скорее (15-20 мин)"
    },
    kk: {
        greeting: "Сәлем, Көршім!",
        banner_title: "Біздің ТЖК бойынша жеткізу",
        banner_subtitle: "15-20 минутта есік алдында жаңа өнімдер",
        search_placeholder: "Тауар іздеу...",
        search_no_results: "Ештеңе табылмады",
        search_min_chars: "Кемінде 2 таңба енгізіңіз",
        categories: "Санаттар",
        you_may_like: "Сізді қызықтыруы мүмкін",
        back: "‹ Артқа",
        load_more: "Тағы көрсету",
        cart_title: "Себет",
        clear: "Тазалау",
        cart_empty: "Себетіңіз бос",
        choose_products: "Өнімдерді таңдау",
        subtotal: "Тауарлар:",
        delivery: "Жеткізу:",
        delivery_free: "Тегін",
        total: "Барлығы:",
        payment_method: "Төлем тәсілі",
        pay_kaspi: "Kaspi аударымы",
        pay_cash: "Курьерге нақты ақша",
        delivery_time: "Жеткізу уақыты",
        delivery_closed: "🌙 Тапсырыстар 10:00-ден 23:00-ге дейін",
        delivery_closed_now: "Жеткізу жабық (10:00-де ашыламыз)",
        address_label: "ТЖК адресі *",
        select_address: "Адресті таңдау",
        change_address: "Адресті өзгерту",
        phone_label: "Телефон нөмірі *",
        comment_label: "Курьерге пікір",
        comment_placeholder: "Мысалы: 5 минут бұрын қоңырау шалыңыз",
        checkout: "Тапсырыс беру",
        my_orders: "Менің тапсырыстарым",
        order_accepted: "Тапсырыс қабылданды!",
        order_number: "Тапсырыс нөміріңіз:",
        success_hint: "Курьер түйінді жинап жатыр. Тапсырыс күйін «Менің тапсырыстарым» бөлімінде қадағалауға болады.",
        ok: "Тамаша",
        support_title: "Қолдау",
        support_hint: "Сұрағыңызды жазыңыз — біз оны алып, Telegram-да жауап береміз.",
        support_placeholder: "Мысалы: курьер тапсырысты әкелмеді...",
        cancel: "Бас тарту",
        send: "Жіберу",
        nav_catalog: "Каталог",
        nav_cart: "Себет",
        nav_orders: "Тапсырыстар",
        nav_support: "Қолдау",
        // 21+
        age_title: "Жасты растау",
        age_question: "Сізге 21 жас толды ма?",
        age_yes: "Иә, маған 21 жас толды",
        age_no: "Жоқ",
        age_denied: "Бұл санатқа тек 21 жастан асқандар қол жеткізе алады",
        // Адрес
        addr_step_1: "1/3 қадам",
        addr_step_2: "2/3 қадам",
        addr_step_3: "3/3 қадам",
        addr_choose_building: "Корпусты таңдаңыз",
        addr_choose_floor: "— қабатты таңдаңыз",
        addr_choose_apt: "— пәтерді таңдаңыз",
        addr_change_building: "← Корпусты ауыстыру",
        addr_change_floor: "← Қабатты ауыстыру",
        addr_confirm_title: "Адресті растаңыз",
        addr_change: "Өзгерту",
        addr_confirm: "Растау",
        // Kaspi
        kaspi_pay_to: "Kaspi-ге аударыңыз:",
        kaspi_phone: "📱 Телефон",
        kaspi_holder: "👤 Алушы",
        kaspi_hint: "Аударым түсініктемесінде тапсырыс нөмірін көрсетіңіз.",
        // Корзина: товары
        in_cart: "Себетке",
        stopped: "Уақытша қолжетімсіз",
        stopped_overlay: "🚫 Стоп-тізім",
        // Заметки
        catalog_empty: "Жарнама бос",
        category_empty: "Бұл санатта әлі тауарлар жоқ",
        no_orders: "Сізде әлі тапсырыстар жоқ",
        loading: "Жүктелуде...",
        // Алерты
        alert_select_address: "Жеткізу адресін таңдаңыз",
        alert_invalid_phone: "Дұрыс телефон нөмірін енгізіңіз: +7 (XXX) XXX-XX-XX",
        alert_select_time: "Жеткізу уақытын таңдаңыз",
        alert_select_payment: "Төлем тәсілін таңдаңыз",
        alert_delivery_closed: "Қазір жеткізу жабық. Тапсырыстарды 10:00-ден 23:00-ге дейін қабылдаймыз.",
        alert_send_failed: "Тапсырыс берілмеді. Қайталап көріңіз.",
        alert_no_message: "Хабарлама жазыңыз",
        alert_send_msg_failed: "❌ Жіберілмеді. Кейінірек қайталап көріңіз.",
        alert_msg_sent: "✅ Хабарлама жіберілді! Біз Telegram-да жауап береміз.",
        sending: "Жіберілуде...",
        // Успех
        success_address: "📍 Адрес",
        success_time: "🕐 Уақыт",
        success_payment: "💳 Төлем",
        success_items: "📦 Тауарлар:",
        success_subtotal: "Тауарлар сомасы",
        success_delivery: "Жеткізу",
        success_total: "Барлығы",
        success_kaspi_title: "💳 Kaspi арқылы төлеңіз:",
        success_kaspi_comment: "Аударым түсініктемесінде көрсетіңіз:",
        success_kaspi_wait: "⏳ Растау 5 минутқа дейін созылуы мүмкін — біз Telegram-да жазамыз.",
        // Время доставки
        time_asap: "⚡ Мүмкіндігінше тезірек (15-20 мин)"
    }
};


// ============ ГЛОБАЛЬНОЕ СОСТОЯНИЕ ============
const state = {
    currentScreen: 'main',
    lang: 'ru',  // 'ru' | 'kk'
    categories: [],
    productsCache: {},
    cart: {},
    currentCatId: null,
    currentPage: 1,
    hasMore: true,
    isLoading: false,
    buildings: BUILDINGS_FALLBACK,
    selectedAddress: null,
    addressFlow: { step: 'idle', buildingId: null, buildingName: null, floor: null, apt: null },
    lastOrder: null,
    kaspiPhone: '+7 700 000 00 00',
    kaspiHolder: 'Иван Иванов',
    // 21+ подтверждение: запоминаем, что уже подтвердили в этой сессии
    ageConfirmed: false,
    // Отложенное действие (после подтверждения возраста): открытие категории
    // или добавление товара из поиска/рекомендаций
    pendingAgeAction: null,
    // Поиск (debounce)
    searchTimer: null
};


// ============ I18N: ХЕЛПЕРЫ ============
function t(key) {
    const dict = I18N[state.lang] || I18N.ru;
    return dict[key] || I18N.ru[key] || key;
}

function applyTranslations() {
    // Текст
    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = t(el.dataset.i18n);
    });
    // Placeholder
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
        el.placeholder = t(el.dataset.i18nPh);
    });
    // Активная кнопка языка
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === state.lang);
    });
    // Обновляем динамические элементы если они на экране
    if (state.currentScreen === 'cart') renderCartScreen();
    if (state.currentScreen === 'orders') loadOrders();
    if (state.currentScreen === 'main') {
        loadCategories();
        loadRecommended();
    }
}

function setLang(lang) {
    if (!I18N[lang]) return;
    state.lang = lang;
    localStorage.setItem('qazyna_lang', lang);
    applyTranslations();
    updateGreeting();
    // Сохраняем выбор на бэкенде, чтобы бот тоже общался на выбранном языке.
    // Раньше язык менялся только в localStorage Mini App, а бот оставался на старом.
    apiCall('/api/me/language', 'POST', { language: lang });
}


// Обновляет приветствие с именем пользователя в текущем языке
function updateGreeting() {
    const userName = (tg.initDataUnsafe?.user?.first_name) || (state.lang === 'kk' ? 'Көршім' : 'Сосед');
    const greetEl = document.getElementById('user-greeting-text');
    if (greetEl) greetEl.textContent = `${t('greeting').replace(/,.*$/, '')}, ${userName}!`;
}


// ============ HTTP ====================
async function apiCall(endpoint, method = 'GET', body = null) {
    const initData = window.Telegram?.WebApp?.initData || "";
    const headers = {
        'Authorization': `tma ${initData}`,
        'Content-Type': 'application/json',
        'ngrok-skip-browser-warning': 'true'
    };
    const options = { method, headers };
    if (body) options.body = JSON.stringify(body);
    try {
        const response = await fetch(endpoint, options);
        if (!response.ok) {
            console.error(`API Error ${response.status} at ${endpoint}`);
            return null;
        }
        return await response.json();
    } catch (e) {
        console.error(`Network Error at ${endpoint}:`, e);
        return null;
    }
}


// ============ НАВИГАЦИЯ ====================
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => {
        s.classList.remove('active');
        s.classList.remove('hidden');
    });
    const target = document.getElementById(`screen-${screenId}`);
    if (target) target.classList.add('active');
    state.currentScreen = screenId;
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Системная кнопка «назад» Telegram: на главной прячем, на вложенных — ведёт в каталог
    try {
        if (tg.BackButton) {
            if (screenId === 'main') tg.BackButton.hide();
            else tg.BackButton.show();
        }
    } catch (e) { /* не в Telegram — игнорируем */ }

    if (screenId === 'cart') {
        renderCartScreen();
        initPhoneMask();
    }
    if (screenId === 'orders') loadOrders();
}


// ============ КАТАЛОГ ====================
async function loadCategories() {
    const grid = document.getElementById('categories-grid');
    if (!grid) return;

    grid.innerHTML = '<div class="category-card skeleton" style="height:110px"></div>'.repeat(4);

    const data = await apiCall('/api/categories');

    if (!data || !Array.isArray(data) || data.length === 0) {
        grid.innerHTML = `<div class="empty-state"><div class="empty-icon">🛒</div><p>${t('catalog_empty')}</p></div>`;
        return;
    }

    state.categories = data;
    grid.innerHTML = '';

    data.forEach(cat => {
        const el = document.createElement('div');
        el.className = 'category-card';
        const cnt = cat.products_count || 0;

        // Склонение по языку
        let cntText;
        if (state.lang === 'kk') {
            cntText = `${cnt} тауар`;
        } else {
            cntText = `${cnt} ${cnt === 1 ? 'товар' : (cnt < 5 ? 'товара' : 'товаров')}`;
        }

        el.innerHTML = `
            <div class="category-emoji">${cat.emoji || '📦'}</div>
            <div class="category-name">${escapeHtml(cat.name)}</div>
            <div class="category-count">${cntText}</div>`;

        el.addEventListener('click', () => tryOpenCategory(cat));
        grid.appendChild(el);
    });
}


function tryOpenCategory(cat) {
    // Проверяем, является ли категория энергетиками/алкоголем/табаком
    if (isAgeRestrictedName(cat.name) && !state.ageConfirmed) {
        // Показываем модалку 21+, запоминаем действие после подтверждения
        state.pendingAgeAction = () => openCategoryPage(cat.id, cat.name);
        openAgeModal();
        return;
    }

    openCategoryPage(cat.id, cat.name);
}


function openCategoryPage(catId, catName) {
    state.currentCatId = catId;
    state.currentPage = 1;
    state.hasMore = true;

    const titleEl = document.getElementById('category-page-title');
    if (titleEl) titleEl.textContent = catName;

    const grid = document.getElementById('products-grid');
    if (grid) grid.innerHTML = '';

    const loadMoreBtn = document.getElementById('btn-load-more');
    if (loadMoreBtn) loadMoreBtn.classList.add('hidden');

    showScreen('products');
    fetchProductsChunk();
}


async function fetchProductsChunk() {
    if (!state.hasMore || state.isLoading) return;
    state.isLoading = true;

    const grid = document.getElementById('products-grid');
    const loadMoreBtn = document.getElementById('btn-load-more');
    const emptyEl = document.getElementById('products-empty-state');
    if (!grid) { state.isLoading = false; return; }

    const firstPage = state.currentPage === 1;

    if (firstPage) {
        if (loadMoreBtn) loadMoreBtn.classList.add('hidden');
        if (emptyEl) emptyEl.classList.add('hidden');
        grid.innerHTML = '<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:12px">' +
            '<div class="product-card skeleton" style="height:200px"></div>'.repeat(4) + '</div>';
    } else if (loadMoreBtn) {
        // Догружаем следующие страницы БЕЗ стирания уже показанных (раньше grid очищался
        // и первая страница терялась — приходилось заходить заново через меню)
        loadMoreBtn.disabled = true;
        loadMoreBtn.textContent = t('loading');
    }

    const products = await apiCall(`/api/categories/${state.currentCatId}/products?page=${state.currentPage}`);

    if (firstPage) grid.innerHTML = '';

    if (!products || products.length === 0) {
        state.hasMore = false;
        if (firstPage && emptyEl) {
            emptyEl.classList.remove('hidden');
            emptyEl.innerHTML = `<div class="empty-icon">📦</div><p>${t('category_empty')}</p>`;
        }
    } else {
        products.forEach(p => {
            state.productsCache[p.id] = p;
            renderSingleProduct(p, grid);
        });
        state.currentPage++;
        state.hasMore = products.length >= 20;
    }

    if (loadMoreBtn) {
        loadMoreBtn.disabled = false;
        loadMoreBtn.textContent = t('load_more');
        loadMoreBtn.classList.toggle('hidden', !state.hasMore);
    }

    state.isLoading = false;
}


function renderSingleProduct(product, container) {
    const isStopped = product.is_stopped === true;
    const card = document.createElement('div');
    card.className = 'product-card' + (isStopped ? ' product-stopped' : '');
    card.dataset.productId = product.id;

    card.innerHTML = `
        <div class="product-img-box">
            ${product.image_url
                ? `<img src="${escapeAttr(product.image_url)}" alt="${escapeAttr(product.name)}">`
                : '<span style="font-size:40px">📦</span>'}
            ${isStopped ? `<div class="stopped-overlay"><span>${t('stopped_overlay')}</span></div>` : ''}
        </div>
        <div class="product-name">${escapeHtml(product.name)}</div>
        ${product.description ? `<div class="product-description">${escapeHtml(product.description)}</div>` : ''}
        <div class="product-price${isStopped ? ' product-price-stopped' : ''}">${formatMoney(product.price)}</div>
        <div id="action-slot-${product.id}">
            ${isStopped
                ? `<button class="btn-buy btn-buy-disabled" disabled>${t('stopped')}</button>`
                : `<button class="btn-buy" onclick="tryAddToCart(${product.id})">${t('in_cart')}</button>`}
        </div>`;

    container.appendChild(card);
}


// ============ РЕКОМЕНДАЦИИ («ВАС МОГУТ ЗАИНТЕРЕСОВАТЬ») ============
async function loadRecommended() {
    const block = document.getElementById('recommended-block');
    const grid = document.getElementById('recommended-grid');
    if (!block || !grid) return;

    grid.innerHTML = '<div class="product-card skeleton" style="height:200px"></div>'.repeat(3);

    const products = await apiCall('/api/products/recommended?limit=6');
    if (!products || products.length === 0) {
        block.classList.add('hidden');
        return;
    }

    block.classList.remove('hidden');
    grid.innerHTML = '';

    products.forEach(p => {
        state.productsCache[p.id] = p;
        renderSingleProduct(p, grid);
    });
}


// ============ ПОИСК ====================
function setupSearch() {
    const input = document.getElementById('search-input');
    const clearBtn = document.getElementById('search-clear');
    if (!input || !clearBtn) return;

    input.addEventListener('input', () => {
        const q = input.value.trim();
        clearBtn.classList.toggle('hidden', q.length === 0);

        if (state.searchTimer) clearTimeout(state.searchTimer);

        if (q.length < 2) {
            hideSearchResults();
            if (q.length > 0) {
                showSearchHint(t('search_min_chars'));
            }
            return;
        }

        // Debounce 250мс
        state.searchTimer = setTimeout(() => doSearch(q), 250);
    });

    clearBtn.addEventListener('click', () => {
        input.value = '';
        clearBtn.classList.add('hidden');
        hideSearchResults();
        input.focus();
    });

    // Клик вне области поиска — скрываем результаты
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-box') && !e.target.closest('.search-results')) {
            hideSearchResults();
        }
    });
}


async function doSearch(q) {
    const resultsBox = document.getElementById('search-results');
    if (!resultsBox) return;

    resultsBox.classList.remove('hidden');
    resultsBox.innerHTML = `<div class="search-result-item search-loading">${t('loading')}</div>`;

    const products = await apiCall(`/api/products/search?q=${encodeURIComponent(q)}&limit=12`);

    if (!products || products.length === 0) {
        resultsBox.innerHTML = `<div class="search-result-item search-no-results">${t('search_no_results')}</div>`;
        return;
    }

    resultsBox.innerHTML = '';
    products.forEach(p => {
        state.productsCache[p.id] = p;
        const item = document.createElement('div');
        item.className = 'search-result-item';
        item.innerHTML = `
            <div class="search-result-img">
                ${p.image_url
                    ? `<img src="${escapeAttr(p.image_url)}" alt="">`
                    : '<span>📦</span>'}
            </div>
            <div class="search-result-info">
                <div class="search-result-name">${escapeHtml(p.name)}</div>
                <div class="search-result-price">${formatMoney(p.price)}</div>
            </div>
            <button class="search-result-add" onclick="quickAddFromSearch(${p.id})">+</button>
        `;
        item.addEventListener('click', (e) => {
            // Клик на + обрабатывается отдельно
            if (e.target.closest('.search-result-add')) return;
            // Иначе — добавляем в корзину
            quickAddFromSearch(p.id);
        });
        resultsBox.appendChild(item);
    });
}


function quickAddFromSearch(pid) {
    const product = state.productsCache[pid];
    // Энергетики/алкоголь из поиска тоже требуют подтверждения 21+
    if (product && isAgeRestrictedName(product.name) && !state.ageConfirmed) {
        state.pendingAgeAction = () => { updateCart(pid, 1); clearSearchUI(); };
        openAgeModal();
        return;
    }
    updateCart(pid, 1);
    clearSearchUI();
}


// Сбрасывает поле поиска и скрывает результаты
function clearSearchUI() {
    const resultsBox = document.getElementById('search-results');
    if (resultsBox) resultsBox.classList.add('hidden');
    const input = document.getElementById('search-input');
    if (input) {
        input.value = '';
        const clearBtn = document.getElementById('search-clear');
        if (clearBtn) clearBtn.classList.add('hidden');
    }
}


function hideSearchResults() {
    const resultsBox = document.getElementById('search-results');
    if (resultsBox) {
        resultsBox.classList.add('hidden');
        resultsBox.innerHTML = '';
    }
}


function showSearchHint(text) {
    const resultsBox = document.getElementById('search-results');
    if (!resultsBox) return;
    resultsBox.classList.remove('hidden');
    resultsBox.innerHTML = `<div class="search-result-item search-no-results">${escapeHtml(text)}</div>`;
}


// ============ МОДАЛКА 21+ ====================
function openAgeModal() {
    document.getElementById('age-modal')?.classList.remove('hidden');
}

function closeAgeModal() {
    document.getElementById('age-modal')?.classList.add('hidden');
    state.pendingAgeAction = null;
}

function setupAgeModal() {
    const yesBtn = document.getElementById('age-yes');
    const noBtn = document.getElementById('age-no');

    if (yesBtn) {
        yesBtn.addEventListener('click', () => {
            state.ageConfirmed = true;
            closeAgeModal();
            // Выполняем отложенное действие (открытие категории или добавление товара)
            if (typeof state.pendingAgeAction === 'function') {
                const action = state.pendingAgeAction;
                state.pendingAgeAction = null;
                action();
            }
        });
    }

    if (noBtn) {
        noBtn.addEventListener('click', () => {
            closeAgeModal();
            // tg.showAlert может отсутствовать вне Telegram — страхуемся
            if (tg.showAlert) tg.showAlert(t('age_denied'));
            else alert(t('age_denied'));
        });
    }
}


// ============ КОРЗИНА ====================
// Добавление товара с проверкой 21+ (для энергетиков/алкоголя из рекомендаций)
function tryAddToCart(productId) {
    const product = state.productsCache[productId];
    if (product && isAgeRestrictedName(product.name) && !state.ageConfirmed) {
        state.pendingAgeAction = () => updateCart(productId, 1);
        openAgeModal();
        return;
    }
    updateCart(productId, 1);
}


function updateCart(productId, delta) {
    const cur = state.cart[productId] || 0;
    const next = cur + delta;
    if (next <= 0) delete state.cart[productId];
    else state.cart[productId] = next;

    if (tg.HapticFeedback) tg.HapticFeedback.selectionChanged();

    updateProductCardSlot(productId);
    updateCartBadge();

    if (state.currentScreen === 'cart') renderCartScreen();
}


function updateProductCardSlot(pid) {
    const slot = document.getElementById(`action-slot-${pid}`);
    if (!slot) return;
    const qty = state.cart[pid] || 0;

    if (qty === 0) {
        slot.innerHTML = `<button class="btn-buy" onclick="updateCart(${pid}, 1)">${t('in_cart')}</button>`;
    } else {
        slot.innerHTML = `<div class="qty-controls">
            <button class="btn-qty" onclick="updateCart(${pid}, -1)">–</button>
            <span class="qty-val">${qty}</span>
            <button class="btn-qty" onclick="updateCart(${pid}, 1)">+</button>
        </div>`;
    }
}


function updateCartBadge() {
    const total = Object.values(state.cart).reduce((a, b) => a + b, 0);
    const badge = document.getElementById('cart-badge');
    if (!badge) return;
    if (total > 0) { badge.textContent = total; badge.classList.remove('hidden'); }
    else badge.classList.add('hidden');
}


function renderCartScreen() {
    const emptyEl = document.getElementById('cart-empty-state');
    const formEl = document.getElementById('cart-checkout-form');
    const clearBtn = document.getElementById('btn-clear-cart');
    const listEl = document.getElementById('cart-items-list');

    const ids = Object.keys(state.cart);

    if (ids.length === 0) {
        if (emptyEl) emptyEl.classList.remove('hidden');
        if (formEl) formEl.classList.add('hidden');
        if (clearBtn) clearBtn.classList.add('hidden');
        return;
    }

    if (emptyEl) emptyEl.classList.add('hidden');
    if (formEl) formEl.classList.remove('hidden');
    if (clearBtn) clearBtn.classList.remove('hidden');

    listEl.innerHTML = '';

    let sum = 0;
    ids.forEach(pid => {
        const item = state.productsCache[pid];
        const qty = state.cart[pid];
        if (!item) return;
        sum += item.price * qty;

        const row = document.createElement('div');
        row.className = 'cart-row';
        row.innerHTML = `<div class="cart-row-info">
            <div class="cart-row-title">${escapeHtml(item.name)}</div>
            <div class="cart-row-price">${formatMoney(item.price)} × ${qty}</div>
        </div>
        <div style="width:100px"><div class="qty-controls">
            <button class="btn-qty" onclick="updateCart(${pid}, -1)">–</button>
            <span class="qty-val">${qty}</span>
            <button class="btn-qty" onclick="updateCart(${pid}, 1)">+</button>
        </div></div>`;

        listEl.appendChild(row);
    });

    const fee = sum >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;

    document.getElementById('summary-subtotal').textContent = formatMoney(sum);
    document.getElementById('summary-delivery').textContent = fee === 0 ? t('delivery_free') : formatMoney(fee);
    document.getElementById('summary-grand-total').textContent = formatMoney(sum + fee);

    renderDeliveryTimeOptions();
    renderKaspiInfo();
}


// Показываем реквизиты Kaspi если выбран этот способ оплаты
function renderKaspiInfo() {
    const box = document.getElementById('kaspi-payment-info');
    if (!box) return;
    const selected = document.querySelector('input[name="payment_method"]:checked')?.value;

    if (selected === 'kaspi') {
        box.innerHTML = `
            <div class="kaspi-card">
                <div class="kaspi-card-title">${t('kaspi_pay_to')}</div>
                <div class="kaspi-row"><span>${t('kaspi_phone')}</span><b><code>${escapeHtml(state.kaspiPhone)}</code></b></div>
                <div class="kaspi-row"><span>${t('kaspi_holder')}</span><b>${escapeHtml(state.kaspiHolder)}</b></div>
                <div class="kaspi-hint">${t('kaspi_hint')}</div>
            </div>`;
        box.classList.remove('hidden');
    } else {
        box.innerHTML = '';
        box.classList.add('hidden');
    }
}


// Делегируем обработку смены способа оплаты
document.addEventListener('change', (e) => {
    if (e.target && e.target.name === 'payment_method') renderKaspiInfo();
});


// ============ ВРЕМЯ ДОСТАВКИ ====================
function isDeliveryOpen() {
    const h = new Date().getHours();
    return h >= DELIVERY_OPEN_HOUR && h < DELIVERY_CLOSE_HOUR;
}


function renderDeliveryTimeOptions() {
    const select = document.getElementById('checkout-time');
    if (!select) return;

    const wasValue = select.value;
    select.innerHTML = '';

    if (!isDeliveryOpen()) {
        const opt = document.createElement('option');
        opt.value = '';
        opt.textContent = t('delivery_closed_now');
        opt.disabled = true;
        opt.selected = true;
        select.appendChild(opt);
        select.disabled = true;

        const hint = document.getElementById('delivery-closed-hint');
        if (hint) hint.classList.remove('hidden');
        return;
    }

    select.disabled = false;
    const hint = document.getElementById('delivery-closed-hint');
    if (hint) hint.classList.add('hidden');

    const asap = document.createElement('option');
    asap.value = 'Как можно скорее (15-20 мин)';
    asap.textContent = t('time_asap');
    select.appendChild(asap);

    const now = new Date();
    const currentHour = now.getHours();
    const currentMin = now.getMinutes();

    for (let h = DELIVERY_OPEN_HOUR; h < DELIVERY_CLOSE_HOUR; h++) {
        const slotStart = `${String(h).padStart(2, '0')}:00`;
        const slotEnd = `${String(h + 1).padStart(2, '0')}:00`;
        const slotValue = `${slotStart}-${slotEnd}`;
        const slotLabel = `${slotStart}–${slotEnd}`;

        if (h < currentHour || (h === currentHour && currentMin >= 30)) continue;

        const opt = document.createElement('option');
        opt.value = slotValue;
        opt.textContent = `🕐 ${slotLabel}`;
        select.appendChild(opt);
    }

    if (wasValue && Array.from(select.options).some(o => o.value === wasValue)) {
        select.value = wasValue;
    }
}


// ============ МАСКА ТЕЛЕФОНА +7 (XXX) XXX-XX-XX ====================
function initPhoneMask() {
    const input = document.getElementById('checkout-phone');
    if (!input || input.dataset.masked === '1') return;
    input.dataset.masked = '1';

    input.value = '+7 ';
    input.setSelectionRange(3, 3);

    input.addEventListener('focus', () => {
        if (!input.value.startsWith('+7 ')) {
            input.value = '+7 ' + input.value.replace(/^\+7\s*/, '').replace(/\D/g, '');
            applyMask(input);
        }
        if (input.selectionStart < 3) input.setSelectionRange(3, 3);
    });

    input.addEventListener('click', () => {
        if (input.selectionStart < 3) input.setSelectionRange(3, 3);
    });

    input.addEventListener('keydown', (e) => {
        if ((e.key === 'Backspace' || e.key === 'Delete') && input.selectionStart <= 3) {
            e.preventDefault();
        }
    });

    input.addEventListener('input', () => applyMask(input));
}


function applyMask(input) {
    const digits = input.value.replace(/\D/g, '').replace(/^7/, '');
    let cursorPos = input.selectionStart;
    const oldLength = input.value.length;

    let formatted = '+7 ';
    if (digits.length > 0) formatted += '(' + digits.substring(0, 3);
    if (digits.length >= 3) formatted += ') ';
    if (digits.length >= 3) formatted += digits.substring(3, 6);
    if (digits.length >= 6) formatted += '-' + digits.substring(6, 8);
    if (digits.length >= 8) formatted += '-' + digits.substring(8, 10);

    input.value = formatted;
    const newLength = input.value.length;
    const delta = newLength - oldLength;
    let newCursor = cursorPos + delta;
    if (newCursor < 3) newCursor = 3;
    if (newCursor > newLength) newCursor = newLength;
    input.setSelectionRange(newCursor, newCursor);
}


function getPhoneDigits(input) {
    if (!input) return '';
    const digits = input.value.replace(/\D/g, '');
    if (digits.startsWith('7')) return '+' + digits;
    if (digits.length > 0) return '+7' + digits;
    return '';
}


// ============ АДРЕС (UI выбор) ====================
async function loadBuildings() {
    try {
        const data = await apiCall('/api/buildings');
        if (data && Array.isArray(data.buildings) && data.buildings.length > 0) {
            state.buildings = data.buildings;
        }
    } catch (e) { /* fallback */ }
}


async function loadKaspiInfo() {
    try {
        const me = await apiCall('/api/me');
        if (me?.kaspi_phone) state.kaspiPhone = me.kaspi_phone;
        if (me?.kaspi_holder) state.kaspiHolder = me.kaspi_holder;
        // Если с бэка пришёл язык — используем его как дефолт (но не перезаписываем выбор пользователя)
        if (me?.language && !localStorage.getItem('qazyna_lang')) {
            if (me.language === 'kk' || me.language === 'ru') {
                state.lang = me.language;
            }
        }
    } catch (e) { /* fallback */ }
}


function openAddressFlow() {
    state.addressFlow = { step: 'building', buildingId: null, buildingName: null, floor: null, apt: null };
    renderAddressModal();
    document.getElementById('address-modal')?.classList.remove('hidden');
}


function closeAddressModal() {
    document.getElementById('address-modal')?.classList.add('hidden');
}


function renderAddressModal() {
    const modal = document.getElementById('address-modal');
    if (!modal) return;
    const flow = state.addressFlow;

    let html = '<div class="modal-sheet">';

    if (flow.step === 'building') {
        html += `<div class="modal-title">${t('addr_step_1')}</div>`;
        html += `<div class="modal-hint">${t('addr_choose_building')}</div>`;
        html += `<div class="buildings-grid">`;
        state.buildings.forEach(b => {
            html += `<button class="building-btn" data-action="bld" data-id="${b.id}">🏢 ${escapeHtml(b.name)}</button>`;
        });
        html += `</div>`;
    } else if (flow.step === 'floor') {
        const building = state.buildings.find(b => b.id === flow.buildingId);
        const maxFloor = getMaxFloor(building);
        html += `<div class="modal-title">${t('addr_step_2')}</div>`;
        html += `<div class="modal-hint">${escapeHtml(building.name)} ${t('addr_choose_floor')}</div>`;
        html += `<div class="floors-grid">`;
        for (let f = 1; f <= maxFloor; f++) {
            html += `<button class="floor-btn" data-action="floor" data-num="${f}">${f}</button>`;
        }
        html += `</div>`;
        html += `<button class="modal-back-btn" data-action="back-buildings">${t('addr_change_building')}</button>`;
    } else if (flow.step === 'apartment') {
        const building = state.buildings.find(b => b.id === flow.buildingId);
        html += `<div class="modal-title">${t('addr_step_3')}</div>`;
        html += `<div class="modal-hint">${escapeHtml(building.name)}, ${t('addr_step_2').replace(/\d\/\d/, '').trim()} ${flow.floor} ${t('addr_choose_apt')}</div>`;
        html += renderApartmentGrid(building, flow.floor);
        html += `<button class="modal-back-btn" data-action="back-floors">${t('addr_change_floor')}</button>`;
    } else if (flow.step === 'confirm') {
        const building = state.buildings.find(x => x.id === flow.buildingId);
        const fullAddress = `${COMPLEX_NAME}, ${building.name}, этаж ${flow.floor}, кв. ${flow.apt}`;
        html += `<div class="modal-title">${t('addr_confirm_title')}</div>`;
        html += `<div class="confirm-address">${escapeHtml(fullAddress)}</div>`;
        html += `<div class="modal-actions">
            <button class="btn-secondary" data-action="address-restart">${t('addr_change')}</button>
            <button class="btn-primary" data-action="address-confirm">${t('addr_confirm')}</button>
        </div>`;
    }

    html += `<button class="modal-close-btn" data-action="modal-close">✕</button>`;
    html += '</div>';
    modal.innerHTML = html;
}


function getMaxFloor(building) {
    return Math.max(1, Math.ceil((building.max_apt - building.min_apt + 1) / 4));
}


function getFloorApartmentRange(building, floor) {
    const start = (floor - 1) * 4 + 1;
    const end = Math.min(floor * 4, building.max_apt);
    return [start, end];
}


function renderApartmentGrid(building, floor) {
    const [start, end] = getFloorApartmentRange(building, floor);
    let html = `<div class="apartments-grid">`;
    for (let a = start; a <= end; a++) {
        html += `<button class="apt-btn" data-action="apt" data-num="${a}">${a}</button>`;
    }
    html += `</div>`;
    return html;
}


function updateAddressDisplay() {
    const display = document.getElementById('selected-address-display');
    const btn = document.getElementById('btn-select-address');
    const inputEl = document.getElementById('checkout-address');

    if (state.selectedAddress) {
        if (display) {
            display.innerHTML = `<div class="address-chip">📍 ${escapeHtml(state.selectedAddress)}</div>`;
            display.classList.remove('hidden');
        }
        if (btn) btn.textContent = t('change_address');
        if (inputEl) inputEl.value = state.selectedAddress;
    } else {
        if (display) { display.innerHTML = ''; display.classList.add('hidden'); }
        if (btn) btn.textContent = t('select_address');
    }
}


// ============ ПОДДЕРЖКА ====================
function openSupportModal() {
    document.getElementById('support-modal')?.classList.remove('hidden');
    document.getElementById('support-message')?.focus();
    updateSupportCounter();
}


function closeSupportModal() {
    document.getElementById('support-modal')?.classList.add('hidden');
    const ta = document.getElementById('support-message');
    if (ta) ta.value = '';
    updateSupportCounter();
}


function updateSupportCounter() {
    const ta = document.getElementById('support-message');
    const counter = document.getElementById('support-char-count');
    if (ta && counter) counter.textContent = `${ta.value.length} / 4000`;
}


async function sendSupportMessage() {
    const ta = document.getElementById('support-message');
    const text = (ta?.value || '').trim();
    if (!text) {
        alert(t('alert_no_message'));
        return;
    }

    const btn = document.querySelector('[data-action="support-send"]');
    if (btn) { btn.disabled = true; btn.textContent = t('sending'); }

    const result = await apiCall('/api/support', 'POST', { text });

    if (btn) { btn.disabled = false; btn.textContent = t('send'); }

    if (result?.ok) {
        closeSupportModal();
        if (tg.HapticFeedback) tg.HapticFeedback.notificationOccurred('success');
        tg.showAlert(t('alert_msg_sent'));
    } else {
        tg.showAlert(t('alert_send_msg_failed'));
    }
}


// ============ ЧЕКАУТ ====================
async function executeCheckout(e) {
    e.preventDefault();
    if (Object.keys(state.cart).length === 0) return;

    if (!isDeliveryOpen()) {
        alert(t('alert_delivery_closed'));
        return;
    }

    let address = state.selectedAddress;
    if (!address) {
        const inputEl = document.getElementById('checkout-address');
        if (inputEl && inputEl.value.trim() && !inputEl.value.startsWith('+7')) {
            address = inputEl.value.trim();
        }
    }

    if (!address) {
        alert(t('alert_select_address'));
        return;
    }

    const phoneInput = document.getElementById('checkout-phone');
    const phoneDigits = getPhoneDigits(phoneInput);

    if (!/^\+7\d{10}$/.test(phoneDigits)) {
        alert(t('alert_invalid_phone'));
        phoneInput?.focus();
        return;
    }

    const timeSelect = document.getElementById('checkout-time');
    const time = timeSelect?.value;

    if (!time || timeSelect.disabled) {
        alert(t('alert_select_time'));
        return;
    }

    const payment = document.querySelector('input[name="payment_method"]:checked')?.value;
    const comment = document.getElementById('checkout-comment').value.trim();

    if (!payment) {
        alert(t('alert_select_payment'));
        return;
    }

    const btn = document.getElementById('btn-submit-order');
    btn.disabled = true;
    btn.textContent = t('sending');

    const items = Object.keys(state.cart).map(pid => {
        const p = state.productsCache[pid];
        return p ? { id: pid, name: p.name, price: p.price, qty: state.cart[pid] } : null;
    }).filter(Boolean);

    const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
    const fee = subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;

    try {
        await apiCall('/api/cart/clear', 'POST');
        for (const [pid, qty] of Object.entries(state.cart)) {
            await apiCall('/api/cart/add', 'POST', { product_id: Number(pid), quantity: qty });
        }

        const result = await apiCall('/api/checkout', 'POST', {
            address, phone: phoneDigits, delivery_time: time, payment_method: payment, comment
        });

        if (!result?.order_id) throw new Error('No order_id');

        if (result.kaspi_phone) state.kaspiPhone = result.kaspi_phone;
        if (result.kaspi_holder) state.kaspiHolder = result.kaspi_holder;

        // Сохраняем детали для экрана успеха — включая разбивку товары/доставка/итого
        state.lastOrder = {
            order_id: result.order_id,
            subtotal: subtotal,
            delivery_fee: fee,
            total: subtotal + fee,
            items,
            address,
            time,
            payment,
            phone: phoneDigits
        };

        state.cart = {};
        state.selectedAddress = null;
        updateCartBadge();
        updateAddressDisplay();
        if (phoneInput) phoneInput.value = '+7 ';

        renderSuccessScreen();
        showScreen('success');

        if (tg.HapticFeedback) tg.HapticFeedback.notificationOccurred('success');

    } catch (err) {
        console.error('Checkout error:', err);
        alert(t('alert_send_failed'));
        btn.disabled = false;
        btn.textContent = t('checkout');
    }
}


// ============ ЭКРАН УСПЕХА ====================
function renderSuccessScreen() {
    const screen = document.getElementById('screen-success');
    if (!screen || !state.lastOrder) return;

    const o = state.lastOrder;

    const itemsHtml = o.items.map(i =>
        `<div class="success-row"><span>${escapeHtml(i.name)} × ${i.qty}</span><span>${formatMoney(i.price * i.qty)}</span></div>`
    ).join('');

    const paymentLabel = o.payment === 'kaspi' ? `💳 ${t('pay_kaspi')}` : `💵 ${t('pay_cash')}`;

    let kaspiBlock = '';
    if (o.payment === 'kaspi') {
        kaspiBlock = `
            <div class="kaspi-card">
                <div class="kaspi-card-title">${t('success_kaspi_title')}</div>
                <div class="kaspi-row"><span>${t('kaspi_phone')}</span><b><code>${escapeHtml(state.kaspiPhone)}</code></b></div>
                <div class="kaspi-row"><span>${t('kaspi_holder')}</span><b>${escapeHtml(state.kaspiHolder)}</b></div>
                <div class="kaspi-row kaspi-total-row"><span>${t('success_total')}</span><b>${formatMoney(o.total)}</b></div>
                <div class="kaspi-hint">${t('success_kaspi_comment')} <b>${t('order_number').replace(':', '')} #${o.order_id}</b></div>
                <div class="kaspi-hint">${t('success_kaspi_wait')}</div>
            </div>`;
    }

    // 3 строки: Сумма товаров / Доставка / Итого
    const deliveryText = o.delivery_fee === 0 ? t('delivery_free') : formatMoney(o.delivery_fee);

    screen.innerHTML = `
        <div class="success-container">
            <div class="success-icon">🎉</div>
            <h2>${t('order_accepted')}</h2>
            <p style="color: var(--hint-color); margin-bottom: 16px">${t('order_number')} <b id="success-order-id">#${o.order_id}</b></p>
            <div class="success-details">
                <div class="success-row"><span>${t('success_address')}</span><span style="text-align:right;max-width:60%">${escapeHtml(o.address)}</span></div>
                <div class="success-row"><span>${t('success_time')}</span><span>${escapeHtml(o.time)}</span></div>
                <div class="success-row"><span>${t('success_payment')}</span><span>${paymentLabel}</span></div>
                <div class="success-divider"></div>
                <div class="success-row success-items-title"><span>${t('success_items')}</span><span></span></div>
                ${itemsHtml}
                <div class="success-divider"></div>
                <div class="success-row"><span>${t('success_subtotal')}</span><span>${formatMoney(o.subtotal)}</span></div>
                <div class="success-row"><span>${t('success_delivery')}</span><span>${deliveryText}</span></div>
                <div class="success-divider"></div>
                <div class="success-row success-total"><span>${t('success_total')}</span><span>${formatMoney(o.total)}</span></div>
            </div>
            ${kaspiBlock}
            <p class="success-hint">${t('success_hint')}</p>
            <button id="btn-success-close" class="btn-primary">${t('ok')}</button>
        </div>
    `;

    document.getElementById('btn-success-close')?.addEventListener('click', () => tg.close());
}


// ============ ИСТОРИЯ ====================
async function loadOrders() {
    const list = document.getElementById('orders-history-list');
    if (!list) return;

    list.innerHTML = `<p style="text-align:center;padding:20px">${t('loading')}</p>`;

    try {
        const orders = await apiCall('/api/orders');
        if (!orders || orders.length === 0) {
            list.innerHTML = `<p class="empty-state">${t('no_orders')}</p>`;
            return;
        }

        list.innerHTML = '';
        orders.forEach(o => {
            try {
                const d = o.created_at ? new Date(o.created_at).toLocaleDateString('ru-RU', {month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'}) : '';
                const el = document.createElement('div');
                el.className = 'order-card';
                el.innerHTML = `<div class="order-header">
                    <span>#${o.id}</span>
                    <span class="order-status ${escapeAttr(o.status || '')}">${escapeHtml(o.status_label || o.status || '')}</span>
                </div>
                <div style="font-size:13px;color:var(--hint-color);margin-bottom:6px">${escapeHtml(o.address || '')}</div>
                <div style="display:flex;justify-content:space-between;font-size:14px;font-weight:600">
                    <span>${d}</span><span>${formatMoney(o.total)}</span>
                </div>`;
                list.appendChild(el);
            } catch (cardErr) {
                console.error('Order card render error:', cardErr, o);
            }
        });
    } catch (err) {
        console.error('loadOrders failed:', err);
        list.innerHTML = `<p style="color:red;text-align:center;padding:20px">${escapeHtml(err.message)}</p>`;
    }
}


// ============ ХЕЛПЕРЫ ====================
function formatMoney(amount) {
    return `${Math.round(Number(amount) || 0).toLocaleString('ru-RU')} ₸`;
}

function escapeHtml(s) {
    if (s == null) return '';
    return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
}

function escapeAttr(s) { return escapeHtml(s); }


// ============ ДЕЛЕГИРОВАННЫЙ ОБРАБОТЧИК КЛИКОВ ====================
document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;
    const flow = state.addressFlow;

    if (action === 'bld') {
        const id = parseInt(btn.dataset.id);
        const b = state.buildings.find(x => x.id === id);
        flow.buildingId = id;
        flow.buildingName = b.name;
        flow.step = 'floor';
        renderAddressModal();
    } else if (action === 'floor') {
        flow.floor = parseInt(btn.dataset.num);
        flow.step = 'apartment';
        renderAddressModal();
    } else if (action === 'apt') {
        flow.apt = parseInt(btn.dataset.num);
        flow.step = 'confirm';
        renderAddressModal();
    } else if (action === 'back-buildings') {
        flow.step = 'building'; flow.buildingId = null; flow.buildingName = null;
        renderAddressModal();
    } else if (action === 'back-floors') {
        flow.step = 'floor'; flow.floor = null;
        renderAddressModal();
    } else if (action === 'address-restart') {
        flow.step = 'building'; flow.buildingId = null; flow.buildingName = null; flow.floor = null; flow.apt = null;
        renderAddressModal();
    } else if (action === 'address-confirm') {
        const building = state.buildings.find(x => x.id === flow.buildingId);
        state.selectedAddress = `${COMPLEX_NAME}, ${building.name}, этаж ${flow.floor}, кв. ${flow.apt}`;
        closeAddressModal();
        updateAddressDisplay();
        if (tg.HapticFeedback) tg.HapticFeedback.notificationOccurred('success');
    } else if (action === 'modal-close') {
        closeAddressModal();
    } else if (action === 'support-close') {
        closeSupportModal();
    } else if (action === 'support-send') {
        sendSupportMessage();
    }
});


// ============ СТАРТ ====================
document.addEventListener('DOMContentLoaded', () => {
    // Восстанавливаем язык из localStorage
    const savedLang = localStorage.getItem('qazyna_lang');
    if (savedLang && I18N[savedLang]) state.lang = savedLang;

    // Применяем переводы статических элементов
    applyTranslations();

    updateGreeting();

    // Переключатели языка
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => setLang(btn.dataset.lang));
    });

    // Нижняя навигация
    document.querySelectorAll('.bottom-nav .nav-item').forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.id === 'nav-support-btn') {
                openSupportModal();
                return;
            }
            showScreen(btn.dataset.target);
        });
    });

    const back = document.getElementById('btn-back-to-cats');
    if (back) back.addEventListener('click', () => showScreen('main'));

    // Системная кнопка «назад» Telegram (стрелка слева вверху): всегда в каталог
    try {
        if (tg.BackButton) tg.BackButton.onClick(() => showScreen('main'));
    } catch (e) { /* не в Telegram — игнорируем */ }

    const more = document.getElementById('btn-load-more');
    if (more) more.addEventListener('click', fetchProductsChunk);

    document.querySelectorAll('.go-to-catalog-btn').forEach(b => b.addEventListener('click', () => showScreen('main')));

    const clear = document.getElementById('btn-clear-cart');
    if (clear) clear.addEventListener('click', () => {
        state.cart = {}; state.selectedAddress = null;
        updateCartBadge(); updateAddressDisplay(); renderCartScreen();
    });

    const form = document.getElementById('cart-checkout-form');
    if (form) form.addEventListener('submit', executeCheckout);

    const succ = document.getElementById('btn-success-close');
    if (succ) succ.addEventListener('click', () => tg.close());

    const addrBtn = document.getElementById('btn-select-address');
    if (addrBtn) addrBtn.addEventListener('click', openAddressFlow);

    const supportTa = document.getElementById('support-message');
    if (supportTa) supportTa.addEventListener('input', updateSupportCounter);

    // Поиск
    setupSearch();

    // Модалка 21+
    setupAgeModal();

    initPhoneMask();
    loadBuildings();
    loadKaspiInfo();
    loadCategories();
    loadRecommended();
});
