// The last of the places every drum has (src/places.json): it marks the end of the shared modules. Whatever registers
// a lot or a court middle after it is a drum's own, and keeps the colours it draws; the shared ones before it are dyed
// in a region's colours (src/world/look.js, "The paint"). Keep it last in src/places.json.
import { endSharedModules } from '../world/look.js';

endSharedModules();
export const place = { id: 'shared-end', name: 'The end of the shared places', order: 99, always: true, build() {} };
