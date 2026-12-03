import { it, expect } from 'vitest';
import { cloneOfficial, movePlayer } from './lineup';
import { encodeShare, decodeShare, saveDraft, loadDraft, loadInitial, storageKey, serializeDraft } from './serialization';
import { discordExport } from './discordExport';
import { composition } from './calculations';
const storage=()=>{const data=new Map<string,string>();return {getItem:(key:string)=>data.get(key)??null,setItem:(key:string,value:string)=>{data.set(key,value)},removeItem:(key:string)=>{data.delete(key)}}};
it('local storage round trip',()=>{const s=storage(),l=movePlayer(cloneOfficial(),'papij','reserves').lineup;saveDraft(s,l);expect(loadDraft(s).lineup).toEqual(l)});
it('malformed local storage fallback',()=>{const s=storage();s.setItem(storageKey,'{oops');expect(loadInitial('',s).mode).toBe('official');expect(loadInitial('',s).warning).toMatch(/saved/i)});
it('rejects unsupported storage schema',()=>{const s=storage();s.setItem(storageKey,JSON.stringify({v:999,...cloneOfficial()}));expect(loadDraft(s).lineup).toBeUndefined()});
it('rejects incomplete persisted assignments',()=>{const s=storage();s.setItem(storageKey,JSON.stringify({v:1,teams:[[],[],[],[]],reserves:[]}));expect(loadDraft(s).lineup).toBeUndefined()});
it('storage access denial cannot crash',()=>{const s={getItem:()=>{throw Error('denied')},setItem:()=>{throw Error('denied')},removeItem:()=>{throw Error('denied')}};expect(loadInitial('',s).mode).toBe('official');expect(saveDraft(s,cloneOfficial())).toBe(false)});
it('shared URL round trip',()=>{const l=movePlayer(cloneOfficial(),'papij','reserves').lineup;expect(decodeShare(encodeShare(l))).toEqual(l)});
it('serialization deterministic and no player database',()=>{const text=encodeShare(cloneOfficial());expect(encodeShare(cloneOfficial())).toBe(text);expect(JSON.parse(atob(text.slice(8).replace(/-/g,'+').replace(/_/g,'/')))).toEqual({v:1,teams:cloneOfficial().teams,reserves:cloneOfficial().reserves});expect(serializeDraft(cloneOfficial())).not.toMatch(/power|rank|class|status/)});
it('malformed URL falls back to saved draft with warning',()=>{const s=storage(),l=movePlayer(cloneOfficial(),'papij','reserves').lineup;saveDraft(s,l);const r=loadInitial('#lineup=bad',s);expect(r.lineup).toEqual(l);expect(r.warning).toMatch(/shared/i)});
it('oversized shared input rejects',()=>expect(decodeShare('#lineup='+ 'x'.repeat(10001))).toBeUndefined());
it('unknown IDs in hash reject',()=>{const l=cloneOfficial();l.teams[0][0]='ghost';expect(decodeShare(encodeShare(l))).toBeUndefined()});
it('shared URL takes precedence without reading persisted draft',()=>{const s=storage();saveDraft(s,movePlayer(cloneOfficial(),'papij','reserves').lineup);expect(loadInitial(encodeShare(cloneOfficial()),s).mode).toBe('shared');expect(loadInitial(encodeShare(cloneOfficial()),s).lineup).toEqual(cloneOfficial())});
it('Discord includes computed totals/classes',()=>{const d=discordExport(cloneOfficial());expect(d).toContain('Team 1 — 881.0M Total');expect(d).toContain('1 Templar / 2 Magisters / 1 Prophet');expect(d).toContain(':blue_circle: **PapiJ** — 265.0M — Magister')});
it('Discord reflects edited visible lineup',()=>{const d=discordExport(movePlayer(cloneOfficial(),'papij','reserves').lineup);expect(d).toContain('Team 1 — 616.0M Total');expect(d.slice(d.indexOf('Reserve Pool'))).toContain('**PapiJ**')});
it('composition singular and plural grammar for all classes',()=>{expect(composition(['mrbuttlips','qlueless','papij','midnightaria'])).toBe('1 Templar / 1 Ravager / 1 Magister / 1 Prophet');expect(composition(['mrbuttlips','flowzirrah','qlueless','marisze','papij','mookie','midnightaria','maciel'])).toBe('2 Templars / 2 Ravagers / 2 Magisters / 2 Prophets')});
it('December Discord export preserves Cyrillic and updated classes',()=>{
  const output=discordExport(cloneOfficial());
  expect(output).toContain('**убиатор** — 134.0M — Ravager');
  expect(output).toContain('**AmeliaKitty** — 172.0M — Templar');
  expect(output).toContain('**Caliman** — 136.0M — Magister');
});
it('removed roster IDs invalidate drafts and shared hashes safely',()=>{
  const s=storage(), stale={teams:[['papij','flowzirrah','midnightaria','marisze'],['mookie','mrbuttlips','seukumiyadora','creggers'],['ameliakitty','sypher','kereschar','kitkat'],['maciel','serfenox','critify','kevon']],reserves:['lobuz','mdnght','kingrunner','dargon','anc1ent','ksha','aceek','redgoat','silence','kankudai','ubiator','bigboss','tombomb','solanaceae','caliman','demonchi','kevinweb','azalyx','gwenivera','logi','bilbo','jfg']};
  s.setItem(storageKey,serializeDraft(stale));
  const hash=encodeShare(stale);
  expect(decodeShare(hash)).toBeUndefined();
  for(const input of ['',hash]){
    expect(loadInitial(input,s)).toMatchObject({mode:'official',lineup:cloneOfficial(),warning:expect.any(String)});
  }
});
