import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {join,resolve,extname} from 'node:path';
import {createRequire} from 'node:module';

const require=createRequire(import.meta.url);
const {chromium}=require('playwright');
const type={'.js':'text/javascript','.css':'text/css','.html':'text/html','.txt':'text/plain','.json':'application/json','.png':'image/png','.svg':'image/svg+xml'};
const dist=resolve('dist');
const server=createServer(async(req,res)=>{
  try{
    const url=new URL(req.url,'http://localhost');
    const name=url.pathname.endsWith('/') ? url.pathname+'index.html':url.pathname;
    const file=join(dist,name);
    if(!file.startsWith(dist+'/'))throw new Error('Invalid path');
    const body=await readFile(file);
    res.writeHead(200,{'Content-Type':type[extname(file)]??'text/plain'});
    res.end(body);
  }catch{res.writeHead(404).end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
let browser;
try{
  const binary=process.env.CHROME_PATH??['/usr/bin/google-chrome','/usr/bin/chromium'].find(existsSync);
  browser=await chromium.launch({headless:true,...(binary?{executablePath:binary}:{}),args:['--no-sandbox']});
  const origin='http://127.0.0.1:'+server.address().port;
 const slugs=['bench-ledger','light-integral','day-window'],tags=slugs.map(s=>'glasshouse-'+s);
 for(const mobile of [false,true]){
  const page=await browser.newPage({viewport:mobile?{width:390,height:850}:{width:1024,height:900},hasTouch:mobile,reducedMotion:mobile?'reduce':'no-preference'});
  const faults=[];page.on('pageerror',e=>faults.push(e.message));page.on('response',r=>{if(r.status()>=400)faults.push(r.url());});
  assert.equal((await page.goto(origin+'/')).status(),200);
  for(const tag of tags)assert.equal(await page.locator(tag).count(),1);
  for(const slug of slugs){
   assert.equal((await page.goto(origin+'/'+slug+'/')).status(),200);
   const tag='glasshouse-'+slug,el=page.locator(tag);await el.getByRole('heading').waitFor();
   assert.deepEqual(await page.evaluate(ts=>ts.filter(t=>customElements.get(t)),tags),[tag]);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await page.evaluate(()=>{window.events=[];document.addEventListener('glasshouse-change',e=>events.push({detail:e.detail,composed:e.composed,bubbles:e.bubbles}));});
   if(slug==='bench-ledger'){
    const value=()=>el.evaluate(e=>e.value), preview=el.getByRole('button',{name:'Preview move'}),commit=el.getByRole('button',{name:'Commit move'});
    const destination=el.getByLabel('Destination bench');
    assert.deepEqual(await destination.locator('option').allTextContents(),['A2','B1','C1']);
    if(!mobile)await el.evaluate(e=>{window.stages=[];const s=e.shadowRoot.querySelector('.sled'),p=e.shadowRoot.querySelector('.pane');new MutationObserver(()=>stages.push({at:s.getAttribute('transform'),opacity:+s.getAttribute('opacity'),pane:p.getAttribute('transform')})).observe(s,{attributes:true});});
    if(mobile)await preview.tap();else await preview.press('Enter');
    assert.deepEqual(await value(),{fern:'A1',moss:'B2',orchid:'C2'});assert(await el.getByText('No changes saved.',{exact:false}).isVisible());
    assert(await commit.evaluate(e=>e===e.getRootNode().activeElement));
    if(mobile){assert.equal(await el.locator('.sled').getAttribute('opacity'),'0');assert.equal(await el.locator('.marker').getAttribute('opacity'),'1');await el.getByRole('button',{name:'Cancel preview'}).tap();}
    else{await page.waitForFunction(()=>stages.some(s=>s.at&&s.opacity>0.8&&+s.at.match(/translate\(([^ ]+)/)[1]>120));if(process.env.CAPTURE)await el.locator('svg').screenshot({path:process.env.CAPTURE});await page.keyboard.press('Escape');}
    assert(await el.getByText('Ledger unchanged.',{exact:false}).isVisible());assert(await commit.isDisabled());
    assert.deepEqual(await value(),{fern:'A1',moss:'B2',orchid:'C2'});
    if(mobile){await preview.tap();await commit.tap();}else{await preview.press('Enter');await page.keyboard.press('Enter');}
    assert.deepEqual(await value(),{fern:'A2',moss:'B2',orchid:'C2'});assert.deepEqual(await destination.locator('option').allTextContents(),['A1','B1','C1']);
    assert(await page.evaluate(()=>events.length===1&&events[0].composed&&events[0].bubbles));
    assert(await el.getByText('Moved Silver fern to A2.').isVisible());
   }else if(slug==='light-integral'){
    assert(await el.getByText('10.80 mol/m² over 12 hours').isVisible());await el.getByLabel('Duration (hours)').fill('1.5');assert.equal(await el.evaluate(e=>e.value.molPerSquareMetre),1.35);
    await el.getByLabel('Duration (hours)').fill('25');assert(await el.getByText('hours from 0–24',{exact:false}).isVisible());assert.equal(await el.evaluate(e=>e.value.hours),1.5);
   }else{
    assert(await el.getByText('Measured 630 min · Target 720 min · Overlap 600 min').isVisible());
    await el.getByLabel('Measured start').fill('22:00');await el.getByLabel('Measured end').fill('06:00');await el.getByLabel('Target start').fill('04:00');await el.getByLabel('Target end').fill('23:00');
    assert(await el.getByText('Measured 480 min · Target 1140 min · Overlap 180 min').isVisible());
   }
  }
  assert.equal((await page.goto(origin+'/examples/bench-planner/')).status(),200);
  assert.equal(await page.locator('#bench').textContent(),'Fern: A1; moss: B2; orchid: C2.');
  assert.equal(await page.locator('#light').textContent(),'Light total: 10.80 mol/m².');
  const planner=page.locator('glasshouse-bench-ledger');
  if(mobile)await planner.getByRole('button',{name:'Preview move'}).tap();
  else await planner.getByRole('button',{name:'Preview move'}).press('Enter');
  assert.equal(await page.locator('#status').textContent(),'No committed edits yet.');
  assert.equal(await page.locator('#bench').textContent(),'Fern: A1; moss: B2; orchid: C2.');
  if(mobile)await planner.getByRole('button',{name:'Commit move'}).tap();
  else await planner.getByRole('button',{name:'Commit move'}).press('Enter');
  assert.equal(await page.locator('#bench').textContent(),'Fern: A2; moss: B2; orchid: C2.');
  assert.equal(await page.locator('#status').textContent(),'Bench move committed.');
  await page.locator('glasshouse-light-integral').getByLabel('Duration (hours)').fill('1.5');
  assert.equal(await page.locator('#light').textContent(),'Light total: 1.35 mol/m².');
  assert.equal(await page.locator('#status').textContent(),'Valid light measurement updated.');
  assert.deepEqual(faults,[]);await page.close();console.log(mobile?'390px touch + reduced motion: PASS':'1024px keyboard + pane glide + cancellation: PASS');
 }
}finally{await browser?.close();await new Promise(r=>server.close(r));}
