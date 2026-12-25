import assert from 'node:assert/strict'
import test from 'node:test'
import {existsSync, readFileSync} from 'node:fs'
import {newRun,score,choose,undo,confirm,valid} from '../src/story.js'
const checks=new URL('../../checks/routes-v1.json',import.meta.url)
const expected=existsSync(checks)?JSON.parse(readFileSync(checks,'utf8')):null
const examples={
  11111:[41,27,'王冠共享协议'],11112:[19,36,'本王才没有喜欢你'],
  11222:[0,55,'请勿靠近王室'],33333:[0,100,'精神污染统治世界']
}
test('原版典型结局',()=>{
  for (const [s,values] of Object.entries(examples))
    assert.deepEqual(Object.values(score([...s].map(i=>i-1))),values)
})
test('穷举 243 条路线，拦截重复选择，撤回 1215 次后重算并通关',()=>{
  const distribution=[0,0,0,0], names=Object.values(examples).map(row=>row[2])
  if(expected)assert.equal(Object.keys(expected).length,243)
  for(let n=0;n<243;n++){
    const path=Array.from(n.toString(3).padStart(5,'0'),Number)
    const key=path.map(i=>i+1).join('')
    const result=score(path)
    if(expected)assert.deepEqual(result,expected[key],key)
    distribution[names.indexOf(result.ending)]++
    for(let at=0;at<5;at++){
      const r=newRun()
      for(const [j,v] of path.entries()){
        assert.equal(r.stage,'walk')
        r.stage='ask'
        if(at===j){
          const prev=score(r.answers)
          assert(choose(r,(v+1)%3))
          assert(undo(r))
          assert.deepEqual(score(r.answers),prev)
        }
        assert(choose(r,v))
        assert(!choose(r,v))
        if(j>=at)assert(!undo(r))
        assert(valid(JSON.parse(JSON.stringify(r))))
        assert(confirm(r))
        assert(!confirm(r))
      }
      assert.equal(r.stage,'end')
      assert.deepEqual(score(r.answers),result)
      assert(!choose(r,0))
    }
  }
  assert(distribution.every(n=>n>0))
  console.log(expected?'完整对照表 243/243':'独立遍历 243/243',distribution)
})
