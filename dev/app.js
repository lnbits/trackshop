// Adapted from Satsdice, copyright 2023 LNbits. Components are precompiled.
const {request, call, followTheme} = window.trackshopBridge
const base = new URL(location.href).origin
const lnurl = id => base + '/api/v1/ext/trackshop/lnurl/' + id
const notify = message => Quasar.Notify.create({type: 'positive', message})
const error = e =>
  Quasar.Notify.create({
    type: 'negative',
    message: e.message || 'Request failed.'
  })

const print = async (qr, title) => {
  const holder = document.createElement('div')
  const image = document.createElement('img')
  try {
    Vue.render(
      Vue.h(QrcodeVue.QrcodeCanvas, {value: qr, size: 384, margin: 4, level: 'M'}),
      holder
    )
    await Vue.nextTick()
    image.src = holder.querySelector('canvas').toDataURL('image/png')
  } finally {
    Vue.render(null, holder)
  }
  image.width = image.height = 192
  image.alt = 'LNURL QR code'
  const heading = document.createElement('h1')
  heading.style.cssText = 'font-size:12pt;font-weight:normal;margin:0'
  heading.textContent = title
  const label = document.createElement('div')
  label.style.cssText =
    'width:56mm;margin:0 auto;padding:3mm 0;text-align:center;font-family:sans-serif;overflow-wrap:anywhere;break-inside:avoid'
  label.append(heading, image)
  return request({action: 'ui.print_document', html: label.outerHTML})
}
async function copy(value) {
  try {
    await Quasar.copyToClipboard(value)
    notify('Copied to clipboard!')
  } catch {
    Quasar.Dialog.create({
      title: 'Copy this value',
      prompt: {model: value, type: 'textarea', readonly: true}
    })
  }
}

