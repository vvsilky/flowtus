// Static strings are inlined at build time. Visitors only receive the strings used by a bundle.
const assert = require('node:assert/strict')
const COPY = {},
  definitions = {}
function validate(a, b, key) {
  assert(typeof a === 'string' || Array.isArray(a), key)
  if (typeof a === 'string') return assert.equal(typeof b, 'string', key)
  assert(Array.isArray(b) && a.length === b.length, 'Mismatched locale entries for ' + key)
  a.forEach((value, i) => validate(value, b[i], key))
}
for (const section of ['interface', 'booking', 'pages', 'samples']) {
  const messages = require('../content/messages/' + section + '.json')
  for (const [key, pair] of Object.entries(messages)) {
    assert(!Object.hasOwn(COPY, key), key + ' is duplicated')
    validate(pair.en, pair.nl, key)
    COPY[key] = pair
    for (const lang of ['en', 'nl']) definitions['COPY.' + key + '.' + lang] = JSON.stringify(pair[lang])
  }
}
module.exports = { COPY, definitions }
