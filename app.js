const STORAGE_KEY = "moneytrack_transactions_v1";
const BUDGET_KEY = "moneytrack_budget_v1";
let transactions = loadTransactions();
let budget = Number(localStorage.getItem(BUDGET_KEY) || 0);
const $ = id => document.getElementById(id);
const rupiah = value => new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(value || 0);
const today = () => new Date().toISOString().slice(0,10);
function loadTransactions(){try{return JSON.parse(localStorage.getItem(STORAGE_KEY))||[]}catch{return []}}
function save(){localStorage.setItem(STORAGE_KEY,JSON.stringify(transactions));render()}
function toast(message){const el=$("toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2200)}
function dateLabel(date){return new Date(date+"T00:00:00").toLocaleDateString("id-ID",{day:"numeric",month:"short",year:"numeric"})}
function switchPage(page){
 document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===page));
 document.querySelectorAll("[data-page]").forEach(b=>b.classList.toggle("active",b.dataset.page===page));
 $("page-title").textContent={dashboard:"Dashboard",transactions:"Transaksi",budget:"Anggaran"}[page]||"Dashboard";
}
document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>switchPage(b.dataset.page)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>switchPage(b.dataset.go)));
function openDialog(tx=null){
 $("transaction-form").reset();$("date").value=today();$("edit-id").value=tx?.id||"";
 $("dialog-title").textContent=tx?"Edit transaksi":"Tambah transaksi";
 if(tx){$("description").value=tx.description;$("amount").value=tx.amount;$("type").value=tx.type;$("category").value=tx.category;$("date").value=tx.date}
 $("transaction-dialog").showModal();
}
function closeDialog(){$("transaction-dialog").close()}
["add-top","add-inline"].forEach(id=>$(id).addEventListener("click",()=>openDialog()));
["close-dialog","cancel-dialog"].forEach(id=>$(id).addEventListener("click",closeDialog));
$("transaction-form").addEventListener("submit",e=>{
 e.preventDefault();
 const id=$("edit-id").value;
 const tx={id:id||String(Date.now()),description:$("description").value.trim(),amount:Number($("amount").value),type:$("type").value,category:$("category").value,date:$("date").value};
 if(!tx.description||tx.amount<=0||!tx.date){toast("Periksa kembali data transaksi.");return}
 if(id){transactions=transactions.map(t=>t.id===id?tx:t);toast("Transaksi berhasil diperbarui.")}
 else{transactions.push(tx);toast("Transaksi berhasil ditambahkan.")}
 closeDialog();save();
});
function deleteTransaction(id){
 if(!confirm("Hapus transaksi ini?"))return;
 transactions=transactions.filter(t=>t.id!==id);save();toast("Transaksi dihapus.");
}
function transactionRow(tx){
 const icon=tx.type==="income"?"↗":"↘";
 return `<div class="transaction-row"><div class="tx-icon">${icon}</div><div class="tx-info"><b>${escapeHtml(tx.description)}</b><small>${escapeHtml(tx.category)} · ${dateLabel(tx.date)}</small></div><div class="tx-amount ${tx.type}">${tx.type==="income"?"+":"−"} ${rupiah(tx.amount)}</div><div class="tx-actions"><button class="mini-btn" data-edit="${tx.id}" aria-label="Edit">Edit</button><button class="mini-btn" data-delete="${tx.id}" aria-label="Hapus">Hapus</button></div></div>`;
}
function escapeHtml(str){return String(str).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function bindRows(){document.querySelectorAll("[data-edit]").forEach(b=>b.addEventListener("click",()=>{const tx=transactions.find(t=>t.id===b.dataset.edit);if(tx)openDialog(tx)}));document.querySelectorAll("[data-delete]").forEach(b=>b.addEventListener("click",()=>deleteTransaction(b.dataset.delete)))}
function renderList(target,list){$(target).innerHTML=list.length?list.map(transactionRow).join(""):'<div class="empty-state">Belum ada transaksi. Tambahkan transaksi pertamamu!</div>';bindRows()}
function renderChart(){
 const months=[];const now=new Date();
 for(let i=5;i>=0;i--){const d=new Date(now.getFullYear(),now.getMonth()-i,1);months.push({key:`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}`,label:d.toLocaleDateString("id-ID",{month:"short"}),income:0,expense:0})}
 transactions.forEach(t=>{const m=months.find(x=>x.key===t.date.slice(0,7));if(m)m[t.type]+=t.amount});
 const max=Math.max(1,...months.flatMap(m=>[m.income,m.expense]));
 $("chart").innerHTML=months.some(m=>m.income||m.expense)?months.map(m=>`<div class="bar-group"><div class="bar income" title="Pemasukan ${rupiah(m.income)}" style="height:${Math.max(2,m.income/max*100)}%"></div><div class="bar expense" title="Pengeluaran ${rupiah(m.expense)}" style="height:${Math.max(2,m.expense/max*100)}%"></div><small class="bar-label">${m.label}</small></div>`).join(""):'<div class="chart-empty">Belum ada data transaksi</div>';
}
function renderBudget(){
 $("budget-limit").value=budget||"";$("budget-total").textContent=rupiah(budget);
 const now=new Date(),month=now.toISOString().slice(0,7);
 const spent=transactions.filter(t=>t.type==="expense"&&t.date.startsWith(month)).reduce((s,t)=>s+t.amount,0);
 $("budget-spent").textContent=rupiah(spent);
 const percent=budget?Math.min(100,spent/budget*100):0;
 $("budget-progress").style.width=percent+"%";
 $("budget-progress").style.background=spent>budget?"#e46b72":"#16a779";
 $("budget-note").textContent=budget?(spent>budget?`Pengeluaran melewati anggaran sebesar ${rupiah(spent-budget)}.`:`Kamu telah menggunakan ${percent.toFixed(0)}% dari anggaran.`):"Atur anggaran untuk mulai memantau pengeluaran.";
}
function render(){
 const income=transactions.filter(t=>t.type==="income").reduce((s,t)=>s+t.amount,0);
 const expense=transactions.filter(t=>t.type==="expense").reduce((s,t)=>s+t.amount,0);
 $("total-balance").textContent=rupiah(income-expense);$("total-income").textContent=rupiah(income);$("total-expense").textContent=rupiah(expense);
 $("transaction-count").textContent=transactions.length;
 $("average-expense").textContent=rupiah(transactions.filter(t=>t.type==="expense").length?expense/transactions.filter(t=>t.type==="expense").length:0);
 const sorted=[...transactions].sort((a,b)=>b.date.localeCompare(a.date)||b.id.localeCompare(a.id));
 renderList("recent-list",sorted.slice(0,5));
 const q=$("search").value.toLowerCase(),type=$("filter-type").value;
 renderList("all-list",sorted.filter(t=>(type==="all"||t.type===type)&&(t.description.toLowerCase().includes(q)||t.category.toLowerCase().includes(q))));
 renderChart();renderBudget();
}
$("search").addEventListener("input",render);$("filter-type").addEventListener("change",render);
$("budget-form").addEventListener("submit",e=>{e.preventDefault();budget=Math.max(0,Number($("budget-limit").value));localStorage.setItem(BUDGET_KEY,String(budget));renderBudget();toast("Anggaran berhasil disimpan.")});
$("year").textContent=new Date().getFullYear();render();
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(()=>{}))}
