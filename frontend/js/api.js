/**
 * ==========================================================
 * ОБЛАКО_13
 * TEST PRODUCTS
 *
 * Временные данные.
 * Позже будут заменены данными из API МойСклад.
 * ==========================================================
 */

const products = [

    {
        id: 'liquid-001',
        name: 'Blackcurrant Ice',
        category: 'Жидкости',
        description: 'Чёрная смородина и холодный лёд',
        price: 890,
        stock: 12,
        badge: 'Новинка',
        image: '../images/ui/product-placeholder.jpg',
        url: 'product.html?id=liquid-001'
    },

    {
        id: 'liquid-002',
        name: 'Grape Mint',
        category: 'Жидкости',
        description: 'Сочный виноград и свежая мята',
        price: 790,
        stock: 8,
        badge: 'Новинка',
        image: '../images/ui/product-placeholder.jpg',
        url: 'product.html?id=liquid-002'
    },

    {
        id: 'liquid-003',
        name: 'Mango Ice',
        category: 'Жидкости',
        description: 'Спелое манго и холодный лёд',
        price: 850,
        stock: 14,
        badge: '',
        image: '../images/ui/product-placeholder.jpg',
        url: 'product.html?id=liquid-003'
    },

    {
        id: 'liquid-004',
        name: 'Blueberry Lemon',
        category: 'Жидкости',
        description: 'Черника и сочный лимон',
        price: 820,
        stock: 9,
        badge: '',
        image: '../images/ui/product-placeholder.jpg',
        url: 'product.html?id=liquid-004'
    },


    {
        id: 'tobacco-001',
        name: 'Darkside Core',
        category: 'Табак',
        description: 'Насыщенный вкус с ярким ароматом',
        price: 1050,
        stock: 24,
        badge: 'Популярное',
        image: '../images/ui/product-placeholder.jpg',
        url: 'product.html?id=tobacco-001'
    },

    {
        id: 'tobacco-002',
        name: 'Musthave Pinkman',
        category: 'Табак',
        description: 'Яркий ягодный микс',
        price: 980,
        stock: 17,
        badge: '',
        image: '../images/ui/product-placeholder.jpg',
        url: 'product.html?id=tobacco-002'
    },

    {
        id: 'tobacco-003',
        name: 'Sebero Strong',
        category: 'Табак',
        description: 'Насыщенный крепкий табак',
        price: 920,
        stock: 11,
        badge: '',
        image: '../images/ui/product-placeholder.jpg',
        url: 'product.html?id=tobacco-003'
    },


    {
        id: 'hookah-001',
        name: 'Alpha Hookah Model X',
        category: 'Кальяны',
        description: 'Современный кальян в минималистичном стиле',
        price: 21900,
        stock: 6,
        badge: '',
        image: '../images/ui/product-placeholder.jpg',
        url: 'product.html?id=hookah-001'
    },

    {
        id: 'hookah-002',
        name: 'MattPear Simple',
        category: 'Кальяны',
        description: 'Лаконичный дизайн и отличная тяга',
        price: 18900,
        stock: 4,
        badge: '',
        image: '../images/ui/product-placeholder.jpg',
        url: 'product.html?id=hookah-002'
    },


    {
        id: 'shaft-001',
        name: 'MattPear Classic',
        category: 'Шахты',
        description: 'Стальная шахта премиального класса',
        price: 8900,
        stock: 7,
        badge: '',
        image: '../images/ui/product-placeholder.jpg',
        url: 'product.html?id=shaft-001'
    },

    {
        id: 'shaft-002',
        name: 'Alpha Stem',
        category: 'Шахты',
        description: 'Минималистичная шахта',
        price: 7900,
        stock: 5,
        badge: '',
        image: '../images/ui/product-placeholder.jpg',
        url: 'product.html?id=shaft-002'
    },


    {
        id: 'bowl-001',
        name: 'Oblako Phunnel',
        category: 'Чаши',
        description: 'Фирменная чаша для кальяна',
        price: 2400,
        stock: 13,
        badge: '',
        image: '../images/ui/product-placeholder.jpg',
        url: 'product.html?id=bowl-001'
    },

    {
        id: 'bowl-002',
        name: 'Solaris Bowl',
        category: 'Чаши',
        description: 'Классическая форма и равномерный прогрев',
        price: 1900,
        stock: 10,
        badge: '',
        image: '../images/ui/product-placeholder.jpg',
        url: 'product.html?id=bowl-002'
    },


    {
        id: 'accessory-001',
        name: 'Kaloud Lotus',
        category: 'Аксессуары',
        description: 'Система контроля жара',
        price: 4900,
        stock: 8,
        badge: '',
        image: '../images/ui/product-placeholder.jpg',
        url: 'product.html?id=accessory-001'
    },

    {
        id: 'accessory-002',
        name: 'Щипцы OBLAKO',
        category: 'Аксессуары',
        description: 'Премиальные щипцы для кальяна',
        price: 1200,
        stock: 21,
        badge: '',
        image: '../images/ui/product-placeholder.jpg',
        url: 'product.html?id=accessory-002'
    },


    {
        id: 'drink-001',
        name: 'Fanta Exotic',
        category: 'Напитки',
        description: 'Газированный напиток',
        price: 180,
        stock: 30,
        badge: '',
        image: '../images/ui/product-placeholder.jpg',
        url: 'product.html?id=drink-001'
    },

    {
        id: 'drink-002',
        name: 'Red Bull',
        category: 'Напитки',
        description: 'Энергетический напиток',
        price: 220,
        stock: 25,
        badge: '',
        image: '../images/ui/product-placeholder.jpg',
        url: 'product.html?id=drink-002'
    }

];


/**
 * Получить все товары
 */

function getProducts() {

    return products;

}


/**
 * Получить товар по ID
 */

function getProductById(id) {

    return products.find(
        product => product.id === id
    );

}