/* GitHub sync for the DSA sheet: saves ticks to progress.json in your repository. */
(function(){
const PKEY=KEY+'-pending', CKEY=KEY+'-github';
let pending={}, cfg=null, timer=null, busy=false, seen=new Set(done);
try{
  pending=JSON.parse(localStorage.getItem(PKEY))||{};
  cfg=JSON.parse(localStorage.getItem(CKEY));
}catch(e){}

function status(t){saveEl.textContent=t}
function store(){
  try{
    localStorage.setItem(KEY,JSON.stringify([...done]));
    localStorage.setItem(PKEY,JSON.stringify(pending));
  }catch(e){}
}

/* replaces the page's own save(); it runs after every tick and after Reset */
save=function(){
  done.forEach(k=>{if(!seen.has(k))pending[k]=true});
  seen.forEach(k=>{if(!done.has(k))pending[k]=false});
  seen=new Set(done);
  store();
  clearTimeout(timer);
  if(!cfg){status('saved in this browser only');return}
  status('waiting to sync…');
  timer=setTimeout(sync,3000);
};

function apply(set){for(const k in pending){pending[k]?set.add(k):set.delete(k)}}

async function sync(){
  if(!cfg)return;
  if(busy){clearTimeout(timer);timer=setTimeout(sync,1000);return}
  busy=true;
  status('syncing…');
  try{
    const url='https://api.github.com/repos/'+cfg.repo+'/contents/progress.json';
    const headers={Authorization:'Bearer '+cfg.token,Accept:'application/vnd.github+json'};
    const res=await fetch(url,{headers,cache:'no-store'});
    if(!res.ok&&res.status!==404)throw new Error(res.status);
    const file=res.ok?await res.json():null;
    const remote=new Set(file?JSON.parse(decodeURIComponent(escape(atob(file.content.replace(/\n/g,''))))).solved:[]);
    const sent={...pending};
    apply(remote);
    if(Object.keys(sent).length){
      const body={message:'Update DSA progress',
        content:btoa(unescape(encodeURIComponent(JSON.stringify({solved:[...remote]},null,1))))};
      if(file)body.sha=file.sha;
      const put=await fetch(url,{method:'PUT',headers,body:JSON.stringify(body)});
      if(!put.ok)throw new Error(put.status);
      for(const k in sent)if(pending[k]===sent[k])delete pending[k];
    }
    apply(remote);
    done=remote;seen=new Set(done);
    store();applyState();filter();
    status('synced to GitHub');
  }catch(e){
    status('sync failed ('+e.message+'). Check repository name and token.');
  }
  busy=false;
}

const btn=document.createElement('button');
btn.className='ctl';btn.textContent='GitHub sync';
document.querySelector('.controls').appendChild(btn);
btn.onclick=()=>{
  const repo=prompt('Repository (username/repository)',cfg?cfg.repo:'');
  if(!repo)return;
  const token=prompt('GitHub token (stays in this browser)');
  if(!token)return;
  cfg={repo:repo.trim(),token:token.trim()};
  done.forEach(k=>{if(!(k in pending))pending[k]=true});
  try{localStorage.setItem(CKEY,JSON.stringify(cfg))}catch(e){}
  sync();
};
sync();
})();
