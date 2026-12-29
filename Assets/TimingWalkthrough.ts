import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {DefaultLeafInteractor} from "Leaf.lspkg/Interactors/interactor/DefaultLeafInteractor"
import {findInteractableByName} from "Leaf.lspkg/Interactors/InteractableUtils"
import {expect} from "Leaf.lspkg/Utils/common/Expect"
import {DEFAULT_EVENT_TIMEOUT_MS,findSceneObjectByName,sleep,waitUntil} from "Leaf.lspkg/Utils/common/Utils"

class PreviewActor extends DefaultLeafInteractor {
  async pinch(name:string){
    const control=()=>findInteractableByName(name,undefined,true)
    await waitUntil(()=>!!control(),2000)
    await this.trigger(control()!)
  }
}

// Run from a freshly reset Preview. Timed holds expose the feedback and cooldown boundaries.
@component
export class TimingWalkthrough extends Scenario {
  async run():Promise<void>{
    const actor=new PreviewActor()
    actor.eventTimeoutMs=DEFAULT_EVENT_TIMEOUT_MS
    const text=(name:string)=>findSceneObjectByName(name).getComponent("Component.Text")
    await waitUntil(()=>!!findInteractableByName("Paper",undefined,true),5000)
    const card=text("Memory"), line=text("Punchline"), hint=text("Simulation")
    const toss=async()=>{
      await actor.pinch("Paper")
      await waitUntil(()=>hint.text==="",1000)
      await waitUntil(()=>hint.text.length>0,2000)
    }
    await toss()
    const landed=getTime()
    const first=line.text
    expect(line.enabled && first.length>0,"First landing shows a cue").toBe(true)
    await sleep(1250)
    await actor.pinch("Reaction")
    await waitUntil(()=>card.text.includes("LAUGH"),1400)
    const remembered=card.text
    await sleep(2600)
    await toss()
    expect(getTime()-landed,"Second throw within cooldown").toBeLessThan(12)
    expect(line.enabled,"No repeat cue").toBe(false)
    expect(card.text,"No new memory").toBe(remembered)
    await waitUntil(()=>getTime()-landed>12.1,13000)
    await toss()
    expect(line.enabled && line.text!==first,"Different cue after cooldown").toBe(true)
    const latest=card.text
    await sleep(2000)
    await actor.pinch("Browse memories")
    await waitUntil(()=>card.text===remembered,1400)
    await sleep(2000)
    await actor.pinch("Forget")
    await waitUntil(()=>card.text===latest,1400)
    expect(findSceneObjectByName("Browse memories").enabled,"One memory remains").toBe(false)
    await sleep(1700)
    await actor.pinch("Close card")
    await waitUntil(()=>!card.getSceneObject().enabled,1400)
  }
}
