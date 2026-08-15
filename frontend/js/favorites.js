/**
 * ==========================================================
 * ОБЛАКО_13
 * FAVORITES
 * ==========================================================
 *
 * Отвечает только за страницу избранного.
 *
 * Источник товаров:
 *     api.js
 *
 * Состояние избранного:
 *     common.js
 *
 * localStorage:
 *     common.js
 * ==========================================================
 */


/**
 * ==========================================================
 * ПОЛУЧИТЬ ТОВАРЫ ИЗ ИЗБРАННОГО
 * ==========================================================
 */

function getFavoriteProducts() {

    const favoriteIds = getFavorites();

    const allProducts = getProducts();

    console.log('Избранные ID:', favoriteIds);
    console.log('Все товары:', allProducts);

    const favoriteProducts = allProducts.filter(product => {

        if (!product || product.id === undefined) {
            return false;
        }

        return favoriteIds.includes(String(product.id));

    });

    console.log(
        'Найдено товаров в избранном:',
        favoriteProducts
    );

    return favoriteProducts;

}


/**
 * ==========================================================
 * EMPTY STATE
 * ==========================================================
 */

function renderFavoritesEmpty(container) {

    if (!container) {
        return;
    }


    container.innerHTML = `

        <div class="favorites-empty">

            <div class="favorites-empty__icon">

                <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                >

                    <path
                            d="M20.8 8.6c0-2.6-2-4.6-4.5-4.6-1.5 0-2.9.7-3.8 1.9C11.6 4.7 10.2 4 8.7 4 6.2 4 4.2 6 4.2 8.6c0 4.6 8.3 10.2 8.3 10.2s8.3-5.6 8.3-10.2Z"
                    />

                </svg>

            </div>


            <h2 class="favorites-empty__title">
                Здесь пока ничего нет
            </h2>


            <p class="favorites-empty__description">
                Добавляйте понравившиеся товары,
                чтобы быстро найти их позже.
            </p>


            <a
                    href="catalog.html"
                    class="button button--primary"
            >
                Перейти в каталог
            </a>

        </div>

    `;

}


/**
 * ==========================================================
 * RENDER FAVORITES
 * ==========================================================
 */

async function renderFavorites() {

    const container =
        document.querySelector(
            '[data-favorites-products]'
        );


    /*
     * Если мы не на странице избранного —
     * ничего не делаем.
     */

    if (!container) {
        return;
    }


    try {

        /*
         * Получаем актуальное избранное.
         */

        const favoriteProducts =
            getFavoriteProducts();


        /*
         * Если избранное пустое —
         * показываем Empty State.
         */

        if (!favoriteProducts.length) {

            renderFavoritesEmpty(
                container
            );

            return;

        }


        /*
         * Создаём карточки товаров.
         */

        const cards =
            await Promise.all(

                favoriteProducts.map(
                    product =>
                        createProductCard(product)
                )

            );


        /*
         * Выводим карточки на страницу.
         */

        container.innerHTML =
            cards.join('');


        /*
         * После создания карточек
         * восстанавливаем визуальное
         * состояние сердечек.
         */

        if (
            typeof updateFavoriteButtons ===
            'function'
        ) {

            updateFavoriteButtons();

        }


    } catch (error) {

        console.error(
            'Ошибка загрузки избранного:',
            error
        );


        container.innerHTML = `

            <div class="favorites-empty">

                <h2 class="favorites-empty__title">
                    Не удалось загрузить избранное
                </h2>

                <p class="favorites-empty__description">
                    Попробуйте обновить страницу.
                </p>

                <button
                        type="button"
                        class="button button--primary"
                        onclick="renderFavorites()"
                >
                    Повторить
                </button>

            </div>

        `;

    }

}


/**
 * ==========================================================
 * EVENTS
 * ==========================================================
 */

function initFavoritesEvents() {

    /*
     * Обрабатываем клики по сердечкам.
     *
     * Само добавление/удаление выполняет
     * common.js.
     *
     * Здесь после этого просто
     * перерисовываем страницу.
     */

    document.addEventListener(
        'click',
        event => {

            const favoriteButton =
                event.target.closest(
                    '[data-favorite]'
                );


            if (!favoriteButton) {
                return;
            }


            /*
             * Даём common.js завершить
             * изменение localStorage.
             */

            setTimeout(
                () => {
                    renderFavorites();
                },
                0
            );

        }
    );

}


/**
 * ==========================================================
 * INITIALIZATION
 * ==========================================================
 */

async function initFavorites() {

    /*
     * Рендерим избранное.
     */

    await renderFavorites();


    /*
     * Подключаем обработчики.
     */

    initFavoritesEvents();

}


/**
 * ==========================================================
 * START
 * ==========================================================
 */

document.addEventListener(
    'DOMContentLoaded',
    initFavorites
);
const FAVORITES_KEY = 'oblako-favorites';


function getFavorites() {

    try {

        const stored =
            localStorage.getItem(
                FAVORITES_KEY
            );

        if (!stored) {
            return [];
        }

        const favorites =
            JSON.parse(stored);

        if (!Array.isArray(favorites)) {
            return [];
        }

        return favorites.map(
            id => String(id)
        );

    } catch (error) {

        console.error(
            'Ошибка получения избранного:',
            error
        );

        return [];

    }

}


function saveFavorites(favorites) {

    localStorage.setItem(
        FAVORITES_KEY,
        JSON.stringify(
            favorites.map(
                id => String(id)
            )
        )
    );

}


function toggleFavorite(productId) {

    const id =
        String(productId);

    const favorites =
        getFavorites();

    const index =
        favorites.indexOf(id);


    if (index === -1) {

        favorites.push(id);

    } else {

        favorites.splice(
            index,
            1
        );

    }


    saveFavorites(
        favorites
    );


    updateFavoriteButtons();
    updateFavoritesCount();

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
                String(
                    button.dataset.favorite
                );


            const isFavorite =
                favorites.includes(
                    productId
                );


            button.classList.toggle(
                'is-active',
                isFavorite
            );


            button.setAttribute(
                'aria-pressed',
                isFavorite
                    ? 'true'
                    : 'false'
            );


            button.setAttribute(
                'aria-label',
                isFavorite
                    ? 'Удалить из избранного'
                    : 'Добавить в избранное'
            );

        });

}


function updateFavoritesCount() {

    const count =
        getFavorites().length;


    document
        .querySelectorAll(
            '[data-favorites-count]'
        )
        .forEach(element => {

            element.textContent =
                count;

        });

}