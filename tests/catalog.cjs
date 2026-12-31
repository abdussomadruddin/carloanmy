const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const context = vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(root, 'catalog.js'), 'utf8') + fs.readFileSync(path.join(root, 'rebates.js'), 'utf8'), context);
const catalog = vm.runInContext('CAR_CATALOG', context);
// Independent expectations transcribed from the official price tables in the audit.
const expected = {
  Mitsubishi: {
    Xforce: [109980, 119980], XPANDER: [99980, 109980],
    Triton: [159980, 145980, 116980, 114980, 169980, 155980, 165980],
    'Triton Single Cab': [107980, 104980, 101980],
  },
  Mazda: {
    'Mazda3 Sedan': [120620, 166059], 'Mazda3 Liftback': [120620, 166059, 175059],
    'MX-5 RF': [294154, 296154], 'CX-30': [122409, 130409, 138409, 146409],
    'All New CX-5': [171510.4], 'CX-5 CKD': [135469.2, 147469.2, 164960.4, 154960.4, 166760.4],
    'CX-8': [165360.4, 171360.4, 186360.4, 201360.4, 193122.8],
    'CX-60': [200510.4, 252872.8, 252872.8, 252872.8], 'CX-80': [296610.4],
    'BT-50 Double Cab': [140418.4, 140418.4],
  },
  GWM: {
    'WEY G9 Hi4 HEV': [249800],
    'WEY G9 Hi4 PHEV': [269800], 'HAVAL H6 HEV': [139800], 'ORA 5 Hi2 HEV': [106800], 'ORA GOOD CAT': [110580],
    'ORA GOOD CAT GT': [120620], 'TANK 300': [250000], 'TANK 300 HEV': [259800],
    'TANK 500 HEV': [328800, 336800],
  },
  BYD: {
    'SEAL 6': [100770, 116680], 'The New SEAL': [172835, 193465], 'ATTO 2': [100820],
    '2026 ATTO 3': [126660, 139835, 151165], DOLPHIN: [100740, 125760],
    M6: [110600, 124660], '2026 SEALION 7': [164700, 189835, 205465], 'SEALION 8': [240215, 262415],
  },
};
assert.equal(Object.keys(catalog).length, 12);
assert.deepEqual(Array.from(catalog.OMODA, m => m.name), ['C9', 'C9 PHEV', 'C7']);
assert.deepEqual(Array.from(catalog.OMODA[0].variants, v => v.bodyPrice), [168800, 188800]);
assert.equal(catalog.OMODA[1].variants[0].bodyPrice, 208800);
assert.deepEqual(Array.from(catalog.OMODA[2].variants, v => v.bodyPrice), [129000]);
assert.equal(catalog.OMODA[2].effectiveAt, '2026-12-04');
assert.equal(catalog.OMODA[2].powertrain, undefined);
assert.equal(catalog.OMODA[1].powertrain, 'PHEV');
for (const model of catalog.OMODA) {
  assert.equal(model.checkedAt, model.name === 'C7' ? '2026-12-31' : '2026-10-29');
  for (const variant of model.variants) {
    assert.equal(variant.bodyPrice, variant.otrPrice);
    assert.equal(vm.runInContext(`findOfficialRebate('OMODA', ${JSON.stringify(model.name)}, ${JSON.stringify(variant.name)}, '2026', '2026-10-03')`, context), null);
  }
}
assert.ok(!catalog.Jaecoo.some(m => /C9/.test(m.name)));
assert.ok(catalog.Chery.some(m => m.name === 'Chery O5'));
assert.ok(catalog.Chery.some(m => m.name === 'Omoda E5'));
assert.equal(catalog.Tesla, undefined);
assert.equal(vm.runInContext('REBATE_AUDIT_SOURCES.Tesla', context), undefined);
for (const [brand, models] of Object.entries(expected)) {
  assert.deepEqual(Array.from(catalog[brand], m => m.name), Object.keys(models));
  for (const model of catalog[brand]) {
    const retainedCheck = (brand === 'Mazda' && model.name !== 'CX-30') || (brand === 'BYD' && model.name === '2026 ATTO 3');
    assert.equal(model.checkedAt, model.name === 'SEALION 8' ? '2026-12-31' : model.name === 'ORA 5 Hi2 HEV' ? '2026-12-03' : retainedCheck ? '2026-10-02' : '2026-10-29');
    assert.deepEqual(Array.from(model.variants, v => v.bodyPrice), models[model.name], `${brand}: ${model.name}`);
    assert.equal(new Set(model.variants.map(v => v.name)).size, model.variants.length);
    for (const variant of model.variants) {
      assert.equal(variant.bodyPrice, variant.otrPrice);
      assert.equal(vm.runInContext(`findOfficialRebate(${JSON.stringify(brand)}, ${JSON.stringify(model.name)}, ${JSON.stringify(variant.name)}, '2026', '2026-10-02')`, context), null);
    }
  }
  assert.equal(vm.runInContext(`REBATE_AUDIT_SOURCES[${JSON.stringify(brand)}].checkedAt`, context), '2026-10-04');
}
assert.equal(catalog.Mitsubishi.find(m => m.name === 'Triton').variants.at(-1).needsConfirmation, true);
assert.equal(catalog.GWM.find(m => m.name === 'ORA 5 Hi2 HEV').powertrain, 'Hybrid');
assert.deepEqual(Array.from(catalog.BYD.find(m => m.name === 'SEALION 8').variants, v => [v.sellingPrice, v.bodyPrice]), [[238800, 240215], [258800, 262415]]);
assert.equal(catalog.BYD.find(m => m.name === 'SEALION 8').powertrain, 'PHEV');
assert.equal(catalog.Proton.some(m => m.name === 'Persona'), false);
const rs = catalog.Proton.find(m => m.name === 'S70 RS');
assert.deepEqual(Array.from(rs.variants, v => [v.name, v.sellingPrice, v.bodyPrice]), [['1.5TD Premium', 80165, 80800], ['1.5TD Sportline', 80576, 84800]]);
const yaris = catalog.Toyota.find(m => m.name === 'Yaris');
assert.equal(yaris.effectiveAt, '2026-11-16');
assert.deepEqual(Array.from(yaris.variants, v => v.bodyPrice), [90400, 96400]);
assert.match(catalog.BYD.find(m => m.name === '2026 ATTO 3').source, /^https:\/\/byd\.simemotors\.my\//);
const hatchback = catalog.Honda.find(m => m.name === 'City Hatchback');
assert.deepEqual(Array.from(hatchback.variants, v => v.name), ['1.5L V', '1.5L RS', '1.5L e:HEV RS']);
assert.deepEqual(Array.from(hatchback.variants, v => v.bodyPrice), [95900, 100900, 112900]);
assert.equal(hatchback.effectiveAt, '2026-10-19');
const cross = catalog.Chery.find(m => m.name === 'Tiggo Cross');
assert.match(cross.source, /2026\/10\/PM_Tiggo_Cross_Pricelist_070102026_FA\.pdf$/);
assert.deepEqual(Array.from(cross.variants, v => v.bodyPrice), [88800, 99800, 91800]);
assert.equal(cross.variants[2].sellingPrice, 88400);
assert.match(cross.variants[2].note, /sudah termasuk.*3,000/);
assert.equal(cross.effectiveAt, '2026-10-07');
const weyHev = catalog.GWM.find(m => m.name === 'WEY G9 Hi4 HEV');
assert.equal(weyHev.variants[0].sellingPrice, 248910.8);
assert.equal(weyHev.powertrain, 'Hybrid');
assert.equal(catalog.GWM.find(m => m.name === 'WEY G9 Hi4 PHEV').variants[0].bodyPrice, 269800);
assert.deepEqual(Array.from(catalog.Proton.find(m => m.name === 'All New X50').variants, v => v.bodyPrice), [89800, 101800, 113300]);
for (const model of catalog.Jetour.filter(m => ['Dashing', 'VT9', 'T2'].includes(m.name))) {
  assert.match(model.source, /\/index_files\/models\/wp-content\/uploads\//);
}
assert.equal(catalog.Jetour.find(m => m.name === 'T1').estimated, true);
assert.equal(catalog.Jetour.find(m => m.name === 'T2 i-DM').needsConfirmation, true);
const rebateAt = (year, date) => vm.runInContext(`findOfficialRebate('Chery', 'Omoda E5', '150kW', '${year}', '${date}')`, context);
assert.equal(rebateAt('2026', '2026-11-12').amount, 38178);
assert.equal(rebateAt('2025', '2026-11-12').amount, 47178);
assert.equal(rebateAt('2026', '2026-11-12').kind, 'priceDifference');
assert.equal(rebateAt('2026', '2026-11-11'), null);
assert.equal(rebateAt('2026', '2026-11-13'), null);
assert.equal(rebateAt('2024', '2026-11-12'), null);
assert.equal(rebateAt('', '2026-11-12'), null);
assert.equal(catalog.Chery.find(m => m.name === 'Omoda E5').variants[0].bodyPrice, 146978);
assert.equal(vm.runInContext("findOfficialRebate('Chery', 'Tiggo Cross', '1.5 Hybrid CSH', '2026', '2026-11-12')", context), null);
console.log('PASS: catalog retail prices and lineup, retained unresolved checks, November E5 model-year rebates and strict verification-date bounds.');
