import * as THREE from 'three'

// Small beveled tokens in world space, drifting upward from the actors.
export function confetti(scene) {
  const heart=new THREE.Shape()
  heart.moveTo(0,-.9)
  heart.bezierCurveTo(-.22,-.65,-1,.01,-.94,.46)
  heart.bezierCurveTo(-.88,1.02,-.24,1.07,0,.54)
  heart.bezierCurveTo(.24,1.07,.88,1.02,.94,.46)
  heart.bezierCurveTo(1,.01,.22,-.65,0,-.9)
  const glint=new THREE.Shape()
  glint.moveTo(0,1.3)
  for(let i=1;i<=8;i++){
    const a=i*Math.PI/4,r=i%2?.31:1
    glint.lineTo(.87*r*Math.sin(a),1.3*r*Math.cos(a))
  }
  const sparkle=new THREE.MeshStandardMaterial({color:0xffc342,emissive:0x97510d,roughness:.41})
  const pink=new THREE.MeshStandardMaterial({color:0xfc235a,emissive:0x881139,roughness:.3})
  const shapes=[heart,glint].map(shape=>new THREE.ExtrudeGeometry(shape,{depth:.16,bevelThickness:.12,bevelSize:.09,bevelSegments:2,curveSegments:9}))
  const group=new THREE.Group()
  const motes=Array.from({length:16},(_,i)=>{
    const part=new THREE.Mesh(shapes[i%2],i%2?sparkle:pink)
    group.add(part)
    return part
  })
  scene.add(group)
  return (p,q,mode,angle,t,romance)=>{
    const end=mode==='end',title=mode==='menu',reply=mode==='reply'
    group.visible=end||title||reply
    if(!group.visible)return
    group.position.lerpVectors(p,q,.5)
    group.rotation.y=angle
    motes.forEach((m,i)=>{
      const isHeart=i%2===0
      const side=(i>>1)%2?-1:1
      const s=title?4.9:end?3.75:2.3
      const u=(t/s+i*.381)%1
      m.visible=(romance||!isHeart)&&(end||i<8)&&(!reply||t<s)
      if(!m.visible)return
      const r=.79+.24*(.5+.5*Math.sin(i*11+3*u))+u*.12
      const scale=(isHeart?.049:.028)*Math.sin(u*Math.PI)*(reply?Math.min(t*4,1,(s-t)*3):1)
      m.scale.setScalar(scale)
      m.position.set(side*r,.94+u*1.35,.015+Math.sin(i*.37)*.12)
      m.rotation.set(-.19,.4*Math.sin(t*2+i),isHeart?side*(.32+.22*Math.sin(i+t)):t*1.1)
    })
  }
}
