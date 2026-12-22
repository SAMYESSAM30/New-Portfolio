// Every element in the current HTML standard (obsolete ones left out),
// plus <svg> and <math>, which HTML embeds directly
const TAGS = `
  html head title base link meta style body
  header nav main section article aside footer address hgroup search
  h1 h2 h3 h4 h5 h6
  div p hr pre blockquote ol ul menu li dl dt dd figure figcaption
  a em strong small s cite q dfn abbr ruby rt rp data time code var samp kbd
  sub sup i b u mark bdi bdo span br wbr ins del
  picture source img iframe embed object video audio track map area svg math
  table caption colgroup col tbody thead tfoot tr td th
  form label input button select datalist optgroup option textarea output
  progress meter fieldset legend
  details summary dialog script noscript template slot canvas
`
  .trim()
  .split(/\s+/);

// Elements that never have a closing tag
const VOID_TAGS = new Set(
  "area base br col embed hr img input link meta source track wbr".split(" ")
);

const shuffle = (list) => {
  const deck = [...list];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
};

// Deals the tags in random order; none comes back before all have been shown.
// About one in three is a closing tag.
export const createTagDealer = () => {
  let deck = [];
  return () => {
    if (deck.length === 0) deck = shuffle(TAGS);
    const name = deck.pop();
    const closing = !VOID_TAGS.has(name) && Math.random() < 0.33;
    return closing ? `</${name}>` : `<${name}>`;
  };
};
