import { useCallback, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

// 버튼/링크를 누르면 현재 화면이 스르륵 사라지고(out) 새 화면이 스르륵 나타나는(in) 전환 효과.
//
// 흐름
//   1) 주소가 바뀌면 곧바로 새 화면으로 바꾸지 않고, 보여 주던 화면(displayLocation)을 그대로 둔 채 stage 를 'out' 으로 바꿉니다.
//   2) CSS 의 페이드아웃 애니메이션이 끝나면(onAnimationEnd) displayLocation 을 새 주소로 교체하고 stage 를 'in' 으로 바꿉니다.
//   3) 새 화면이 마운트되면서 CSS 의 페이드인 애니메이션이 재생됩니다.
//
// 뒤로 가기/앞으로 가기, 로그인 후 리다이렉트처럼 주소가 바뀌는 모든 경우에 똑같이 동작합니다.
// children 은 "화면에 그릴 location 을 받아 Routes 를 돌려주는 함수" 입니다.
const OUT_FALLBACK_MS = 400; // CSS 애니메이션이 꺼져 있어도 화면이 멈추지 않도록 하는 안전장치

export default function PageTransition({ children }) {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [stage, setStage] = useState('in');

  useEffect(() => {
    if (location.pathname !== displayLocation.pathname) {
      setStage('out');
    } else if (location !== displayLocation) {
      // 경로는 같고 state/search 만 바뀐 경우: 애니메이션 없이 조용히 최신 값으로 맞춥니다.
      setDisplayLocation(location);
    }
  }, [location, displayLocation]);

  const finishOut = useCallback(() => {
    window.scrollTo(0, 0);
    setDisplayLocation(location);
    setStage('in');
  }, [location]);

  useEffect(() => {
    if (stage !== 'out') return undefined;
    const timer = setTimeout(finishOut, OUT_FALLBACK_MS);
    return () => clearTimeout(timer);
  }, [stage, finishOut]);

  function handleAnimationEnd(event) {
    // 자식(카드 등장 애니메이션 등)에서 올라온 이벤트는 무시하고, 이 래퍼의 페이드아웃 종료만 처리합니다.
    if (event.target !== event.currentTarget) return;
    if (stage === 'out') finishOut();
  }

  return (
    <div className={`page page--${stage}`} onAnimationEnd={handleAnimationEnd}>
      {children(displayLocation)}
    </div>
  );
}
