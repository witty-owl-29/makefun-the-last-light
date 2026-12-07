// scenery.js — the room painter dispatcher: one file per painted room,
// plus the finale beam over the lit lamp room.

import { paintCottage } from './scenery-cottage.js';
import { paintBoathouse } from './scenery-boathouse.js';
import { paintCliff } from './scenery-cliff.js';
import { paintStairwell } from './scenery-stairs.js';
import { paintLampRoom, paintFinaleBeam, paintFinaleExterior } from './scenery-lamp.js';

export function paintRoom(ctx, state, t) {
  // v4: once the lamp is lit the story steps outside — the ending is the
  // tower, the beam and the turning ship, not the lamp room again.
  if (state.flags.ended) { paintFinaleExterior(ctx, state, t); return; }
  if (state.room === 'cottage') paintCottage(ctx, state, t);
  else if (state.room === 'boathouse') paintBoathouse(ctx, state, t);
  else if (state.room === 'cliff') paintCliff(ctx, state, t);
  else if (state.room === 'stairwell') paintStairwell(ctx, state, t);
  else paintLampRoom(ctx, state, t);
  if (state.flags.lampLit && state.room === 'lampRoom') paintFinaleBeam(ctx, state);
}
