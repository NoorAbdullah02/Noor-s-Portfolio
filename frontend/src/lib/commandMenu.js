const EVENT = "command-menu:open";

export const openCommandMenu = () => window.dispatchEvent(new Event(EVENT));

export const onCommandMenuOpen = (handler) => {
  window.addEventListener(EVENT, handler);
  return () => window.removeEventListener(EVENT, handler);
};
