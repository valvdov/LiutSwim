'use client';

import {useState} from 'react';

export default function CampGallery({items, lang}) {
    const [current, setCurrent] = useState(0);
    if (!items.length) return null;
    const index = Math.min(current, items.length - 1);
    const item = items[index];
    const text = (value) => value?.[lang] || '';
    return (
        <div className="camp-diary">
            <div className="camp-diary__photo-wrap">
                {item.image && <img className="camp-diary__photo" src={item.image} alt={text(item.title)} loading="lazy"/>}
            </div>
            <div className="camp-diary__entry">
                <p className="camp__eyebrow">LIUT SWIM CAMP / {String(index + 1).padStart(2, '0')}</p>
                <div className="camp-diary__story" aria-live="polite" aria-atomic="true">
                    <h3 className="camp-diary__title">{text(item.title)}</h3>
                    <p className="camp__text">{text(item.text)}</p>
                </div>
                {items.length > 1 && <div className="camp-diary__controls">
                    <button className="camp-diary__button" type="button" aria-label={lang === 'ru' ? 'Предыдущее фото' : 'Previous photo'} onClick={() => setCurrent((index - 1 + items.length) % items.length)}>←</button>
                    <span className="camp-diary__count">{index + 1} / {items.length}</span>
                    <button className="camp-diary__button" type="button" aria-label={lang === 'ru' ? 'Следующее фото' : 'Next photo'} onClick={() => setCurrent((index + 1) % items.length)}>→</button>
                </div>}
            </div>
        </div>
    );
}
