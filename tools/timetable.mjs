import { readFile, writeFile } from 'node:fs/promises'
import { assemble, timetable } from '../server/timetable.mjs'

const snapshot = process.argv[2]
  ? assemble(JSON.parse(await readFile(process.argv[2], 'utf8')))
  : await timetable()
await writeFile('src/data/schedule.json', JSON.stringify(snapshot) + '\n')
console.log('Saved', snapshot.services.length, 'trains for', snapshot.date)
