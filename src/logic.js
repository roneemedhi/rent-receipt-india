// Rent Receipt India - pure logic, data never leaves the browser.
(function (root) {
  function monthsBetween(start,end){ // 'YYYY-MM' inclusive
    const a=String(start||'').split('-').map(Number), b=String(end||'').split('-').map(Number);
    if(a.length!==2||b.length!==2||a.concat(b).some(isNaN)) return [];
    const out=[]; let y=a[0],m=a[1];
    while(y<b[0]||(y===b[0]&&m<=b[1])){ out.push({year:y,month:m}); m++; if(m>12){m=1;y++;} if(out.length>600) break; }
    return out;
  }
  const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
  var MAX_RENT=1000000, MAX_MONTHS=36;
  function clampRent(v){var n=Number(v);return Math.min(MAX_RENT,Math.max(0,Number.isFinite(n)?n:0));}
  function receipts(input){
    input=input&&typeof input==='object'?input:{};
    var notes=[];var rawRent=Number(input.rent);var rent=clampRent(input.rent);
    if(!Number.isFinite(rawRent)||rawRent!==rent)notes.push('Rent was limited to '+inr(rent)+' a month (allowed 0 to 1,000,000 in this planner).');
    var months=monthsBetween(input.start,input.end);
    if(months.length>MAX_MONTHS){months=months.slice(0,MAX_MONTHS);notes.push('The range was limited to 36 months in this planner.');}
    const list=months.map(x=>({label:MONTHS[x.month-1]+' '+x.year, amount:rent}));
    return { receipts:list, total:rent*list.length, annualised:rent*12, notes:notes,
      landlordPanNeeded: rent*12>100000 };
  }
  function inr(n){ var v=Number(n); return '₹'+(Number.isFinite(v)?v:0).toLocaleString('en-IN'); }
  const api={monthsBetween,receipts,inr,MONTHS,clampRent,MAX_RENT,MAX_MONTHS};
  if(typeof module!=='undefined'&&module.exports) module.exports=api; else root.RentReceiptLogic=api;
})(typeof window!=='undefined'?window:this);
