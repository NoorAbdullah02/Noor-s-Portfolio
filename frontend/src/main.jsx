import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'framer-motion'
import './index.css'
import App from './App.jsx'

// A tab left open across a deploy asks for files that no longer exist. Reload to get the new
// version, at most once in a while so a real outage can't cause a reload loop.
window.addEventListener("vite:preloadError", () => {
  const key = "reloaded-for-new-version";
  if (Date.now() - Number(sessionStorage.getItem(key)) < 30_000) return;
  sessionStorage.setItem(key, String(Date.now()));
  window.location.reload();
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </StrictMode>,
)
