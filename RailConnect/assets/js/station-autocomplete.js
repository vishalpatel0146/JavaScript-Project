document.addEventListener("DOMContentLoaded", () => {
  if (!window.RailConnectAPI) return;
  function attach(inputId, codeId, listId) {
    const input=document.getElementById(inputId), code=document.getElementById(codeId), list=document.getElementById(listId);
    if(!input||!code||!list)return;
    let timer;
    function close(){list.classList.remove('show');list.innerHTML='';}
    function choose(station){input.value=station.display_name||station.station_name;code.value=station.station_code;close();}
    input.addEventListener('input',()=>{
      code.value=''; clearTimeout(timer); const q=input.value.trim();
      if(q.length<2){close();return;}
      timer=setTimeout(async()=>{
        let results;
        try { const data=await RailConnectAPI.stations(q); results=data.results||[]; }
        catch (error) { results=[]; list.innerHTML=''; const failed=document.createElement('div'); failed.className='station-empty'; failed.textContent='Station suggestions unavailable. Check API key or connection.'; list.append(failed); list.classList.add('show'); return; }
        if(input.value.trim()!==q)return;
        list.innerHTML='';
        results.forEach(station=>{
          const button=document.createElement('button'); button.type='button'; button.className='station-option';
          const name=document.createElement('strong'); name.textContent=station.display_name||station.station_name;
          const meta=document.createElement('small'); meta.textContent=[station.station_code,station.city,station.state].filter(Boolean).join(' · ');
          button.append(name,meta); button.addEventListener('click',()=>choose(station)); list.append(button);
        });
        if(!results.length){const empty=document.createElement('div');empty.className='station-empty';empty.textContent='No matching stations found';list.append(empty);}
        list.classList.add('show');
      },250);
    });
    input.addEventListener('focus',()=>{if(input.value.trim().length>=2)input.dispatchEvent(new Event('input'));});
    document.addEventListener('click',e=>{if(!list.contains(e.target)&&e.target!==input)close();});
  }
  attach('fromStation','fromStationCode','fromSuggestions'); attach('toStation','toStationCode','toSuggestions');
});
