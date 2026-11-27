'use client';

import React, {useState, useEffect, useRef} from 'react';
import translations from "../content/translations";
import {useSelectedService} from './ServiceProvider';

function Services({language, services}) {
    const t = translations[language] || translations["ru"];
    const {setSelectedService} = useSelectedService();

    const touchStart = useRef(null);
    const suppressClickUntil = useRef(0);

    const [startIndex, setStartIndex] = useState(0);
    const [visibleCards, setVisibleCards] = useState(3); // По умолчанию 3 карточки

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth <= 660) {
                setVisibleCards(1);
            } else if (window.innerWidth < 976) {
                setVisibleCards(2);
            } else {
                setVisibleCards(3);
            }
        };

        window.addEventListener('resize', handleResize);
        handleResize();
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const triggerHapticFeedback = () => {
        if (navigator.vibrate) {
            navigator.vibrate(50);
        }
    };

    const handleNext = () => {
        if (startIndex + visibleCards < services.length) {
            setStartIndex(startIndex + visibleCards);
            triggerHapticFeedback();
        }
    };

    const handlePrev = () => {
        if (startIndex > 0) {
            setStartIndex(Math.max(0, startIndex - visibleCards));
            triggerHapticFeedback();
        }
    };

    const handleTouchStart = (event) => {
        touchStart.current = event.touches.length === 1
            ? {x: event.touches[0].clientX, y: event.touches[0].clientY}
            : null;
    };

    const handleTouchMove = (event) => {
        const start = touchStart.current;
        if (!start) return;
        const touch = event.touches[0];
        // Let vertical scrolling and multi-touch gestures keep their normal behavior.
        if (event.touches.length !== 1 ||
            Math.abs(touch.clientY - start.y) > Math.max(10, Math.abs(touch.clientX - start.x))) {
            touchStart.current = null;
        }
    };

    const handleTouchEnd = (event) => {
        const start = touchStart.current;
        touchStart.current = null;
        if (!start || !event.changedTouches.length) return;
        const touch = event.changedTouches[0];
        const dx = touch.clientX - start.x;
        const dy = touch.clientY - start.y;
        if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
        suppressClickUntil.current = Date.now() + 400;
        if (dx < 0) handleNext();
        else handlePrev();
    };

    const canGoPrev = startIndex > 0;
    const canGoNext = startIndex + visibleCards < services.length;

    return (
        <div id="services" className="page-container">
            <div className="nav-bar">
                <button className="nav-button">
                    {language === "ru" ? "Услуги" : "Services"}
                </button>
                <div className="next-buttons">
                    <button
                        className={`circle-button left-button ${
                            canGoPrev ? "circle-button-active" : "circle-button-inactive"
                        }`}
                        onClick={handlePrev}
                        disabled={!canGoPrev}
                    >
                        <img src="/images/left-arrow.png" className="circle-button-arrow" alt="back"/>
                    </button>
                    <button
                        className={`circle-button right-button ${
                            canGoNext ? "circle-button-active" : "circle-button-inactive"
                        }`}
                        onClick={handleNext}
                        disabled={!canGoNext}
                    >
                        <img src="/images/right-arrow.png" className="circle-button-arrow" alt="forward"/>
                    </button>
                </div>
            </div>
            <div className="card-container"
                 onTouchStart={handleTouchStart}
                 onTouchMove={handleTouchMove}
                 onTouchEnd={handleTouchEnd}
                 onTouchCancel={() => { touchStart.current = null; }}
                 onClickCapture={(event) => {
                     if (Date.now() < suppressClickUntil.current) {
                         event.preventDefault();
                         event.stopPropagation();
                     }
                 }}>
                {services.slice(startIndex, startIndex + visibleCards).map((service, index) => (
                    <div key={index} className={`card ${startIndex === 0 && index === 0 ? 'first-card-design' : ''}`}>
                        <h2
                            className={`card-title ${
                                startIndex === 0 && index === 0 ? 'card-title-white' : ''
                            }`}
                        >
                            {service.title[language]}
                        </h2>
                        <p
                            className={`card-text ${
                                startIndex === 0 && index === 0 ? 'card-text-white' : ''
                            }`}
                        >
                            {service.text[language]}
                        </p>
                        {!(startIndex === 0 && index === 0) && (
                            <div className="card-footer">
                                <span className="price">{service.price[language]}</span>
                                <button
                                    className="signup-button"
                                    onClick={() => {
                                        setSelectedService(service.value);
                                        const registerElement = document.getElementById('register');
                                        if (registerElement) {
                                            registerElement.scrollIntoView({behavior: 'smooth'});
                                        }
                                    }}
                                >
                                    {t.signup_button}
                                </button>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Services;
