// Turns the PDF's text into the site's sections. The text is marked up with
// <begin:…> and <end:…> tags, typed by hand, so mistakes are expected: the
// parser reads what it can and lists every tag that needs fixing.

// Tags nest in this order, so a new section also ends whatever is still open.
const levelOf = (name) => {
  if (/^section(:|$)/.test(name)) return 0
  if (/^(resources|contacts|additional resources):/.test(name)) return 1
  if (name === 'contact') return 2
  if (/^(name|phone|description)$/.test(name)) return 3
  return null
}

// The tag each one has to sit inside.
const parentOf = (name) => {
  if (name.startsWith('resources:')) return 'section:resources'
  if (name.startsWith('contacts:')) return 'section:contacts'
  if (name.startsWith('additional resources:'))
    return 'section:additional resources'
  if (name === 'contact') return 'contacts:'
  return 'contact'
}

const isInside = (parent, name) =>
  parent !== undefined &&
  (parentOf(name).endsWith(':')
    ? parent.name.startsWith(parentOf(name))
    : parent.name === parentOf(name))

// Builds a tree of tags: { name, text, children }.
export function readTags(text) {
  const root = { level: -1, children: [] }
  const open = [root]
  const problems = []
  const top = () => open[open.length - 1]
  const close = (end) => {
    const node = open.pop()
    node.text = text.slice(node.start, end).trim()
  }
  const neverClosed = (node) =>
    problems.push(
      `<begin:${node.name}> is never closed. Add <end:${node.name}> after its text.`
    )

  Array.from(text.matchAll(/<(begin|end):([^<>]+)>/g)).forEach((match) => {
    const [tag, kind] = match
    // A long tag can wrap onto a second line in the PDF.
    const name = match[2].replace(/\s+/g, ' ').trim()
    const level = levelOf(name)
    if (level === null) {
      problems.push(`${tag} isn’t a tag the site knows.`)
      return
    }

    if (kind === 'begin') {
      while (top().level >= level) {
        neverClosed(top())
        close(match.index)
      }
      const parent = top()
      if (level > 0 && !isInside(parent, name))
        problems.push(
          `<begin:${name}> only works inside <begin:${parentOf(name)}${
            parentOf(name).endsWith(':') ? '…' : ''
          }>.`
        )
      const node = {
        name,
        level,
        start: match.index + tag.length,
        children: [],
      }
      parent.children.push(node)
      open.push(node)
      return
    }

    // An end tag closes the begin tag with its name, or failing that the open
    // one at its level: that's a typo in one of the two.
    const opened =
      open.find((node) => node.name === name) ||
      open.find((node) => node.level === level)
    if (!opened) {
      problems.push(`<end:${name}> has no <begin:${name}> before it.`)
      return
    }
    while (top() !== opened) {
      neverClosed(top())
      close(match.index)
    }
    if (opened.name !== name)
      problems.push(
        `<begin:${opened.name}> ends with <end:${name}>. The names have to match.`
      )
    close(match.index)
  })

  while (open.length > 1) {
    neverClosed(top())
    close(text.length)
  }
  return {
    sections: root.children.filter((node) => node.level === 0),
    problems,
  }
}

const textOf = (node, name) =>
  node.children.find((child) => child.name === name)?.text || ''

export default function parseSite(text) {
  const { sections, problems } = readTags(text)
  const site = {
    sectionsToShow: [],
    aboutText: '',
    resourcesText: [],
    additionalResourcesText: [],
    contactsText: {},
    problems,
  }

  sections.forEach((section) => {
    const title = section.name.replace(/^section:?/, '')
    const within = (prefix) =>
      section.children
        .filter((child) => child.name.startsWith(prefix))
        .map((child) => ({ ...child, tag: child.name.slice(prefix.length) }))

    if (title === 'about') {
      site.aboutText = section.text
    } else if (title === 'resources') {
      site.resourcesText = within('resources:').map((child) => ({
        tag: child.tag,
        text: child.text,
      }))
    } else if (title === 'additional resources') {
      site.additionalResourcesText = within('additional resources:').map(
        (child) => child.text
      )
    } else if (title === 'contacts') {
      within('contacts:').forEach((group) => {
        site.contactsText[group.tag] = group.children.map((contact) => ({
          name: textOf(contact, 'name'),
          phone: textOf(contact, 'phone'),
          description: textOf(contact, 'description'),
        }))
      })
    } else {
      // Any other title becomes a plain section.
      site.sectionsToShow.push({ type: 'section', title, text: section.text })
      return
    }
    site.sectionsToShow.push({ type: title })
  })
  return site
}
