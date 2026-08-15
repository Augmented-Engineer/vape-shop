/**
 * ==========================================================
 * ОБЛАКО_13
 * COMPONENTS
 * ==========================================================
 *
 * Загрузка и рендеринг HTML-компонентов.
 *
 * Компоненты:
 *   - header
 *   - footer
 *   - product-card
 *   - category-card
 *   - product-slider
 *   - breadcrumb
 *
 * Важно:
 * components.js НЕ хранит каталог товаров.
 *
 * Товары приходят из api.js через getProducts().
 * ==========================================================
 */


/**
 * ==========================================================
 * CONFIG
 * ==========================================================
 */

const COMPONENTS_PATH = '../components/';


/**
 * Кэш загруженных компонентов.
 *
 * После первого fetch компонент сохраняется
 * в памяти, чтобы не загружать один и тот же
 * HTML несколько раз.
 */

const componentCache = {};


/**
 * ==========================================================
 * LOAD COMPONENT
 * ==========================================================
 *
 * Загружает HTML-файл компонента и возвращает
 * именно строку HTML.
 */

async function loadComponent(name) {

    /*
     * Если компонент уже загружен —
     * возвращаем его из кэша.
     */

    if (componentCache[name]) {
        return componentCache[name];
    }


    const response = await fetch(
        `${COMPONENTS_PATH}${name}.html`
    );


    if (!response.ok) {

        throw new Error(
            `Не удалось загрузить компонент "${name}.html". ` +
            `HTTP ${response.status}`
        );

    }


    /*
     * ВАЖНО:
     *
     * fetch() возвращает Response.
     * fillTemplate() работает со строкой.
     *
     * Поэтому обязательно response.text().
     */

    const html =
        await response.text();


    componentCache[name] = html;


    return html;
}


/**
 * ==========================================================
 * FILL TEMPLATE
 * ==========================================================
 *
 * Подставляет:
 *
 * {{name}}
 * {{price}}
 * {{image}}
 * {{id}}
 *
 * и т.д.
 */

function fillTemplate(template, data = {}) {

    /*
     * Защита от неправильного типа.
     */

    if (typeof template !== 'string') {

        console.error(
            'fillTemplate: template должен быть строкой',
            template
        );

        return '';

    }


    return template.replace(
        /{{\s*([^}]+)\s*}}/g,
        (match, key) => {

            const value =
                data[key.trim()];


            /*
             * Если значение существует —
             * вставляем его.
             */

            if (
                value !== undefined &&
                value !== null
            ) {

                return String(value);

            }


            /*
             * Если значения нет —
             * оставляем пустую строку.
             */

            return '';

        }
    );
}


/**
 * ==========================================================
 * PREPARE PRODUCT
 * ==========================================================
 *
 * Подготавливает товар перед передачей
 * в product-card.html.
 *
 * Важно:
 * ...product сохраняет оригинальный ID.
 */

function prepareProduct(product) {

    if (!product) {
        return {};
    }


    return {

        /*
         * Сохраняем ВСЕ оригинальные поля товара.
         *
         * В том числе:
         * id
         * name
         * category
         * price
         * stock
         * image
         */

        ...product,


        /*
         * URL товара
         */

        url:
            product.url ||
            `product.html?id=${encodeURIComponent(
                product.id
            )}`,


        /*
         * Изображение
         */

        image:
            product.image ||
            '../images/ui/product-placeholder.jpg',


        /*
         * Badge
         */

        badge:
            createProductBadge(product),


        /*
         * Статус наличия
         */

        'stock-status':
            Number(product.stock) > 0
                ? 'В наличии'
                : 'Нет в наличии',


        /*
         * Количество товара.
         *
         * Сохраняем отдельное поле,
         * чтобы не менять исходный stock.
         */

        stock:
            Number(product.stock) > 0
                ? `${product.stock} шт.`
                : ''

    };
}


/**
 * ==========================================================
 * PRODUCT BADGE
 * ==========================================================
 */

function createProductBadge(product) {

    if (!product) {
        return '';
    }


    /*
     * Если badge задан вручную.
     */

    if (product.badge) {

        return `
            <span class="product-card__badge">
                ${product.badge}
            </span>
        `;

    }


    /*
     * Если товар новый.
     */

    if (
        product.isNew === true ||
        product.new === true
    ) {

        return `
            <span class="product-card__badge">
                Новинка
            </span>
        `;

    }


    /*
     * Если товар популярный.
     */

    if (
        product.isPopular === true ||
        product.popular === true
    ) {

        return `
            <span class="product-card__badge">
                Популярное
            </span>
        `;

    }


    return '';
}


/**
 * ==========================================================
 * CREATE PRODUCT CARD
 * ==========================================================
 */

async function createProductCard(product) {

    const template =
        await loadComponent(
            'product-card'
        );


    const preparedProduct =
        prepareProduct(product);


    return fillTemplate(
        template,
        preparedProduct
    );
}


/**
 * ==========================================================
 * RENDER PRODUCTS
 * ==========================================================
 *
 * Рендерит товары в контейнер:
 *
 * data-products="new"
 * data-products="popular"
 * data-products="all"
 *
 * Количество товаров НЕ ограничивается здесь.
 */

