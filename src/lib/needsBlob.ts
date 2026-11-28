/**
 * Safari y todos los navegadores de iPhone exigen que el servidor responda a descargas parciales (HTTP 206).
 * El hosting actual no lo hace, así que en WebKit se baja el archivo completo y se reproduce desde memoria.
 * "?blob=1" en la URL fuerza este modo para probarlo en otros navegadores.
 */
export const needsBlob: boolean = (() => {
  if (typeof navigator === "undefined" || typeof window === "undefined") return false;
  const ua = navigator.userAgent;
  const iOS = /iP(hone|ad|od)/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const safari = /^((?!chrome|chromium|android).)*safari/i.test(ua);
  const forced = new URLSearchParams(window.location.search).get("blob") === "1";
  return iOS || safari || forced;
})();
