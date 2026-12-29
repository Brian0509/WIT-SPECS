import {join} from "node:path"
import {readFileSync,existsSync,readdirSync} from "node:fs"
import {execFileSync} from "node:child_process"
import assert from "node:assert/strict"
import {fileURLToPath} from "node:url"
process.chdir(fileURLToPath(new URL("../",import.meta.url)))
const files=existsSync(".git")
  ? execFileSync("git",["ls-files","--cached","--others","--exclude-standard","-z"],{encoding:"utf8"}).split("\0").filter(Boolean)
  : readdirSync(".",{recursive:true,withFileTypes:true})
    .filter(item=>item.isFile())
    .map(item=>join(item.parentPath,item.name).replaceAll("\\","/"))
for(const path of ["WIT.esproj","Assets/Scene.scene","Assets/WitStage.ts","Assets/Timing.ts","Assets/LeafIndex.ts","Assets/TimingWalkthrough.ts","Assets/TossReach.ts","Assets/QuietRoundtrip.ts","devpost/verification.md","devpost/design-brief.md","README.md","Packages/InteractionKit.lspkg","Packages/Leaf.lspkg"]){
  assert.ok(files.includes(path)&&existsSync(path), "Missing project file: "+path)
}
for(const path of files){
  assert.doesNotMatch(path,/(^|\/)(\.mcp\.json|\.env(\..*)?|\.codex|\.run|Cache|\.agents|WIT-notes\.md|ls-live-instance\.json|.*\.lock)(\/|$)/i)
  if(path.startsWith("Assets/")&&!path.endsWith(".meta"))assert.ok(files.includes(path+".meta"),"Missing metadata for "+path)
}
const stage=readFileSync("Assets/WitStage.ts.meta","utf8").match(/PrimaryAsset: !<reference> ([a-f0-9-]+)/i)
assert.ok(stage && readFileSync("Assets/Scene.scene","utf8").includes("ScriptAsset: !<reference> "+stage[1]),"WitStage script reference is missing")
console.log("Local project inventory, asset metadata and WitStage reference passed")

const index=readFileSync("Assets/LeafIndex.ts.meta","utf8").match(/PrimaryAsset: !<reference> ([a-f0-9-]+)/i)
assert.ok(index && readFileSync("Assets/Scene.scene","utf8").includes("ScriptAsset: !<reference> "+index[1]))
assert.ok(!readFileSync("Assets/LeafIndex.ts","utf8").includes("startScenario("),"Remove the recording timer")
for(const name of files.filter(f=>f.startsWith("Packages/")&&!f.endsWith(".meta"))){
  assert.ok(!readFileSync(name).subarray(0,70).toString().includes("git-lfs.github.com/spec"),"Fetch Git LFS content for "+name)
}
console.log("LEAF index, manual startup and package content checked")
