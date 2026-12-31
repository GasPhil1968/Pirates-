function interactions(){if(inSarajevo())return localRoom();
 switch(s.room){
 
 case 'truck':return yard();
 case 'inn':return inn();
 case 'quay':return quay();
 case 'kitchen':return kitchen();
 case 'ruin':return ruin();
 case 'lake':return lake();
 case 'threshold':
 hot('save','Nikos Hand',22,51,26,38,null,'Hand ergreifen',()=>ending(true),'Er hat noch die kleine Narbe, wo ich ihn mit dem Taschenmesser erwischt habe. Er hat behauptet, er wäre es selbst gewesen.');
 hot('bolt','Der Riegel',84,39,26,36,null,'Tür verriegeln',()=>ending(false),'Ein Stück Eisen. Es wiegt jetzt mehr als die ganze Tür.');break;
 }}
/* Was beim Betreten eines Raums von selbst geschieht, je Kapitel. */
const ankunft={1:()=>museumArrival()};
async function go(r,x,d){sound('door');place(r,x,d);badge();await ankunft[s.ch]?.()}

