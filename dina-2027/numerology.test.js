// Run from the repository root: node dina-2027/numerology.test.js
const assert=require('node:assert/strict');
require('./numerology.js');
const m=globalThis.DINA_MATH;
assert.equal(m.personalYear(16,7),16);
assert.deepEqual(Array.from({length:12},(_,i)=>m.personalMonth(16,i+1)),[17,18,19,20,21,22,5,6,7,8,9,10]);
assert.equal(m.personalYear(29,2),15);
assert.equal(m.personalYear(31,12),18);
assert.equal(m.validBirthday(31,4),false);
assert.equal(m.validBirthday(29,2),true);
assert.equal(m.validBirthday(30,2),false);
assert.equal(m.personalDay(16,7,new Date(2027,0,1)),18);
assert.equal(m.personalDay(16,7,new Date(2027,0,6)),5);
let valid=0;
for(let month=1;month<=12;month++)for(let day=1;day<=31;day++){
  if(!m.validBirthday(day,month))continue;
  valid++;
  const year=m.personalYear(day,month);
  assert.ok(year>=12&&year<=20);
  for(let calendarMonth=1;calendarMonth<=12;calendarMonth++){
    const monthly=m.personalMonth(year,calendarMonth);
    assert.ok(monthly>=1&&monthly<=22);
  }
}
assert.equal(valid,366);
console.log('All 366 birthdays and 4,392 personal-month calculations passed.');