// BIP-173 with the LNURL human-readable prefix and no address-length restriction.
function encode(url) {
  const values = []
  let acc = 0,
    bits = 0
  for (const byte of new TextEncoder().encode(url)) {
    acc = (acc << 8) | byte
    bits += 8
    while (bits >= 5) {
      bits -= 5
      values.push((acc >>> bits) & 31)
    }
  }
  if (bits) values.push((acc << (5 - bits)) & 31)
  const hrp = [...'lnurl'].map(c => c.charCodeAt(0))
  const generators = [
    0x3b6a57b2, 0x26508e6d, 0x1ea119fa, 0x3d4233dd, 0x2a1462b3
  ]
  let check = 1
  for (const v of [
    ...hrp.map(n => n >>> 5),
    0,
    ...hrp.map(n => n & 31),
    ...values,
    0,
    0,
    0,
    0,
    0,
    0
  ]) {
    const top = check >>> 25
    check = ((check & 0x1ffffff) << 5) ^ v
    for (let i = 0; i < 5; i++) if ((top >>> i) & 1) check ^= generators[i]
  }
  check ^= 1
  for (let i = 5; i >= 0; i--) values.push((check >>> (5 * i)) & 31)
  return (
    'LIGHTNING:LNURL1' +
    values.map(n => 'QPZRY9X8GF2TVDW0S3JN54KHCE6MUA7L'[n]).join('')
  )
}
const code = {
  render: codeView,
  props: {
    url: String,
    title: String,
    prefix: {type: String, default: 'lnurlp'}
  },
  emits: ['change'],
  data: () => ({
    tab: 'bech32',
    preview: false,
    image: '',
    nfc: 'NDEFReader' in window
  }),
  computed: {
    payload() {
      return this.tab === 'bech32'
        ? encode(this.url)
        : this.url.replace(/^https?:/, this.prefix + ':')
    }
  },
  watch: {
    payload: {
      immediate: true,
      handler(value) {
        this.$emit('change', value)
      }
    }
  },
  methods: {
    copy,
    print,
    async writeTag() {
      notify('Tap an NFC tag to write this LNURL.')
      await new NDEFReader().write({
        records: [{recordType: 'url', data: this.payload, lang: 'en'}]
      })
      notify('NFC tag written.')
    },
    saveImage() {
      const node = this.$refs.qr.$el.cloneNode(true)
      node.removeAttribute('class')
      this.image =
        'data:image/svg+xml;charset=utf-8,' +
        encodeURIComponent(new XMLSerializer().serializeToString(node))
      this.preview = true
    }
  }
}
const admin = {
 render:adminView,
 data:()=>({
  selectedWallet:null,wallets:[],livestream:{livestream:{},producers:[],tracks:[]},
  nextCurrentTrack:null,trackDialog:{show:false,data:{}},activeLivestreamUrl:'',activeTrackUrl:'',
  artist:'',receivers:[],sales:[],timer:null
 }),
 computed:{
  sortedTracks(){return [...this.livestream.tracks].sort((a,b)=>a.name.localeCompare(b.name))},
  producersMap(){return Object.fromEntries(this.livestream.producers.map(p=>[p.id,p]))},
  stream(){return '/streams/'+this.livestream.livestream.id}
 },
 async mounted(){
  this.wallets=await call('/wallets')
  this.selectedWallet=this.wallets[0]
  this.receivers=await call('/receivers')
  if(this.selectedWallet)await this.load()
  this.timer=setInterval(()=>this.history(true).catch(error),6000)
 },
 beforeUnmount(){clearInterval(this.timer)},
 methods:{
  copy,
  producerAdded(name,done){if(name.trim())done(name.trim(),'add-unique')},
  async register(){
    await call('/receivers','POST',{name:this.artist,wallet:this.selectedWallet.value})
    this.receivers=await call('/receivers')
    this.artist='';notify('Receiver created')
  },
  async history(announce=false){
   if(!this.livestream.livestream.id)return
   const rows=await call(this.stream+'/sales')
   if(announce)for(const r of rows.filter(r=>!this.sales.some(s=>s.id===r.id))){
     Quasar.Notify.create({message:'Someone paid '+r.amount+' sat for '+r.title,caption:r.comment})
   }
   this.sales=rows
  },
  async resume(r){await call('/sales/'+r.id+'/resume','POST',{});await this.history()},
  async load(){
   const data=await call('/streams','POST',{wallet:this.selectedWallet.value,origin:base})
   this.livestream=data
   this.nextCurrentTrack=data.livestream.current_track
   this.activeLivestreamUrl=lnurl(data.livestream.id)
   await this.history()
  },
  getTrackLabel(id){
    const t=this.sortedTracks.find(t=>t.id===id)
    return t?t.name+', '+this.producersMap[t.producer].name:''
  },
  async updateCurrentTrack(track){
    const id=track===this.livestream.livestream.current_track?'':track
    await call(this.stream+'/current','PUT',{track_id:id||''})
    await this.load();notify('Current track updated')
  },
  async updateFeePct(){
    await call(this.stream+'/fee','PUT',{fee_pct:this.livestream.livestream.fee_pct})
    await this.load();notify('Revenue percentage updated')
  },
  openAddTrackDialog(){this.trackDialog={show:true,data:{}}},
  openUpdateDialog(id){
    const t=this.sortedTracks.find(t=>t.id===id)
    this.activeTrackUrl=lnurl('t/'+id)
    this.trackDialog={show:true,data:{...t,price_sat:t.price_msat/1000,producer:this.producersMap[t.producer],lnurl:true}}
  },
  disabledAddTrackButton(){
    const t=this.trackDialog.data
    return !t.name||!t.producer||(typeof t.producer==='string'&&!t.receiver)
  },
  async addTrack(){
    const t=this.trackDialog.data
    const params={name:t.name,price_msat:(t.price_sat||0)*1000,download_url:t.download_url||''}
    if(typeof t.producer==='string'){params.producer_name=t.producer;params.receiver=t.receiver}
    else params.producer_id=t.producer.id
    await call(t.id?'/tracks/'+t.id:this.stream+'/tracks',t.id?'PUT':'POST',params)
    this.trackDialog={show:false,data:{}}
    await this.load();notify('Track saved')
  },
  deleteTrack(id){
   this.$q.dialog({message:'Delete this track?',cancel:true}).onOk(async()=>{
    try{await call('/tracks/'+id,'DELETE');await this.load();notify('Track deleted')}catch(e){error(e)}
   })
  }
 }
}
const guest=params=>({
 render:publicView,
 data:()=>({loading:true,receipt:null}),
 mounted(){this.check()},
 methods:{
  async check(){
   this.loading=true
   try{this.receipt=await call('/download/'+params.sale_id,'POST',{proof:params.proof})}
   catch{this.receipt=null}
   finally{this.loading=false}
  },
  download(){return request({action:'navigation.open_new_tab',url:this.receipt.url})}
 }
})
async function start(){
 const context=await request({action:'context'})
 const app=Vue.createApp(context.public?guest(context.routeParams):admin)
 app.use(Quasar,{plugins:{Notify:Quasar.Notify,Dialog:Quasar.Dialog}})
 app.component('qrcode-vue',QrcodeVue.default)
 app.component('lnbits-qrcode-lnurl',code)
 app.config.errorHandler=error
 await followTheme()
 app.mount('#trackshop')
}
start().catch(e=>{document.querySelector('#trackshop').textContent=e.message})
