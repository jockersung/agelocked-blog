import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const component=readFileSync(new URL('../../src/components/HealthIsland.astro',import.meta.url),'utf8');
const inline=component.match(/<script is:inline>([\s\S]*?)<\/script>/)[1];
function run({search='',preference=null,memory=8,cores=8,saveData=false}={}){
 const root={hidden:true};let active=false;
 vm.runInNewContext(inline,{location:{search},navigator:{deviceMemory:memory,hardwareConcurrency:cores,connection:{saveData}},localStorage:{getItem:()=>preference},document:{getElementById:()=>root,documentElement:{classList:{add:()=>{active=true;}}}}});
 return !root.hidden&&active;
}
test('direct home visit shows island despite legacy text preference',()=>assert.equal(run({preference:'text'}),true));
test('new visitors enter the island',()=>assert.equal(run(),true));
test('explicit lite mode still avoids automatic 3D',()=>assert.equal(run({search:'?lite'}),false));
test('low-memory devices keep lightweight fallback',()=>assert.equal(run({memory:2}),false));
test('data-saving mode keeps lightweight fallback',()=>assert.equal(run({saveData:true}),false));
test('explicit 3D entry overrides saved preference and lite heuristics',()=>assert.equal(run({search:'?3d',preference:'text',memory:2}),true));
test('homepage opens the riverside scene without repeating the old map entry',()=>{
 const index=readFileSync(new URL('../../src/pages/index.astro',import.meta.url),'utf8');
 assert.match(index,/<RiversideIsland\s*\/>/);
 assert.doesNotMatch(index,/island-home-entry/);
 const city=readFileSync(new URL('../../src/components/RiversideIsland.astro',import.meta.url),'utf8');
 assert.match(city,/href=\{`\/category\/\$\{s.slug\}\/`\}/);
 assert.doesNotMatch(city,/六站精選文章/);
});
test('production redirects leave all six active station archives accessible',()=>{
 const rules=readFileSync(new URL('../../public/_redirects',import.meta.url),'utf8');
 const paths=rules.split(/\r?\n/).map(line=>line.trim().split(/\s+/)[0].replace(/\/$/,''));
 for(const station of ['body','face','sexual-health','hair','heart','checkup']){
   assert.ok(!paths.includes('/category/'+station),station);
 }
});
