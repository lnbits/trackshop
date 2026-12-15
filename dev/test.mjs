import assert from 'node:assert/strict'
import {randomUUID} from 'node:crypto'
import {createRequire} from 'node:module'

const {
  BASE_URL: base,
  ADMIN_TOKEN: owner,
  LNBITS_CORE_PATH: core
} = process.env
assert.ok(base.startsWith('http://127.0.0.1:'))
const endpoint = '/api/v1/ext/trackshop'
async function http(
  path,
  method = 'GET',
  body,
  token = owner,
  key = null,
  expected = 200
) {
  const res = await fetch(base + path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? {Authorization: 'Bearer ' + token} : {}),
      ...(key ? {'X-Api-Key': key} : {})
    },
    body: JSON.stringify(body)
  })
  const raw = await res.text()
  assert.ok(
    expected === 200 ? res.ok : res.status === expected,
    method+' '+path.split('?')[0]+' '+res.status
  )
  return raw ? JSON.parse(raw) : null
}
const call = (path, method, body, token, expected) =>
  http(endpoint + path, method, body, token, null, expected)
const password = randomUUID()
await http('/users/api/v1/user', 'POST', {
  username: 'visitor',
  password,
  password_repeat: password
})
const {access_token: visitor} = await http(
  '/api/v1/auth',
  'POST',
  {username: 'visitor', password},
  null
)
await http('/api/v1/extension/trackshop/enable', 'PUT', undefined, visitor)
const guestWallet = (await http('/api/v1/auth', 'GET', undefined, visitor))
  .wallets[0]
await http('/users/api/v1/balance', 'PUT', {id: guestWallet.id, amount: 5000})
const pay = bolt11 =>
  http(
    '/api/v1/payments',
    'POST',
    {out: true, bolt11},
    null,
    guestWallet.adminkey
  )
const wallet = (await call('/wallets'))[0].value
const {chromium}=createRequire(core+'/package.json')('playwright')
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms))
const auth=await http('/api/v1/auth')
const djWallet=auth.wallets.find(w=>w.id===wallet)
const initial=await call('/streams','POST',{wallet,origin:base})
const stream=initial.livestream.id
const route='/streams/'+stream
await call('/streams','POST',{wallet,origin:base},visitor,400)
await call(route,'GET',undefined,visitor,400)
await call(route+'/fee','PUT',{fee_pct:101},owner,400)
const publicGet=p=>call(p,'GET',undefined,null)
assert.equal((await publicGet('/lnurl/'+stream)).status,'ERROR')
const artist=await call('/receivers','POST',{wallet:guestWallet.id,name:'Trio'},visitor)
assert.deepEqual(await call('/receivers'),[])
const track={name:'Jazz',producer_name:'Trio',receiver:artist.id,price_msat:200000,download_url:'https://example.org/track'}
await call(route+'/tracks','POST',{...track,producer_name:'Unknown'},owner,400)
const item=await call(route+'/tracks','POST',track)
await call(route+'/current','PUT',{track_id:item.id})
await call('/tracks/'+item.id,'DELETE',undefined,visitor,400)
const info=await publicGet('/lnurl/'+stream)
assert.equal(info.tag,'payRequest')
assert.equal(info.metadata,(await publicGet('/lnurl/t/'+item.id)).metadata)
assert.ok(!JSON.stringify(info).includes(artist.id)&&!JSON.stringify(info).includes(track.download_url))
const charge=async(amount,offer=info,comment='hello')=>{
 const uri=new URL(offer.callback)
 assert.equal(uri.origin,base)
 uri.searchParams.set('amount',amount)
 uri.searchParams.set('comment',comment)
 return http(uri.pathname+uri.search,'GET',undefined,null)
}
for(const amount of [1,99999,100001,50000001])assert.equal((await charge(amount)).status,'ERROR')
assert.equal((await charge(200000,info,'a'.repeat(301))).status,'ERROR')
await call('/tracks/'+item.id,'PUT',{...track,producer_id:item.producer})
assert.equal((await charge(200000)).status,'ERROR')
const current=await publicGet('/lnurl/'+stream)
const sale=await charge(200000,current)
const tip=await charge(100000,current)
assert.ok(!tip.successAction)
assert.equal(sale.successAction.tag,'url')
const receipt=new URL(sale.successAction.url)
const [saleId,proof]=receipt.pathname.split('/').slice(-2)
const download='/download/'+saleId
await call(download,'POST',{proof},null,400)
await call(download,'POST',{proof:'wrong'},null,400)
const pending=async fn=>{
 for(let i=0;i<80;i++){if(await fn())return;await wait(250)}
 assert.fail('Timed out waiting for expected settlement')
}
const history=()=>call(route+'/sales')
await pay(tip.pr)
await pending(async()=> (await history()).some(s=>s.state==='grant'))
const blocked=(await history()).find(s=>s.state==='grant')
assert.equal(blocked.producer_share,90)
await http('/api/v1/extension/trackshop/permissions/background-payment','POST',
 {wallet_id:wallet,max_amount:400,destination_policy:'external_allowed'})
