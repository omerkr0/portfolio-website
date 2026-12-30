import { test } from 'node:test'
import assert from 'node:assert/strict'
import { projects, filterProjects, categories } from '../src/data.js'
import { validateContact, sendContact } from '../src/contact.js'

test('the catalog contains exactly five distinct projects and real destinations', () => {
  assert.equal(projects.length, 5)
  assert.equal(new Set(projects.map(project => project.id)).size, projects.length)
  for (const project of projects) {
    assert.ok(project.description && project.approach && project.evidence)
    const destination = new URL(project.github || project.live)
    assert.equal(destination.protocol, 'https:')
    assert.ok(project.tech.length > 2)
  }
})

test('each category is complete, mutually exclusive and resettable', () => {
  const all = filterProjects(categories[0])
  const fullStack = filterProjects('Full stack')
  const frontend = filterProjects('Frontend')
  assert.equal(fullStack.length, 2)
  assert.equal(frontend.length, 3)
  assert.deepEqual(new Set([...fullStack, ...frontend]), new Set(all))
  assert.equal(filterProjects('wrong').length, 0)
})

const config = { service: 'fake-service', template: 'fake-template', publicKey: 'fake-key' }
const valid = { name: ' Test ', email: ' test@example.invalid ', message: ' Test message ' }

test('contact validation rejects blank, malformed and excessive input', () => {
  assert.deepEqual(validateContact(valid), {})
  assert.deepEqual(Object.keys(validateContact({ name: ' ', email: 'wrong', message: '' })), ['name', 'email', 'message'])
  assert.ok(validateContact({ ...valid, message: 'x'.repeat(2001) }).message)
})

test('contact sends only the trimmed validated fields via the injected request', async () => {
  let call
  await sendContact(config, valid, async (...args) => {
    call = args
    return { ok: true }
  })
  assert.equal(call[0], 'https://api.emailjs.com/api/v1.0/email/send')
  assert.deepEqual(JSON.parse(call[1].body).template_params, {
    from_name: 'Test',
    from_email: 'test@example.invalid',
    to_name: 'Ömer Karaman',
    message: 'Test message',
  })
})

test('contact does not send invalid or unconfigured requests and rejects failed HTTP status', async () => {
  let calls = 0
  const request = async () => { calls++; return {ok:false} }
  await assert.rejects(sendContact({}, valid, request), /not configured/)
  await assert.rejects(sendContact(config, { ...valid, email: 'invalid' }, request), /Invalid/)
  assert.equal(calls, 0)
  await assert.rejects(sendContact(config, valid, request), /could not be sent/)
  assert.equal(calls, 1)
})

import { strings, localProject, resolveLanguage, localTimeline, categoryLabel } from '../src/i18n.js'
import { timeline } from '../src/data.js'

test('language preference handles saved choice, Turkish browser language and defaults', () => {
  assert.equal(resolveLanguage('en','tr-TR'), 'en')
  assert.equal(resolveLanguage('tr','en-US'), 'tr')
  assert.equal(resolveLanguage('invalid','tr-TR'), 'tr')
  assert.equal(resolveLanguage(null, 'en-US'), 'en')
  assert.equal(resolveLanguage(null), 'en')
})

test('both languages cover all localized labels, project content and timeline', () => {
  assert.deepEqual(Object.keys(strings.en).sort(),Object.keys(strings.tr).sort())
  assert.equal(categoryLabel('All projects',strings.tr),'Tüm projeler')
  assert.equal(strings.tr.projectsCount(5),'5 proje')
  const fields=['label','description','problem','approach','evidence','graphicTitle']
  for (const project of projects) {
    const localized=localProject(project,'tr')
    for(const field of fields) assert.notEqual(localized[field],project[field],`${project.id} ${field}`)
    assert.equal(localized.graphicSteps.length,project.graphicSteps.length)
    assert.equal(localized.github||localized.live, project.github||project.live)
  }
  assert.equal(localTimeline(timeline,'tr').length,timeline.length)
  assert.equal(validateContact({name:'',email:'a',message:''},strings.tr).email,strings.tr.emailError)
})
