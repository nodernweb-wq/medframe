// Measures the text zoom forced by in-app browsers (Facebook / Instagram WebView)
// and stores the inverse in --fz, so calc(<size> * var(--fz, 1)) renders at the designed size.
const code = `(function(){
  var r = document.documentElement, t = document.createElement("div");
  t.textContent = "A";
  t.style.cssText = "position:absolute;visibility:hidden;font-size:100px;line-height:1;padding:0;margin:0";
  r.appendChild(t);
  var z = t.offsetHeight / 100;
  r.removeChild(t);
  if (z > 0 && Math.abs(z - 1) > 0.02) r.style.setProperty("--fz", String(1 / z));
})();`;

export default function FontZoomFix() {
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
