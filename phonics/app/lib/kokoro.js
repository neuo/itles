const { toEspeak } = require('./ipa');

// Kokoro 美音词表把双元音写成单个 token，重音紧靠元音。
function tokens(ipa, stress, fromLookup = false) {
  if (!fromLookup) toEspeak(ipa, stress);
  const raw = ipa.replace(/[\/\[\]]/g, '').trim();
  const parts = fromLookup ? [raw] : raw.split(/[.\s]+/);
  return parts.map((part, i) => {
    let s = part.replaceAll('tʃ','ʧ').replaceAll('dʒ','ʤ')
      .replace(/əʊ|oʊ/g,'O').replaceAll('aɪ','I').replaceAll('eɪ','A')
      .replaceAll('ɔɪ','Y').replaceAll('aʊ','W').replaceAll('ː','')
      .replaceAll('r','ɹ').replaceAll('əɹ','ɚ').replaceAll('g','ɡ').replaceAll('e','ɛ');
    if (fromLookup) return s.replace(/ɜ(?!ɹ)/g,'ɜɹ');
    let mark = s.match(/^[ˈˌ]/)?.[0] || (parts.length === 1 ? 'ˈ' : '');
    if (stress) mark = i + 1 === stress ? 'ˈ' : mark === 'ˌ' ? mark : '';
    s = s.replace(/^[ˈˌ]/,'');
    const vowel = /[OIAWYɑɔɜiʊuɪɛæʌəɚ]/;
    if (!vowel.test(s)) s = s.replace(/([lnm])$/, 'ə$1');
    return s.replace(vowel, mark + '$&');
  }).join('');
}
module.exports = { tokens };
