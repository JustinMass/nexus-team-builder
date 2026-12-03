import type { PlayerClass } from '../config/season';
export type Player = {readonly id:string; readonly name:string; readonly class:PlayerClass} & (
  | {readonly rank:number; readonly power:number; readonly status:'active'}
  | {readonly rank:number; readonly power:number; readonly status:'inactive'}
  | {readonly rank:null; readonly power:null; readonly status:'inactive'}
);
export const players: readonly Player[] = Object.freeze([
  {id:'papij',rank:1,name:'PapiJ',power:265,class:'magister',status:'active'},
  {id:'mookie',rank:2,name:'Mookie',power:244,class:'magister',status:'active'},
  {id:'mrbuttlips',rank:3,name:'MrButtLips',power:207,class:'templar',status:'active'},
  {id:'flowzirrah',rank:4,name:'Flowzirrah',power:193,class:'templar',status:'active'},
  {id:'sypher',rank:5,name:'Sypher',power:186,class:'magister',status:'active'},
  {id:'midnightaria',rank:6,name:'MidnightAria',power:179,class:'prophet',status:'active'},
  {id:'ameliakitty',rank:7,name:'AmeliaKitty',power:172,class:'templar',status:'active'},
  {id:'creggers',rank:8,name:'Creggers',power:169,class:'prophet',status:'active'},
  {id:'marisze',rank:9,name:'Marisze',power:169,class:'ravager',status:'active'},
  {id:'kitkat',rank:10,name:'KitKat',power:166,class:'prophet',status:'active'},
  {id:'maciel',rank:11,name:'Maciel',power:158,class:'prophet',status:'active'},
  {id:'jfg',rank:12,name:'JFG',power:156,class:'magister',status:'active'},
  {id:'kritkringle',rank:13,name:'KritKringle',power:155,class:'prophet',status:'active'},
  {id:'seukumiyadora',rank:14,name:'SeukuMiyadora',power:153,class:'ravager',status:'active'},
  {id:'serfenox',rank:15,name:'Serfenox',power:150,class:'magister',status:'active'},
  {id:'dargon',rank:16,name:'Dargon',power:145,class:'magister',status:'active'},
  {id:'redgoat',rank:17,name:'RedGoat',power:140,class:'ravager',status:'active'},
  {id:'kingrunner',rank:18,name:'KingRunner',power:139,class:'ravager',status:'active'},
  {id:'caliman',rank:19,name:'Caliman',power:136,class:'magister',status:'active'},
  {id:'kankudai',rank:20,name:'Kankudai',power:134,class:'prophet',status:'active'},
  {id:'ubiator',rank:21,name:'убиатор',power:134,class:'ravager',status:'active'},
  {id:'anc1ent',rank:22,name:'Anc1ent',power:133,class:'templar',status:'active'},
  {id:'mdnght',rank:23,name:'Mdnght',power:133,class:'prophet',status:'active'},
  {id:'aceek',rank:24,name:'aceek',power:132,class:'magister',status:'active'},
  {id:'qlueless',rank:25,name:'Qlueless',power:130,class:'ravager',status:'active'},
  {id:'lobuz',rank:26,name:'Lobuz',power:129,class:'templar',status:'active'},
  {id:'bigboss',rank:27,name:'BigBoss',power:128,class:'templar',status:'active'},
  {id:'solanaceae',rank:28,name:'Solanaceae',power:127,class:'magister',status:'active'},
  {id:'silence',rank:29,name:'Silence',power:127,class:'magister',status:'active'},
].map(p=>Object.freeze(p)) as Player[]);
export const playerById=Object.freeze(Object.fromEntries(players.map(p=>[p.id,p]))) as Readonly<Record<string,Player>>;
