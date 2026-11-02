import {getContent} from './content';
import {SITE_URL} from './seo';

export async function campMetadata(lang) {
    const {camp} = await getContent();
    const title = `Liut Swim Camp — ${camp.title[lang]}`;
    const description = camp.description[lang];
    const path = lang === 'ru' ? '/ru/camp' : '/camp';
    return {
        metadataBase: new URL(SITE_URL), title, description,
        alternates: {canonical: path, languages: {en: '/camp', ru: '/ru/camp', 'x-default': '/camp'}},
        openGraph: {title, description, url: path, siteName: 'Liut Swim', locale: lang === 'ru' ? 'ru_RU' : 'en_GB', type: 'website', images: [camp.image || '/preview.jpg']},
        twitter: {card: 'summary_large_image', title, description, images: [camp.image || '/preview.jpg']},
    };
}
