let transactions=JSON.parse(localStorage.getItem("transactions")) || [];
let selectType="income";
function setType(type){
    selectType=type;
}
function addTransaction(){
var des=document.getElementById("desc").value.trim();
var amt=parseFloat(document.getElementById("amt").value);
var opt=document.getElementById("opt1").value;
var errMsg=document.getElementById("err-msg");
const date=new Date();
   const result=date.toLocaleDateString('en-US',{
    month:'short',
    day:'numeric'
});
if(!des){
    errMsg.textContent="Please enter a description";
    return;
}
if(isNaN(amt) || amt<=0){
   errMsg.textContent="Please enter a valid amount";
    return;
}
errMsg.textContent="";
const transaction={
    id:Date.now(),
    description:des,
    amount:amt,
    option:opt,
    type:selectType,
    date:result
};
transactions.push(transaction);
localStorage.setItem("transactions",JSON.stringify(transactions));
renderTransactions();
document.getElementById("desc").value="";
document.getElementById("amt1").value="";
}
function renderTransactions(){
  const list=document.getElementById("list");
  list.innerHTML="";
  transactions.forEach(t => {
  const li=document.createElement("li");
  li.innerHTML=`${t.type === "income" ? '<span class="dot income-dot">.</span>' : '<span class="dot expense-dot">.</span>'}${t.description} - ₹${t.amount} -${t.option}-${t.date}
  <button class="delete-btn " onclick="deleteTransaction(${t.id})">✕</button>`;
  list.appendChild(li);  
  });
  updateSummary();
  }
  function deleteTransaction(id){
    transactions=transactions.filter(t => t.id !== id)
    localStorage.setItem("transactions",JSON.stringify(transactions));
     renderTransactions();
     updateSummary();
  }
   function updateSummary(){
        const incomeTotal=transactions.filter(t => t.type === "income").reduce((sum,t) => sum+t.amount,0);
        const expenseTotal=transactions.filter(t => t.type === "expense").reduce((sum,t) =>sum+t.amount,0);
        const balance=incomeTotal-expenseTotal;
        const fmt=(n) => "₹" + n.toLocaleString("en-IN",{ minimumFractionDigits:2, maximumFractionDigits:2});
        document.getElementById('amt1').innerHTML=fmt(balance);
        document.getElementById('amt2').innerHTML=fmt(incomeTotal);
        document.getElementById('amt3').innerHTML=fmt(expenseTotal);
 }