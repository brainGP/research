import test from 'node:test';
import assert from 'node:assert/strict';
import {baselineCount,proteinPoints,matrixValue,alphaSteps,ehtSteps,stages} from './science.mjs';
test('station pairs use n choose 2, including empty and single-station arrays',()=>{assert.equal(baselineCount(8),28);assert.equal(baselineCount(2),1);assert.equal(baselineCount(1),0);assert.equal(baselineCount(0),0)});
test('all protein iterations and rotations produce finite bounded SVG geometry',()=>{for(let n=1;n<=4;n++)for(const rotation of [-10,0,10]){const p=proteinPoints(n,rotation);assert.equal(p.length,150);assert(p.every(q=>Number.isFinite(q.x)&&Number.isFinite(q.y)&&q.x>-30&&q.x<550&&q.y>0&&q.y<330))}});
test('both learning tracks cover all synchronized stages with explanations',()=>{assert.equal(alphaSteps.length,stages.length);assert.equal(ehtSteps.length,stages.length);for(const s of [...alphaSteps,...ehtSteps])for(const key of ['title','body','input','output','term','definition','hint'])assert(s[key]?.length>0, `Missing ${key} in ${s.title}`)});
test('illustrative relationship values stay inside color scale',()=>{for(let i=0;i<14;i++)for(let j=0;j<14;j++)assert(matrixValue(i,j)>=0&&matrixValue(i,j)<=1)});
