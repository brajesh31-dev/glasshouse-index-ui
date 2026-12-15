import assert from 'node:assert/strict';
import test from 'node:test';
import {checkLedger,previewMove} from '../bench-ledger/bench-ledger.js';
import {dailyIntegral} from '../light-integral/light-integral.js';
import {compareWindows} from '../day-window/day-window.js';
test('bench IDs, uniqueness, dry run and exclusion of occupied destinations',()=>{
 const v={fern:'A1',moss:'B2',orchid:'C2'};
 assert.deepEqual(previewMove(v,'fern','A2'),{...v,fern:'A2'});
 assert.equal(v.fern,'A1');assert.equal(previewMove(v,'fern','C2'),null);assert.equal(previewMove(v,'unknown','A2'),null);
 assert.throws(()=>checkLedger({...v,moss:'A1'}),RangeError);
 assert.throws(()=>checkLedger({...v,moss:'W1'}),RangeError);
});
test('daily exposure uses seconds and micromoles per mole',()=>{
 assert.equal(dailyIntegral(250,12),10.8);assert.equal(dailyIntegral(500,1.5),2.7);
 assert.equal(dailyIntegral(0,12),0);assert.throws(()=>dailyIntegral(500,24.1),RangeError);
});
test('recurring windows overlap at either side of midnight without duplicates',()=>{
 const v=compareWindows('22:00','06:00','04:00','23:00');
 assert.deepEqual([v.measuredMinutes,v.targetMinutes,v.overlapMinutes],[480,1140,180]);
 assert.equal(compareWindows('10:00','10:00','09:00','13:00').overlapMinutes,0);
 assert.equal(compareWindows('10:00','12:00','12:00','14:00').overlapMinutes,0);
 assert.throws(()=>compareWindows('24:00','11:00','09:00','13:00'),RangeError);
});

import './docs.test.mjs';
