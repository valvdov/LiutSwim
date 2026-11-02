import CampGallery from './CampGallery';

export default function CampPage({lang, content}) {
    const c = content.camp;
    const ru = lang === 'ru';
    const text = (value) => value?.[lang] || '';
    const home = ru ? '/ru' : '/';
    const phone = content.contacts.phone.replace(/\D/g, '').replace(/^0/, '44');
    const enquiry = (plan) => `https://wa.me/${phone}?text=${encodeURIComponent(text(c.enquiry) + (plan ? ` (${text(plan.title)})` : ''))}`;
    const button = ru ? 'Узнать о местах' : 'Enquire about places';
    return (
        <div className="camp">
            <a className="camp__skip" href="#camp-main">{ru ? 'К содержимому' : 'Skip to content'}</a>
            <header className="camp-header">
                <a className="camp-header__brand" href={home} aria-label={ru ? 'Liut Swim — главная' : 'Liut Swim — home'}>LIUTSWIM<span className="camp-header__tag">CAMP</span></a>
                <nav className="camp-header__nav" aria-label={ru ? 'Навигация лагеря' : 'Camp navigation'}>
                    <a className="camp-header__link" href="#camp-life">{ru ? 'Жизнь лагеря' : 'Camp life'}</a>
                    <a className="camp-header__link" href="#camp-activities">{ru ? 'Занятия' : 'Activities'}</a>
                    <a className="camp-header__link" href="#camp-booking">{ru ? 'Даты и цены' : 'Dates & prices'}</a>
                </nav>
                <div className="camp-header__languages" aria-label={ru ? 'Язык' : 'Language'}>
                    <a className={`camp-header__language ${!ru ? 'camp-header__language_active' : ''}`} href="/camp" hrefLang="en" lang="en" aria-current={!ru ? 'page' : undefined}>EN</a>
                    <span aria-hidden="true">/</span>
                    <a className={`camp-header__language ${ru ? 'camp-header__language_active' : ''}`} href="/ru/camp" hrefLang="ru" lang="ru" aria-current={ru ? 'page' : undefined}>RU</a>
                </div>
            </header>
            <main id="camp-main">
                <section className="camp-hero">
                    <div className="camp-hero__content">
                        <p className="camp__eyebrow">{ru ? 'ДНЕВНОЙ ДЕТСКИЙ ЛАГЕРЬ / ЛОНДОН' : 'CHILDREN’S HOLIDAY CAMP / LONDON'}</p>
                        <h1 className="camp-hero__title">{text(c.title)}</h1>
                        <p className="camp__text camp-hero__description">{text(c.description)}</p>
                        <a className="camp__button" href={enquiry()} target="_blank" rel="noopener noreferrer">{button}<span aria-hidden="true">↗</span></a>
                    </div>
                    <figure className="camp-hero__figure">
                        {c.image && <img className="camp-hero__image" src={c.image} alt={text(c.imageAlt)} fetchPriority="high"/>}
                        <figcaption className="camp-hero__caption">{text(c.location)}</figcaption>
                    </figure>
                </section>
                <dl className="camp-facts">
                    {[[ru ? 'Возраст' : 'Ages', c.ages], [ru ? 'Место' : 'Where', c.location], [ru ? 'Когда' : 'When', c.season]].map(([label, value]) => <div className="camp-facts__item" key={label}><dt className="camp-facts__label">{label}</dt><dd className="camp-facts__value">{text(value)}</dd></div>)}
                </dl>
                {!!content.campDiary.length && <section className="camp__section" id="camp-life">
                    <div className="camp__section-head"><div><p className="camp__eyebrow">01 / {ru ? 'ИЗ НАШЕГО АЛЬБОМА' : 'FROM OUR ALBUM'}</p><h2 className="camp__title">{text(c.diaryTitle)}</h2></div><p className="camp__text camp__intro">{text(c.diaryText)}</p></div>
                    <CampGallery items={content.campDiary} lang={lang}/>
                </section>}
                {!!content.campActivities.length && <section className="camp__section" id="camp-activities">
                    <div className="camp__section-head"><div><p className="camp__eyebrow">02 / {ru ? 'ПРОГРАММА' : 'THE PROGRAMME'}</p><h2 className="camp__title">{text(c.activitiesTitle)}</h2></div><p className="camp__text camp__intro">{text(c.activitiesText)}</p></div>
                    <div className="camp-activities">{content.campActivities.map((item, i) => <article className="camp-activities__item" key={i}>
                        {item.image && <img className="camp-activities__image" src={item.image} alt={text(item.title)} loading="lazy"/>}
                        <h3 className="camp-activities__title">{text(item.title)}</h3><p className="camp__text">{text(item.text)}</p>
                    </article>)}</div>
                </section>}
                <section className="camp-booking" id="camp-booking">
                    <div className="camp-booking__intro"><p className="camp__eyebrow">03 / {ru ? 'ДАТЫ И ЦЕНЫ' : 'DATES & PRICES'}</p><h2 className="camp__title">{text(c.bookingTitle)}</h2><p className="camp__text">{text(c.dates)}</p></div>
                    <div className="camp-booking__plans">{content.campPrices.map((plan, i) => <article className="camp-booking__plan" key={i}><h3 className="camp-booking__name">{text(plan.title)}</h3><p className="camp-booking__price">{plan.price}</p><p className="camp__text">{text(plan.text)}</p><a className="camp-booking__link" href={enquiry(plan)} target="_blank" rel="noopener noreferrer">{ru ? 'Уточнить условия' : 'Ask about this option'} ↗<span className="camp__sr-only"> — {text(plan.title)}</span></a></article>)}</div>
                    <p className="camp-booking__note">{text(c.priceNote)}</p>
                </section>
                <section className="camp-contact"><div><h2 className="camp__title">{text(c.contactTitle)}</h2><p className="camp__text">{text(c.contactText)}</p></div><div className="camp-contact__links"><a className="camp__button" href={enquiry()} target="_blank" rel="noopener noreferrer">{ru ? 'Написать в WhatsApp' : 'Message on WhatsApp'} ↗</a><a className="camp-contact__email" href={`mailto:${content.contacts.email}`}>{content.contacts.email}</a></div></section>
            </main>
            <footer className="camp-footer"><a className="camp-footer__link" href={home}>LIUTSWIM</a><p className="camp-footer__copy">© {new Date().getFullYear()} Liut Swim Camp</p><a className="camp-footer__link" href={home}>{ru ? 'Школа плавания' : 'Swimming school'} ↗</a></footer>
        </div>
    );
}
