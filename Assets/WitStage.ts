import {Interactable} from "InteractionKit.lspkg/Components/Interaction/Interactable/Interactable"
import {Timing} from "./Timing"

@component
export class WitStage extends BaseScriptComponent {
  private policy = new Timing()
  onAwake() {
    this.createEvent("OnStartEvent").bind(()=>this.startStage())
  }
  private startStage(){
    const cyan = new vec4(.26,.86,1,1)
    const ice = new vec4(.86,.98,1,1)
    const root=this.getSceneObject()
    const label=(name:string,value:string,x:number,y:number,z:number,size:number)=>{
      const o=global.scene.createSceneObject(name)
      o.setParent(root)
      o.getTransform().setLocalPosition(new vec3(x,y,z))
      const t=o.createComponent("Component.Text")
      t.text=value
      t.size=size*3.6
      t.textFill.color=cyan
      if(value!=="●" && name!=="Bin rim"){
        t.outlineSettings.enabled=true
        t.outlineSettings.fill.color=new vec4(.01,.04,.09,1)
        t.outlineSettings.size=.24
        t.backgroundSettings.enabled=true
        t.backgroundSettings.fill.color=new vec4(.015,.047,.09,.78)
        t.backgroundSettings.cornerRadius=.25
      }
      return t
    }
    const target=(t:Text,w:number,h:number,action:()=>void)=>{
      const obj=t.getSceneObject()
      const box=Shape.createBoxShape()
      box.size=new vec3(w,h,3)
      obj.createComponent("Physics.ColliderComponent").shape=box
      const input=obj.createComponent(Interactable.getTypeName()) as Interactable
      input.onHoverEnter.add(()=>{t.textFill.color=ice})
      input.onHoverExit.add(()=>{t.textFill.color=cyan})
      input.onTriggerEnd.add(action)
      return input
    }
    const dot=label("Presence","●",-21,1,-100,32)
    const rim=label("Bin rim"," ",0,-5,-120,38)
    const halo=global.scene.createSceneObject("Landing ring")
    halo.setParent(root)
    halo.getTransform().setLocalPosition(new vec3(0,-5,-120))
    const beads:Text[]=[]
    for(let i=0;i<36;i++){
      const a=i*Math.PI/18
      const bead=label("Rim"+i,"●",0,0,-120,12)
      bead.getSceneObject().setParent(halo)
      bead.getTransform().setLocalPosition(new vec3(9*Math.cos(a),1.5*Math.sin(a),0))
      beads.push(bead)
    }
    for(let i=0;i<=10;i++){
      for(const side of [-1,1])label("Side"+i+side,"●",side*(9-i*.27),-5-i*.95,-120,8)
      label("Base"+i,"●",(i-5)*1.26,-14.5,-120,8)
    }
    const ball=label("Paper","●",0,-14,-75,45)
    const hint=label("Simulation","SIMULATED TOSS   /   PINCH",0,-19,-80,18)
    const gag=label("Punchline","",0,1,-119,45)
    gag.textFill.color=ice
    const echo=label("Echo","",0,-8,-119,18)
    const quiet=label("Quiet","QUIET",-17,-13,-90,24)
    const laugh=label("Reaction","SIM LAUGH",17,-13,-90,22)
    const info=label("Memory","",0,-28,-80,18)
    const panel=info.getSceneObject()
    const handle=target(info,21,3.8,()=>{})
    handle.enableInstantDrag=true
    const point=(o:vec3|null,d:vec3|null)=>{
      if(!o || !d || Math.abs(d.z)<0.001)return null
      const t=(-80-o.z)/d.z
      return t>0 ? o.add(d.uniformScale(t)) : null
    }
    let grab:vec3|null=null
    handle.onTriggerStart.add(e=>{
      const p=point(e.interactor.startPoint,e.interactor.direction)
      grab=p ? panel.getTransform().getWorldPosition().sub(p) : null
    })
    const moveCard=(e:{interactor:{startPoint:vec3|null,direction:vec3|null}})=>{
      const p=point(e.interactor.startPoint,e.interactor.direction)
      if(!grab || !p)return
      place(p.add(grab))
    }
    const place=(pos:vec3)=>{
      panel.getTransform().setWorldPosition(new vec3(
        Math.min(5,Math.max(-8,pos.x)),Math.min(-26,Math.max(-43,pos.y)),-80))
    }
    handle.onDragUpdate.add(moveCard)
    handle.onDragEnd.add(moveCard)
    handle.onTriggerUpdate.add(moveCard)
    handle.onTriggerEnd.add(moveCard)
    handle.onTriggerEndOutside.add(moveCard)
    // Desktop Preview also sends normalized screen touches without an interactor ray.
    let camera:Camera|null=null
    for(let i=0;i<global.scene.getRootObjectsCount();i++){
      const obj=global.scene.getRootObject(i)
      if(obj.name==="Camera Object")camera=obj.getComponent("Component.Camera")
    }
    const project=(uv:vec2)=>{
      if(!camera)return null
      const origin=camera.getTransform().getWorldPosition()
      return point(origin,camera.screenSpaceToWorldSpace(uv,100).sub(origin))
    }
    let touchId=-1, offset:vec3|null=null
    this.createEvent("TouchStartEvent").bind(e=>{
      if(!panel.enabled || offset)return
      const p=project(e.getTouchPosition())
      if(!p)return
      const delta=panel.getTransform().getWorldPosition().sub(p)
      if(Math.abs(delta.x)>10 || delta.y>1.45 || delta.y< -3)return
      offset=delta
      touchId=e.getTouchId()
    })
    this.createEvent("TouchMoveEvent").bind(e=>{
      if(!offset || touchId!==e.getTouchId() || !panel.enabled)return
      const p=project(e.getTouchPosition())
      if(p)place(p.add(offset))
    })
    this.createEvent("TouchEndEvent").bind(e=>{
      if(touchId===e.getTouchId()){offset=null;touchId=-1}
    })
    const close=label("Close card","X",0,0,-80,24)
    close.getSceneObject().setParent(panel)
    close.getTransform().setLocalPosition(new vec3(14,0,0))
    const handleLine=label("Card handle","=   WIT   /   MEMORY",0,0,-80,16)
    handleLine.getSceneObject().setParent(panel)
    handleLine.getTransform().setLocalPosition(new vec3(0,2.4,0))
    handleLine.textFill.color=ice
    const titleInput=target(handleLine,20,1.9,()=>{})
    titleInput.enableInstantDrag=true
    titleInput.onTriggerStart.add(e=>{
      const p=point(e.interactor.startPoint,e.interactor.direction)
      grab=p ? panel.getTransform().getWorldPosition().sub(p) : null
    })
    titleInput.onDragUpdate.add(moveCard)
    titleInput.onTriggerEnd.add(moveCard)
    const forget=label("Forget","FORGET",17,-20,-90,22)
    // Shift the controls on small lateral steps. The bin, ball and memory stay in the room.
    const controlRail=global.scene.createSceneObject("Preview controls")
    controlRail.setParent(root)
    for(const caption of [dot,quiet,laugh,forget,hint]){
      const t=caption.getTransform()
      const pos=t.getLocalPosition()
      caption.getSceneObject().setParent(controlRail)
      t.setLocalPosition(pos)
    }
    let railX=0
    let launched=-10,shown=-10,card=false
    let selected:number|null=null
    const selectedMoment=()=>this.policy.memory.find(m=>m.id===selected) || this.policy.memory.slice(-1)[0]
    const earlier=label("Browse memories","",0,0,-80,18)
    earlier.getSceneObject().setParent(panel)
    earlier.getTransform().setLocalPosition(new vec3(0,-3.1,0))
    const updateCard=()=>{
      const m=selectedMoment()
      const list=this.policy.memory
      earlier.getSceneObject().enabled=card && list.length>1
      earlier.text=m && list.length>1 ? "<   "+(list.indexOf(m)+1)+" / "+list.length+"   PREVIOUS" : ""
      panel.enabled=card
      info.text=card ? "BIN   /   "+(m ? m.style.toUpperCase()+(m.laughed?"   + LAUGH":"") : "NO MEMORY") : ""
    }
    target(earlier,16,2.0,()=>{
      const list=this.policy.memory,m=selectedMoment()
      if(!m || list.length<2)return
      selected=list[(list.indexOf(m)+list.length-1)%list.length].id
      updateCard()
    })
    // Preview may deliver both a screen tap and an InteractionKit trigger for one press.
    let lastBin=-1
    const toggleBin=()=>{
      if(getTime()-lastBin<.28)return
      lastBin=getTime()
      card=!card;selected=null;updateCard()
    }
    const hideCard=()=>{card=false;selected=null;updateCard()}
    target(close,5,5,hideCard)
    updateCard()
    target(rim,20,9,toggleBin)
    const tapTarget=(uv:vec2)=>{
      if(!camera)return null
      const origin=camera.getTransform().getWorldPosition()
      const ray=camera.screenSpaceToWorldSpace(uv,100).sub(origin)
      if(Math.abs(ray.z)<.001)return null
      const hits=(center:vec3,w:number,h:number)=>{
        const depth=(center.z-origin.z)/ray.z
        const d=origin.add(ray.uniformScale(depth)).sub(center)
        return depth>0 && Math.abs(d.x)<=w && Math.abs(d.y)<=h
      }
      if(card && hits(close.getTransform().getWorldPosition(),2.5,2.5))return hideCard
      if(hits(rim.getTransform().getWorldPosition().add(new vec3(0,-3.5,0)),10,6))return toggleBin
      return null
    }
    let tapId=-1, pendingTap:(()=>void)|null=null
    this.createEvent("TouchStartEvent").bind(e=>{
      tapId=e.getTouchId()
      pendingTap=tapTarget(e.getTouchPosition())
    })
    this.createEvent("TouchEndEvent").bind(e=>{
      if(tapId!==e.getTouchId())return
      const action=pendingTap
      tapId=-1;pendingTap=null
      if(action && tapTarget(e.getTouchPosition())===action)action()
    })
    target(ball,11,9,()=>{if(getTime()-launched>1.3)launched=getTime()})
    target(quiet,13,6,()=>{this.policy.quiet=!this.policy.quiet;quiet.text=this.policy.quiet?"RESUME":"QUIET";shown=-10})
    target(laugh,15,6,()=>{if(this.policy.laugh(getTime())){selected=null;card=true;updateCard()}})
    target(forget,15,6,()=>{const m=selectedMoment();if(m){this.policy.forget(m.id);selected=null;if(m.id===this.policy.serial){shown=-10;gag.text="";echo.text=""}}card=true;updateCard()})
    let flying=false
    this.createEvent("UpdateEvent").bind(()=>{
      const now=getTime(), u=(now-launched)/.85
      if(u<1){
        flying=true
        ball.getTransform().setLocalPosition(new vec3(0,-14+7*u+18*Math.sin(Math.PI*u),-75-45*u))
        hint.text=""
      }else if(flying){
        flying=false
        ball.getTransform().setLocalPosition(new vec3(0,-14,-75))
        hint.text="SIMULATED TOSS   /   PINCH"
        const style=this.policy.respond(now)
        if(style){
          selected=null
          shown=now
          const cues:{[key:string]:string}={strike:"STRIKE!",arrow:"v",report:"NICE ARC",gravity:"GRAVITY WINS",replay:"NO REPLAY",applause:"* clap *"}
          gag.text=cues[style]
          const asides:{[key:string]:string}={strike:"CLEAN SHOT",report:"9.8 / 10",gravity:"AS USUAL",replay:"I BLINKED",applause:"TINY CROWD"}
          echo.text=asides[style] || ""
          updateCard()
        }
      }
      if(camera){
        const desired=Math.max(-9,Math.min(9,camera.getTransform().getWorldPosition().x))
        const delta=desired-railX
        if(Math.abs(delta)>.01){
          railX+=delta*(1-Math.exp(-12*getDeltaTime()))
          controlRail.getTransform().setLocalPosition(new vec3(railX,0,0))
        }
      }
      const active=now-shown<3
      const beat=Math.min(1,Math.max(0,(now-shown)/.65))
      const bloom=1+.14*Math.sin(Math.PI*beat)
      halo.getTransform().setLocalScale(new vec3(bloom,bloom,1))
      if(beat<1 || beads[0].size>43.21){
        for(const bead of beads)bead.size=43.2*bloom
      }
      gag.enabled=active
      echo.enabled=active
      dot.size=68+(active?6*Math.sin(12*now):3*Math.sin(2*now))
    })
  }
}
