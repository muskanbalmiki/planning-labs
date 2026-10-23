import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

const KEY = 'pl-intro-seen';
const MAX_MS = 9000;   // safety: the intro never blocks the site longer than this

function shouldShow(pathname) {
  if (pathname !== '/') return false;     // home page only

  // ---- choose ONE of the two options below ----

  // OPTION A: plays every time the home page opens (current setting)
  return true;

  // OPTION B: plays once per visit. To use it, delete the "return true;" line above
  // and remove the // from the 4 lines below.
  // try {
  //   if (sessionStorage.getItem(KEY)) return false;
  // } catch { /* ignore */ }
  // return true;
}

export default function IntroSplash() {
  const { pathname } = useLocation();
  const [show, setShow] = useState(() => shouldShow(pathname));
  const [leaving, setLeaving] = useState(false);
  const videoRef = useRef(null);
  const closing = useRef(false);
  const leaveTimer = useRef(null);

  // fade out, then remove the layer
  const finish = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    try { sessionStorage.setItem(KEY, '1'); } catch { /* ignore */ }
    setLeaving(true);
    leaveTimer.current = setTimeout(() => setShow(false), 700);
  }, []);

  useEffect(() => () => clearTimeout(leaveTimer.current), []);

//   useEffect(() => {
//     if (!show) return undefined;

//     // while the intro plays: no scrolling, and the header is hidden
//     const prevOverflow = document.body.style.overflow;
//     document.body.style.overflow = 'hidden';
//     document.body.classList.add('intro-on');

//     // play the video; if the browser refuses, skip the intro
//     const v = videoRef.current;
//     if (v) {
//       v.muted = true;
//       const p = v.play();
//       if (p && p.catch) p.catch(finish);
//     }

//     const safety = setTimeout(finish, MAX_MS);

//     return () => {
//       document.body.style.overflow = prevOverflow;
//       document.body.classList.remove('intro-on');
//       clearTimeout(safety);
//     };
//   }, [show, finish]);

//   if (!show) return null;

  useEffect(() => {
    if (!show) return undefined;

    // while the intro plays: no scrollbar, no scrolling, header hidden
    const html = document.documentElement;
    const prevBody = document.body.style.overflow;
    const prevHtml = html.style.overflow;
    html.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    document.body.classList.add('intro-on');

    // play the video; if the browser refuses, skip the intro
    const v = videoRef.current;
    if (v) {
      v.muted = true;
      const p = v.play();
      if (p && p.catch) p.catch(finish);
    }

    const safety = setTimeout(finish, MAX_MS);

    return () => {
      html.style.overflow = prevHtml;
      document.body.style.overflow = prevBody;
      document.body.classList.remove('intro-on');
      clearTimeout(safety);
    };
  }, [show, finish]);

  return (
    <div
      className={`intro-splash${leaving ? ' is-leaving' : ''}`}
      role="dialog"
      aria-label="Planning Labs intro"
    >
      <video
        ref={videoRef}
        className="intro-video"
        autoPlay
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        onEnded={finish}
      >
        {/* <source src="/videos/logo-intro.webm" type="video/webm" /> */}
        <source src="/videos/logo-intro.mp4" type="video/mp4" onError={finish} />
      </video>
    </div>
  );
}