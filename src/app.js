const $=id=>document.getElementById(id);
function esc(s){return String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
$('gen').onclick=()=>{
 const r=RentReceiptLogic.receipts({rent:$('rent').value,start:$('start').value,end:$('end').value});
 if(!r.receipts.length||!Number($('rent').value)){$('summary').innerHTML='<p>Enter rent and a valid month range. Rent is limited to 0 to 1,000,000 rupees a month and the range to 36 months in this planner.</p>';$('out').innerHTML='';return;}
 $('summary').innerHTML='<p><b>'+r.receipts.length+' receipts</b>, total '+RentReceiptLogic.inr(r.total)+(r.notes&&r.notes.length?' '+r.notes.join(' '):'')+(r.landlordPanNeeded?'. Annual rent crosses ₹1,00,000, keep the landlord PAN ready for your employer.':'')+'</p>';
 $('out').innerHTML=r.receipts.map(x=>'<article class="receipt"><h3>Rent Receipt, '+esc(x.label)+'</h3><p>Received '+RentReceiptLogic.inr(x.amount)+' from <b>'+esc($('tenant').value||'Tenant')+'</b> towards rent for the month of '+esc(x.label)+' for the property at '+esc($('addr').value||'the address above')+', paid via '+esc($('mode').value||'bank transfer')+'.</p><div class="sig"><span>Landlord: '+esc($('landlord').value||'________')+'</span><span>Signature: ____________</span></div></article>').join('');
};

$('print').onclick=()=>window.print();
