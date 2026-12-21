(() => {
  const $ = s => document.querySelector(s);
  if (typeof cars === "undefined") return;
  const money = n => "PKR " + Math.round(n).toLocaleString("en-PK");
  const options = cars.map(c => `<option value="${c.id}">${c.name}</option>`).join("");
  ["#viewerCar","#compareCar","#historyCar","#dashCar"].forEach(s => { const el=$(s); if(el) el.innerHTML=options; });
  const carById = id => cars.find(c => String(c.id)===String(id));
  const renderCar = c => `<div class="car-result"><img src="${c.img}" alt="${c.name}"><div><strong>${c.name}</strong><span>${money(c.price)} · ${c.cat} · ${c.fuel||"Fuel details N/A"}</span></div></div>`;
  function findCars(){
    const budget=Number($("#budget").value)||0, body=$("#bodytype").value, fuel=$("#fueltype").value;
    const matches=cars.filter(c=>c.price<=budget&&(!body||c.cat===body)&&(!fuel||(c.fuel||"").toLowerCase().includes(fuel.toLowerCase())));
    $("#finderResults").innerHTML=matches.length?`<p class="tool-muted">${matches.length} matching vehicle(s)</p>${matches.map(renderCar).join("")}`:"<div class='tool-result'>No exact matches. Increase your budget or broaden your preferences.</div>";
  }
  $("#findCars").addEventListener("click",findCars); findCars();
  function updateViewer(){const c=carById($("#viewerCar").value);$("#viewerImage").src=c.img;$("#viewerImage").alt=c.name;$("#rotation").value=0;$("#rotationValue").textContent="0°";$("#viewerImage").style.transform="perspective(700px) rotateY(0deg)";}
  $("#viewerCar").addEventListener("change",updateViewer); updateViewer();
  $("#rotation").addEventListener("input",e=>{const v=Number(e.target.value);$("#rotationValue").textContent=v+"°";$("#viewerImage").style.transform=`perspective(700px) rotateY(${v*1.5}deg) scale(${1-Math.abs(v)/500})`;});
  let compared=[];
  function renderCompare(){
    $("#compareList").innerHTML=compared.map(c=>`<span class="tool-muted">${c.name} <button class="tool-action" data-remove="${c.id}">Remove</button></span>`).join(" · ");
    if(!compared.length){$("#compareOutput").innerHTML="";return;}
    const rows=[["Price",c=>money(c.price)],["Body type",c=>c.cat],["Year",c=>c.year],["Fuel",c=>c.fuel||"—"],["Mileage",c=>c.mileage||"—"],["Transmission",c=>c.trans||"—"],["Engine",c=>c.engine||"—"],["Power",c=>c.power||"—"]];
    $("#compareOutput").innerHTML=`<table class="compare-table"><tr><th>Specification</th>${compared.map(c=>`<th>${c.name}</th>`).join("")}</tr>${rows.map(([label,fn])=>`<tr><th>${label}</th>${compared.map(c=>`<td>${fn(c)}</td>`).join("")}</tr>`).join("")}</table>`;
  }
  $("#addCompare").addEventListener("click",()=>{const c=carById($("#compareCar").value);if(compared.some(x=>x.id===c.id))return;if(compared.length>=4){alert("You can compare up to four cars.");return;}compared.push(c);renderCompare();});
  $("#compareList").addEventListener("click",e=>{const b=e.target.closest("[data-remove]");if(b){compared=compared.filter(c=>String(c.id)!==b.dataset.remove);renderCompare();}});
  function history(){const c=carById($("#historyCar").value);const vals=[82,88,85,94,98,100];$("#historyBars").innerHTML=vals.map((v,i)=>`<span style="height:${v}%"><small>${["Jan","Feb","Mar","Apr","May","Jun"][i]}</small></span>`).join("");}
  $("#historyCar").addEventListener("change",history);history();
  function reg(){const p=Math.max(0,Number($("#regPrice").value)||0),r=Math.max(0,Number($("#regRate").value)||0),o=Math.max(0,Number($("#regOther").value)||0);$("#regResult").textContent="Estimated total: "+money(p*r/100+o)+" (planning estimate)";}
  ["#regPrice","#regRate","#regOther"].forEach(s=>$(s).addEventListener("input",reg));reg();
  function garageRead(){try{return JSON.parse(localStorage.getItem("mm_garage_v1")||"[]")}catch(e){return[]}}
  function garageRender(){const items=garageRead();$("#garageItems").innerHTML=items.length?items.map(x=>`<div class="car-result"><div><strong>${x.car}</strong><span>Saved for ${x.name||"Guest"}</span></div><button class="tool-action" data-gremove="${x.id}">Remove</button></div>`).join(""):"<p class='tool-muted'>No saved vehicles yet.</p>";}
  $("#saveGarage").addEventListener("click",()=>{const c=carById($("#dashCar").value),name=$("#dashName").value.trim();const items=garageRead();if(!items.some(x=>x.id===c.id))items.push({id:c.id,car:c.name,name});localStorage.setItem("mm_garage_v1",JSON.stringify(items));$("#garageStatus").textContent="Saved "+c.name+" to this browser.";garageRender();});
  $("#garageItems").addEventListener("click",e=>{const b=e.target.closest("[data-gremove]");if(b){localStorage.setItem("mm_garage_v1",JSON.stringify(garageRead().filter(x=>String(x.id)!==b.dataset.gremove)));garageRender();}});garageRender();
  const panel=$("#chatPanel"),log=$("#chatLog");
  $("#chatLaunch").addEventListener("click",()=>panel.style.display="block");$("#chatClose").addEventListener("click",()=>panel.style.display="none");
  function answer(q){
    const s=q.toLowerCase();
    const money=n=>"PKR "+Math.round(n).toLocaleString("en-PK");
    const found=cars.filter(c=>s.includes(c.name.toLowerCase())||s.includes(c.brand.toLowerCase()));
    const details=c=>`${c.name}${c.variant?" — "+c.variant:""}\nPrice: ${money(c.price)} | ${c.cat} | ${c.year}\nEngine: ${c.engine||"Not listed"}\nPower: ${c.power||"Not listed"} | Torque: ${c.torque||"Not listed"}\nTransmission: ${c.trans||"Not listed"} | Fuel: ${c.fuel||"Not listed"} | Average: ${c.mileage||"Not listed"}\nSeating: ${c.seating||"Not listed"} | Tank: ${c.tank||"Not listed"} | Boot: ${c.boot||"Not listed"}\nDimensions: ${c.dimensions||"Not listed"}\nFeatures: ${c.features||"Not listed"}\nStatus: ${c.status||"Available listing"}`;
    if(/hello|hi |hey|assalam|salam/.test(s))return "Welcome to Margalla Motors. I’m your AI Car Expert. Ask for full details about any showroom car, compare models, or search by budget.";
    if(/show all|all cars|showroom|inventory|list.*cars/.test(s))return "Current showroom inventory:\n"+cars.map(c=>`• ${c.name} — ${money(c.price)} (${c.cat})`).join("\n");
    if(/compare|comparison|versus|\bvs\b/.test(s)){
      if(found.length<2)return "Please mention at least two car names, for example: Compare Honda Civic RS and Toyota Corolla Altis.";
      return "Side-by-side comparison:\n"+found.slice(0,3).map(c=>`${c.name}\nPrice: ${money(c.price)}\nEngine: ${c.engine||"Not listed"}\nPower: ${c.power||"Not listed"} | Torque: ${c.torque||"Not listed"}\nFuel/economy: ${c.fuel||"Not listed"} / ${c.mileage||"Not listed"}\nTransmission: ${c.trans||"Not listed"}`).join("\n\n");
    }
    if(found.length){
      if(/fuel|average|mileage|consumption/.test(s))return found.map(c=>`${c.name}: ${c.fuel||"Not listed"}; mileage ${c.mileage||"Not listed"}. Real-world results vary with driving conditions.`).join("\n");
      if(/feature|safety|airbag|adas/.test(s))return found.map(c=>`${c.name} features:\n${c.features||"Not listed in current inventory."}`).join("\n\n");
      if(/price|cost|rate|kitn/.test(s)&&!/detail|spec/.test(s))return found.map(c=>`${c.name}: ${money(c.price)}`).join("\n");
      return found.slice(0,3).map(details).join("\n\n-------------------\n\n");
    }
    const budgetMatch=s.match(/(?:under|below|budget(?: is)?|around|upto|up to)\s*(?:pkr|rs\.?)?\s*([\d,.]+)\s*(lakh|lac|million|m|crore|cr)?/);
    if(budgetMatch){let n=Number(budgetMatch[1].replace(/,/g,""));if(/lakh|lac/.test(budgetMatch[2]||""))n*=100000;else if(/million|m/.test(budgetMatch[2]||""))n*=1000000;else if(/crore|cr/.test(budgetMatch[2]||""))n*=10000000;else if(n<10000)n*=100000;const list=cars.filter(c=>c.price<=n).sort((a,b)=>a.price-b.price);return list.length?`Cars within ${money(n)}:\n`+list.map(c=>`• ${c.name} — ${money(c.price)}`).join("\n"):"No listed car matches that budget. Try increasing it.";}
    if(/suv|sedan|hatchback/.test(s)){const type=/suv/.test(s)?"SUV":/sedan/.test(s)?"Sedan":"Hatchback";return `${type} cars:\n`+cars.filter(c=>c.cat===type).map(c=>`• ${c.name} — ${money(c.price)}`).join("\n");}
    if(/installment|emi|finance|monthly payment/.test(s))return "Use the installment calculator in a vehicle's Inventory details. It is an estimate; confirm current financing terms with your bank.";
    if(/registration|tax|token/.test(s))return "Use the Registration Cost Estimator on this Smart Garage page. It is a planning estimate only; tax rates can change.";
    if(/test drive|book/.test(s))return "You can request a test drive from the vehicle details or Contact page.";
    return "I can provide detailed showroom car specifications, features, fuel economy, prices, budget matches and comparisons. Try: “Tell me everything about Toyota Fortuner” or “Compare Civic and Corolla”. I only use data recorded in the showroom inventory.";
  }
  $("#chatForm").addEventListener("submit",e=>{e.preventDefault();const input=$("#chatInput"),q=input.value.trim();if(!q)return;const u=document.createElement("div");u.className="chat-msg user";u.textContent=q;log.appendChild(u);const b=document.createElement("div");b.className="chat-msg bot";b.textContent=answer(q);log.appendChild(b);input.value="";log.scrollTop=log.scrollHeight;});
})();