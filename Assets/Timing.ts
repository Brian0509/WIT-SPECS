export class Timing {
  private muted = false
  private feedbackUntil = 0
  get quiet() { return this.muted }
  set quiet(value:boolean) {
    this.muted=value
    if(value)this.feedbackUntil=0
  }
  next = 0
  last = ""
  memory: {id:number, style:string, laughed:boolean}[] = []
  serial = 0
  respond(now:number, confident=true, roll=Math.random()) {
    if (!confident || this.quiet || now < this.next) return ""
    const recent=this.memory.slice(-2)
    const choices=["strike","arrow","report","gravity","replay","applause"]
      .filter(name=>!recent.some(m=>m.style===name))
    // Laughter changes the relative weight only. Never increase the number of interruptions.
    const weights=choices.map(name=>1+this.score(name))
    let draw=roll*weights.reduce((sum,w)=>sum+w,0)
    let style=choices[0]
    if(this.serial>0) {
      for(let i=0;i<choices.length;i++){
        draw-=weights[i]
        if(draw<0){style=choices[i];break}
      }
    }
    this.last = style
    this.next = now + 12
    this.feedbackUntil = now + 4
    this.memory.push({id:++this.serial, style, laughed:false})
    if (this.memory.length > 20) this.memory.shift()
    return style
  }
  score(style:string) {
    const recent = this.memory.slice(-2).some(m=>m.style===style)
    return (recent ? -1 : 0) + (this.memory.some(m=>m.style===style && m.laughed) ? 0.1 : 0)
  }
  laugh(now:number) {
    const entry = this.memory[this.memory.length-1]
    if (this.quiet || !entry || entry.laughed || entry.id!==this.serial ||
        now < this.next-12 || now >= this.feedbackUntil) return false
    entry.laughed=true
    return true
  }
  forget(id:number) {
    this.memory = this.memory.filter(m=>m.id!==id)
    this.last = this.memory.length ? this.memory[this.memory.length-1].style : ""
  }
}


