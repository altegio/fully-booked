// Prints the block that puts the game on a web page: node tools/embed.mjs [commit]
// The page loads the files from this repository through jsDelivr. The version is pinned by commit and every file by hash,
// so a change here never changes the page by itself. The game runs in a sandboxed frame without allow-same-origin.
import {readFileSync as rd,writeFileSync as wr,mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
const at=f=>new URL('../'+f,import.meta.url),git=(...a)=>execFileSync('git',a,{cwd:at('.')});
const rev=git('rev-parse',process.argv[2]||'HEAD').toString().trim();
// hashes come from the committed files, not from the working folder
const sri=f=>'sha384-'+createHash('sha384').update(git('show',`${rev}:site/${f}`)).digest('base64');
const base=process.env.EMBED_BASE||`https://cdn.jsdelivr.net/gh/altegio/fully-booked@${rev}/site/`;
const files=['three.min.js','game.js','view.js'];
const block=`<style>
#fbk{position:relative;width:100%;height:640px;height:calc(100svh - var(--fbk-top,80px));min-height:min(480px,100svh);background:#3a2bff;overflow:hidden;scroll-margin:0}
#fbk iframe{position:absolute;inset:0;width:100%;height:100%;border:0;display:block}
#fbk p{position:absolute;inset:auto 24px 50%;margin:0;color:#fff;text-align:center;font:700 18px/1.4 sans-serif}
html.fbk-on header .elementor-element-66b61223{display:none!important}
@media(max-height:500px){#fbk{height:100svh}html.fbk-on header,html.fbk-on header header{position:static!important}}
html.fbk-solo{overscroll-behavior:none}
html.fbk-solo footer{display:none!important}
html.fbk-solo #fbk{min-height:0;height:calc(100dvh - var(--fbk-top,64px))}
@media(max-height:500px){html.fbk-solo header{display:none!important}}
</style>
<div id="fbk" data-no-translation><p>Fully Booked is loading</p></div>
<script data-cfasync="false" data-no-defer data-no-optimize>
/* Fully Booked, github.com/altegio/fully-booked. Built by tools/embed.mjs: files are pinned by commit and hash,
   the game runs in a sandboxed frame and cannot reach this site's cookies, storage or code. */
(()=>{
  const base='${base}';
  const sri={'index.html':'${sri('index.html')}',
${files.map(f=>`    '${f}':'${sri(f)}'`).join(',\n')}};
  const box=document.getElementById('fbk');
  const fit=()=>box.style.setProperty('--fbk-top',Math.max(0,Math.min(200,Math.round(box.getBoundingClientRect().top+scrollY)))+'px');
  /* on a touch screen the page is the header and the game and nothing else: with nothing to scroll,
     the game cannot slide under the header and the browser's bars cannot open a gap below it */
  if(matchMedia('(pointer:coarse)').matches){
    const root=document.documentElement;root.classList.add('fbk-solo');
    addEventListener('scroll',()=>{if(scrollY&&root.scrollHeight<=innerHeight+1)scrollTo(0,0)},{passive:true});
  }
  /* the site's floating buttons step aside while the game fills the screen and come back below it */
  let on=false;
  const aside=()=>{
    document.documentElement.classList.toggle('fbk-on',on);
    const gear=document.getElementById('wpconsent-container')?.shadowRoot?.getElementById('wpconsent-consent-floating');
    if(gear)gear.style.visibility=on?'hidden':'';
  };
  new IntersectionObserver(e=>{on=e[e.length-1].intersectionRatio>.4;aside()},{threshold:[0,.4,.41]}).observe(box);
  fit();addEventListener('resize',fit);addEventListener('load',()=>{fit();aside();setTimeout(aside,2000)});
  /* the frame may ask for two things only: to share this page and to save its picture */
  let game;
  const give=async x=>{try{await navigator.share(x);return'shared'}catch(e){return e.name==='AbortError'?'closed':'failed'}};
  addEventListener('message',async e=>{
    const d=e.data;if(!game||e.source!==game.contentWindow||!d)return;
    const say=how=>game.contentWindow.postMessage({fbk:d.id,how},'*');
    if(d.fbk==='play'&&innerHeight<500){fit();box.scrollIntoView()}
    if(d.fbk==='share'){const x={url:'https://alteg.io/fullybooked/'};if(d.text)x.text=String(d.text).slice(0,300);say(await give(x))}
    if(d.fbk==='save'&&d.picture instanceof Blob&&d.picture.type==='image/png'){
      const file=new File([d.picture],'fully-booked.png',{type:'image/png'});let how='failed';
      if(d.touch&&navigator.canShare&&navigator.canShare({files:[file]}))how=await give({files:[file]});
      if(how==='failed'){const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5e3);how='saved'}
      say(how);
    }
  });
  fetch(base+'index.html',{integrity:sri['index.html'],credentials:'omit'}).then(r=>{if(!r.ok)throw r.status;return r.text()}).then(page=>{
    const csp="default-src 'none'; script-src "+base+"; style-src 'unsafe-inline'; font-src "+base+"; img-src data: blob:; media-src data: blob:; base-uri 'none'; form-action 'none'";
    const f=document.createElement('iframe');
    f.title='Fully Booked, a New Year game by Altegio';
    f.allow='autoplay; clipboard-write; web-share; fullscreen';
    f.setAttribute('sandbox','allow-scripts allow-popups allow-popups-to-escape-sandbox allow-downloads');
    f.srcdoc=page.replace('<meta charset="utf-8">',m=>m+'<meta http-equiv="Content-Security-Policy" content="'+csp+'">')
      .replace(/url\\(fonts\\//g,()=>'url('+base+'fonts/')
      .replace(/src="([\\w.]+\\.js)"/g,(m,n)=>'src="'+base+n+'" integrity="'+sri[n]+'" crossorigin="anonymous"');
    box.replaceChildren(f);game=f;fit();
  }).catch(()=>{box.firstElementChild.textContent='The game could not load. Please refresh the page.'});
})();
</script>`;
mkdirSync(at('dist'),{recursive:true});wr(at('dist/embed.html'),block);
console.log(rev,Buffer.byteLength(block),'bytes, dist/embed.html');
