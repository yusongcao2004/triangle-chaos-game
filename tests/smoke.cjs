const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {parseHTML} = require('linkedom');

const html = fs.readFileSync(path.join(__dirname, '..', 'triangle-midpoint.html'), 'utf8');
const {document, Event} = parseHTML(html);
const slider = document.querySelector('#point-slider');
const svg = document.querySelector('svg');
const output = document.querySelector('#point-count');

// Fix the two starting weights at 1/4 and choose vertex A for each midpoint.
const math = Object.create(Math);
math.random = () => 0.25;
vm.runInNewContext(document.querySelector('script').textContent, {document, Math: math});

function checkCount(count) {
  const unit = count === 1 ? 'point' : 'points';
  assert.equal(svg.querySelectorAll('circle.sample').length, count);
  assert.equal(svg.querySelectorAll('circle:not(.sample)').length, 3);
  assert.equal(output.textContent, count + ' ' + unit);
  assert.equal(output.getAttribute('aria-live'), 'polite');
  assert.ok(svg.getAttribute('aria-label').endsWith('and ' + count + ' plotted ' + unit + '.'));
}

function setCount(count) {
  slider.value = String(count);
  slider.dispatchEvent(new Event('input'));
  checkCount(count);
}

assert.deepEqual(['min', 'max', 'step', 'value'].map(attr => slider.getAttribute(attr)),
  ['0', '10000', '1', '100']);
checkCount(100);
setCount(0);
const emptyDrawing = svg.innerHTML;
for (const count of [1, 10000, 0]) setCount(count);
assert.equal(svg.innerHTML, emptyDrawing);

// Two starting weights, then three distinct vertex choices in one walk.
const draws = [0.25, 0.25, 0, 0.5, 0.99];
math.random = () => {
  assert.ok(draws.length, 'unexpected extra random draw');
  return draws.shift();
};
setCount(4);
assert.equal(draws.length, 0);
const corners = svg.querySelectorAll('circle:not(.sample)');
assert.equal(svg.querySelectorAll('polygon').length, 1);
assert.deepEqual(Array.from(svg.querySelectorAll('text'), el => el.textContent), ['A', 'B', 'C']);
const [start, ...midpoints] = svg.querySelectorAll('circle.sample');
assert.equal(start.namespaceURI, svg.namespaceURI);

function coordinate(element, axis) {
  assert.ok(element.hasAttribute(axis), 'missing ' + axis);
  return Number(element.getAttribute(axis));
}

for (const axis of ['cx', 'cy']) {
  const [a, b, c] = Array.from(corners, el => coordinate(el, axis));
  let expected = a / 4 + b / 4 + c / 2;
  assert.ok(Math.abs(coordinate(start, axis) - expected) < 1e-9);
  for (const [i, corner] of [a, b, c].entries()) {
    expected = (expected + corner) / 2;
    assert.ok(Math.abs(coordinate(midpoints[i], axis) - expected) < 1e-9,
      'wrong midpoint for vertex ' + 'ABC'[i] + ' on ' + axis);
  }
}

// Return to the same count with weights that exercise the reflected starting triangle.
math.random = () => 0.875;
setCount(1);
setCount(4);
const nextStart = svg.querySelector('circle.sample');
const [a, b, c] = Array.from(corners, el => Number(el.getAttribute('cx')));
assert.ok(Math.abs(Number(nextStart.getAttribute('cx')) - (a / 8 + b / 8 + 3 * c / 4)) < 1e-9);
assert.notEqual(nextStart.getAttribute('cx'), start.getAttribute('cx'));

console.log('PASS: counts, reset, labels, starting points, all three midpoint choices and resampling.');
