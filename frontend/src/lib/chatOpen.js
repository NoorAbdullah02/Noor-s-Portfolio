const EVENT = "chat:open";

export const openChat = () => window.dispatchEvent(new Event(EVENT));

export const onChatOpen = (handler) => {
  window.addEventListener(EVENT, handler);
  return () => window.removeEventListener(EVENT, handler);
};
