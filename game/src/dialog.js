// dialog.js — NPC topics. Mara and Tomas remember what Elias has done tonight.

import { hasItem, giveItem, removeItem, lampPartsInstalled, petrelMinutesOut } from './state.js';
import { mirrorsAligned } from './puzzles.js';

export function maraOpening(state) {
  const f = state.flags;
  if (f.lampLit) return 'Mara: "There she is — the beam! Elias, the Petrel is turning. You did it."';
  if (lampPartsInstalled(state) === 3 && mirrorsAligned(state)) return 'Mara: "The beam runs true? Then light her, Elias — she is minutes from the reef!"';
  if (lampPartsInstalled(state) === 3) return 'Mara: "All three parts in — I can hear it in your voice. True the mirrors, keeper."';
  if (f.gotLens) return 'Mara: "You have the lens? Then up the tower, keeper. She is close now."';
  if (f.footholdsDone) return 'Mara: "You crossed the stones? Then the chest, Elias — the lens is in the wreck chest."';
  if (hasItem(state, 'spareGear')) return 'Mara: "Gear in hand. Good. The Petrel has maybe forty minutes."';
  if (f.radioTalked) return 'Mara: "Still dark up there, Elias. Talk fast — the storm is listening too."';
  if (f.readLogbook) return 'Mara: "You read the logbook first — good keeper. The Petrel is an hour from the reef and your light is out."';
  return 'Mara: "Elias? Thank heaven. The Petrel is an hour from the reef and your light is out."';
}

export function maraTopics(state) {
  const f = state.flags;
  const minutes = petrelMinutesOut(state);
  return [
    {
      id: 'ship', label: 'The ship',
      lines: minutes <= 14
        ? ['Mara: "She is feeling for the channel by compass and prayer. Your beam is her only honest mark — minutes now, Elias."']
        : f.gotLens
          ? ['Mara: "She is feeling for the channel by compass and prayer. Your beam is her only honest mark."']
          : ['Mara: "SS Petrel, mail and passengers. Her captain trusts your light like scripture. She reaches the reef in about an hour."'],
    },
    {
      id: 'lamp', label: 'The lamp',
      lines: lampPartsInstalled(state) === 3
        ? ['Mara: "Oil, gear, lens — all in. Now the mirrors: the stairwell board remembers their angles."']
        : lampPartsInstalled(state) > 0
          ? ['Mara: "Parts going in — I can hear it in your voice. Oil, gear, lens, then true the mirrors."']
          : ['Mara: "Dry reservoir, cracked gear, split lens. The boathouse holds gear and oil; the wreck below the cliff kept a spare lens."'],
    },
    {
      id: 'storm', label: 'The storm',
      lines: ['Mara: "Worst blow in nine years. It will peak within the hour — light her before it does, and the beam will carry."'],
    },
  ];
}

export function tomasOpening(state) {
  const f = state.flags;
  if (f.gotLens) return 'Tomas: "You got the lens off the wreck? Ha! The old mail boat gives one last gift."';
  if (f.ropeTied) return 'Tomas: "Rope’s holding, I saw it from the door. Go on, keeper — the light won’t mend itself."';
  if (f.gotRope) return 'Tomas: "Mind the cliff stones, Elias. The anchor one lies. It always lies."';
  if (f.thermosGiven) return 'Tomas: "Ahh. Tea like that could raise the dead. Ask me anything, keeper."';
  return 'Tomas: "Evening, keeper. Cold enough to freeze the gulls mid-squawk. Mind my nets."';
}

export function tomasTopics(state) {
  const f = state.flags;
  const topics = [
    {
      id: 'storm', label: 'The storm',
      lines: f.thermosGiven
        ? ['Tomas: "Nine-year blow, this. With tea in me I’d row out myself — but your lamp does more than my arms."']
        : ['Tomas: "Nine-year blow, this. My boat’s staying in her cradle and so am I — unless you need hands."'],
    },
    {
      id: 'boat', label: 'Your boat',
      lines: ['Tomas: "She’s older than you and twice as stubborn. The reef took her sister in ’61. Your light is why I still fish."'],
    },
  ];
  if (!f.gotRope) {
    topics.push({
      id: 'rope', label: 'The rope',
      lines: f.thermosGiven
        ? ['Tomas: "The rescue coil? Aye, take it. A rope unused on a night like this is just decoration."', 'You take the Rope.']
        : ['Tomas: "That coil’s for rescues, keeper. And my fingers are too numb to untie it for just anyone."', 'He is shivering. Something warm might change his mind.'],
      effect: f.thermosGiven ? 'giveRope' : null,
    });
  } else {
    topics.push({
      id: 'rope', label: 'The rope',
      lines: f.ropeTied
        ? ['Tomas: "That rope’s held a drowning man before. Tonight it held a keeper. Fair trade."']
        : ['Tomas: "That rope’s held a drowning man before. It’ll hold a keeper."'],
    });
  }
  return topics;
}

export function applyDialogEffect(state, npcId, topic) {
  if (!topic.effect) return '';
  if (topic.effect === 'giveRope') {
    giveItem(state, 'rope');
    state.flags.gotRope = true;
    return 'Rope added to your inventory.';
  }
  return '';
}

export function giveThermosToTomas(state) {
  if (!hasItem(state, 'thermos')) return 'Tomas looks at your empty hands. "No tea, no talk, keeper."';
  removeItem(state, 'thermos');
  state.flags.thermosGiven = true;
  return 'Tomas wraps both hands around the thermos. "Oh, keeper. Oh, that’s the stuff." He nods at the rope coil.';
}

export function openDialog(state, npcId) {
  const topics = npcId === 'mara' ? maraTopics(state) : tomasTopics(state);
  const opening = npcId === 'mara' ? maraOpening(state) : tomasOpening(state);
  state.dialog = { npcId, topics, lines: [opening], chosen: null };
  if (npcId === 'mara') state.flags.radioTalked = true;
  return state.dialog;
}

export function chooseTopic(state, topicId) {
  if (!state.dialog) return '';
  const topic = state.dialog.topics.find((t) => t.id === topicId);
  if (!topic) return '';
  state.dialog.chosen = topicId;
  state.dialog.lines = topic.lines;
  state.topicsHeard.add(state.dialog.npcId + ':' + topicId);
  const note = applyDialogEffect(state, state.dialog.npcId, topic);
  if (state.dialog.npcId === 'tomas') state.dialog.topics = tomasTopics(state);
  return note;
}