async function renderProducts() {

    const containers =
        document.querySelectorAll(
            '[data-products]'
        );


    if (!containers.length) {
        return;
    }


    /*
     * Получаем единый каталог товаров
     * из api.js.
     */

    if (
        typeof getProducts !==
        'function'
    ) {

        console.error(
            'renderProducts: getProducts() не найден. ' +
            'Проверь подключение api.js.'
        );

        return;

    }


    const allProducts =
        getProducts();


    if (!Array.isArray(allProducts)) {

        console.error(
            'renderProducts: getProducts() ' +
            'должен возвращать массив.'
        );

        return;

    }


    /*
     * Обрабатываем каждый контейнер
     * отдельно.
     */

    for (const container of containers) {

        try {

            const type =
                container.dataset.products;


            let products = [];


            /*
             * ВСЕ товары
             */

            if (type === 'all') {

                products =
                    [...allProducts];

            }


            /*
             * Новинки
             */

            else if (type === 'new') {

                products =
                    allProducts.filter(
                        product =>
                            product.isNew === true ||
                            product.new === true ||
                            product.badge === 'Новинка'
                    );

            }


            /*
             * Популярные
             */

            else if (type === 'popular') {

                products =
                    allProducts.filter(
                        product =>
                            product.isPopular === true ||
                            product.popular === true ||
                            product.badge === 'Популярное'
                    );

            }


            /*
             * Категория
             *
             * Например:
             *
             * data-products="Жидкости"
             */

            else if (type) {

                products =
                    allProducts.filter(
                        product =>
                            product.category === type
                    );

            }


            /*
             * Нет товаров.
             */

            if (!products.length) {

                container.innerHTML = '';

                continue;

            }


            /*
             * Создаём карточки.
             *
             * ВАЖНО:
             * здесь нет slice(0, 2),
             * поэтому товары не ограничиваются.
             */

            const cards =
                await Promise.all(
                    products.map(
                        product =>
                            createProductCard(
                                product
                            )
                    )
                );


            container.innerHTML =
                cards.join('');


            /*
             * После рендера восстанавливаем
             * визуальное состояние избранного.
             */

            if (
                typeof updateFavoriteButtons ===
                'function'
            ) {

                updateFavoriteButtons();

            }


        } catch (error) {

            console.error(
                'Ошибка загрузки карточек товаров:',
                error
            );


            container.innerHTML = `
                <div class="products-error">
                    <p>
                        Не удалось загрузить товары.
                    </p>
                </div>
            `;

        }

    }

}


/**
 * ==========================================================
 * RENDER HEADER
 * ==========================================================
 */

async function renderHeader() {

    const containers =
        document.querySelectorAll(
            '[data-component="header"]'
        );


    if (!containers.length) {
        return;
    }


    try {

        const template =
            await loadComponent(
                'header'
            );


        containers.forEach(
            container => {

                container.innerHTML =
                    template;

            }
        );


    } catch (error) {

        console.error(
            'Ошибка загрузки header:',
            error
        );

    }

}


/**
 * ==========================================================
 * RENDER FOOTER
 * ==========================================================
 */

async function renderFooter() {

    const containers =
        document.querySelectorAll(
            '[data-component="footer"]'
        );


    if (!containers.length) {
        return;
    }


    try {

        const template =
            await loadComponent(
                'footer'
            );


        containers.forEach(
            container => {

                container.innerHTML =
                    template;

            }
        );


    } catch (error) {

        console.error(
            'Ошибка загрузки footer:',
            error
        );

    }

}


/**
 * ==========================================================
 * RENDER CATEGORY CARD
 * ==========================================================
 */

async function createCategoryCard(category) {

    const template =
        await loadComponent(
            'category-card'
        );


    return fillTemplate(
        template,
        category
    );
}


/**
 * ==========================================================
 * RENDER CATEGORIES
 * ==========================================================
 */

async function renderCategories() {

    const containers =
        document.querySelectorAll(
            '[data-categories]'
        );


    if (!containers.length) {
        return;
    }


    const categories = [

        {
            id: 'liquids',
            name: 'Жидкости',
            image: '../images/categories/liquids.jpg',
            url: 'catalog.html?category=liquids'
        },

        {
            id: 'tobacco',
            name: 'Табак',
            image: '../images/categories/tobacco.jpg',
            url: 'catalog.html?category=tobacco'
        },

        {
            id: 'hookahs',
            name: 'Кальяны',
            image: '../images/categories/hookahs.jpg',
            url: 'catalog.html?category=hookahs'
        },

        {
            id: 'shafts',
            name: 'Шахты',
            image: '../images/categories/shafts.jpg',
            url: 'catalog.html?category=shafts'
        },

        {
            id: 'bowls',
            name: 'Колбы',
            image: '../images/categories/bowls.jpg',
            url: 'catalog.html?category=bowls'
        },

        {
            id: 'accessories',
            name: 'Аксессуары',
            image: '../images/categories/accessories.jpg',
            url: 'catalog.html?category=accessories'
        },

        {
            id: 'drinks',
            name: 'Напитки',
            image: '../images/categories/drinks.jpg',
            url: 'catalog.html?category=drinks'
        }

    ];


    try {

        const cards =
            await Promise.all(
                categories.map(
                    category =>
                        createCategoryCard(
                            category
                        )
                )
            );


        containers.forEach(
            container => {

                container.innerHTML =
                    cards.join('');

            }
        );


    } catch (error) {

        console.error(
            'Ошибка загрузки категорий:',
            error
        );

    }

}


/**
 * ==========================================================
 * INIT COMPONENTS
 * ==========================================================
 */

async function initComponents() {

    /*
     * Header
     */

    await renderHeader();


    /*
     * Footer
     */

    await renderFooter();


    /*
     * Категории
     */

    await renderCategories();


    /*
     * Товары
     */

    await renderProducts();

}


/**
 * ==========================================================
 * START
 * ==========================================================
 */

document.addEventListener(
    'DOMContentLoaded',
    () => {

        initComponents();

    }
);