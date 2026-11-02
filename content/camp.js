// Camp business content is edited in /admin and published with the rest of the site.
const pair = (en, ru) => ({en, ru});
export const campDefaults = {
    camp: {
        title: pair('School holidays, well spent.', 'Каникулы, которые запомнятся.'),
        description: pair('Days outdoors, creative projects and new friends. A holiday camp for children aged 4–12 in Gunnersbury, West London.', 'Прогулки, творческие занятия и новые друзья. Дневной лагерь для детей 4–12 лет в Gunnersbury, на западе Лондона.'),
        ages: pair('4–12 years', '4–12 лет'),
        location: pair('Gunnersbury, West London', 'Gunnersbury, Западный Лондон'),
        season: pair('During school holidays', 'Во время школьных каникул'),
        image: '/images/camp/moment-3.jpg',
        imageAlt: pair('Children exploring together at camp', 'Дети на прогулке в лагере'),
        diaryTitle: pair('A look at camp life', 'Будни нашего лагеря'),
        diaryText: pair('Time to explore, make something and play together. A few moments from our days at camp.', 'Время для открытий, творчества и совместных игр. Несколько моментов из жизни нашего лагеря.'),
        activitiesTitle: pair('Room to try something new', 'Каждый день — что-то новое'),
        activitiesText: pair('Outdoor games, creative work and time to learn. Swimming and coding may also be included; the programme varies by day and week.', 'Игры на свежем воздухе, творчество и новые знания. В программу также могут входить плавание и программирование; занятия зависят от дня и смены.'),
        bookingTitle: pair('Plan your school holiday', 'Планируем каникулы'),
        dates: pair('Next camp dates to be confirmed. Get in touch for upcoming sessions and available places.', 'Даты ближайшей смены уточняются. Напишите нам, чтобы узнать о следующих сменах и свободных местах.'),
        priceNote: pair('Prices shown are examples from a previous camp. Please confirm current prices, dates and availability with our team before booking.', 'Ниже — ориентировочные цены предыдущей смены. Перед записью уточните у команды актуальную стоимость, даты и наличие мест.'),
        contactTitle: pair('Have a question about camp?', 'Хотите узнать больше о лагере?'),
        contactText: pair('Tell us your child’s age and the dates you have in mind. We’ll help you find a place.', 'Напишите возраст ребёнка и удобные даты. Мы расскажем о программе и поможем с записью.'),
        enquiry: pair('Hello! I would like to find out about Liut Swim Camp. Could you share upcoming dates, prices and availability?', 'Здравствуйте! Хочу узнать о Liut Swim Camp. Подскажите ближайшие даты, стоимость и наличие мест.'),
    },
    campDiary: [
        {image: '/images/camp/moment-1.jpg', title: pair('Out exploring', 'На прогулке'), text: pair('Fresh air and a chance to discover somewhere together.', 'Свежий воздух и возможность вместе исследовать новые места.')},
        {image: '/images/camp/moment-2.jpg', title: pair('Made by us', 'Сделано своими руками'), text: pair('Space to experiment, create and share ideas.', 'Пространство для творчества, экспериментов и собственных идей.')},
        {image: '/images/camp/moment-6.jpg', title: pair('A pause outdoors', 'Минутка на свежем воздухе'), text: pair('Time to slow down between activities.', 'Время немного отдохнуть между занятиями.')},
    ],
    campActivities: [
        {image: '/images/camp/moment-1.jpg', title: pair('Outdoor adventures', 'Прогулки и игры'), text: pair('Walks, outdoor games and time to move.', 'Прогулки, подвижные игры и время на свежем воздухе.')},
        {image: '/images/camp/moment-4.jpg', title: pair('Curious minds', 'Новые открытия'), text: pair('Reading, learning and exploring new interests.', 'Чтение, обучение и знакомство с новыми увлечениями.')},
        {image: '/images/camp/moment-2.jpg', title: pair('Make & create', 'Творческая мастерская'), text: pair('Art and craft projects to make their own.', 'Рисование, поделки и собственные творческие проекты.')},
        {image: '/images/camp/moment-6.jpg', title: pair('Play together', 'Играем вместе'), text: pair('Team games and time to get to know each other.', 'Командные игры и возможность найти новых друзей.')},
    ],
    campPrices: [
        {title: pair('One day', 'Один день'), price: '£67', text: pair('A first taste of camp.', 'Чтобы познакомиться с лагерем.')},
        {title: pair('Three days', 'Три дня'), price: '£187', text: pair('More time to settle in and explore.', 'Больше времени для занятий и новых друзей.')},
        {title: pair('Five days', 'Пять дней'), price: '£283', text: pair('A full week at camp.', 'Целая неделя в лагере.')},
    ],
};
