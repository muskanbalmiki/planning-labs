import { useEffect } from 'react';

const defaultMessages = [
  ' Come back 👋 ! Visit our website',
  ' Planning an event? 🎯',
  ' Grow your brand with us 🚀',
];

// Changes the tab title while the visitor is on another tab,
// and puts the real page title back when they return.
export default function useAwayTitle(messages = defaultMessages, enabled = true) {
  useEffect(() => {
    if (!enabled) return undefined;

    let original = document.title;
    let timer = null;
    let i = 0;

    const stop = () => {
      clearInterval(timer);
      timer = null;
    };

    const onVisibility = () => {
      if (document.hidden) {
        original = document.title;          // remember the real title of this page
        i = 0;
        document.title = messages[0];
        if (messages.length > 1) {
          timer = setInterval(() => {
            i = (i + 1) % messages.length;
            document.title = messages[i];
          }, 2000);                         // switch message every 2 seconds
        }
      } else {
        stop();
        document.title = original;          // back to the normal title
      }
    };

    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      stop();
    };
  }, [enabled]); // eslint-disable-line react-hooks/exhaustive-deps
}