const tg=Telegram.WebApp;tg.expand();
let userId=tg.initDataUnsafe?.user?.id;
let username=tg.initDataUnsafe?.user?.username;
let coins=0,energy=0,maxEnergy=500,boostActive=false,boostEnd=0;
const p=new URLSearchParams(location.search);let ref=p.get("ref");

async function init(){
  let u=await getUser(userId);
  if(!u){
    await createUser({user_id:userId,username,coins:0,energy:500,max_energy:500,referral:ref||"",friends:"[]",tasks:"{}",daily_streak:0,last_claim:"",boost_active:"false",boost_end:"0"});
    u=await getUser(userId);
  }
  coins=parseInt(u.coins);energy=parseInt(u.energy);maxEnergy=parseInt(u.max_energy);
  boostActive=u.boost_active==="true";boostEnd=parseInt(u.boost_end||0);
  if(boostActive&&Date.now()>boostEnd){boostActive=false;updateUser(userId,{boost_active:"false"})}
  document.getElementById("coins").innerText=coins;
  document.getElementById("energy").innerText=energy;
  document.getElementById("maxEnergy").innerText=maxEnergy;
  processReferral();
}
init();

async function processReferral(){
  if(!ref||ref==userId)return;
  let ru=await getUser(ref);if(!ru)return;
  let f=JSON.parse(ru.friends||"[]");
  if(!f.includes(String(userId))){
    f.push(String(userId));
    await updateUser(ref,{coins:parseInt(ru.coins)+300,friends:JSON.stringify(f)});
  }
}

document.getElementById("tapButton").addEventListener("click",()=>tap());
async function tap(){
  if(energy<=0)return;
  let v=boostActive?2:1;
  coins+=v;energy--;
  document.getElementById("coins").innerText=coins;
  document.getElementById("energy").innerText=energy;
  updateUser(userId,{coins,energy});
}

setInterval(()=>{if(energy<maxEnergy){energy++;document.getElementById("energy").innerText=energy;updateUser(userId,{energy})}},5000);

async function activateBoost(){
  if(boostActive)return alert("Already active!");
  let end=Date.now()+3600000;
  boostActive=true;boostEnd=end;
  await updateUser(userId,{boost_active:"true",boost_end:end});
  alert("Boost x2 activated!");
}