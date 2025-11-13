# Bemazal Photography - Website Refactor

Полная переверстка сайта bemazal.com с современным дизайном, адаптивной версткой и поддержкой RTL для иврита.

## Описание проекта

Современная, адаптивная и визуально привлекательная верстка сайта фотографии с использованием:
- **SCSS** - модульная система стилей
- **Swiper.js** - премиальные слайдеры
- **Fancybox** - галереи изображений
- **Masonry.js** - адаптивные сетки
- **RTL Support** - полная поддержка направления справа налево для иврита

## Структура проекта

```
bemazal-refactor/
├── index.html              # Главная страница
├── css/                    # Скомпилированные CSS файлы
│   └── main.css
├── scss/                   # SCSS исходники
│   ├── base/
│   │   ├── _variables.scss # Переменные (цвета, шрифты, размеры)
│   │   └── _reset.scss     # Сброс стилей
│   ├── layout/
│   │   ├── _header.scss    # Шапка и навигация
│   │   └── _footer.scss    # Подвал
│   ├── components/
│   │   ├── _buttons.scss   # Кнопки
│   │   ├── _hero.scss      # Главный баннер
│   │   ├── _services.scss  # Секция услуг
│   │   └── _categories.scss # Категории работ
│   ├── utilities/
│   │   └── _rtl.scss       # RTL утилиты
│   └── main.scss           # Главный SCSS файл
├── js/
│   └── main.js             # JavaScript функционал
├── images/                 # Папка для локальных изображений (опционально)
├── package.json            # NPM конфигурация
└── README.md               # Документация
```

## Особенности

### RTL (Right-to-Left) поддержка
- Полная поддержка направления справа налево для иврита
- Инвертированная навигация и сетки
- Правильное позиционирование элементов
- RTL-совместимые слайдеры и галереи

### Адаптивность
- Мобильная версия (320px+)
- Планшеты (768px+)
- Десктоп (1024px+)
- Широкие экраны (1200px+)

### Визуальный стиль
- Современный, чистый дизайн
- Премиальный вид портфолио фотографа
- Плавные анимации и переходы
- Профессиональная типографика для иврита

### Библиотеки
- **Swiper** - слайдеры с поддержкой RTL
- **Fancybox** - лайтбокс для просмотра фотографий
- **Masonry** - адаптивные галереи
- **Font Awesome** - иконки

## Установка и запуск

### Предварительные требования
- Node.js (версия 14 или выше)
- npm или yarn

### Установка зависимостей
```bash
npm install
```

### Компиляция SCSS
```bash
# Разовая компиляция
npm run build:css

# Или напрямую через sass
npx sass scss/main.scss css/main.css --style=compressed

# Для разработки с отслеживанием изменений
npx sass scss/main.scss css/main.css --watch
```

### Просмотр сайта
Откройте `index.html` в браузере или используйте любой локальный сервер:

```bash
# Например, с помощью Python
python3 -m http.server 8000

# Или с помощью Node.js (установите http-server глобально)
npx http-server
```

## Ссылки

### Внутренние страницы (будут созданы позже)
- `brit-mila.html` - Брит мила
- `bar-mitzvah.html` - Бар мицва
- `bat-mitzvah.html` - Бат мицва
- `wedding.html` - Свадьбы
- `small-events.html` - Малые события
- `birthday.html` - Дни рождения
- `family.html` - Семейные фото
- `business.html` - Бизнес фотография
- `productions.html` - Производства
- `image-portrait.html` - Портреты
- `blog.html` - Блог
- `about.html` - О нас

### Внешние ссылки
- Facebook: https://www.facebook.com/ARTPHOTOGRAPHY.CENTER
- Instagram: https://www.instagram.com/stas_muzikov/
- YouTube: https://www.youtube.com/@stasmuzikov
- WhatsApp: https://wa.me/0585455500

## Изображения

Все изображения используют прямые ссылки на оригинальный сайт bemazal.com:
- Логотип: image.jimcdn.com
- Фоновые изображения: image.jimcdn.com
- Галереи: u.jimcdn.com

## Контакты

- Телефон: (+46) 432‑582-02 / 058-5455500
- Email: office@mail.se, sda.canon@gmail.com
- WhatsApp: 058-5455500

## Разработка

### NPM Scripts
```json
{
  "build:css": "sass scss/main.scss css/main.css --style=compressed",
  "watch:css": "sass scss/main.scss css/main.css --watch"
}
```

Добавьте эти скрипты в `package.json` для удобства.

## Лицензия

© 2013-2025 המרכז לצילום אומנותי. Все права защищены.
