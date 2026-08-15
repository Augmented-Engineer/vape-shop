/**
 * ==========================================================
 * ОБЛАКО_13
 * Common
 * ==========================================================
 */


/**
 * ==========================================================
 * THEME
 * ==========================================================
 */

const THEME_KEY = 'oblako-theme';


function getSavedTheme() {

    return localStorage.getItem(THEME_KEY);

}


function getPreferredTheme() {

    const savedTheme = getSavedTheme();

    if (savedTheme) {
        return savedTheme;
    }

    if (
        window.matchMedia &&
        window.matchMedia('(prefers-color-scheme: light)').matches
    ) {
        return 'light';
    }

    return 'dark';

}


function applyTheme(theme) {

    document.documentElement.dataset.theme = theme;

    localStorage.setItem(
        THEME_KEY,
        theme
    );

    updateThemeButton(theme);

}


function updateThemeButton(theme) {

    const buttons = document.querySelectorAll(
        '[data-theme-toggle]'
    );

    buttons.forEach(button => {

        const label =
            theme === 'dark'
                ? 'Включить светлую тему'
                : 'Включить тёмную тему';

        button.setAttribute(
            'aria-label',
            label
        );

    });

}


function initTheme() {

    const theme =
        getPreferredTheme();

    applyTheme(theme);

}


function toggleTheme() {

    const currentTheme =
        document.documentElement.dataset.theme || 'dark';

    const newTheme =
        currentTheme === 'dark'
            ? 'light'
            : 'dark';

    applyTheme(newTheme);

}


/**
 * ==========================================================
 * MOBILE MENU
 * ==========================================================
 */

function initMobileMenu() {

    const toggle =
        document.querySelector(
            '[data-menu-toggle]'
        );

    if (!toggle) {
        return;
    }


    const header =
        document.querySelector('.header');

    if (!header) {
        return;
    }


    toggle.addEventListener(
        'click',
        () => {

            const isOpen =
                header.classList.toggle(
                    'header--menu-open'
                );

            toggle.setAttribute(
                'aria-expanded',
                String(isOpen)
            );

        }
    );


    /*
     * Закрываем меню при переходе
     * по ссылке.
     */

    const links =
        header.querySelectorAll(
            '.header__nav-link'
        );


    links.forEach(link => {

        link.addEventListener(
            'click',
            () => {

                header.classList.remove(
                    'header--menu-open'
                );

                toggle.setAttribute(
                    'aria-expanded',
                    'false'
                );

            }
        );

    });

}


/**
 * ==========================================================
 * FAVORITES
 * ==========================================================
 */

const FAVORITES_KEY =
    'oblako-favorites';


function getFavorites() {

    try {

        const favorites =
            localStorage.getItem(
                FAVORITES_KEY
            );

        return favorites
            ? JSON.parse(favorites)
            : [];

    } catch (error) {

        console.error(
            'Ошибка чтения избранного:',
            error
        );

        return [];

    }

}


function saveFavorites(favorites) {

    localStorage.setItem(
        FAVORITES_KEY,
        JSON.stringify(favorites)
    );

}


function updateFavoritesCount() {

    const favorites =
        getFavorites();


    document
        .querySelectorAll(
            '[data-favorites-count]'
        )
        .forEach(element => {

            element.textContent =
                favorites.length;

        });

}


function toggleFavorite(productId) {

    if (!productId) {
        return;
    }


    const favorites =
        getFavorites();


    const index =
        favorites.indexOf(productId);


    if (index === -1) {

        favorites.push(productId);

    } else {

        favorites.splice(
            index,
            1
        );

    }


    saveFavorites(favorites);

    updateFavoritesCount();

    updateFavoriteButtons();

}


function updateFavoriteButtons() {

    const favorites =
        getFavorites();


    document
        .querySelectorAll(
            '[data-favorite]'
        )
        .forEach(button => {

            const productId =
                button.dataset.productId;


            const isFavorite =
                favorites.includes(productId);


            button.classList.toggle(
                'is-active',
                isFavorite
            );


            button.setAttribute(
                'aria-pressed',
                String(isFavorite)
            );

        });

}


/**
 * ==========================================================
 * CART
 * ==========================================================
 */

const CART_KEY =
    'oblako-cart';


function getCart() {

    try {

        const cart =
            localStorage.getItem(
                CART_KEY
            );

        return cart
            ? JSON.parse(cart)
            : [];

    } catch (error) {

        console.error(
            'Ошибка чтения корзины:',
            error
        );

        return [];

    }

}


function saveCart(cart) {

    localStorage.setItem(
        CART_KEY,
        JSON.stringify(cart)
    );

}


function updateCartCount() {

    const cart =
        getCart();


    const count =
        cart.reduce(
            (total, item) =>
                total + (item.quantity || 1),
            0
        );


    document
        .querySelectorAll(
            '[data-cart-count]'
        )
        .forEach(element => {

            element.textContent =
                count;

        });

}


function addToCart(productId) {

    if (!productId) {
        return;
    }


    const cart =
        getCart();


    const existing =
        cart.find(
            item =>
                item.id === productId
        );


    if (existing) {

        existing.quantity =
            (existing.quantity || 1) + 1;

    } else {

        cart.push({

            id: productId,

            quantity: 1

        });

    }


    saveCart(cart);

    updateCartCount();

}


/**
 * ==========================================================
 * EVENT DELEGATION
 *
 * Важно:
 * карточки товаров создаются динамически
 * через components.js.
 * Поэтому обработчики вешаем на document.
 * ==========================================================
 */

function initGlobalEvents() {


    /*
     * Theme
     */

    document.addEventListener(
        'click',
        event => {

            const button =
                event.target.closest(
                    '[data-theme-toggle]'
                );


            if (!button) {
                return;
            }


            toggleTheme();

        }
    );


    /*
     * Favorites
     */

    document.addEventListener(
        'click',
        event => {

            const button =
                event.target.closest(
                    '[data-favorite]'
                );


            if (!button) {
                return;
            }


            const productId =
                button.dataset.favorite;


            if (!productId) {
                return;
            }


            toggleFavorite(
                productId
            );

        }
    );


    /*
     * Cart
     */

    document.addEventListener(
        'click',
        event => {

            const button =
                event.target.closest(
                    '[data-add-to-cart]'
                );


            if (!button) {
                return;
            }


            const productId =
                button.dataset.productId;


            addToCart(
                productId
            );

        }
    );

}


/**
 * ==========================================================
 * INITIALIZATION
 * ==========================================================
 */

function initCommon() {

    initTheme();

    initMobileMenu();

    initGlobalEvents();

    updateFavoritesCount();

    updateCartCount();

    updateFavoriteButtons();

}


document.addEventListener(
    'DOMContentLoaded',
    initCommon
);