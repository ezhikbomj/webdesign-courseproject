const TEMPLATES = {
    hero: 'Главный экран',
    cards: 'Карточки',
    form: 'Форма',
    header: 'Шапка сайта'
};

const LISTS = {
    hero: {
        key: 'buttons',
        title: 'Кнопки',
        add: '+ Добавить кнопку',
        min: 1,
        max: 3,
        fields: ['text', 'link'],
        placeholders: ['Текст', 'Ссылка'],
        item: {text: 'Кнопка', link: '#'}
    },
    cards: {
        key: 'cards',
        title: 'Карточки',
        add: '+ Добавить карточку',
        min: 1,
        max: 4,
        fields: ['title', 'text'],
        placeholders: ['Заголовок', 'Текст'],
        item: {title: 'Карточка', text: 'Описание карточки.'}
    },
    form: {
        key: 'inputs',
        title: 'Поля',
        add: '+ Добавить поле',
        min: 1,
        max: 3,
        fields: ['label', 'type'],
        placeholders: ['Подпись', 'Тип'],
        item: {label: 'Поле', type: 'text'}
    },
    header: {
        key: 'links',
        title: 'Пункты меню',
        add: '+ Добавить пункт',
        min: 1,
        max: 5,
        fields: ['text', 'link'],
        placeholders: ['Текст', 'Ссылка'],
        item: {text: 'Пункт', link: '#'}
    }
};

const TYPES = {
    text: 'Текст',
    email: 'E-mail',
    tel: 'Телефон',
    textarea: 'Сообщение'
};

const STYLES = {
    aero: {
        name: 'Frutiger Aero',
        fonts: 'https://fonts.googleapis.com/css2?family=Nunito:wght@400;800&display=swap',
        credits: 'Изображения: фон - Freepik; рыбка, пузырь - Pinterest'
    },
    minimal: {
        name: 'Минимализм',
        fonts: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&display=swap',
        credits: 'Без изображений'
    },
    y2k: {
        name: 'Y2K',
        fonts: 'https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Unbounded:wght@300;500;800&display=swap',
        credits: 'Изображения: фото дисков - Pinterest'
    },
    brutal: {
        name: 'Брутализм',
        fonts: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400&family=Oswald:wght@500;700&display=swap',
        credits: 'Изображения: фото здания - Pinterest'
    },
    memphis: {
        name: 'Memphis',
        fonts: 'https://fonts.googleapis.com/css2?family=Rubik:wght@400;700;900&display=swap',
        credits: 'Узоры нарисованы в SVG'
    }
};

const state = {
    template: 'hero',
    style: 'minimal',
    tab: 'html',
    hero: {
        kicker: 'Новая коллекция',
        title: 'Дизайн, который выделяется',
        text: 'Собери блок для сайта за минуту и скопируй готовый код.',
        buttons: [
            {text: 'Начать', link: '#start'},
            {text: 'Подробнее', link: '#more'}
        ]
    },
    cards: {
        kicker: 'Возможности',
        title: 'Почему выбирают нас',
        cards: [
            {title: 'Быстро', text: 'Блок готов за минуту, без установки программ.'},
            {title: 'Красиво', text: 'Пять стилей: от Frutiger Aero до Memphis.'},
            {title: 'Удобно', text: 'Готовый HTML и CSS копируются одной кнопкой.'}
        ]
    },
    form: {
        title: 'Оставьте заявку',
        text: 'Ответим в течение дня.',
        button: 'Отправить',
        inputs: [
            {label: 'Имя', type: 'text'},
            {label: 'E-mail', type: 'email'},
            {label: 'Сообщение', type: 'textarea'}
        ]
    },
    header: {
        logo: 'Студия',
        button: 'Связаться',
        link: '#contacts',
        links: [
            {text: 'Главная', link: '#'},
            {text: 'Услуги', link: '#services'},
            {text: 'Контакты', link: '#contacts'}
        ]
    }
};

