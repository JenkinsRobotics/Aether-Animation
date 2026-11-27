import type {ApplicationUpdate} from '@aether/ui';
import {AppUpdateArtwork} from '@aether/session/home/artwork';
const features = [
  {id:'rig',title:'Give your character structure',description:'Inspect a character’s joints and adjust its pose in the rigging workspace.',status:'Available',scene:'rig',color:'#a8cbbd'},
  {id:'playback',title:'See motion over time',description:'Scrub and play existing clips with joint tracks shown on the timeline. Track editing is still in development.',status:'Available',scene:'timeline',color:'#bac9e4'},
  {id:'authoring',title:'Build the next performance',description:'Create and edit motion clips directly in the web timeline as the authoring tools expand.',status:'Planned',scene:'timeline',color:'#ecc19d'},
 ];
export const updates:ApplicationUpdate[] = features.map(({scene,...item})=>({...item,status:item.status as ApplicationUpdate['status'],artwork:<AppUpdateArtwork scene={scene as Parameters<typeof AppUpdateArtwork>[0]['scene']}/>}));
