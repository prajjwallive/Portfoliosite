import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, useReducedMotion } from 'framer-motion';
import Desktop from './os/Desktop';
import MobileHome from './os/MobileHome';
import Boot from './os/Boot';

const MOBILE_QUERY = '(max-width: 767px)';

const useIsMobile = () => {
  const [mobile, setMobile] = useState(() => window.matchMedia(MOBILE_QUERY).matches);
  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY);
    const onChange = (e) => setMobile(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return mobile;
};

// Boot animation plays once per browser session
const useBoot = () => {
  const reduce = useReducedMotion();
  const [booting, setBooting] = useState(() => {
    if (reduce) return false;
    try { return !sessionStorage.getItem('prajjwalos-booted'); } catch { return true; }
  });
  const done = useCallback(() => {
    setBooting(false);
    try { sessionStorage.setItem('prajjwalos-booted', '1'); } catch { /* storage unavailable */ }
  }, []);
  return [booting, done];
};

function App() {
  const mobile = useIsMobile();
  const [booting, done] = useBoot();

  return (
    <>
      {mobile ? <MobileHome /> : <Desktop />}
      <AnimatePresence>{booting && <Boot onDone={done} />}</AnimatePresence>
    </>
  );
}

export default App;
