import {TimingWalkthrough} from "./TimingWalkthrough"
import {ScenarioMetadata} from "Leaf.lspkg/Scenarios/scenario/ScenarioMetadata"
import {scenariosIndex} from "Leaf.lspkg/Scenarios/decorator/ScenarioIndexDecorator"
import {QuietRoundtrip} from "./QuietRoundtrip"
import {TossReach} from "./TossReach"

@component
export class LeafIndex extends BaseScriptComponent {
  @scenariosIndex
  static scenarios:ScenarioMetadata[]=[
    {id:"wit_timing_walkthrough",typename:TimingWalkthrough.getTypeName()},
    {id:"wit_quiet_roundtrip",typename:QuietRoundtrip.getTypeName()},
    {id:"wit_toss_reach",typename:TossReach.getTypeName()}
  ]
}

