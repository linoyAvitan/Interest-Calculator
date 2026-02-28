const form = document.getElementById("calcForm")
const errorBox = document.getElementById("errorBox")

const finalAmount = document.getElementById("finalAmount")
const deltaAmount = document.getElementById("deltaAmount")
const deltaPercent = document.getElementById("deltaPercent")
const explanation = document.getElementById("explanation")

let chart

const hints={
principal:"כמה כסף מתחילים איתו",
rate:"ריבית שנתית באחוזים",
years:"משך הזמן בשנים",
compounding:"כל כמה זמן הריבית מצטברת"
}

document.querySelectorAll("[data-hint]").forEach(el=>{
el.textContent=hints[el.dataset.hint]
})

function calculateCompound(P,r,t,n){
return P*Math.pow(1+r/n,n*t)
}

function buildSeries(P,r,t,n){

const months=t*12
const points=[]

for(let m=0;m<=months;m++){

const time=m/12
points.push(calculateCompound(P,r,time,n))

}

return points
}

function renderChart(series){

if(chart) chart.destroy()

chart=new Chart(
document.getElementById("chart"),
{
type:"line",
data:{
labels:series.map((_,i)=>i),
datasets:[
{
label:"Balance",
data:series,
tension:0.3
}
]
}
}
)

}

function generateExplanation(P,A,r,t){

const diff=A-P

if(diff>0){
return `לאורך ${t} שנים בריבית של ${(r*100).toFixed(2)}% הסכום גדל מ-${P.toLocaleString()} ל-${A.toLocaleString()}. ככל שהזמן ארוך יותר אפקט הריבית דריבית מתחזק.`
}

return `בריבית של ${(r*100).toFixed(2)}% לאורך ${t} שנים הסכום משתנה ל-${A.toLocaleString()}.`
}

form.addEventListener("submit",function(e){

e.preventDefault()

errorBox.textContent=""

try{

const P=Number(principal.value)
const r=Number(rate.value)/100
const t=Number(years.value)
const n=Number(compounding.value)

if(!P||!t) throw new Error("נתונים לא תקינים")

const A=calculateCompound(P,r,t,n)

const series=buildSeries(P,r,t,n)

renderChart(series)

finalAmount.textContent=A.toFixed(2)

const delta=A-P
deltaAmount.textContent=delta.toFixed(2)

deltaPercent.textContent=((delta/P)*100).toFixed(2)+"%"

explanation.textContent=generateExplanation(P,A,r,t)

}catch(err){

errorBox.textContent=err.message

}

})

btnDemo.onclick=()=>{

principal.value=10000
rate.value=5
years.value=5

}

btnReset.onclick=()=>{

form.reset()

}