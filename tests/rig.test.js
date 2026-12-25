import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const read=path=>readFileSync(new URL('../src/rig/'+path,import.meta.url))
const {tri,outline}=JSON.parse(read('cage.json'))
test('脸部网格的唇缝和眼皮连续，外缘与头骨相接',()=>{
  const boundary=new Set()
  const seen=new Set()
  for(let i=0;i<tri.length;i+=3){
    for(let k=0;k<3;k++){
      const a=tri[i+k], b=tri[i+(k+1)%3]
      assert.notEqual(a,b)
      assert.ok(Number.isInteger(a)&&a>=0&&a<468)
      const edge=a+'-'+b
      assert.ok(!seen.has(edge))
      seen.add(edge)
      if(!boundary.delete(b+'-'+a))boundary.add(edge)
    }
  }
  assert.deepEqual(boundary,new Set(outline.map((id,i)=>outline[(i+1)%outline.length]+'-'+id)))
})
for(const id of ['suitor','regent'])test(id+' 的头部体积与贴图完整',()=>{
  const points=JSON.parse(read(id+'.json'))
  assert.equal(points.length,468)
  for(const point of points){
    assert.equal(point.length,3)
    assert.ok(point.every(Number.isFinite))
    const [x,y]=point
    const u=255.5+x*(1.06+.12*(x/200)**2),v=180.5-y*.995
    assert.ok(u>=0&&u<512&&v>=0&&v<512)
  }
  assert.ok(points[1][2]>points[33][2]+55)
  assert.ok(points[33][2]>points[234][2]+100)
  const map=read(id+'.webp')
  assert.equal(map.toString('ascii',8,12),'WEBP')
  assert.equal(map.readUInt32LE(4),map.length-8)
})
