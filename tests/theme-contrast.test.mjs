import assert from "node:assert";
// WCAG AA contrast for the semantic text pairs used in both themes.
function lum(hex) {
  const c = hex.replace('#','').match(/../g).map((v) => { v = parseInt(v,16)/255;
    return v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4); });
  return 0.2126*c[0] + 0.7152*c[1] + 0.0722*c[2];
}
function ratio(a,b) { const x=lum(a), y=lum(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); }
const pairs = [
  ["#173f35", "#f4ecd9"],
  ["#173f35", "#fffdf4"],
  ["#4e6055", "#f4ecd9"],
  ["#4e6055", "#fffdf4"],
  ["#a93226", "#f4ecd9"],
  ["#1d6b52", "#f4ecd9"],
  ["#fffdf4", "#1d6b52"],
  ["#173f35", "#fffdf6"],
  ["#f4ecd9", "#0e2420"],
  ["#f4ecd9", "#17332c"],
  ["#a9bcb1", "#0e2420"],
  ["#a9bcb1", "#17332c"],
  ["#e9b44c", "#0e2420"],
  ["#173f35", "#e9b44c"]
];
for (const [fg,bg] of pairs) assert.ok(ratio(fg,bg) >= 4.5, `${fg} on ${bg} = ${ratio(fg,bg).toFixed(2)}`);
console.log("rent-receipt-india theme contrast tests passed");
