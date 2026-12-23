import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const source = readFileSync(new URL('./dissect.js', import.meta.url), 'utf8');
const pslData = readFileSync(new URL('./dissect-psl-data.js', import.meta.url), 'utf8');
const sandbox = { URL, URLSearchParams, console, setTimeout, clearTimeout };
vm.runInNewContext(pslData, sandbox, { filename: 'dissect-psl-data.js' });
vm.runInNewContext(source, sandbox, { filename: 'dissect.js' });
const core = sandbox.DissectCore;

test('extracts multiple links from prose and strips trailing punctuation', () => {
  assert.deepEqual(Array.from(core.extractUrls('Visit https://one.example.test/a?x=1, then portal.example.test/path.')), [
    'https://one.example.test/a?x=1', 'portal.example.test/path'
  ]);
});

test('caps extraction at ten unique URLs', () => {
  const input = Array.from({ length: 12 }, (_, i) => `https://host${i}.example.test/`).join(' ');
  assert.equal(core.extractUrls(input).length, 10);
});

test('uses URL parsing and identifies userinfo, redirect and sensitive query keys without exposing values', () => {
  const result = core.analyzeUrl('https://person:private@portal.example.test/path?next=%2Faccount&token=secret-value');
  assert.equal(result.valid, true);
  assert.equal(result.username, true);
  assert.deepEqual(Array.from(result.redirects), ['next']);
  assert.deepEqual(Array.from(result.sensitive), ['token']);
  const redacted = core.redactUrl('https://person:private@portal.example.test/path?next=%2Faccount&token=secret-value');
  assert.doesNotMatch(redacted, /person|private|secret-value|account/);
  assert.equal(redacted, '[URL omitted: hostname, path, query names and values, and fragment redacted]');
});

test('flags IP literals, known shorteners, percent encoding and brand-like host labels', () => {
  assert.equal(core.analyzeUrl('https://192.0.2.8/a').ip, true);
  assert.equal(core.analyzeUrl('https://bit.ly/demo').shortener, true);
  assert.equal(core.analyzeUrl('https://google.com.attacker.test/').brandMatch, 'google.com');
  assert.equal(core.analyzeUrl('https://portal.example.test/%2fhome').encoded, true);
  assert.equal(core.analyzeUrl('https://portal.example.test/%Q1').badEncoding, true);
});

test('computes eTLD+1 and subdomain with exact multi-label public suffix rules', () => {
  const result = core.analyzeUrl('https://shop.account.example.co.uk/login');
  assert.equal(result.rootDomain, 'example.co.uk');
  assert.equal(result.subdomain, 'shop.account');
  assert.equal(core.analyzeUrl('https://co.uk').rootDomain, '');
});

test('honors PSL wildcard and exception rules', () => {
  const wildcard = core.analyzeUrl('https://x.a.b.ck/');
  assert.equal(wildcard.rootDomain, 'a.b.ck');
  assert.equal(wildcard.subdomain, 'x');
  const exception = core.analyzeUrl('https://x.www.ck/');
  assert.equal(exception.rootDomain, 'www.ck');
  assert.equal(exception.subdomain, 'x');
});

test('includes private suffix rules when identifying tenant boundaries', () => {
  const result = core.analyzeUrl('https://account.customer.github.io/');
  assert.equal(result.rootDomain, 'customer.github.io');
  assert.equal(result.subdomain, 'account');
});

test('keeps typo-similarity as a cautious clue, not a verdict', () => {
  const result = core.analyzeUrl('https://g00gle.com/signin');
  assert.equal(result.brandMatch, 'google.com');
  assert.ok(result.flags.includes('lookalike'));
});

test('grade has four cautious, non-binary levels', () => {
  assert.deepEqual([0, 1, 3, 6].map(n => core.grade(n)), [0, 1, 2, 3]);
});

test('message wording scan recognizes Arabic and English cues', () => {
  assert.ok(Array.from(core.analyzeMessage('Your account will be locked today; verify your password')).includes('credential'));
  assert.ok(Array.from(core.analyzeMessage('سيُقفل حسابك اليوم، تحقق من كلمة المرور')).includes('urgency'));
});

test('reserved educational URL examples stay on reserved test/example suffixes', () => {
  const html = readFileSync(new URL('./dissect.html', import.meta.url), 'utf8');
  const js = source;
  const examples = [
    ...Array.from(html.matchAll(/https:\/\/[a-z0-9.-]+\.(?:test|example)(?:[^\s"'<>]*)?/gi), match => match[0]),
    ...Array.from(js.matchAll(/https:\/\/[a-z0-9.-]+\.(?:test|example)(?:[^\s"'<>`]*)?/gi), match => match[0])
  ];
  assert.ok(examples.length >= 3);
  for (const value of examples) {
    const host = new URL(value).hostname.toLowerCase();
    assert.ok(host.endsWith('.test') || host.endsWith('.example'), `Unexpected non-reserved sample host: ${host}`);
  }
});

test('the page has no runtime third-party script or link-following code', () => {
  const html = readFileSync(new URL('./dissect.html', import.meta.url), 'utf8');
  assert.doesNotMatch(html, /<script[^>]+src=["']https?:/i);
  assert.doesNotMatch(source, /\bfetch\s*\(|XMLHttpRequest|\.open\s*\(/);
});
