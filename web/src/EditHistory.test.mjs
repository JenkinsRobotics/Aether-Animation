import {test} from 'node:test';
import assert from 'node:assert/strict';
import {describeRigEdit} from './edit-history.ts';
const empty={identity:{name:'Character',display_name:null},parts:[],joints:[],clips:[],relations:[]};
test('records confirmed mate changes and ignores identical engine refreshes',()=>{
 const joined={...empty,joints:[{name:'Hinge',type:'revolute',parent_part:'A',child_part:'B',dofs:[]}]};
 assert.equal(describeRigEdit(empty,joined).label,'Add mate Hinge');
 assert.equal(describeRigEdit(joined,empty).label,'Remove mate Hinge');
 assert.equal(describeRigEdit(joined,structuredClone(joined)),null);
});
