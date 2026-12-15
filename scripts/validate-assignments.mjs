// Validates that src/data/assignments.json is a well-formed Secret Santa list.
// Supports "participants" as a flat array (legacy) or an object of groups.
// Run with: npm run validate
import { readFile } from 'node:fs/promises'

const data = JSON.parse(
  await readFile(new URL('../src/data/assignments.json', import.meta.url), 'utf8'),
)

const { participants, assignments } = data
const errors = []

// Flatten participants and, when grouped, remember each member's group.
let participantList
let groupOf = null
if (Array.isArray(participants)) {
  participantList = participants
} else if (participants && typeof participants === 'object') {
  participantList = []
  groupOf = new Map()
  for (const [group, members] of Object.entries(participants)) {
    if (!Array.isArray(members)) {
      errors.push(`group "${group}" must be a list of members`)
      continue
    }
    for (const m of members) {
      if (groupOf.has(m)) {
        errors.push(`"${m}" appears in more than one group`)
      }
      groupOf.set(m, group)
      participantList.push(m)
    }
  }
} else {
  errors.push('"participants" must be a non-empty array or an object of groups')
}

if (typeof assignments !== 'object' || assignments === null || Array.isArray(assignments)) {
  errors.push('"assignments" must be an object mapping giver -> receiver')
}

const participantSet = new Set(participantList)
const givers = Object.keys(assignments)
const receivers = Object.values(assignments)

// Every participant must be assigned to someone.
for (const p of participantSet) {
  if (!(p in assignments)) {
    errors.push(`participant "${p}" has no assignment`)
  }
}

// Every giver must be a listed participant.
for (const g of givers) {
  if (!participantSet.has(g)) {
    errors.push(`giver "${g}" is not in "participants"`)
  }
}

// Every receiver must be a listed participant.
for (const r of receivers) {
  if (!participantSet.has(r)) {
    errors.push(`receiver "${r}" is not in "participants"`)
  }
}

// Nobody gifts themselves.
for (const [g, r] of Object.entries(assignments)) {
  if (g === r) {
    errors.push(`"${g}" is assigned to themselves`)
  }
}

// Each person receives exactly one gift.
const seen = new Set()
for (const r of receivers) {
  if (seen.has(r)) {
    errors.push(`"${r}" receives more than one gift`)
  }
  seen.add(r)
}

// Assignment count must match participant count.
if (givers.length !== participantList.length) {
  errors.push(`expected ${participantList.length} assignments, found ${givers.length}`)
}

// When grouped, gifting must stay within the same group.
if (groupOf) {
  for (const [g, r] of Object.entries(assignments)) {
    if (groupOf.get(g) !== groupOf.get(r)) {
      errors.push(`"${g}" (${groupOf.get(g)}) gifts "${r}" (${groupOf.get(r)}) across groups`)
    }
  }
}

if (errors.length > 0) {
  console.error('❌ Invalid assignments:')
  for (const e of errors) {
    console.error(`  - ${e}`)
  }
  process.exit(1)
}

console.log(
  `✅ Valid: ${participantList.length} participants, ${givers.length} assignments, no self-gifts, no duplicates, no cross-group gifts.`,
)
