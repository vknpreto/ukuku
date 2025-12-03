import { useEffect } from 'react';

export const useFacebookPixel = () => {
    const trackEvent = (eventName, data = {}, options = {}) => {
        if (window.fbq) {
            window.fbq('track', eventName, data, options);
        }
    };

    const trackCustomEvent = (eventName, data = {}, options = {}) => {
        if (window.fbq) {
            window.fbq('trackCustom', eventName, data, options);
        }
    };

    return { trackEvent, trackCustomEvent };
};
