function interactions(){if(inSarajevo())return localRoom();
 switch(s.room){
 
 case 'saal':return saal();
 case 'prologue':return amSee();
 case 'truck':return yard();case 'kontor':return kontor();case 'bruecke':return bruecke();case 'tabak':return tabak();
 case 'cafesplit':return cafe();case 'riva1':case 'riva2':return riva();
 case 'grabung':return grabung();
 case 'tischhof':return tischhof();case 'pferdehof':return pferdehof();case 'grenzhof':return grenzhof();case 'keller':return keller();
 case 'inn':return inn();
 case 'quay':return quay();
 case 'kitchen':return f.epi?morning():kitchen();
 case 'ruin':return ruin();
 case 'lake':return lake();
 case 'threshold':
 hot('save','Nikos Hand',22,51,26,38,null,'Hand ergreifen',()=>ending(true),'Er hat noch die kleine Narbe, wo ich ihn mit dem Taschenmesser erwischt habe. Er hat behauptet, er wäre es selbst gewesen.').sicher='cloth';
 hot('bolt','Der Riegel',84,39,26,36,null,'Tür verriegeln',()=>ending(false),'Ein Stück Eisen. Es wiegt jetzt mehr als die ganze Tür.').sicher='rattle';break;
 }}
/* Was auf dem Weg in einen Raum und beim Betreten von selbst geschieht, je Kapitel. */
const unterwegs={3:r=>nightBench(r)},ankunft={1:()=>museumArrival(),2:()=>mahaArrival(),4:()=>mostarArrival(),5:()=>splitArrival()};
async function go(r,x,d){await unterwegs[s.ch]?.(r);sound('door');place(r,x,d);badge();await ankunft[s.ch]?.()}

