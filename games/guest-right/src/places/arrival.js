// Arriving in a drum: the Glide station ring, built by the station kit (station_kit.js) for every drum that has no
// station of its own. Chervil's is built by hand (station_platform.js and its neighbours), and a drum may build its
// own with `PROFILE.station = { own: true }` and a station.js of its own (most will call buildStation themselves);
// otherwise PROFILE.station holds the options for buildStation (see src/drums/README.md, "The station").
import { PROFILE } from '../core/profile.js';
import { buildStation } from './station_kit.js';

const OWN = !!(PROFILE.handBuilt || (PROFILE.station && PROFILE.station.own));

export const place = {
  id: 'station', name: 'The station ring', order: 2,
  async build(game) {
    if (OWN) return;
    const st = buildStation(game, PROFILE.station || {});
    if (st && st.ms > 250) console.log('[station] ' + st.plan + ' built in ' + st.ms + ' ms');
  },
};
