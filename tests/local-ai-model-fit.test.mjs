import test from 'node:test'
import assert from 'node:assert/strict'
import { estimateFit } from '../src/local-ai/modelFit.ts'
test('7B 4bit weights use decimal parameter count and binary GiB',()=>{
 const r=estimateFit({parametersB:7,bits:4,availableGiB:12,overheadGiB:2})
 assert.ok(Math.abs(r.weightsGiB-3.259629011154175)<1e-10)
 assert.equal(r.estimateGiB,r.weightsGiB*1.15+2)
 assert.equal(r.status,'room')
})
test('over budget is never classified as roomy',()=>{
 const r=estimateFit({parametersB:70,bits:16,availableGiB:8,overheadGiB:4})
 assert.equal(r.status,'exceeds');assert.ok(r.headroomGiB<0)
})
test('tight headroom is explicitly flagged',()=>{
 const x={parametersB:7,bits:8,availableGiB:9,overheadGiB:1}
 assert.equal(estimateFit(x).status,'tight')
})
test('invalid input is rejected',()=>{
 assert.throws(()=>estimateFit({parametersB:0,bits:4,availableGiB:16,overheadGiB:2}),RangeError)
 assert.throws(()=>estimateFit({parametersB:7,bits:4,availableGiB:NaN,overheadGiB:2}),RangeError)
})
