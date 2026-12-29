import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {DefaultLeafInteractor} from "Leaf.lspkg/Interactors/interactor/DefaultLeafInteractor"
import {findInteractableByName} from "Leaf.lspkg/Interactors/InteractableUtils"
import {expect} from "Leaf.lspkg/Utils/common/Expect"
import {DEFAULT_EVENT_TIMEOUT_MS,findSceneObjectByName,waitUntil} from "Leaf.lspkg/Utils/common/Utils"

@component
export class QuietRoundtrip extends Scenario {
  async run():Promise<void>{
    const actor=new DefaultLeafInteractor()
    actor.eventTimeoutMs=DEFAULT_EVENT_TIMEOUT_MS
    const control=()=>findInteractableByName("Quiet",undefined,true)
    await waitUntil(()=>!!control(),5000)
    const label=findSceneObjectByName("Quiet").getComponent("Component.Text")
    const before=label.text
    expect(["QUIET","RESUME"].includes(before),"Recognizable quiet state").toBe(true)
    await actor.trigger(control()!)
    await waitUntil(()=>label.text!==before,2000)
    expect(label.text,"Toggle must change the action").toBe(before==="QUIET"?"RESUME":"QUIET")
    await actor.trigger(control()!)
    await waitUntil(()=>label.text===before,2000)
    expect(label.text,"Second pinch restores initial state").toBe(before)
  }
}
