/* ==========================================================================
   DATAFIL – övningar och pass
   Här ändrar du innehållet. Inget annat behöver röras.

   BANDFÄRGER (index): 0 gul, 1 grön, 2 röd, 3 blå, 4 svart
   (5–7 = svart + ett till band i samma handtag)

   ÖVNING
     name     Namn
     kind     'rep'   = gummirep/handtag/ankelrem/dörrankare (delas i tillsammansläget)
              'mini'  = miniband (det finns två, båda kan köra samtidigt)
              'kropp' = kroppsvikt
     band     Startfärg för gummirep (index ovan) eller null
     mini     'light' eller 'heavy' för miniband, annars null
     anchor   'låg', 'mitten', 'hög' (dörrankare) eller null
     equip    Kort text om vad som behövs
     setup    Hur man ställer sig/fäster
     steps    Tre korta steg
     miss     Vanligaste misstaget
     easier   Lättare variant
     harder   Tyngre variant
     yt       Sökord för knappen "Se video" (öppnar en YouTube-sökning)
     sides    true = byt sida halvvägs
     alt      (bara 'rep') övning som den andra kör i tillsammansläget
     floor    true = görs på golvet (då kommer "Matta eller mjukt underlag" med i plocklistan)

   PASS
     id, name, focus ('hel','over','ben','bal'), min (utlovad längd),
     intro, warm: [övningar à warmSec sekunder],
     parts: [{ rounds, work, rest, roundRest, ex:[övningar] }],
     cool: [övningar à coolSec sekunder]
   Vila ligger FÖRE varje övning, så att ni hinner byta band.
   Mellan varven läggs roundRest till på vilan.
   Längd = uppvärmning + varv × övningar × (arbete + vila)
           + (varv − 1) × roundRest + nedvarvning
   BILDER (photos)
     Bilder som dyker upp när ett block är klart och i slutet av passet.
     Lägg nya bilder i mappen bilder/ och lägg till dem i listan.
   ========================================================================== */

