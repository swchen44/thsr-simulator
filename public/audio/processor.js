import { RailSound } from './rail.js'

class RailwayProcessor extends AudioWorkletProcessor {
  constructor() {
    super()
    this.sound = new RailSound(sampleRate)
    this.port.onmessage = (e) => this.sound.set(e.data)
  }
  process(_, outputs) {
    const [left, right] = outputs[0]
    if (left && right) this.sound.render(left, right)
    return true
  }
}
registerProcessor('thsr-audio', RailwayProcessor)
