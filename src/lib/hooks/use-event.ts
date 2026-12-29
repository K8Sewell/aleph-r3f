import { useCallback, useEffect, useLayoutEffect, useRef } from 'react';

function useEventListener(eventName: string, handler: (e?: any) => void) {
  const handlerRef = useRef(handler);

  useLayoutEffect(() => {
    handlerRef.current = handler;
  });

  // Stay subscribed across renders: handlers are usually new functions each render, and
  // re-subscribing for each one drops events fired by other effects in the same commit.
  useEffect(() => {
    const listener = (e: Event) => handlerRef.current(e);
    window.addEventListener(eventName, listener);

    // Remove event listener on cleanup
    return () => {
      window.removeEventListener(eventName, listener);
    };
  }, [eventName]);
}

function useEventTrigger(eventName: string) {
  // Event trigger function
  const triggerEvent = useCallback(
    (detail?: any) => {
      const event = new CustomEvent(eventName, { detail });
      window.dispatchEvent(event);
    },
    [eventName]
  );

  return triggerEvent;
}

export { useEventListener, useEventTrigger };
