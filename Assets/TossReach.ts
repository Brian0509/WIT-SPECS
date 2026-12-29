import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {createIKInteractor} from "Leaf.lspkg/Interactors/interactor/ik/visualizer/BitmojiAvatar"
import {findInteractableByName} from "Leaf.lspkg/Interactors/InteractableUtils"
import {expect} from "Leaf.lspkg/Utils/common/Expect"
import {findSceneObjectByName,waitUntil} from "Leaf.lspkg/Utils/common/Utils"

@component
export class TossReach extends Scenario {
  async run():Promise<void>{
    const ik=createIKInteractor()
    await ik.ready
    const ball=()=>findInteractableByName("Paper",undefined,true)
    await waitUntil(()=>!!ball(),5000)
    const hint=findSceneObjectByName("Simulation").getComponent("Component.Text")
    await waitUntil(()=>hint.text.length>0,3000)
    const rest=hint.text
    const pos=findSceneObjectByName("Paper").getTransform()
    const origin=pos.getWorldPosition()
    let moved=false
    const watch=this.createEvent("UpdateEvent")
    watch.bind(()=>{if(hint.text==="" && pos.getWorldPosition().distance(origin)>2)moved=true})
    await ik.trigger(ball()!)
    await waitUntil(()=>moved && hint.text===rest,4000)
    expect(moved,"Ball leaves the starting position").toBe(true)
    expect(pos.getWorldPosition().distance(origin),"Ball returns after landing").toBeLessThan(0.5)
  }
}