window.TRAINING = {
  // Välkomstsidan första gången: namnen är ifyllda i förväg och hälsningen visas överst.
  welcome: {
    names: ['Maja', 'William'],
    from: 'Klara',
    text: 'Nu har ni ett eget gym hemma i Jönköping, och Mumrik och Jack får gratis plats på läktaren. Lycka till, ni kommer fixa det här! 💪'
  },
  photos: [
    'bilder/bild-01.webp',
    'bilder/bild-02.webp',
    'bilder/bild-03.webp',
    'bilder/bild-04.webp',
    'bilder/bild-05.webp',
    'bilder/bild-06.webp',
    'bilder/bild-07.webp',
    'bilder/bild-08.webp',
    'bilder/bild-09.webp',
    'bilder/bild-10.webp',
    'bilder/bild-11.webp',
    'bilder/bild-12.webp',
    'bilder/bild-13.webp',
    'bilder/bild-14.webp',
    'bilder/bild-15.webp',
    'bilder/bild-16.webp',
    'bilder/bild-17.webp',
    'bilder/bild-18.webp'
  ],

  bands: [
    { name: 'Gul',  hex: '#FFD000' },
    { name: 'Grön', hex: '#14A38B' },
    { name: 'Röd',  hex: '#E5322B' },
    { name: 'Blå',  hex: '#2050D8' },
    { name: 'Svart', hex: '#1B1B1B' },
    { name: 'Svart + gul',  hex: '#1B1B1B', plus: '#FFD000' },
    { name: 'Svart + grön', hex: '#1B1B1B', plus: '#14A38B' },
    { name: 'Svart + röd',  hex: '#1B1B1B', plus: '#E5322B' }
  ],

  focus: {
    hel:  { name: 'Helkropp',     color: '#FFD000' },
    over: { name: 'Överkropp',    color: '#2050D8' },
    ben:  { name: 'Ben och rumpa', color: '#E5322B' },
    bal:  { name: 'Mage och bål', color: '#14A38B' }
  },

  exercises: {
    /* ---------- UPPVÄRMNING (kroppsvikt) ---------- */
    marsch: {
      name: 'Marsch på stället', kind: 'kropp', equip: 'Ingen utrustning',
      setup: 'Stå höftbrett med lite plats runt dig.',
      steps: ['Lyft knäna växelvis i lugnt tempo.', 'Pumpa med armarna.', 'Öka tempot lite efter halva tiden.'],
      miss: 'Att gå för hårt direkt. Börja lugnt.',
      easier: 'Lyft knäna lägre.', harder: 'Jogga på stället med höga knän.',
      yt: 'marching in place warm up'
    },
    armcirklar: {
      name: 'Armcirklar', kind: 'kropp', equip: 'Ingen utrustning',
      setup: 'Stå höftbrett med armarna rakt ut åt sidorna.',
      steps: ['Gör små cirklar framåt.', 'Gör cirklarna gradvis större.', 'Byt riktning halvvägs.'],
      miss: 'Att dra upp axlarna mot öronen. Håll dem låga.',
      easier: 'Sänk armarna mellan varven.', harder: 'Håll armarna ute hela tiden och gör cirklarna långsamt.',
      yt: 'arm circles warm up'
    },
    hoftcirklar: {
      name: 'Höftcirklar', kind: 'kropp', equip: 'Ingen utrustning',
      setup: 'Stå höftbrett med händerna på höfterna.',
      steps: ['Rita stora cirklar med höften.', 'Håll överkroppen still.', 'Byt riktning halvvägs.'],
      miss: 'Att röra hela överkroppen i stället för höften.',
      easier: 'Gör mindre cirklar.', harder: 'Gör cirklarna större och långsammare.',
      yt: 'hip circles warm up standing'
    },
    luftknaboj: {
      name: 'Knäböj utan band', kind: 'kropp', equip: 'Ingen utrustning',
      setup: 'Stå axelbrett med tårna lite utåt.',
      steps: ['Skjut höften bakåt och böj knäna.', 'Gå ner så långt det känns bra.', 'Tryck upp genom hela foten.'],
      miss: 'Att knäna faller inåt. Tryck dem utåt.',
      easier: 'Gör en grundare böj.', harder: 'Stanna två sekunder i botten.',
      yt: 'bodyweight squat beginner form'
    },
    kattko: {
      name: 'Katt och ko', kind: 'kropp', floor: true, equip: 'Ingen utrustning',
      setup: 'Stå på alla fyra, händer under axlar och knän under höfter.',
      steps: ['Runda ryggen uppåt som en katt.', 'Sänk magen och lyft blicken.', 'Följ andningen, lugnt.'],
      miss: 'Att stressa. Rörelsen ska vara mjuk.',
      easier: 'Gör mindre rörelser.', harder: 'Håll varje läge tre sekunder.',
      yt: 'cat cow stretch'
    },
    balrotation: {
      name: 'Bålrotation stående', kind: 'kropp', equip: 'Ingen utrustning',
      setup: 'Stå höftbrett med armarna i kors över bröstet.',
      steps: ['Vrid överkroppen åt ena sidan.', 'Låt höften följa med lite.', 'Vrid åt andra hållet i jämn takt.'],
      miss: 'Att rycka. Vrid mjukt.',
      easier: 'Vrid kortare.', harder: 'Sträck ut armarna och vrid längre.',
      yt: 'standing torso twist warm up'
    },
    utfallsrotation: {
      name: 'Utfall med vridning', kind: 'kropp', equip: 'Ingen utrustning',
      setup: 'Stå höftbrett, händerna framför bröstet.',
      steps: ['Kliv fram i ett utfall.', 'Vrid överkroppen mot främre benet.', 'Kliv tillbaka och byt ben.'],
      miss: 'Att främre knät går långt förbi tårna.',
      easier: 'Gör ett kort steg och vrid lite.', harder: 'Gå djupare och håll vridningen en sekund.',
      yt: 'lunge with twist warm up'
    },

    /* ---------- NEDVARVNING (stretch) ---------- */
    barnets: {
      name: 'Barnets position', kind: 'kropp', floor: true, equip: 'Ingen utrustning',
      setup: 'Sitt på knä med stortårna ihop.',
      steps: ['Fäll fram överkroppen.', 'Sträck armarna framåt längs golvet.', 'Andas lugnt ner i magen.'],
      miss: 'Att hålla andan. Andas långsamt.',
      easier: 'Ha knäna isär och armarna längs sidorna.', harder: 'Gå med händerna åt ena sidan för en sidostretch.',
      yt: 'child pose stretch'
    },
    hoftbojare: {
      name: 'Höftböjarstretch', kind: 'kropp', floor: true, equip: 'Ingen utrustning', sides: true,
      setup: 'Stå på ena knät med andra foten framför dig.',
      steps: ['Spänn rumpan på knäbenet.', 'Skjut höften framåt tills det drar framtill.', 'Andas lugnt. Byt sida halvvägs.'],
      miss: 'Att svanka. Tippa bäckenet bakåt.',
      easier: 'Lägg något mjukt under knät.', harder: 'Sträck samma arm som knät upp i luften.',
      yt: 'kneeling hip flexor stretch'
    },
    baksida: {
      name: 'Baksida lår-stretch', kind: 'kropp', floor: true, equip: 'Ingen utrustning', sides: true,
      setup: 'Sitt på golvet med ena benet rakt fram och det andra böjt.',
      steps: ['Sitt med rak rygg.', 'Fäll fram från höften mot det raka benet.', 'Håll still. Byt sida halvvägs.'],
      miss: 'Att runda ryggen för att nå längre.',
      easier: 'Böj knät på det raka benet lite.', harder: 'Dra tårna mot dig.',
      yt: 'seated hamstring stretch'
    },
    brostretch: {
      name: 'Bröststretch i dörrkarmen', kind: 'kropp', equip: 'En dörrkarm', sides: true,
      setup: 'Ställ dig i en öppning och lägg underarmen mot karmen.',
      steps: ['Armbågen i axelhöjd.', 'Vrid kroppen sakta bort från armen.', 'Känn stretch i bröstet. Byt sida halvvägs.'],
      miss: 'Att vrida så långt att det gör ont i axeln.',
      easier: 'Ha armbågen lägre.', harder: 'Kliv ett litet steg framåt.',
      yt: 'doorway chest stretch'
    },
    figur4: {
      name: 'Sätesstretch (fyran)', kind: 'kropp', floor: true, equip: 'Ingen utrustning', sides: true,
      setup: 'Ligg på rygg med böjda ben.',
      steps: ['Lägg ena foten på andra knät.', 'Dra försiktigt benen mot bröstet.', 'Slappna av. Byt sida halvvägs.'],
      miss: 'Att lyfta huvudet. Låt det vila.',
      easier: 'Ha foten kvar i golvet.', harder: 'Dra benen närmare bröstet.',
      yt: 'figure 4 stretch lying'
    },
    axelstretch: {
      name: 'Axelstretch', kind: 'kropp', equip: 'Ingen utrustning', sides: true,
      setup: 'Stå eller sitt med rak rygg.',
      steps: ['Lägg ena armen över bröstet.', 'Dra den lätt mot dig med andra handen.', 'Håll axlarna låga. Byt sida halvvägs.'],
      miss: 'Att dra i armbågsleden. Håll ovanför armbågen.',
      easier: 'Dra lättare.', harder: 'Vrid huvudet bort från armen.',
      yt: 'cross body shoulder stretch'
    },
    tricepsstretch: {
      name: 'Tricepsstretch', kind: 'kropp', equip: 'Ingen utrustning', sides: true,
      setup: 'Stå eller sitt med rak rygg.',
      steps: ['Lyft ena armen och böj den bakom huvudet.', 'Tryck lätt på armbågen med andra handen.', 'Andas lugnt. Byt sida halvvägs.'],
      miss: 'Att böja huvudet framåt. Håll det rakt.',
      easier: 'Ha handen på axeln i stället.', harder: 'Luta lite åt sidan.',
      yt: 'overhead triceps stretch'
    },
    kobra: {
      name: 'Kobran', kind: 'kropp', floor: true, equip: 'Ingen utrustning',
      setup: 'Ligg på mage med händerna under axlarna.',
      steps: ['Tryck upp överkroppen sakta.', 'Låt höften ligga kvar i golvet.', 'Andas ut och sjunk ner lite.'],
      miss: 'Att trycka upp så högt att det gör ont i ländryggen.',
      easier: 'Vila på underarmarna.', harder: 'Sträck armarna mer.',
      yt: 'cobra stretch beginner'
    },

    /* ---------- GUMMIREP & DÖRRANKARE (delas) ---------- */
    brostpress: {
      name: 'Bröstpress', kind: 'rep', band: 2, anchor: 'mitten', alt: 'armhavning',
      equip: 'Dörrankare, 2 handtag',
      setup: 'Dörrankare i brösthöjd. Ryggen mot dörren, ett steg fram.',
      steps: ['Handtagen vid bröstet, armbågarna lite nedåt.', 'Pressa rakt fram tills armarna är nästan raka.', 'Ta tillbaka långsamt på 2 sekunder.'],
      miss: 'Att armbågarna åker upp i axelhöjd. Håll dem lite lägre.',
      easier: 'Stå närmare dörren eller ta ett lättare band.', harder: 'Kliv längre fram eller fäst ett band till.',
      yt: 'resistance band chest press door anchor'
    },
    flyes: {
      name: 'Flyes', kind: 'rep', band: 0, anchor: 'mitten', alt: 'armhavning',
      equip: 'Dörrankare, 2 handtag',
      setup: 'Dörrankare i brösthöjd. Ryggen mot dörren, armarna ut åt sidorna.',
      steps: ['Lätt böj i armbågarna.', 'För ihop händerna framför bröstet i en båge.', 'Öppna långsamt tillbaka.'],
      miss: 'Att böja armarna mer och mer så att det blir en press.',
      easier: 'Kortare rörelse eller stå närmare dörren.', harder: 'Kliv längre fram eller ta ett tyngre band.',
      yt: 'resistance band chest fly door anchor'
    },
    rodd: {
      name: 'Rodd', kind: 'rep', band: 2, anchor: 'mitten', alt: 'pullapart',
      equip: 'Dörrankare, 2 handtag',
      setup: 'Dörrankare i brösthöjd. Ansiktet mot dörren, två steg bakåt.',
      steps: ['Stå stadigt med lätt böjda knän.', 'Dra handtagen mot magen, armbågarna nära kroppen.', 'Kläm ihop skulderbladen och släpp långsamt.'],
      miss: 'Att luta sig bakåt och dra med kroppen.',
      easier: 'Stå närmare dörren.', harder: 'Kliv bakåt eller ta ett tyngre band.',
      yt: 'resistance band standing row door anchor'
    },
    latsdrag: {
      name: 'Latsdrag', kind: 'rep', floor: true, band: 1, anchor: 'hög', alt: 'superman',
      equip: 'Dörrankare, 2 handtag',
      setup: 'Dörrankare högst upp. Stå på knä en bit från dörren, ansiktet mot den.',
      steps: ['Sträck armarna snett uppåt.', 'Dra armbågarna ner mot sidorna.', 'Släpp upp långsamt.'],
      miss: 'Att dra med nacken. Håll axlarna nere.',
      easier: 'Flytta närmare dörren.', harder: 'Flytta längre bort eller ta ett tyngre band.',
      yt: 'resistance band lat pulldown door anchor kneeling'
    },
    facepull: {
      name: 'Face pull', kind: 'rep', band: 0, anchor: 'hög', alt: 'pullapart',
      equip: 'Dörrankare, 2 handtag',
      setup: 'Dörrankare högst upp. Ansiktet mot dörren, två steg bakåt.',
      steps: ['Armarna raka snett uppåt.', 'Dra handtagen mot ansiktet, armbågarna högt och utåt.', 'Håll en sekund och släpp långsamt.'],
      miss: 'Att använda för tungt band och luta sig bakåt.',
      easier: 'Stå närmare dörren.', harder: 'Håll i två sekunder i ändläget.',
      yt: 'resistance band face pull door anchor'
    },
    omvflyes: {
      name: 'Omvända flyes', kind: 'rep', band: 0, anchor: 'mitten', alt: 'wallslide',
      equip: 'Dörrankare, 2 handtag',
      setup: 'Dörrankare i brösthöjd. Ansiktet mot dörren, armarna raka framåt.',
      steps: ['Lätt böj i armbågarna.', 'För armarna ut åt sidorna i en båge.', 'Kläm skulderbladen och för tillbaka långsamt.'],
      miss: 'Att dra upp axlarna mot öronen.',
      easier: 'Stå närmare dörren.', harder: 'Kliv bakåt eller ta ett tyngre band.',
      yt: 'resistance band reverse fly door anchor'
    },
    axelpress: {
      name: 'Axelpress', kind: 'rep', band: 1, anchor: null, alt: 'wallslide',
      equip: '1 gummirep, 2 handtag',
      setup: 'Stå med båda fötterna mitt på bandet. Handtagen vid axlarna.',
      steps: ['Spänn magen.', 'Pressa rakt upp utan att låsa armbågarna.', 'Sänk långsamt till axelhöjd.'],
      miss: 'Att svanka. Spänn magen och rumpan.',
      easier: 'Stå med en fot på bandet.', harder: 'Stå bredare eller ta ett tyngre band.',
      yt: 'resistance band shoulder press standing'
    },
    sidolyft: {
      name: 'Sidolyft', kind: 'rep', band: 0, anchor: null, alt: 'armcirklar',
      equip: '1 gummirep, 2 handtag',
      setup: 'Stå på mitten av bandet. Handtagen längs sidorna.',
      steps: ['Lätt böj i armbågarna.', 'Lyft armarna ut åt sidorna till axelhöjd.', 'Sänk långsamt.'],
      miss: 'Att gunga med kroppen för att få upp armarna.',
      easier: 'Lyft en arm i taget.', harder: 'Stå bredare så bandet blir kortare.',
      yt: 'resistance band lateral raise'
    },
    bicepscurl: {
      name: 'Bicepscurl', kind: 'rep', band: 1, anchor: null, alt: 'pullapart',
      equip: '1 gummirep, 2 handtag',
      setup: 'Stå på mitten av bandet. Handflatorna framåt.',
      steps: ['Armbågarna tätt intill kroppen.', 'Böj armarna och lyft handtagen mot axlarna.', 'Sänk långsamt hela vägen.'],
      miss: 'Att armbågarna glider fram.',
      easier: 'Stå med en fot på bandet.', harder: 'Stå bredare eller ta ett tyngre band.',
      yt: 'resistance band bicep curl'
    },
    tricepspress: {
      name: 'Tricepspress', kind: 'rep', band: 1, anchor: 'hög', alt: 'smalarmhavning',
      equip: 'Dörrankare, 2 handtag',
      setup: 'Dörrankare högst upp. Ansiktet mot dörren, ett litet steg bakåt.',
      steps: ['Armbågarna fast mot sidorna.', 'Pressa ner handtagen tills armarna är raka.', 'Låt händerna komma upp långsamt.'],
      miss: 'Att armbågarna åker fram och bak.',
      easier: 'Stå närmare dörren.', harder: 'Kliv bakåt eller ta ett tyngre band.',
      yt: 'resistance band triceps pushdown door anchor'
    },
    knabojband: {
      name: 'Knäböj med band', kind: 'rep', band: 2, anchor: null, alt: 'miniknaboj',
      equip: '1 gummirep, 2 handtag',
      setup: 'Stå axelbrett på bandet. Handtagen vid axlarna.',
      steps: ['Skjut höften bakåt och böj knäna.', 'Gå ner så långt det känns bra.', 'Tryck upp genom hälarna.'],
      miss: 'Att knäna faller inåt.',
      easier: 'Lättare band eller grundare böj.', harder: 'Tyngre band, eller två band i samma handtag.',
      yt: 'resistance band squat'
    },
    utfall: {
      name: 'Utfall med band', kind: 'rep', band: 1, anchor: null, alt: 'bakutfall', sides: true,
      equip: '1 gummirep, 2 handtag',
      setup: 'Främre foten mitt på bandet, bakre foten ett långt steg bakåt.',
      steps: ['Handtagen vid axlarna.', 'Sänk bakre knät rakt ner mot golvet.', 'Tryck upp genom främre hälen. Byt ben halvvägs.'],
      miss: 'Att främre knät faller inåt.',
      easier: 'Gör rörelsen kortare eller ta lättare band.', harder: 'Tyngre band eller stanna en sekund i botten.',
      yt: 'resistance band split squat'
    },
    rdl: {
      name: 'Rumänska marklyft', kind: 'rep', band: 3, anchor: null, alt: 'goodmorning',
      equip: '1 gummirep, 2 handtag',
      setup: 'Stå höftbrett på bandet. Handtagen framför låren.',
      steps: ['Lätt böj i knäna och rak rygg.', 'Fäll höften bakåt tills det drar i baksida lår.', 'Res dig genom att skjuta fram höften.'],
      miss: 'Att runda ryggen. Tänk "rumpan bakåt".',
      easier: 'Kortare rörelse.', harder: 'Tyngre band eller håll en sekund i botten.',
      yt: 'resistance band romanian deadlift'
    },
    kickback: {
      name: 'Kickback med ankelrem', kind: 'rep', band: 0, anchor: 'låg', alt: 'donkey', sides: true,
      equip: 'Dörrankare, 1 ankelrem',
      setup: 'Dörrankare längst ner. Remmen runt ena vristen. Ansiktet mot dörren.',
      steps: ['Håll i dörrkarmen för balans.', 'Sparka benet rakt bakåt med rumpan.', 'För tillbaka långsamt. Byt ben halvvägs.'],
      miss: 'Att svanka. Kroppen ska vara stilla.',
      easier: 'Mindre rörelse eller stå närmare.', harder: 'Kliv bakåt eller ta ett tyngre band.',
      yt: 'ankle strap glute kickback resistance band door anchor'
    },
    abduktion: {
      name: 'Sidolyft med ankelrem', kind: 'rep', band: 0, anchor: 'låg', alt: 'musslan', sides: true,
      equip: 'Dörrankare, 1 ankelrem',
      setup: 'Dörrankare längst ner. Remmen runt yttre vristen. Sidan mot dörren.',
      steps: ['Håll i dörrkarmen.', 'Lyft benet ut åt sidan med raka tår.', 'Sänk långsamt. Byt ben halvvägs.'],
      miss: 'Att luta överkroppen åt sidan.',
      easier: 'Lyft lägre.', harder: 'Kliv längre ut från dörren.',
      yt: 'ankle strap hip abduction resistance band'
    },
    pallof: {
      name: 'Pallof press', kind: 'rep', band: 1, anchor: 'mitten', alt: 'sidoplanka', sides: true,
      equip: 'Dörrankare, 1 handtag',
      setup: 'Dörrankare i brösthöjd. Stå med sidan mot dörren, handtaget vid bröstet.',
      steps: ['Spänn magen.', 'Pressa handtaget rakt fram utan att vrida dig.', 'Ta tillbaka långsamt. Byt sida halvvägs.'],
      miss: 'Att låta bandet vrida kroppen.',
      easier: 'Stå närmare dörren.', harder: 'Kliv längre ut eller stå med fötterna ihop.',
      yt: 'pallof press resistance band door anchor'
    },
    woodchop: {
      name: 'Woodchop', kind: 'rep', band: 1, anchor: 'hög', alt: 'rysktwist', sides: true,
      equip: 'Dörrankare, 1 handtag',
      setup: 'Dörrankare högst upp. Sidan mot dörren, handtaget med båda händerna.',
      steps: ['Armarna raka snett uppåt mot dörren.', 'Dra handtaget diagonalt ner mot andra höften.', 'Vrid med bålen och för tillbaka långsamt. Byt sida halvvägs.'],
      miss: 'Att bara dra med armarna.',
      easier: 'Stå närmare dörren.', harder: 'Kliv längre ut eller ta ett tyngre band.',
      yt: 'resistance band woodchop high to low'
    },
    omvwoodchop: {
      name: 'Omvänd woodchop', kind: 'rep', band: 1, anchor: 'låg', alt: 'birddog', sides: true,
      equip: 'Dörrankare, 1 handtag',
      setup: 'Dörrankare längst ner. Sidan mot dörren, handtaget med båda händerna.',
      steps: ['Böj knäna lite, händerna vid främre knät.', 'Dra handtaget diagonalt upp över andra axeln.', 'Sänk långsamt. Byt sida halvvägs.'],
      miss: 'Att runda ryggen i nedre läget.',
      easier: 'Stå närmare dörren.', harder: 'Kliv längre ut eller ta ett tyngre band.',
      yt: 'resistance band low to high woodchop'
    },
    bandcrunch: {
      name: 'Knästående crunch', kind: 'rep', floor: true, band: 1, anchor: 'hög', alt: 'deadbug',
      equip: 'Dörrankare, 2 handtag',
      setup: 'Dörrankare högst upp. Stå på knä med ansiktet mot dörren, handtagen vid ansiktet.',
      steps: ['Spänn magen.', 'Rulla ner överkroppen mot golvet.', 'Rulla upp långsamt.'],
      miss: 'Att dra med armarna. Rörelsen ska komma från magen.',
      easier: 'Flytta närmare dörren.', harder: 'Flytta bakåt eller ta ett tyngre band.',
      yt: 'kneeling cable crunch resistance band'
    },

    /* ---------- MINIBAND ---------- */
    hoftlyft: {
      name: 'Höftlyft med miniband', kind: 'mini', floor: true, mini: 'heavy',
      equip: 'Miniband heavy',
      setup: 'Ligg på rygg med minibandet strax ovanför knäna, fötterna i golvet.',
      steps: ['Tryck knäna lätt utåt mot bandet.', 'Lyft höften genom att trycka ner hälarna.', 'Kläm rumpan i toppen och sänk långsamt.'],
      miss: 'Att svanka i toppen i stället för att använda rumpan.',
      easier: 'Byt till light-bandet.', harder: 'Håll tre sekunder i toppen.',
      yt: 'mini band glute bridge'
    },
    sidosteg: {
      name: 'Sidosteg med miniband', kind: 'mini', mini: 'light',
      equip: 'Miniband light',
      setup: 'Minibandet runt benen, strax ovanför knäna. Lätt böj i knäna.',
      steps: ['Stå i en kvartsknäböj.', 'Ta korta steg åt sidan.', 'Gå tillbaka åt andra hållet.'],
      miss: 'Att resa sig upp. Stanna låg hela tiden.',
      easier: 'Stå högre.', harder: 'Byt till heavy eller sätt bandet vid vristerna.',
      yt: 'mini band lateral walk'
    },
    monster: {
      name: 'Monsterpromenad', kind: 'mini', mini: 'light',
      equip: 'Miniband light',
      setup: 'Minibandet ovanför knäna. Lätt knäböj.',
      steps: ['Kliv snett framåt med ena foten.', 'Följ med andra foten snett framåt.', 'Gå några steg fram och sedan bakåt.'],
      miss: 'Att fötterna kommer för nära varandra.',
      easier: 'Mindre steg.', harder: 'Byt till heavy.',
      yt: 'mini band monster walk'
    },
    musslan: {
      name: 'Musslan', kind: 'mini', floor: true, mini: 'light', sides: true,
      equip: 'Miniband light',
      setup: 'Ligg på sidan med böjda ben, bandet ovanför knäna.',
      steps: ['Håll fötterna ihop.', 'Öppna övre knät uppåt.', 'Sänk långsamt. Byt sida halvvägs.'],
      miss: 'Att rulla bakåt med höften.',
      easier: 'Utan band.', harder: 'Byt till heavy.',
      yt: 'clamshell mini band'
    },
    miniknaboj: {
      name: 'Knäböj med miniband', kind: 'mini', mini: 'light',
      equip: 'Miniband light',
      setup: 'Bandet ovanför knäna. Stå axelbrett.',
      steps: ['Tryck knäna utåt mot bandet.', 'Sitt ner bakåt.', 'Tryck upp och kläm rumpan.'],
      miss: 'Att bandet drar ihop knäna.',
      easier: 'Grundare böj.', harder: 'Byt till heavy eller pausa i botten.',
      yt: 'mini band squat'
    },
    donkey: {
      name: 'Fyrfota kickback', kind: 'mini', floor: true, mini: 'light', sides: true,
      equip: 'Miniband light',
      setup: 'Stå på alla fyra med bandet runt låren ovanför knäna.',
      steps: ['Håll knät böjt.', 'Lyft ena foten mot taket med rumpan.', 'Sänk långsamt. Byt ben halvvägs.'],
      miss: 'Att svanka när benet går upp.',
      easier: 'Utan band.', harder: 'Byt till heavy.',
      yt: 'mini band donkey kick'
    },
    pullapart: {
      name: 'Pull-apart med miniband', kind: 'mini', mini: 'light',
      equip: 'Miniband light',
      setup: 'Håll minibandet med båda händerna, armarna raka framåt.',
      steps: ['Axlarna låga.', 'Dra isär händerna tills bandet når bröstet.', 'För tillbaka långsamt.'],
      miss: 'Att böja armbågarna mycket.',
      easier: 'Håll händerna längre isär från start.', harder: 'Byt till heavy.',
      yt: 'mini band pull apart'
    },
    wallslide: {
      name: 'Wall slides med miniband', kind: 'mini', mini: 'light',
      equip: 'Miniband light, en vägg',
      setup: 'Bandet runt handlederna. Underarmarna mot väggen.',
      steps: ['Tryck isär händerna lite.', 'Glid uppåt längs väggen.', 'Glid ner långsamt.'],
      miss: 'Att dra upp axlarna mot öronen.',
      easier: 'Utan band.', harder: 'Lyft händerna från väggen i toppen.',
      yt: 'mini band wall slide'
    },

    /* ---------- KROPPSVIKT ---------- */
    planka: {
      name: 'Planka', kind: 'kropp', floor: true, equip: 'Ingen utrustning',
      setup: 'Underarmarna i golvet, armbågarna under axlarna.',
      steps: ['Sträck ut benen bakåt.', 'Spänn magen och rumpan.', 'Andas lugnt.'],
      miss: 'Att höften sjunker eller åker upp högt.',
      easier: 'Knän i golvet.', harder: 'Lyft ett ben i taget.',
      yt: 'plank beginner form'
    },
    sidoplanka: {
      name: 'Sidoplanka', kind: 'kropp', floor: true, equip: 'Ingen utrustning', sides: true,
      setup: 'Ligg på sidan med armbågen under axeln.',
      steps: ['Lyft höften från golvet.', 'Håll kroppen rak.', 'Andas lugnt. Byt sida halvvägs.'],
      miss: 'Att höften sjunker.',
      easier: 'Böj knäna och ha dem i golvet.', harder: 'Lyft övre benet.',
      yt: 'side plank beginner'
    },
    deadbug: {
      name: 'Dead bug', kind: 'kropp', floor: true, equip: 'Ingen utrustning',
      setup: 'Ligg på rygg med armarna mot taket och benen i 90 grader.',
      steps: ['Pressa ländryggen mot golvet.', 'Sänk motsatt arm och ben långsamt.', 'Tillbaka och byt sida.'],
      miss: 'Att ländryggen släpper från golvet.',
      easier: 'Rör bara benen.', harder: 'Gör rörelsen långsammare.',
      yt: 'dead bug exercise beginner'
    },
    birddog: {
      name: 'Bird dog', kind: 'kropp', floor: true, equip: 'Ingen utrustning',
      setup: 'Stå på alla fyra.',
      steps: ['Sträck ut motsatt arm och ben.', 'Håll höften stilla.', 'Tillbaka och byt sida.'],
      miss: 'Att vrida höften när benet lyfts.',
      easier: 'Lyft bara benet.', harder: 'Håll tre sekunder ute.',
      yt: 'bird dog exercise'
    },
    armhavning: {
      name: 'Armhävning på knä', kind: 'kropp', floor: true, equip: 'Ingen utrustning',
      setup: 'Händerna lite bredare än axlarna, knäna i golvet.',
      steps: ['Spänn magen så kroppen är rak.', 'Sänk bröstet mot golvet.', 'Tryck upp.'],
      miss: 'Att höften hänger.',
      easier: 'Mot en vägg.', harder: 'På tårna.',
      yt: 'knee push up beginner'
    },
    smalarmhavning: {
      name: 'Smal armhävning', kind: 'kropp', floor: true, equip: 'Ingen utrustning',
      setup: 'Händerna under axlarna, knäna i golvet.',
      steps: ['Armbågarna längs kroppen.', 'Sänk dig långsamt.', 'Tryck upp.'],
      miss: 'Att armbågarna går ut åt sidorna.',
      easier: 'Mot en vägg.', harder: 'På tårna.',
      yt: 'close grip knee push up'
    },
    bakutfall: {
      name: 'Bakåtutfall', kind: 'kropp', equip: 'Ingen utrustning',
      setup: 'Stå höftbrett.',
      steps: ['Kliv bakåt med ena foten.', 'Sänk bakre knät mot golvet.', 'Kliv tillbaka och byt ben.'],
      miss: 'Att främre knät faller inåt.',
      easier: 'Håll i en vägg.', harder: 'Gå djupare och långsammare.',
      yt: 'reverse lunge beginner'
    },
    goodmorning: {
      name: 'Good morning', kind: 'kropp', equip: 'Ingen utrustning',
      setup: 'Stå höftbrett med händerna bakom huvudet.',
      steps: ['Lätt böj i knäna.', 'Fäll fram överkroppen med rak rygg.', 'Res dig genom att skjuta fram höften.'],
      miss: 'Att runda ryggen.',
      easier: 'Händerna på låren.', harder: 'Stå på ett ben.',
      yt: 'bodyweight good morning'
    },
    superman: {
      name: 'Superman', kind: 'kropp', floor: true, equip: 'Ingen utrustning',
      setup: 'Ligg på mage med armarna framåt.',
      steps: ['Lyft armar och ben lite från golvet.', 'Håll blicken mot golvet.', 'Sänk långsamt.'],
      miss: 'Att lyfta huvudet bakåt.',
      easier: 'Lyft bara armarna.', harder: 'Håll uppe tre sekunder.',
      yt: 'superman exercise'
    },
    rysktwist: {
      name: 'Rysk twist', kind: 'kropp', floor: true, equip: 'Ingen utrustning',
      setup: 'Sitt med böjda ben och luta dig lite bakåt.',
      steps: ['Spänn magen.', 'Vrid överkroppen åt ena sidan.', 'Vrid åt andra sidan.'],
      miss: 'Att runda ryggen.',
      easier: 'Fötterna i golvet.', harder: 'Lyft fötterna.',
      yt: 'russian twist beginner'
    }
  },

  workouts: [
    /* ---------- 10 MIN ---------- */
    { id: 'hel10', name: 'Snabb helkropp', focus: 'hel', min: 10,
      intro: 'Hela kroppen på tio minuter. Perfekt när orken är låg.',
      warmSec: 30, warm: ['marsch', 'armcirklar', 'luftknaboj'],
      parts: [{ rounds: 2, work: 40, rest: 20, roundRest: 0, ex: ['knabojband', 'rodd', 'brostpress', 'deadbug'] }],
      coolSec: 30, cool: ['barnets'] },
    { id: 'over10', name: 'Snabb överkropp', focus: 'over', min: 10,
      intro: 'Två press och två drag. Rygg, bröst och axlar.',
      warmSec: 30, warm: ['armcirklar', 'kattko', 'balrotation'],
      parts: [{ rounds: 2, work: 40, rest: 20, roundRest: 0, ex: ['rodd', 'brostpress', 'facepull', 'axelpress'] }],
      coolSec: 30, cool: ['brostretch'] },
    { id: 'ben10', name: 'Snabb rumpa', focus: 'ben', min: 10,
      intro: 'Miniband och ankelrem. Rumpan kommer att känna det.',
      warmSec: 30, warm: ['marsch', 'hoftcirklar', 'luftknaboj'],
      parts: [{ rounds: 2, work: 40, rest: 20, roundRest: 0, ex: ['miniknaboj', 'hoftlyft', 'sidosteg', 'kickback'] }],
      coolSec: 30, cool: ['figur4'] },
    { id: 'bal10', name: 'Snabb bål', focus: 'bal', min: 10,
      intro: 'Stark mage och rygg på tio minuter.',
      warmSec: 30, warm: ['marsch', 'kattko', 'balrotation'],
      parts: [{ rounds: 2, work: 40, rest: 20, roundRest: 0, ex: ['deadbug', 'pallof', 'birddog', 'planka'] }],
      coolSec: 30, cool: ['barnets'] },

    /* ---------- 20 MIN ---------- */
    { id: 'hel20', name: 'Helkropp grund', focus: 'hel', min: 20,
      intro: 'Fem övningar, tre varv. Ett riktigt bra grundpass.',
      warmSec: 30, warm: ['marsch', 'armcirklar', 'hoftcirklar', 'luftknaboj'],
      parts: [{ rounds: 3, work: 40, rest: 20, roundRest: 30, ex: ['hoftlyft', 'latsdrag', 'axelpress', 'utfall', 'pallof'] }],
      coolSec: 30, cool: ['barnets', 'hoftbojare', 'brostretch', 'figur4'] },
    { id: 'over20', name: 'Överkropp grund', focus: 'over', min: 20,
      intro: 'Rygg, bröst och axlar i balans, plus lite mage.',
      warmSec: 30, warm: ['marsch', 'armcirklar', 'kattko', 'balrotation'],
      parts: [{ rounds: 3, work: 40, rest: 20, roundRest: 30, ex: ['latsdrag', 'flyes', 'omvflyes', 'axelpress', 'deadbug'] }],
      coolSec: 30, cool: ['brostretch', 'axelstretch', 'tricepsstretch', 'barnets'] },
    { id: 'ben20', name: 'Ben och rumpa grund', focus: 'ben', min: 20,
      intro: 'Knäböj, marklyft och mycket rumpa.',
      warmSec: 30, warm: ['marsch', 'hoftcirklar', 'luftknaboj', 'utfallsrotation'],
      parts: [{ rounds: 3, work: 40, rest: 20, roundRest: 30, ex: ['knabojband', 'rdl', 'musslan', 'utfall', 'donkey'] }],
      coolSec: 30, cool: ['hoftbojare', 'baksida', 'figur4', 'barnets'] },
    { id: 'bal20', name: 'Bål grund', focus: 'bal', min: 20,
      intro: 'Vridningar, crunch och stabilitet.',
      warmSec: 30, warm: ['marsch', 'kattko', 'balrotation', 'hoftcirklar'],
      parts: [{ rounds: 3, work: 40, rest: 20, roundRest: 30, ex: ['woodchop', 'deadbug', 'bandcrunch', 'sidoplanka', 'birddog'] }],
      coolSec: 30, cool: ['barnets', 'kobra', 'hoftbojare', 'figur4'] },

    /* ---------- 30 MIN ---------- */
    { id: 'hel30', name: 'Helkropp i två delar', focus: 'hel', min: 30,
      intro: 'Två block med sex övningar. Allt från knäböj till face pull.',
      warmSec: 30, warm: ['marsch', 'armcirklar', 'kattko', 'hoftcirklar', 'luftknaboj'],
      parts: [
        { rounds: 2, work: 45, rest: 15, roundRest: 45, ex: ['knabojband', 'brostpress', 'rodd', 'sidosteg', 'pallof', 'planka'] },
        { rounds: 2, work: 45, rest: 15, roundRest: 45, ex: ['rdl', 'axelpress', 'latsdrag', 'kickback', 'woodchop', 'birddog'] }
      ],
      coolSec: 30, cool: ['barnets', 'hoftbojare', 'brostretch', 'figur4'] },
    { id: 'over30', name: 'Överkropp i två delar', focus: 'over', min: 30,
      intro: 'Tre press och tre drag i varje del. Armarna får sitt också.',
      warmSec: 30, warm: ['marsch', 'armcirklar', 'kattko', 'balrotation', 'wallslide'],
      parts: [
        { rounds: 2, work: 45, rest: 15, roundRest: 45, ex: ['brostpress', 'rodd', 'axelpress', 'latsdrag', 'tricepspress', 'bicepscurl'] },
        { rounds: 2, work: 45, rest: 15, roundRest: 45, ex: ['flyes', 'facepull', 'sidolyft', 'omvflyes', 'armhavning', 'pullapart'] }
      ],
      coolSec: 30, cool: ['brostretch', 'axelstretch', 'tricepsstretch', 'barnets'] },
    { id: 'ben30', name: 'Ben och rumpa i två delar', focus: 'ben', min: 30,
      intro: 'Tungt först, sedan miniband och ankelrem.',
      warmSec: 30, warm: ['marsch', 'hoftcirklar', 'luftknaboj', 'utfallsrotation', 'kattko'],
      parts: [
        { rounds: 2, work: 45, rest: 15, roundRest: 45, ex: ['knabojband', 'hoftlyft', 'abduktion', 'rdl', 'sidosteg', 'musslan'] },
        { rounds: 2, work: 45, rest: 15, roundRest: 45, ex: ['utfall', 'kickback', 'miniknaboj', 'monster', 'bakutfall', 'donkey'] }
      ],
      coolSec: 30, cool: ['hoftbojare', 'baksida', 'figur4', 'barnets'] },
    { id: 'bal30', name: 'Bål i två delar', focus: 'bal', min: 30,
      intro: 'Stabilitet först, sedan rotation och rygg.',
      warmSec: 30, warm: ['marsch', 'kattko', 'balrotation', 'hoftcirklar', 'utfallsrotation'],
      parts: [
        { rounds: 2, work: 45, rest: 15, roundRest: 45, ex: ['pallof', 'deadbug', 'woodchop', 'planka', 'birddog', 'rysktwist'] },
        { rounds: 2, work: 45, rest: 15, roundRest: 45, ex: ['bandcrunch', 'sidoplanka', 'omvwoodchop', 'superman', 'hoftlyft', 'deadbug'] }
      ],
      coolSec: 30, cool: ['barnets', 'kobra', 'hoftbojare', 'figur4'] },

    /* ---------- 45 MIN ---------- */
    { id: 'hel45', name: 'Stora helkroppspasset', focus: 'hel', min: 45,
      intro: 'Tre block som täcker hela kroppen. Ta det i er egen takt.',
      warmSec: 30, warm: ['marsch', 'armcirklar', 'kattko', 'hoftcirklar', 'luftknaboj', 'utfallsrotation'],
      parts: [
        { rounds: 2, work: 45, rest: 15, roundRest: 45, ex: ['knabojband', 'brostpress', 'rodd', 'hoftlyft', 'pallof', 'deadbug'] },
        { rounds: 2, work: 45, rest: 15, roundRest: 45, ex: ['rdl', 'axelpress', 'latsdrag', 'utfall', 'facepull', 'planka'] },
        { rounds: 2, work: 45, rest: 15, roundRest: 45, ex: ['sidosteg', 'flyes', 'omvflyes', 'monster', 'tricepspress', 'woodchop'] }
      ],
      coolSec: 45, cool: ['barnets', 'hoftbojare', 'baksida', 'brostretch', 'figur4'] },
    { id: 'ben45', name: 'Långpass ben, rumpa och bål', focus: 'ben', min: 45,
      intro: 'Underkropp och bål i tre block. Gott om miniband.',
      warmSec: 30, warm: ['marsch', 'hoftcirklar', 'kattko', 'luftknaboj', 'utfallsrotation', 'balrotation'],
      parts: [
        { rounds: 2, work: 45, rest: 15, roundRest: 45, ex: ['knabojband', 'hoftlyft', 'pallof', 'rdl', 'sidosteg', 'deadbug'] },
        { rounds: 2, work: 45, rest: 15, roundRest: 45, ex: ['utfall', 'kickback', 'woodchop', 'miniknaboj', 'musslan', 'planka'] },
        { rounds: 2, work: 45, rest: 15, roundRest: 45, ex: ['goodmorning', 'abduktion', 'bandcrunch', 'monster', 'donkey', 'sidoplanka'] }
      ],
      coolSec: 45, cool: ['hoftbojare', 'baksida', 'figur4', 'kobra', 'barnets'] }
  ]
};
