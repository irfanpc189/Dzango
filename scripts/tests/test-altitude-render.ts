import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { type Destination, getDestination } from '../../data/destinations';
import DestinationPage, {
  formatAltitudeSummary,
  getAltitudeMetrics,
} from '../../components/features/destination/DestinationPage';

// Next.js compiles components with automatic JSX transform; tsx under jsx:"preserve" needs global React.
(globalThis as { React?: typeof React }).React = React;

const ladakh = getDestination('ladakh');
const spiti = getDestination('spiti-valley');
const tawang = getDestination('tawang');
const alleppey = getDestination('alleppey');
const rishikesh = getDestination('rishikesh');

assert.ok(ladakh && spiti && tawang && alleppey && rishikesh, 'Expected seeded destinations to exist');

// 1. Unit checks for altitude helpers (generic metrics, empty/partial metrics, and legacy fallback)
assert.deepEqual(
  getAltitudeMetrics({ leh: '2,000 m', khardungLa: '3,500 m', advice: 'Acclimatise gradually.' }),
  [
    { label: 'Base elevation', elevation: '2,000 m' },
    { label: 'High pass', elevation: '3,500 m' },
  ]
);
assert.equal(formatAltitudeSummary({ advice: 'Stay hydrated.' }), 'Stay hydrated.');

// 2. Ladakh renders its own structured base & highPoint labels
const ladakhHtml = renderToStaticMarkup(React.createElement(DestinationPage, { destination: ladakh }));
assert.ok(ladakhHtml.includes('Leh base elevation: about 3,500 m · Khardung La: 5,359 m'), 'Ladakh VerifiedFacts mismatch');
assert.ok(ladakhHtml.includes('<strong>about 3,500 m</strong><span>Leh base elevation</span>'), 'Ladakh PracticalGuide base mismatch');
assert.ok(ladakhHtml.includes('<strong>5,359 m</strong><span>Khardung La</span>'), 'Ladakh PracticalGuide highPoint mismatch');

// 3. Spiti Valley renders Kaza/Kunzum labels without Ladakh leakage
const spitiHtml = renderToStaticMarkup(React.createElement(DestinationPage, { destination: spiti }));
assert.ok(spitiHtml.includes('Kaza base elevation: ~3,800 m · Kunzum Pass: 4,551 m'), 'Spiti VerifiedFacts mismatch');
assert.ok(spitiHtml.includes('<strong>~3,800 m</strong><span>Kaza base elevation</span>'), 'Spiti PracticalGuide base mismatch');
assert.ok(spitiHtml.includes('<strong>4,551 m</strong><span>Kunzum Pass</span>'), 'Spiti PracticalGuide highPoint mismatch');
assert.ok(!spitiHtml.includes('Leh '), 'Spiti must not leak Leh label');
assert.ok(!spitiHtml.includes('Khardung La'), 'Spiti must not leak Khardung La label');

// 4. Tawang renders Tawang/Sela Pass labels without Ladakh leakage
const tawangHtml = renderToStaticMarkup(React.createElement(DestinationPage, { destination: tawang }));
assert.ok(tawangHtml.includes('Tawang base elevation: 3,048 m · Sela Pass: 4,170 m'), 'Tawang VerifiedFacts mismatch');
assert.ok(tawangHtml.includes('<strong>3,048 m</strong><span>Tawang base elevation</span>'), 'Tawang PracticalGuide base mismatch');
assert.ok(tawangHtml.includes('<strong>4,170 m</strong><span>Sela Pass</span>'), 'Tawang PracticalGuide highPoint mismatch');
assert.ok(!tawangHtml.includes('Leh '), 'Tawang must not leak Leh label');
assert.ok(!tawangHtml.includes('Khardung La'), 'Tawang must not leak Khardung La label');

// 5. Generic future destination uses provided labels dynamically
const syntheticAltitudeDest: Destination = {
  id: 'sandakphu-test',
  status: 'draft',
  tier: 'standard',
  title: 'Sandakphu',
  state: 'west-bengal',
  facts: {
    altitude: {
      value: {
        base: { label: 'Manebhanjan base elevation', elevation: '2,134 m' },
        highPoint: { label: 'Sandakphu summit', elevation: '3,636 m' },
        advice: 'Ascend gradually over two days.',
      },
      sources: [{ label: 'Example Source', url: 'https://example.com' }],
      lastVerified: '2026-12-03',
    },
  },
};
const customHtml = renderToStaticMarkup(React.createElement(DestinationPage, { destination: syntheticAltitudeDest }));
assert.ok(customHtml.includes('Manebhanjan base elevation: 2,134 m · Sandakphu summit: 3,636 m'));
assert.ok(customHtml.includes('<strong>2,134 m</strong><span>Manebhanjan base elevation</span>'));
assert.ok(customHtml.includes('<strong>3,636 m</strong><span>Sandakphu summit</span>'));
assert.ok(!customHtml.includes('Leh ') && !customHtml.includes('Khardung La'));

// 6. Destinations without altitude facts must omit Altitude sections; Rishikesh season aligns with verified months
const alleppeyHtml = renderToStaticMarkup(React.createElement(DestinationPage, { destination: alleppey }));
assert.ok(
  !alleppeyHtml.includes('<small>Altitude warning</small>') &&
    !alleppeyHtml.includes('altitude-metrics') &&
    !alleppeyHtml.includes('<small>Altitude</small>'),
  'Alleppey must not render altitude blocks'
);

const rishikeshHtml = renderToStaticMarkup(React.createElement(DestinationPage, { destination: rishikesh }));
assert.ok(
  !rishikeshHtml.includes('<small>Altitude warning</small>') &&
    !rishikeshHtml.includes('altitude-metrics') &&
    !rishikeshHtml.includes('<small>Altitude</small>'),
  'Rishikesh must not render altitude blocks'
);
assert.deepEqual(rishikesh.facts?.bestSeason?.value.months, [9, 10, 11, 12, 1, 2, 3, 4, 5]);
assert.ok(rishikeshHtml.includes('Check river and weather notices before arranging rafting'));

console.log('Altitude rendering tests passed: ladakh, spiti-valley, tawang, custom-generic, alleppey, rishikesh.');
