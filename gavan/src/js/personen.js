/* Was beim ersten Ansehen einer Figur ins Feldbuch kommt. Kürzel wie in names. Die Sätze
   gelten in jedem Kapitel und verraten nichts, was erst später herauskommt. Wer hier
   nicht steht, wird nur beschrieben. */
const steckbrief={
 e:'Ester Altarac, Fotografin. Sie sieht zuerst das Licht und dann mich. Meistens reicht ihr das Licht.',
 l:'Lejla Babić, Restauratorin. Sie hält das Museum mit Wachs und Blattgold zusammen. Vom Etat spricht sie wie von einem Verstorbenen.',
 r:'Rahela Levi, Kaffeehaus in der Baščaršija. Sie hört alles und sagt davon die Hälfte. Welche Hälfte, sagt sie auch.',
 h:'Hamdija Kovač, Kupferschmied. Er misst dreimal und redet einmal. Bei mir ist es umgekehrt.',
 t:'Vito Barišić, Drucker. Er kennt jeden Fehler seiner Kunden und berechnet ihn nach Zeilen.',
 a:'Anka Marić, Hauptpost. Sie stellt zu, quittiert und schweigt. Alles mit Stempel.',
 b:'Branko Perić, Bahnhof. Er pfeift die Züge ab und redet mit den Reisenden, bis sie den nächsten nehmen.',
 p:'Ibro Hadžić, Fahrer in unserer Spedition. Auf die erste Frage weicht er aus. Die zweite muss man gar nicht mehr stellen.',
 u:'Hauptmann Vuk Radović. Er sagt nie, was er weiß. Er zählt auf, was er nicht gesagt hat.',
 m:'Mama. Sie fragt nie warum. Sie fragt, wann und wie viele.',
 v:'Dr. Konrad Veit, mein Dozent in Wien. Er hat mir beigebracht, genau hinzusehen. Heute hofft er, dass ich es vergessen habe.'
};
function merkePerson(id){if(steckbrief[id]&&!f.epi)note(steckbrief[id])}
