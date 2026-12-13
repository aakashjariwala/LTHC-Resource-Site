/* eslint-env jest */
import fs from 'fs'
import path from 'path'
import parseSite from './parseSite'

const sample = fs.readFileSync(
  path.join(__dirname, '../../scripts/sample-content.txt'),
  'utf8'
)

describe('a PDF with every tag right', () => {
  const site = parseSite(sample)

  test('keeps the sections in the order they appear', () => {
    expect(site.sectionsToShow.map((s) => s.title || s.type)).toEqual([
      'about',
      'resources',
      'Day Center',
      'additional resources',
      'contacts',
    ])
    expect(site.problems).toEqual([])
  })

  test('reads the text of each kind of section', () => {
    expect(site.aboutText).toMatch(/^Sample content .* any time\.$/)
    expect(site.resourcesText.map((r) => r.tag)).toEqual([
      'Individual qualifications and services',
      'Family qualifications and services',
      'Veteran qualifications and services',
    ])
    expect(site.sectionsToShow[2].text).toMatch(
      /^The Day Center is .* No appointment needed\.$/
    )
    expect(site.additionalResourcesText).toHaveLength(4)
  })

  test('groups the contacts, with a name, phone and description', () => {
    expect(Object.keys(site.contactsText)).toEqual([
      'Apartments',
      'Houses and rooms',
    ])
    expect(site.contactsText.Apartments).toHaveLength(4)
    expect(site.contactsText.Apartments[1]).toEqual({
      name: 'Maple Court',
      phone: '555-555-0157',
      description: 'Studios, utilities included',
    })
  })
})

describe('a PDF with a mistake in a tag', () => {
  const ids = (site) => site.sectionsToShow.map((s) => s.title || s.type)
  const good = ids(parseSite(sample))

  test('names an end tag that doesn’t match, and still reads the rest', () => {
    const site = parseSite(
      sample.replace('<end:section:Day Center>', '<end:section:DayCenter>')
    )
    expect(site.problems).toEqual([
      '<begin:section:Day Center> ends with <end:section:DayCenter>. The names have to match.',
    ])
    expect(ids(site)).toEqual(good)
    expect(site.additionalResourcesText).toHaveLength(4)
  })

  test('names a section that is never closed', () => {
    const site = parseSite(sample.replace('<end:section:Day Center>', ''))
    expect(site.problems).toEqual([
      '<begin:section:Day Center> is never closed. Add <end:section:Day Center> after its text.',
    ])
    expect(ids(site)).toEqual(good)
  })

  test('names an end tag with no begin tag', () => {
    const site = parseSite(
      sample.replace('<begin:section:Day Center>', '<begn:section:Day Center>')
    )
    expect(site.problems).toEqual([
      '<end:section:Day Center> has no <begin:section:Day Center> before it.',
    ])
  })

  test('names a tag in the wrong section', () => {
    const site = parseSite(
      sample.replace(/(begin|end):section:contacts/g, '$1:section:contact')
    )
    expect(site.problems).toEqual([
      '<begin:contacts:Apartments> only works inside <begin:section:contacts>.',
      '<begin:contacts:Houses and rooms> only works inside <begin:section:contacts>.',
    ])
  })

  test('names a tag that doesn’t exist', () => {
    const site = parseSite(sample.replace('<begin:name>', '<begin:nmae>'))
    expect(site.problems).toContain('<begin:nmae> isn’t a tag the site knows.')
  })
})

test('a tag that wraps onto a second line still works', () => {
  const site = parseSite(
    '<begin:section:Day\n Center>Open<end:section:Day Center>'
  )
  expect(site.problems).toEqual([])
  expect(site.sectionsToShow).toEqual([
    { type: 'section', title: 'Day Center', text: 'Open' },
  ])
})

test('a contact can leave out its phone or description', () => {
  const site = parseSite(
    '<begin:section:contacts><begin:contacts:Rooms><begin:contact><begin:name>Elm<end:name><end:contact><end:contacts:Rooms><end:section:contacts>'
  )
  expect(site.problems).toEqual([])
  expect(site.contactsText.Rooms).toEqual([
    { name: 'Elm', phone: '', description: '' },
  ])
})

test('a PDF with no tags has no sections', () => {
  expect(parseSite('just a letter').sectionsToShow).toEqual([])
})
