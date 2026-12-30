/* Run against a locally built version with fake EmailJS config only. All network requests are intercepted except localhost. */
const { chromium } = require('playwright')
const assert = require('node:assert/strict')

async function run() {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_BIN||undefined, headless:true, args:['--no-sandbox'] })
  try {
    const page = await browser.newPage({locale:'tr-TR'})
    let attempts=0
    await page.route('**/*',async route=>{
      const request=route.request()
      if(new URL(request.url()).hostname==='127.0.0.1')return route.continue()
      if(request.url()==='https://api.emailjs.com/api/v1.0/email/send'){
        if(request.method()==='OPTIONS') return route.fulfill({status:204,headers:{'Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'content-type'}})
        const payload=request.postDataJSON()
        assert.equal(payload.service_id,'fake-service')
        assert.equal(payload.template_id,'fake-template')
        attempts++
        return route.fulfill({status:attempts===1?500:200,body:attempts===1?'mock failure':'OK',headers:{'Access-Control-Allow-Origin':'*'}})
      }
      return route.abort()
    })
    await page.goto(process.env.PREVIEW_URL||'http://127.0.0.1:4362',{waitUntil:'networkidle'})
    assert.equal(await page.locator('html').getAttribute('lang'),'tr')
    await page.getByRole('button',{name:'Mesaj gönder',exact:true}).click()
    assert.equal(await page.getByText('Geçerli bir e-posta adresi girin.').isVisible(),true)
    assert.equal(attempts,0)
    await page.getByRole('button',{name:'İngilizce',exact:true}).click()
    assert.equal(await page.getByText('Enter a valid email address.').isVisible(),true)
    await page.getByLabel('Name',{exact:true}).fill('Test person')
    await page.getByLabel('Email',{exact:true}).fill('test@example.invalid')
    await page.getByLabel('Message',{exact:true}).fill('Mock only')
    await page.getByRole('button',{name:'Send message',exact:true}).click()
    await page.getByText('Your message could not be sent.',{exact:false}).waitFor()
    assert.equal(await page.getByLabel('Message',{exact:true}).inputValue(),'Mock only')
    assert.equal(attempts,1)
    await page.getByRole('button',{name:'Turkish',exact:true}).click()
    assert.equal(await page.getByText('Mesaj gönderilemedi.',{exact:false}).isVisible(),true)
    await page.getByRole('button',{name:'Mesaj gönder',exact:true}).click()
    await page.getByText('Mesajınız gönderildi. Teşekkür ederim!',{exact:true}).waitFor()
    assert.equal(await page.getByLabel('Mesaj',{exact:true}).inputValue(),'')
    assert.equal(attempts,2)
    console.log('Contact browser tests passed: localized form validation/errors/success, retry and retained input, two mocked requests, zero real emails.')
  } finally { await browser.close() }
}
run().catch(error=>{console.error(error);process.exitCode=1})
