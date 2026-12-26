const {JSDOM, VirtualConsole} = require('jsdom');

// jsdom's stylesheet parser does not recognise Chrome's view-transition rule.
// The audit checks its exact CSP hash. Chrome exercises the rule on navigation.
function documentFor(html, options) {
  const virtualConsole = new VirtualConsole().forwardTo(console, {jsdomErrors:'none'});
  virtualConsole.on('jsdomError', error => {
    if (error.type === 'css-parsing' &&
        error.sheetText === '@media(prefers-reduced-motion:no-preference){@view-transition{navigation:auto}}') return;
    throw error;
  });
  return new JSDOM(html, {...options, virtualConsole});
}
module.exports = documentFor;