await call('/sales/'+blocked.id+'/resume','POST',{})
await pay(sale.pr)
await pending(async()=> (await history()).some(s=>s.id===saleId&&s.state==='complete'))
const both=await Promise.all([1,2].map(()=>call(download,'POST',{proof},null)))
assert.equal(both[0].url,track.download_url)
assert.deepEqual(both[0],both[1])
await call('/download/'+blocked.id,'POST',{proof},null,400)
console.log('Verified producer registration, quote bounds, stale metadata, wallet grants and two private receipt reads')
const original=Boolean(process.env.PYTHON_SOURCE)
if(original){
 const originalRow=await http('/livestream/api/v1/livestream/track','POST',{...track,receiver:undefined},null,djWallet.adminkey)
 await http('/livestream/api/v1/livestream/track/'+originalRow.id,'PUT',undefined,null,djWallet.adminkey)
}
const browser=await chromium.launch()
try{
 for(const [width,height] of [[1440,960],[390,844]])for(const dark of [false,true])for(const old of original?[true,false]:[false]){
  const context=await browser.newContext({viewport:{width,height},timezoneId:'UTC'})
  await context.route('**/*',r=>new URL(r.request().url()).origin===base?r.continue():r.abort())
  await context.addCookies([{name:'cookie_access_token',value:owner,url:base},{name:'is_lnbits_user_authorized',value:'true',url:base}])
  const page=await context.newPage()
  const errors=[]
  page.setDefaultTimeout(15000)
  page.on('pageerror',()=>errors.push('page exception'))
  page.on('console',m=>{if(m.type()==='error'||/content security policy/i.test(m.text()))errors.push('console or CSP error')})
  await page.addInitScript(()=>{if(window===window.top&&location.protocol==='http:')localStorage.setItem('lnbits.disclaimerShown','true')})
  const prefix='dist/'+(old?'python':'wasm')+'-'+width+'-'+(dark?'dark':'light')
  const theme='?dark='+dark
  const ui=old?page:page.frameLocator('iframe.wasm-extension-frame')
  await page.goto(base+(old?'/livestream/':'/ext/trackshop')+theme)
  await ui.getByText('Jazz',{exact:true}).first().waitFor()
  await ui.locator(dark?'body.body--dark':'body.body--light').waitFor()
  await page.waitForTimeout(300)
  await page.screenshot({path:prefix+'.png'})
  await ui.getByText('Add new track',{exact:true}).first().click()
  await ui.getByText('Track name',{exact:true}).first().waitFor()
  await page.waitForTimeout(350)
  await page.screenshot({path:prefix+'-add.png'})
  if(!old){
    await context.clearCookies()
    await page.goto(receipt.href+theme)
    await ui.getByText('Open download',{exact:true}).first().click()
    await page.getByText(/example.org/).first().waitFor()
    assert.deepEqual(errors,[])
  }
  await context.close()
  console.log('Verified',prefix)
 }
}finally{await browser.close()}
await call(route+'/current','PUT',{track_id:''})
assert.equal((await publicGet('/lnurl/'+stream)).status,'ERROR')
await call('/tracks/'+item.id,'DELETE')
assert.equal((await call(download,'POST',{proof},null)).url,track.download_url)
