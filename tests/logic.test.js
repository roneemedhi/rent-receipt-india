const assert=require('assert');const R=require('../src/logic.js');
const r=R.receipts({rent:25000,start:'2026-04',end:'2027-03'});
assert.strictEqual(r.receipts.length,12);assert.strictEqual(r.total,300000);assert.strictEqual(r.landlordPanNeeded,true);
assert.strictEqual(R.receipts({rent:5000,start:'2026-01',end:'2026-03'}).landlordPanNeeded,false);
assert.strictEqual(R.receipts({rent:1000,start:'2026-05',end:'2026-01'}).receipts.length,0);
assert.strictEqual(R.inr(100000),'₹1,00,000');
const themeHtml=require('fs').readFileSync(__dirname+'/../index.html','utf8');assert.ok(themeHtml.includes('<script src="theme.js"></script>'));assert.ok(themeHtml.includes('aria-pressed'));assert.ok(!/<style[\s>]/.test(themeHtml));
console.log('rent receipt tests passed');
