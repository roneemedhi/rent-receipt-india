// Rent Receipt India - pure logic, data never leaves the browser.
(function (root) {
  function monthsBetween(start,end){ // 'YYYY-MM' inclusive
    const a=String(start||'').split('-').map(Number), b=String(end||'').split('-').map(Number);
    if(a.length!==2||b.length!==2||a.concat(b).some(isNaN)) return [];
    const out=[]; let y=a[0],m=a[1];
    while(y<b[0]||(y===b[0]&&m<=b[1])){ out.push({year:y,month:m}); m++; if(m>12){m=1;y++;} if(out.length>36) break; }
    return out;
  }
  const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
  function receipts(input){
    const rent=Math.max(0,Number(input.rent)||0);
    const list=monthsBetween(input.start,input.end).map(x=>({label:MONTHS[x.month-1]+' '+x.year, amount:rent}));
    return { receipts:list, total:rent*list.length, annualised:rent*12,
      landlordPanNeeded: rent*12>100000 };
  }
  function inr(n){ return '₹'+Number(n||0).toLocaleString('en-IN'); }
  const api={monthsBetween,receipts,inr,MONTHS};
  if(typeof module!=='undefined'&&module.exports) module.exports=api; else root.RentReceiptLogic=api;
})(typeof window!=='undefined'?window:this);
