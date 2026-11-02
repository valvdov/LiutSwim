// Schema for the existing admin field editors; content stays in site/content.
const label = (ru, en) => ({ru, en});
const field = (key, type, ru, en) => ({key, type, label: label(ru, en)});
const itemLabel = (item, lang) => item.title?.[lang] || (lang === 'ru' ? 'Новая запись' : 'New entry');
const storyFields = [
    field('title', 'i18n', 'Заголовок', 'Title'),
    field('text', 'i18n-multi', 'Описание', 'Description'),
    field('image', 'image', 'Фотография', 'Photo'),
];
const blankStory = {title: {ru: '', en: ''}, text: {ru: '', en: ''}, image: ''};

export const campSections = {
    camp: {
        label: label('Camp — тексты и настройки', 'Camp — copy & settings'), type: 'object',
        fields: [
            field('title', 'i18n', 'Главный заголовок (также SEO)', 'Hero title (also SEO)'),
            field('description', 'i18n-multi', 'Описание лагеря (также SEO)', 'Camp description (also SEO)'),
            field('image', 'image', 'Главное фото', 'Hero photo'),
            field('imageAlt', 'i18n', 'Описание главного фото для доступности', 'Hero image description for accessibility'),
            field('ages', 'i18n', 'Возраст детей', 'Children’s ages'),
            field('location', 'i18n', 'Место проведения', 'Location'),
            field('season', 'i18n', 'Когда работает лагерь', 'When camp runs'),
            field('diaryTitle', 'i18n', 'Заголовок альбома', 'Album heading'),
            field('diaryText', 'i18n-multi', 'Вступление к альбому', 'Album introduction'),
            field('activitiesTitle', 'i18n', 'Заголовок занятий', 'Activities heading'),
            field('activitiesText', 'i18n-multi', 'Описание программы', 'Programme description'),
            field('bookingTitle', 'i18n', 'Заголовок дат и цен', 'Dates & prices heading'),
            field('dates', 'i18n-multi', 'Даты, время, наличие мест', 'Dates, times & availability'),
            field('priceNote', 'i18n-multi', 'Условия и примечание к ценам', 'Pricing terms & note'),
            field('contactTitle', 'i18n', 'Заголовок контактов', 'Contact heading'),
            field('contactText', 'i18n-multi', 'Текст контактов', 'Contact copy'),
            field('enquiry', 'i18n-multi', 'Готовое сообщение в WhatsApp (номер из контактов сайта)', 'WhatsApp message (number from site contacts)'),
        ],
    },
    campDiary: {label: label('Camp — фотоальбом', 'Camp — photo album'), type: 'array', itemLabel, fields: storyFields, blank: blankStory},
    campActivities: {label: label('Camp — занятия', 'Camp — activities'), type: 'array', itemLabel, fields: storyFields, blank: blankStory},
    campPrices: {
        label: label('Camp — тарифы', 'Camp — pricing'), type: 'array', itemLabel,
        fields: [field('title', 'i18n', 'Название тарифа', 'Plan name'), field('price', 'text', 'Стоимость (например £67)', 'Price (e.g. £67)'), field('text', 'i18n-multi', 'Описание тарифа', 'Plan description')],
        blank: {title: {ru: '', en: ''}, price: '', text: {ru: '', en: ''}},
    },
};
