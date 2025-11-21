const API = "PASTE_YOUR_SHEETBEST_URL";
async function getUser(id){const r=await fetch(`${API}/search?user_id=${id}`);const d=await r.json();return d[0]}
async function updateUser(id,body){await fetch(`${API}/user_id/${id}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)})}
async function createUser(body){await fetch(API,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)})}