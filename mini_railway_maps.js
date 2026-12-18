let valenciaCities=[['València',485,315,180],['Burjassot',385,235,45],['Paterna',305,260,55],['Manises',225,315,35],['Quart de Poblet',320,335,30],['Mislata',405,345,40],['Torrent',275,450,60],['Aldaia',225,390,30],['Alaquàs',305,405,30],['Xirivella',375,395,30],['Paiporta',390,475,28],['Picanya',320,485,18],['Catarroja',460,535,32],['Massanassa',465,480,18],['Alfafar',525,445,25],['Sedaví',550,390,18],['Albal',395,565,20],['Silla',455,625,25],['Alboraia',565,245,30],['Tavernes Blanques',485,205,20],['Meliana',565,155,20],['Foios',495,115,15],['Massamagrell',575,65,20],['Moncada',385,125,25],['Rocafort',315,170,15],['Godella',320,215,20],['Puçol',620,-30,25],['El Puig',630,25,15],['Rafelbunyol',495,35,15],['Port de València',650,345,30],['El Saler',650,535,10],['Picassent',300,615,25],['Bétera',245,75,25],['Riba-roja de Túria',75,245,25],['L’Eliana',135,155,20],['Sagunt',625,-145,60]].map(([name,x,y,p])=>({

    name,x,y,p,q:[]
}

));

// Alineación esquemática de corredores próximos, sin alterar su orden.
const large=new Set(['Torrent','Paterna','Mislata','Burjassot','Sagunt']);

const medium=new Set(['Manises','Quart de Poblet','Aldaia','Alaquàs','Xirivella','Paiporta','Catarroja','Alfafar','Silla','Alboraia','Moncada','Puçol','Picassent','Bétera','Riba-roja de Túria','L’Eliana','Massamagrell']);

valenciaCities.forEach((c,i)=>{

    if(i){

        c.level=large.has(c.name)?3:medium.has(c.name)?2:1;c.p=20*c.level;
  
  }

}

);


const aligned={

    0:[485,315],1:[385,235],2:[285,260],3:[225,315],4:[320,315],5:[405,315],7:[225,395],8:[305,395],9:[375,395],10:[385,480],11:[320,480],12:[465,535],13:[465,480],16:[395,565],17:[465,625],18:[565,245],20:[565,155],22:[565,65],23:[385,125],24:[320,170],25:[320,215],26:[625,-30],27:[625,25],28:[495,35],29:[650,315],30:[650,535],31:[305,625]
}

;

 Object.entries(aligned).forEach(([i,[x,y]])=>Object.assign(valenciaCities[i],{

    x,y
}

));


valenciaCities[3].special="airport";

 valenciaCities[29].special="port";

 for(const c of valenciaCities)if(c.special)c.p=c.special==='port'?80:100;



const originalCities=structuredClone(valenciaCities.filter(c=>!["El Saler","Rocafort","Sedaví"].includes(c.name)));


const scenarios={

    valencia:{

        name:'València',desc:'L’Horta · Sagunt · Albufera',cities:originalCities
  
  }

    ,barcelona:{

        name:'Barcelona',desc:'Vallès · Baix Llobregat · Maresme',data:[['Barcelona',490,400,0],['L’Hospitalet',390,440,3],['Cornellà',310,440,3],['El Prat',390,520,3,'airport'],['Sant Boi',290,520,3],['Viladecans',210,520,2],['Gavà',130,520,2],['Castelldefels',60,590,3],['Sant Feliu',280,350,2],['Molins de Rei',200,350,2],['Martorell',100,250,2],['Rubí',250,180,3],['Sant Cugat',350,250,3],['Terrassa',250,60,3],['Sabadell',420,60,3],['Cerdanyola',420,180,2],['Montcada',520,250,2],['Ripollet',520,180,2],['Badalona',620,330,3],['Sant Adrià',560,400,2],['Santa Coloma',620,250,3],['Montgat',700,330,1],['El Masnou',780,250,2],['Premià de Mar',860,250,2],['Mataró',940,170,3],['Granollers',680,60,3],['Mollet',600,180,2],['Port de Barcelona',490,540,2,'port']]
  
  }

    ,madrid:{

        name:'Madrid',desc:'Corredor del Henares · Sierra · Sur',data:[['Madrid',480,350,0],['Pozuelo',350,350,3],['Majadahonda',270,280,3],['Las Rozas',270,180,3],['Torrelodones',180,90,2],['Collado Villalba',90,0,3],['Boadilla',260,420,2],['Alcorcón',350,480,3],['Móstoles',260,550,3],['Leganés',480,480,3],['Fuenlabrada',390,610,3],['Getafe',570,480,3],['Parla',480,690,3],['Pinto',570,610,2],['Valdemoro',570,690,2],['Aranjuez',570,810,3],['Alcobendas',480,170,3],['San Sebastián de los Reyes',480,80,3],['Tres Cantos',390,80,2],['Colmenar Viejo',390,-10,2],['Barajas',620,250,3,'airport'],['Coslada',650,350,3],['San Fernando',740,350,2],['Torrejón de Ardoz',830,350,3],['Alcalá de Henares',920,260,3],['Rivas-Vaciamadrid',740,480,3],['Arganda',830,570,2],['Humanes',300,690,1]]
  
  }

}

;


scenarios.madrid.data.push(['Guadalajara',1250,20,3],['Azuqueca de Henares',1080,100,2],['Meco',1000,180,1],['Alovera',1160,100,1],['Camarma de Esteruelas',920,100,1],['Cobeña',740,90,1],['Daganzo',830,180,1],['Ciempozuelos',650,750,2],['Valdemorillo',100,280,1]);


scenarios.zaragoza={

    name:'Zaragoza',desc:'Ebro · Jalón · Gállego',data:[['Zaragoza',500,400,0],['Utebo',350,300,2],['Casetas',270,300,2],['Sobradiel',190,220,1],['Torres de Berrellén',110,220,1],['Alagón',30,140,2],['Pinseque',190,380,1],['Garrapinillos',350,460,1],['Aeropuerto',270,540,2,'airport'],['La Muela',110,620,2],['María de Huerva',420,650,2],['Cadrete',420,570,1],['Cuarte de Huerva',420,490,2],['Santa Isabel',620,320,2],['Villamayor',700,240,1],['San Juan de Mozarrifar',540,240,1],['Villanueva de Gállego',540,160,2],['Zuera',540,40,2],['Pastriz',700,400,1],['La Puebla de Alfindén',780,320,2],['Alfajarín',860,400,1],['Nuez de Ebro',940,400,1],['El Burgo de Ebro',780,560,1],['Fuentes de Ebro',940,640,2]]
}

;


scenarios.bilbao={

    name:'Bilbao',desc:'Nervión · Abra · Txorierri',data:[['Bilbao',500,400,0],['Barakaldo',340,320,3],['Sestao',260,240,2],['Portugalete',180,240,3],['Santurtzi',100,160,3],['Puerto de Bilbao',20,160,2,'port'],['Getxo',180,80,3],['Leioa',300,160,3],['Erandio',380,240,2],['Loiu',460,160,1,'airport'],['Sondika',460,240,1],['Derio',620,160,2],['Zamudio',700,160,1],['Lezama',780,160,1],['Galdakao',740,400,3],['Basauri',660,480,3],['Etxebarri',580,400,2],['Arrigorriaga',660,560,2],['Ugao-Miraballes',660,640,1],['Llodio',580,800,2],['Alonsotegi',340,560,1],['Güeñes',180,640,1],['Zalla',100,720,2],['Muskiz',20,320,2],['Ortuella',100,320,2],['Trapagaran',180,400,2],['Berango',260,0,2],['Sopela',340,-80,2],['Plentzia',420,-160,1]]
}

;


scenarios.frankfurt={

    "name": "Frankfurt", "desc": "Rhein-Main · Taunus · Main", "data": [["Frankfurt", 500, 400, 0], ["Offenbach", 590, 400, 3], ["Hanau", 750, 400, 3], ["Maintal", 670, 320, 2], ["Bad Vilbel", 580, 240, 2], ["Friedberg", 580, 80, 2], ["Bad Nauheim", 580, 0, 2], ["Bad Homburg", 420, 160, 3], ["Oberursel", 340, 240, 2], ["Kronberg", 260, 240, 1], ["Königstein", 180, 160, 1], ["Eschborn", 340, 320, 2], ["Hofheim", 180, 400, 2], ["Hattersheim", 260, 480, 2], ["Flughafen Frankfurt", 420, 560, 2, "airport"], ["Kelsterbach", 340, 480, 1], ["Rüsselsheim", 180, 560, 2], ["Mainz", 20, 560, 3], ["Wiesbaden", 20, 320, 3], ["Hochheim", 100, 480, 1], ["Darmstadt", 420, 800, 3], ["Langen", 500, 640, 2], ["Dreieich", 580, 560, 2], ["Neu-Isenburg", 500, 480, 2], ["Dietzenbach", 660, 640, 2], ["Rodgau", 740, 560, 2], ["Seligenstadt", 820, 560, 1]]
}

;


scenarios.milano={

    "name": "Milano", "desc": "Lombardia · Brianza · Navigli", "data": [["Milano", 500, 400, 0], ["Sesto San Giovanni", 580, 320, 3], ["Monza", 660, 240, 3], ["Lissone", 660, 160, 2], ["Desio", 580, 160, 2], ["Seregno", 580, 80, 2], ["Como", 500, -80, 3], ["Cantù", 580, 0, 2], ["Cinisello Balsamo", 500, 240, 3], ["Bresso", 420, 320, 2], ["Bollate", 340, 240, 2], ["Rho", 260, 320, 3], ["Arese", 260, 240, 2], ["Lainate", 180, 240, 2], ["Saronno", 180, 80, 2], ["Legnano", 100, 160, 3], ["Busto Arsizio", 20, 80, 3], ["Gallarate", 20, 0, 3], ["Malpensa", -60, 80, 2, "airport"], ["Magenta", 100, 400, 2], ["Abbiategrasso", 180, 560, 2], ["Corsico", 340, 480, 2], ["Rozzano", 420, 560, 2], ["Pavia", 420, 800, 3], ["Locate di Triulzi", 500, 640, 1], ["San Donato", 580, 480, 2], ["Linate", 660, 400, 2, "airport"], ["Segrate", 660, 320, 2], ["Pioltello", 740, 320, 2], ["Melzo", 820, 320, 1], ["Gorgonzola", 820, 240, 2], ["Lodi", 740, 640, 2], ["Melegnano", 660, 560, 1]]
}

;


scenarios.rhein={

    "name": "Rin-Ruhr", "desc": "Bonn · Köln · Essen · Dortmund", "data": [["Köln", 500, 400, 0], ["Bonn", 580, 720, 3], ["Brühl", 420, 560, 2], ["Wesseling", 500, 560, 2], ["Bornheim", 420, 640, 2], ["Troisdorf", 660, 640, 2], ["Siegburg", 740, 640, 2], ["Niederkassel", 580, 560, 1], ["Leverkusen", 580, 320, 3], ["Langenfeld", 580, 240, 2], ["Monheim", 500, 240, 2], ["Düsseldorf", 500, 80, 3], ["Neuss", 340, 80, 3], ["Hilden", 660, 160, 2], ["Erkrath", 660, 80, 2], ["Ratingen", 580, 0, 2], ["Duisburg", 420, -160, 3], ["Mülheim", 580, -160, 3], ["Essen", 740, -160, 3], ["Bochum", 900, -160, 3], ["Dortmund", 1060, -160, 3], ["Wattenscheid", 820, -160, 2], ["Gelsenkirchen", 820, -240, 3], ["Herne", 980, -240, 3], ["Witten", 980, -80, 2], ["Hattingen", 820, -80, 2], ["Velbert", 740, 0, 2], ["Wuppertal", 900, 160, 3], ["Solingen", 740, 240, 3], ["Haan", 740, 80, 1], ["Flughafen Düsseldorf", 500, -40, 2, "airport"]]
}

;


scenarios.milano.data.push(["Novara",-140,400,3],["Bergamo",1060,0,3]);


scenarios.valencia.cities.find(c=>c.name==="Port de València").x=679;


scenarios.barcelona.data.find(c=>c[4]==="port")[2]=748;


Object.assign(scenarios.bilbao.data.find(c=>c[4]==="port"),{

    1:-60,2:12
}

);


Object.assign(scenarios,{

    "london": {

        "name": "London", "desc": "Thames · Greater London", "data": [["London", 500, 400, 0], ["Wembley", 340, 240, 2], ["Harrow", 260, 160, 2], ["Watford", 180, 80, 3], ["St Albans", 260, 0, 2], ["Enfield", 580, 160, 3], ["Barnet", 420, 80, 2], ["Edgware", 340, 80, 2], ["Ilford", 740, 320, 3], ["Romford", 900, 240, 3], ["Brentwood", 980, 160, 2], ["Stratford", 660, 320, 3], ["Barking", 820, 400, 2], ["Dagenham", 900, 400, 2], ["Grays", 1060, 480, 2], ["Dartford", 900, 560, 2], ["Bexley", 820, 560, 2], ["Bromley", 660, 640, 3], ["Croydon", 500, 640, 3], ["Sutton", 420, 720, 2], ["Epsom", 340, 800, 2], ["Kingston", 260, 560, 2], ["Richmond", 260, 480, 2], ["Hounslow", 180, 400, 3], ["Heathrow", 20, 400, 3, "airport"], ["Slough", -60, 320, 3], ["Windsor", -60, 480, 2], ["Staines", 100, 560, 2], ["Woking", 20, 720, 2], ["Gatwick", 500, 880, 2, "airport"], ["Lewisham", 660, 480, 3]]
  
  }

    , "castellon": {

        "name": "Castelló", "desc": "La Plana · Penyagolosa · Mediterrani", "data": [["Castelló de la Plana", 500, 400, 0], ["Grau de Castelló", 660, 400, 2], ["Port de Castelló", 710, 440, 2, "port"], ["Benicàssim", 580, 240, 2], ["Orpesa", 660, 80, 2], ["Torreblanca", 660, -80, 1], ["Alcossebre", 740, -160, 1], ["Alcalà de Xivert", 580, -160, 1], ["Aeroport de Castelló", 420, -80, 2, "airport"], ["Cabanes", 420, 80, 1], ["Vilafamés", 340, 160, 1], ["Borriol", 340, 320, 1], ["Sant Joan de Moró", 260, 240, 1], ["L’Alcora", 180, 320, 2], ["Onda", 180, 480, 2], ["Vila-real", 420, 560, 3], ["Almassora", 500, 480, 2], ["Burriana", 580, 640, 3], ["Nules", 420, 720, 2], ["Moncofa", 580, 800, 1], ["La Vall d’Uixó", 260, 800, 3], ["Betxí", 260, 560, 1], ["Les Alqueries", 420, 640, 1], ["Artana", 180, 640, 1], ["Vilavella", 340, 720, 1], ["Xilxes", 500, 880, 1]]
  
  }

}

);


Object.assign(scenarios,{

    "marseille": {

        "name": "Marsella", "desc": "Provence · Étang de Berre", "data": [["Marsella", 500, 500, 0], ["Aubagne", 740, 500, 3], ["La Penne-sur-Huveaune", 660, 500, 2], ["Cassis", 740, 660, 2], ["La Ciotat", 900, 660, 3], ["Allauch", 660, 340, 2], ["Plan-de-Cuques", 580, 340, 2], ["Septèmes-les-Vallons", 420, 260, 2], ["Les Pennes-Mirabeau", 340, 180, 2], ["Vitrolles", 180, 100, 3], ["Aeropuerto", 100, 180, 2, "airport"], ["Marignane", 100, 260, 3], ["Gignac-la-Nerthe", 180, 340, 2], ["Saint-Victoret", 180, 260, 1], ["Aix-en-Provence", 500, -60, 3], ["Gardanne", 580, 100, 2], ["Bouc-Bel-Air", 420, 100, 2], ["Simiane-Collongue", 500, 180, 1], ["Fuveau", 740, 100, 1], ["Rousset", 820, 20, 2], ["Puerto de Marsella", 365, 460, 2, "port"], ["Éguilles", 340, -140, 1], ["Meyreuil", 580, 20, 1], ["Roquevaire", 820, 340, 1]]
  
  }

    , "tokyo": {

        "name":"Kantō","desc":"Kantō · Tokio · bahía de Tokio detallada · península de Bōsō · cordilleras · ríos y costa del Pacífico","data":[
["Tokio",500,400,0],["Shinjuku",420,400,3],["Shibuya",420,480,3],["Ikebukuro",420,320,3],["Ueno",580,400,3],["Asakusa",660,400,2],["Akabane",500,240,2],
["Nerima",340,320,3],["Musashino",260,400,2],["Mitaka",180,480,2],["Chōfu",260,560,2],["Fuchū",180,640,3],["Tachikawa",20,560,3],["Hachiōji",-140,720,3],["Machida",100,800,3],["Kokubunji",100,480,2],["Kichijōji",260,320,2],["Kōtō",740,480,3],["Edogawa",820,400,3],["Katsushika",740,320,2],["Ota",500,640,3],["Shinagawa",500,560,3],["Setagaya",340,560,3],["Suginami",340,480,2],
["Kawasaki",420,800,3],["Yokohama",340,960,3],["Tsurumi",420,720,2],["Kamata",500,720,2],["Haneda",580,800,2,"airport"],["Fujisawa",260,1120,3],["Kamakura",420,1120,2],["Chigasaki",180,1200,2],["Hiratsuka",20,1200,2],["Odawara",-140,1280,2],["Yokosuka",580,1120,2],
["Saitama",340,80,3],["Urawa",420,160,2],["Omiya",340,0,3],["Kawaguchi",500,160,3],["Toda",420,240,2],["Warabi",500,240,2],["Koshigaya",660,160,2],["Kasukabe",740,80,2],["Kuki",820,-80,2],["Kumagaya",180,-160,3],["Gyōda",260,-80,1],["Kawagoe",180,160,3],["Tokorozawa",100,240,2],["Chichibu",-220,-80,2],
["Ichikawa",900,400,3],["Funabashi",980,480,3],["Urayasu",820,560,2],["Chiba",1140,560,3],["Matsudo",820,240,3],["Kashiwa",980,160,3],["Abiko",1060,80,2],["Narita",1380,-80,2,"airport"],["Sakura",1300,240,2],["Kisarazu",1220,800,2],["Kimitsu",1300,960,1],["Tateyama",1380,1200,1],["Mobara",1460,640,1],["Chōshi",1700,320,2],
["Mito",1220,-320,3],["Tsukuba",1060,-160,3],["Tsuchiura",1220,-80,2],["Hitachi",1460,-480,2],["Kashima",1540,240,2],["Utsunomiya",820,-480,3],["Oyama",660,-400,2],["Ashikaga",340,-400,2],["Maebashi",100,-480,3],["Takasaki",-60,-400,3],["Isesaki",180,-320,2],["Kiryu",340,-560,2],["Numata",-140,-640,1],["Kōfu",-460,560,2],["Gotemba",-380,1040,1],["Puerto de Tokio",660,640,2,"port"],["Puerto de Yokohama",260,1040,2,"port"]
]
  
  }

}

);


scenarios.rio={

    name:'Río de Janeiro',desc:'Bahía de Guanabara · Serra do Mar',data:[['Rio de Janeiro',500,500,0],['Copacabana',580,660,3],['Ipanema',420,700,3],['Botafogo',500,600,3],['Tijuca',340,500,3],['Méier',260,420,3],['Madureira',100,340,3],['Bangu',-140,340,3],['Campo Grande',-380,420,3],['Santa Cruz',-620,500,3],['Barra da Tijuca',100,660,3],['Recreio',-220,660,2],['Jacarepaguá',20,500,3],['Deodoro',-60,260,2],['Nilópolis',-140,180,2],['São João de Meriti',20,100,3],['Belford Roxo',-60,-60,3],['Nova Iguaçu',-300,20,3],['Mesquita',-220,100,2],['Queimados',-460,-60,2],['Duque de Caxias',260,100,3],['Magé',660,-140,2],['Guapimirim',900,-220,2],['Itaboraí',1140,20,2],['São Gonçalo',980,260,3],['Niterói',900,500,3],['Maricá',1220,580,2],['Galeão',420,220,3,'airport'],['Santos Dumont',590,510,2,'airport'],['Puerto de Río',550,400,2,'port']]
}

;


scenarios.spain={

    name:"Península Ibérica",desc:"España · Portugal · Gibraltar · Ceuta",data:[["Madrid", 570, 420, 0], ["Barcelona", 1055, 230, 3], ["València", 858, 495, 3], ["Sevilla", 360, 770, 3], ["Málaga", 535, 830, 3], ["Zaragoza", 800, 260, 3], ["Bilbao", 610, 105, 3], ["Valladolid", 490, 270, 2], ["A Coruña", 84, 48, 2], ["Vigo", 77, 213, 2], ["Santiago", 125, 155, 2], ["Ourense", 220, 235, 1], ["Oviedo", 370, 100, 2], ["Santander", 510, 98, 2], ["Gijón", 370, 88, 2], ["León", 390, 195, 2], ["Burgos", 570, 200, 2], ["Pamplona", 735, 125, 2], ["Logroño", 675, 200, 2], ["Salamanca", 350, 340, 2], ["Ávila", 460, 380, 1], ["Segovia", 520, 340, 1], ["Guadalajara", 640, 365, 1], ["Toledo", 520, 490, 2], ["Ciudad Real", 530, 600, 2], ["Albacete", 710, 560, 2], ["Cuenca", 700, 460, 1], ["Cáceres", 270, 510, 2], ["Badajoz", 205, 620, 2], ["Mérida", 290, 610, 1], ["Córdoba", 450, 700, 2], ["Jaén", 590, 700, 1], ["Granada", 630, 780, 2], ["Almería", 750, 775, 2], ["Murcia", 790, 675, 3], ["Alicante", 881, 625, 3], ["Castelló", 885, 440, 2], ["Tarragona", 980, 320, 2], ["Lleida", 900, 235, 2], ["Girona", 1060, 175, 2], ["Huesca", 830, 180, 1], ["Teruel", 790, 390, 1], ["Huelva", 290, 803, 2], ["Cádiz", 343, 850, 2], ["Algeciras", 432, 897, 2], ["San Sebastián", 680, 98, 2], ["Vitoria-Gasteiz", 635, 155, 2], ["Palencia", 490, 215, 1], ["Zamora", 350, 275, 1], ["Lugo", 230, 125, 1], ["Pontevedra", 90, 180, 1], ["Soria", 680, 285, 1], ["Ferrol", 135, 65, 1], ["Ponferrada", 285, 195, 1], ["Aranda de Duero", 590, 270, 1], ["Miranda de Ebro", 610, 175, 1], ["Tudela", 760, 210, 1], ["Calatayud", 760, 310, 1], ["Monzón", 875, 190, 1], ["Manresa", 980, 215, 2], ["Vic", 1010, 185, 1], ["Tortosa", 930, 375, 1], ["Vinaròs", 913, 395, 1], ["Requena", 790, 500, 1], ["Xàtiva", 825, 560, 1], ["Gandia", 882, 555, 2], ["Alcoi", 825, 610, 1], ["Elche", 850, 650, 2], ["Cartagena", 815, 690, 2], ["Lorca", 745, 705, 2], ["Hellín", 735, 620, 1], ["Villarrobledo", 650, 555, 1], ["Alcázar de San Juan", 610, 555, 1], ["Tomelloso", 640, 590, 1], ["Valdepeñas", 590, 635, 1], ["Puertollano", 500, 640, 1], ["Talavera de la Reina", 430, 490, 2], ["Plasencia", 305, 445, 1], ["Navalmoral de la Mata", 365, 480, 1], ["Don Benito", 350, 610, 1], ["Zafra", 280, 690, 1], ["Écija", 405, 745, 1], ["Lucena", 490, 755, 1], ["Antequera", 530, 775, 1], ["Ronda", 460, 805, 1], ["Marbella", 490, 855, 2], ["Jerez de la Frontera", 360, 815, 2], ["Motril", 650, 808, 1], ["Guadix", 675, 750, 1], ["Baza", 710, 710, 1], ["Úbeda", 625, 675, 1], ["Andújar", 545, 695, 1], ["Lisboa", 65, 565, 3], ["Porto", 75, 355, 3], ["Braga", 120, 300, 2], ["Guimarães", 150, 340, 1], ["Viana do Castelo", 80, 270, 1], ["Vila Real", 195, 325, 1], ["Bragança", 245, 300, 1], ["Aveiro", 65, 410, 2], ["Viseu", 165, 405, 2], ["Guarda", 222, 402, 1], ["Coimbra", 110, 465, 2], ["Figueira da Foz", 65, 480, 1], ["Leiria", 100, 515, 1], ["Castelo Branco", 190, 470, 1], ["Santarém", 145, 550, 1], ["Setúbal", 90, 610, 2], ["Évora", 170, 620, 2], ["Beja", 160, 680, 1], ["Sines", 95, 690, 1], ["Faro", 210, 787, 2], ["Portimão", 150, 787, 1], ["Gibraltar", 455, 912, 1], ["Ceuta", 480, 965, 1], ["Andorra la Vella", 925, 153, 1], ["Sagunt", 880, 470, 1]]
}

;



scenarios.france={

    name:'Francia',desc:'Red nacional · Alpes · Pirineos · Mediterráneo',data:[
['París',520,390,0],['Lille',590,90,3],['Dunkerque',520,20,2],['Calais',430,35,2],['Amiens',430,170,2],['Reims',650,230,2],['Rouen',330,250,2],['Le Havre',230,250,2],['Caen',180,330,2],['Rennes',80,410,3],['Brest',-70,430,2],['Quimper',-45,520,2],['Nantes',100,560,3],['Angers',220,500,2],['Tours',300,570,2],['Orléans',390,460,2],['Dijon',700,440,3],['Besançon',820,500,2],['Strasbourg',900,300,3],['Metz',790,260,2],['Nancy',770,350,2],['Troyes',580,490,2],['Auxerre',490,520,1],['Bourges',420,640,2],['Poitiers',270,700,2],['La Rochelle',130,720,2],['Limoges',360,790,2],['Clermont-Ferrand',540,760,2],['Lyon',720,680,3],['Saint-Étienne',680,760,2],['Grenoble',850,760,3],['Annecy',900,650,2],['Chambéry',820,700,2],['Bordeaux',180,900,3],['Périgueux',300,850,1],['Pau',300,1080,2],['Bayonne',150,1050,2],['Toulouse',500,1030,3],['Montpellier',700,1030,3],['Nîmes',770,950,2],['Avignon',830,900,2],['Marseille',930,1030,3],['Toulon',1010,1100,2],['Nice',1120,960,3],['Perpignan',650,1160,2],['Narbonne',610,1090,2],['Carcassonne',550,1110,1],['Tarbes',390,1110,1],['Grenoble-Alpes aeropuerto',880,800,2,'airport'],['Aeropuerto Charles de Gaulle',560,330,2,'airport']
]
}

;


scenarios.shanghai={

    hubs:["Suzhou","Wuxi","Changzhou","Nantong","Hangzhou","Ningbo","Nanjing","Jiaxing","Shaoxing","Yangzhou","Yancheng","Taizhou","Jinhua"],name:'Shanghái',desc:'Delta del Yangtsé · China oriental',data:[
['Shanghái',500,400,0],['Suzhou',320,400,3],['Kunshan',410,400,2],['Wuxi',230,310,3],['Changzhou',140,220,2],['Nantong',590,220,3],['Jiaxing',410,580,2],['Hangzhou',230,760,3],['Shaoxing',410,760,2],['Ningbo',620,760,3],['Huzhou',230,580,2],['Jinhua',80,850,2],['Taizhou',700,1000,2],['Yangzhou',410,130,2],['Zhenjiang',320,130,2],['Nanjing',140,40,3],['Yancheng',760,100,2],['Zhoushan',810,760,2],['Aeropuerto Pudong',650,400,3,'airport'],['Aeropuerto Hongqiao',390,420,2,'airport'],['Puerto de Shanghái',590,490,3,'port']
]
}

;



scenarios.kansai={

    name:'Kansai',desc:'Osaka · Kyoto · Kobe · Nara',data:[["Osaka", 0, 0, 0], ["Kyoto", 300, -360, 3], ["Kobe", -300, -60, 3], ["Nara", 330, 70, 3], ["Sakai", 0, 150, 3], ["Amagasaki", -110, -60, 2], ["Nishinomiya", -190, -60, 2], ["Ashiya", -245, -60, 1], ["Itami", -110, -150, 2], ["Takarazuka", -180, -220, 2], ["Kawanishi", -110, -250, 2], ["Ikeda", -35, -210, 1], ["Toyonaka", -35, -120, 2], ["Suita", 65, -125, 2], ["Ibaraki", 125, -185, 2], ["Takatsuki", 185, -245, 2], ["Hirakata", 230, -155, 2], ["Neyagawa", 175, -65, 2], ["Moriguchi", 95, -40, 1], ["Kadoma", 150, 15, 1], ["Higashiosaka", 145, 90, 3], ["Yao", 145, 170, 2], ["Kashiwara", 195, 220, 1], ["Ikoma", 250, 70, 2], ["Yamatokoriyama", 330, 150, 1], ["Tenri", 390, 230, 1], ["Kashihara", 330, 320, 2], ["Uji", 330, -260, 2], ["Joyo", 330, -185, 1], ["Kyotanabe", 270, -105, 1], ["Nagaokakyo", 245, -305, 1], ["Otsu", 430, -370, 3], ["Kusatsu", 510, -420, 2], ["Kameoka", 130, -420, 1], ["Akashi", -490, -60, 3], ["Kakogawa", -620, -190, 2], ["Himeji", -770, -190, 3], ["Kishiwada", -110, 290, 2], ["Izumi", 0, 300, 2], ["Izumisano", -150, 390, 2], ["Wakayama", -200, 570, 3], ["Hashimoto", 130, 490, 1], ["Aeropuerto Kansai", -245, 390, 3, "airport"], ["Aeropuerto Itami", -65, -165, 3, "airport"], ["Puerto de Kobe", -300, 5, 3, "port"], ["Puerto de Osaka", -65, 65, 3, "port"]]
}

;


scenarios.seoul={

    name:"Seúl",desc:"Seúl · Incheon · Suwon · área metropolitana",data:[["Seúl", 0, 0, 0], ["Incheon", -340, 100, 3], ["Suwon", 130, 370, 3], ["Goyang", -150, -160, 3], ["Seongnam", 170, 180, 3], ["Bucheon", -235, 65, 2], ["Anyang", -30, 230, 2], ["Uijeongbu", 110, -240, 2], ["Namyangju", 330, -130, 2], ["Guri", 210, -40, 2], ["Hanam", 260, 90, 2], ["Gwacheon", 40, 150, 1], ["Gwangmyeong", -120, 145, 2], ["Siheung", -230, 240, 2], ["Ansan", -130, 340, 2], ["Gunpo", 0, 310, 2], ["Uiwang", 75, 290, 1], ["Yongin", 290, 390, 3], ["Hwaseong", -40, 490, 2], ["Osan", 150, 520, 2], ["Pyeongtaek", 140, 690, 3], ["Gimpo", -300, -120, 2], ["Paju", -220, -340, 2], ["Yangju", 80, -350, 2], ["Dongducheon", 110, -460, 1], ["Pocheon", 270, -420, 1], ["Yangpyeong", 520, 20, 1], ["Gwangju", 350, 230, 2], ["Icheon", 510, 390, 2], ["Yeoju", 650, 380, 1], ["Anseong", 340, 650, 2], ["Aeropuerto Gimpo", -205, -45, 3, "airport"], ["Aeropuerto Incheon", -540, 155, 3, "airport"], ["Puerto de Incheon", -385, 165, 3, "port"], ["Songdo", -340, 245, 2], ["Cheonan", 200, 860, 3], ["Asan", 65, 840, 2], ["Gapyeong", 560, -290, 1]]
}

;


scenarios.randstad={

    "name": "Randstad", "desc": "Ámsterdam · Rotterdam · La Haya · Utrecht", "data": [["Ámsterdam", 0, 0, 0], ["Rotterdam", -220, 380, 3], ["La Haya", -305, 245, 3], ["Utrecht", 115, 240, 3], ["Haarlem", -135, -10, 3], ["Leiden", -215, 180, 3], ["Delft", -280, 305, 2], ["Zoetermeer", -215, 265, 2], ["Gouda", -100, 305, 2], ["Dordrecht", -120, 475, 3], ["Schiedam", -260, 390, 2], ["Vlaardingen", -290, 390, 2], ["Spijkenisse", -300, 440, 2], ["Capelle", -165, 375, 2], ["Barendrecht", -185, 440, 1], ["Alphen aan den Rijn", -125, 205, 2], ["Woerden", -10, 240, 2], ["Nieuwegein", 100, 290, 2], ["Houten", 140, 290, 2], ["Zeist", 170, 240, 2], ["Amersfoort", 255, 180, 3], ["Hilversum", 145, 120, 2], ["Bussum", 135, 75, 1], ["Almere", 165, 0, 3], ["Lelystad", 300, -120, 2], ["Weesp", 75, 50, 1], ["Purmerend", 25, -120, 2], ["Zaandam", -35, -60, 2], ["Heemskerk", -120, -120, 1], ["Beverwijk", -125, -95, 1], ["IJmuiden", -160, -75, 2], ["Alkmaar", -80, -220, 3], ["Hoofddorp", -110, 60, 2], ["Schiphol", -65, 50, 3, "airport"], ["Puerto de Rotterdam", -385, 355, 3, "port"], ["Hoek van Holland", -400, 330, 1], ["Katwijk", -260, 145, 1], ["Noordwijk", -240, 110, 1], ["Bodegraven", -80, 245, 1], ["Vianen", 105, 325, 1]], "hubs": ["Rotterdam", "La Haya", "Utrecht", "Almere"]
}

;


scenarios.manchester={

    "name": "Manchester–Liverpool", "desc": "Merseyside · Greater Manchester", "data": [["Manchester", 0, 0, 0], ["Liverpool", -460, 75, 3], ["Salford", -30, -10, 3], ["Bolton", -120, -105, 3], ["Wigan", -245, -75, 3], ["Warrington", -225, 95, 3], ["St Helens", -310, 30, 3], ["Stockport", 50, 75, 3], ["Oldham", 80, -65, 3], ["Rochdale", 50, -135, 3], ["Bury", -35, -115, 2], ["Prestwich", -25, -55, 1], ["Middleton", 25, -75, 2], ["Ashton-under-Lyne", 95, -10, 2], ["Hyde", 100, 30, 1], ["Altrincham", -70, 95, 2], ["Sale", -50, 50, 2], ["Wilmslow", 5, 155, 2], ["Macclesfield", 70, 230, 2], ["Knutsford", -80, 190, 1], ["Northwich", -170, 230, 2], ["Runcorn", -305, 145, 2], ["Widnes", -305, 125, 2], ["Prescot", -350, 50, 1], ["Huyton", -375, 75, 2], ["Kirkby", -405, 0, 2], ["Bootle", -475, 20, 2], ["Crosby", -495, -10, 2], ["Formby", -520, -85, 1], ["Southport", -480, -180, 3], ["Ormskirk", -405, -95, 2], ["Skelmersdale", -335, -75, 2], ["Chorley", -245, -180, 2], ["Leigh", -175, -20, 2], ["Atherton", -155, -40, 1], ["Birkenhead", -495, 95, 3], ["Wallasey", -520, 50, 2], ["Ellesmere Port", -410, 210, 2], ["Chester", -405, 305, 3], ["Aeropuerto Manchester", -20, 135, 3, "airport"], ["Aeropuerto Liverpool", -380, 145, 2, "airport"], ["Puerto de Liverpool", -485, 10, 3, "port"]], "hubs": ["Liverpool", "Bolton", "Warrington"]
}

;


scenarios.pearl={

    "name": "Delta del río Perla", "desc": "Guangzhou · Shenzhen · Hong Kong · Macao", "data": [["Guangzhou", 0, 0, 0], ["Shenzhen", 300, 240, 3], ["Hong Kong", 345, 340, 3], ["Foshan", -55, 45, 3], ["Dongguan", 185, 45, 3], ["Zhuhai", 115, 355, 3], ["Zhongshan", 50, 250, 3], ["Jiangmen", -70, 225, 3], ["Macao", 110, 380, 3], ["Zhaoqing", -300, 35, 3], ["Huizhou", 435, 10, 3], ["Qingyuan", -75, -225, 3], ["Sanshui", -135, -15, 2], ["Gaoming", -145, 95, 2], ["Nanhai", -45, 35, 3], ["Shunde", 10, 130, 3], ["Panyu", 40, 80, 3], ["Nansha", 100, 135, 3], ["Huangpu", 70, 10, 3], ["Zengcheng", 215, -65, 3], ["Conghua", 125, -170, 2], ["Huadu", -15, -110, 3], ["Baiyun", 5, -40, 3], ["Humen", 155, 125, 3], ["Chang’an", 205, 135, 3], ["Houjie", 155, 80, 2], ["Dalang", 255, 75, 2], ["Changping", 280, 60, 2], ["Tangxia", 315, 130, 2], ["Longgang", 375, 170, 3], ["Pingshan", 410, 180, 2], ["Bao’an", 235, 230, 3], ["Longhua", 290, 190, 3], ["Shekou", 250, 260, 2], ["Yuen Long", 290, 285, 2], ["Tuen Mun", 270, 305, 2], ["Sha Tin", 350, 310, 3], ["Tai Po", 345, 280, 2], ["Fanling", 330, 260, 2], ["Tseung Kwan O", 375, 335, 2], ["Taishan", -175, 360, 2], ["Kaiping", -210, 310, 2], ["Xinhui", -85, 275, 2], ["Doumen", 15, 375, 2], ["Aeropuerto Baiyun", 15, -105, 3, "airport"], ["Aeropuerto Shenzhen", 205, 200, 3, "airport"], ["Aeropuerto Hong Kong", 250, 335, 3, "airport"], ["Puerto de Yantian", 380, 220, 3, "port"]], "hubs": ["Shenzhen", "Hong Kong", "Foshan", "Dongguan", "Zhuhai", "Zhongshan", "Jiangmen", "Huizhou"]
}

;


scenarios.jakarta={

    "name": "Yakarta", "desc": "Jabodetabek · Java occidental", "data": [["Yakarta", 0, 0, 0], ["Bekasi", 175, 65, 3], ["Depok", -10, 230, 3], ["Tangerang", -210, 0, 3], ["Bogor", -30, 440, 3], ["Tangerang Selatan", -115, 115, 3], ["Cikarang", 335, 135, 3], ["Karawang", 490, 125, 3], ["Tambun", 250, 85, 2], ["Cibitung", 280, 95, 2], ["Babelan", 220, -50, 2], ["Cilincing", 125, -75, 2], ["Tanjung Priok", 50, -75, 3, "port"], ["Kelapa Gading", 75, -20, 3], ["Cakung", 125, 0, 2], ["Pulogadung", 65, 10, 2], ["Jatinegara", 40, 40, 3], ["Cawang", 40, 75, 2], ["Kramat Jati", 40, 105, 2], ["Cipayung", 75, 160, 2], ["Cibubur", 50, 190, 3], ["Cileungsi", 135, 220, 2], ["Gunung Putri", 115, 275, 2], ["Citeureup", 50, 315, 2], ["Cibinong", 0, 315, 3], ["Bojonggede", -30, 325, 2], ["Citayam", -30, 285, 2], ["Sawangan", -75, 230, 2], ["Parung", -105, 250, 2], ["Pamulang", -105, 170, 3], ["Ciputat", -85, 135, 2], ["Serpong", -165, 145, 3], ["Cisauk", -200, 180, 2], ["Parung Panjang", -270, 190, 2], ["Curug", -280, 85, 2], ["Cikupa", -325, 55, 2], ["Balaraja", -385, 10, 2], ["Kronjo", -420, -135, 1], ["Teluknaga", -200, -105, 2], ["Cengkareng", -105, -30, 3], ["Kebon Jeruk", -65, 10, 2], ["Kebayoran", -40, 65, 3], ["Pasar Minggu", 10, 115, 2], ["Aeropuerto Soekarno–Hatta", -175, -65, 3, "airport"], ["Aeropuerto Halim", 65, 95, 2, "airport"]], "hubs": ["Bekasi", "Depok", "Tangerang", "Bogor", "Tangerang Selatan"]
}

;


scenarios.lagos={

    "name": "Lagos", "desc": "Lagos · Ikeja · Ikorodu · Ogun", "data": [["Lagos", 0, 0, 0], ["Ikeja", -40, -155, 3], ["Ikorodu", 125, -180, 3], ["Ota", -165, -250, 3], ["Badagry", -530, 30, 3], ["Epe", 615, -135, 3], ["Lekki", 145, 10, 3], ["Ajah", 190, -20, 3], ["Sangotedo", 250, -20, 2], ["Awoyaya", 335, -30, 2], ["Ibeju", 430, -40, 2], ["Eleko", 490, -10, 2], ["Victoria Island", 40, 20, 3], ["Ikoyi", 50, -10, 3], ["Yaba", -10, -65, 3], ["Surulere", -40, -50, 3], ["Apapa", -30, 10, 3, "port"], ["Mushin", -40, -85, 3], ["Oshodi", -50, -115, 3], ["Isolo", -85, -85, 2], ["Ejigbo", -105, -105, 2], ["Ikotun", -135, -105, 3], ["Egbeda", -125, -155, 2], ["Agege", -75, -180, 3], ["Ogba", -50, -190, 2], ["Ojodu", -20, -210, 2], ["Berger", 10, -210, 2], ["Magodo", 0, -190, 2], ["Ketu", 10, -155, 3], ["Mile 12", 30, -170, 2], ["Owode", 65, -180, 2], ["Ibeshe", 125, -125, 2], ["Igbogbo", 155, -145, 2], ["Ijede", 210, -125, 2], ["Imota", 290, -230, 2], ["Agbowa", 345, -210, 2], ["Mowe", 50, -365, 2], ["Ibafo", 30, -315, 2], ["Agbara", -305, -65, 2], ["Ijanikin", -260, -40, 2], ["Okokomaiko", -200, -40, 2], ["Ojo", -210, -20, 3], ["Festac", -105, -20, 3], ["Aeropuerto Murtala Muhammed", -75, -135, 3, "airport"]], "hubs": ["Ikeja", "Ikorodu", "Ota", "Lekki"]
}

;


scenarios.uae={

    "name": "Abu Dabi–Dubái", "desc": "Emiratos Árabes Unidos · Golfo Pérsico · Al Ain", "data": [["Abu Dabi", 0, 0, 0], ["Dubái", 420, -420, 3], ["Sharjah", 490, -490, 3], ["Ajmán", 560, -560, 3], ["Al Ain", 490, 210, 3], ["Ras al Jaima", 770, -770, 3], ["Umm al Quwain", 630, -630, 2], ["Mussafah", 35, 105, 3], ["Mohammed Bin Zayed City", 105, 105, 3], ["Khalifa City", 105, 35, 3], ["Al Raha", 105, -35, 2], ["Yas Island", 140, -70, 2], ["Saadiyat", 35, -70, 2], ["Al Reem", 35, -35, 2], ["Al Shahama", 175, -105, 2], ["Al Rahba", 210, -140, 1], ["Al Samha", 245, -175, 1], ["Ghantoot", 280, -210, 1], ["Jebel Ali", 315, -315, 3, "port"], ["Dubai South", 350, -245, 2], ["Dubai Marina", 350, -350, 3], ["Al Barsha", 385, -350, 3], ["Jumeirah", 385, -385, 2], ["Business Bay", 420, -385, 3], ["Deira", 455, -455, 3], ["Mirdif", 490, -420, 2], ["Al Qusais", 490, -455, 2], ["International City", 490, -350, 3], ["Dubai Silicon Oasis", 490, -280, 2], ["Al Awir", 560, -350, 1], ["Al Khawaneej", 560, -420, 2], ["Al Dhaid", 700, -420, 2], ["Masafi", 840, -420, 1], ["Fujairah", 945, -315, 3], ["Kalba", 945, -245, 2], ["Khor Fakkan", 945, -490, 2], ["Dibba", 945, -630, 2], ["Al Hamra", 735, -700, 2], ["Al Jazirah Al Hamra", 700, -665, 1], ["Al Faqa", 490, -70, 1], ["Al Hayer", 490, 70, 1], ["Al Yahar", 420, 210, 2], ["Al Maqam", 455, 245, 2], ["Bani Yas", 175, 140, 3], ["Al Wathba", 245, 140, 2], ["Al Khatim", 350, 140, 1], ["Aeropuerto Zayed", 140, 35, 2, "airport"], ["Aeropuerto de Dubái", 455, -385, 2, "airport"], ["Aeropuerto Al Maktoum", 385, -245, 2, "airport"], ["Aeropuerto de Sharjah", 560, -490, 2, "airport"], ["Puerto Khalifa", 210, -210, 2, "port"]], "hubs": ["Dubái", "Sharjah", "Ajmán", "Al Ain", "Ras al Jaima", "Fujairah"]
}

;


scenarios.busan={

    "name": "Busan", "desc": "Busan · Ulsan · Changwon · Gimhae", "data": [["Busan", 0, 0, 0], ["Ulsan", 300, -300, 3], ["Changwon", -350, -70, 3], ["Gimhae", -210, -70, 3], ["Yangsan", 70, -210, 3], ["Geoje", -350, 210, 3], ["Jinhae", -350, 35, 2], ["Masan", -455, -70, 3], ["Jangyu", -280, -35, 2], ["Sasang", -105, 0, 2], ["Gupo", -105, -70, 2], ["Hwamyeong", -105, -140, 2], ["Deokcheon", -70, -105, 2], ["Dongnae", 0, -70, 2], ["Geumjeong", 0, -140, 2], ["Nopo", 35, -175, 1], ["Mulgeum", 0, -210, 2], ["Beomeosa", 70, -140, 1], ["Haeundae", 105, 0, 3], ["Centum City", 70, 0, 2], ["Gwangalli", 70, 35, 2], ["Suyeong", 70, -35, 2], ["Gijang", 175, -70, 2], ["Ilgwang", 210, -105, 1], ["Jangan", 245, -140, 1], ["Seosaeng", 280, -175, 1], ["Onyang", 300, -210, 2], ["Deokha", 300, -255, 1], ["Taehwagang", 335, -300, 2], ["Eonyang", 195, -350, 2], ["Samnam", 195, -280, 1], ["Wondong", -70, -280, 1], ["Miryang", -140, -350, 2], ["Samnangjin", -140, -280, 1], ["Jinyeong", -280, -140, 2], ["Daesan", -350, -140, 1], ["Haman", -525, -140, 2], ["Gadeokdo", -245, 105, 1], ["Noksan", -210, 35, 2], ["Dadaepo", -70, 105, 2], ["Aeropuerto Gimhae", -175, -35, 3, "airport"], ["Puerto de Busan", 35, 70, 3, "port"], ["Puerto Nuevo", -280, 70, 3, "port"], ["Aeropuerto Ulsan", 335, -370, 2, "airport"]], "hubs": ["Ulsan", "Changwon", "Gimhae", "Yangsan", "Geoje", "Masan"]
}

;


scenarios.barcelona.hubs=['L’Hospitalet','Badalona','Santa Coloma','Terrassa','Sabadell','Mataró'];

scenarios.barcelona.data.push(['Sant Just Desvern',330,350,2],['Esplugues',380,350,2],['Pallejà',150,350,1],['Sant Andreu de la Barca',100,350,2],['Castellbisbal',150,250,1],['Barberà del Vallès',420,120,2],['Badia del Vallès',370,120,1],['Parets del Vallès',600,100,2],['La Llagosta',570,180,1],['Montornès del Vallès',680,180,2],['Vilassar de Mar',900,210,2],['Cabrera de Mar',940,100,1],['Argentona',860,90,1],['Cardedeu',760,-20,2],['Sant Celoni',920,-100,2],['Sitges',-80,650,2],['Vilanova i la Geltrú',-180,650,3],['Olesa de Montserrat',20,170,2],['Esparreguera',-60,170,2]);

scenarios.barcelona.data.find(c=>c[4]==='port').splice(1,2,490,580);


for(const v of Object.values(scenarios))if(v.data)v.cities=v.data.map(([name,x,y,level,special])=>({

    name,x,y,level,special,p:level===0?180:special?(special==='port'?80:100):20*level,q:[]
}

));


// Grandes núcleos ibéricos: mismo nivel visual y de demanda que Kansai y Seúl.
const madridCoords={

    'Pozuelo':[360,350],'Majadahonda':[270,260],'Las Rozas':[270,170],'Torrelodones':[180,80],'Collado Villalba':[90,-10],'Boadilla':[270,440],'Alcorcón':[360,530],'Móstoles':[270,530],'Leganés':[480,530],'Fuenlabrada':[390,620],'Getafe':[570,530],'Parla':[480,710],'Pinto':[570,620],'Valdemoro':[570,710],'Aranjuez':[570,890],'Alcobendas':[480,170],'San Sebastián de los Reyes':[480,80],'Tres Cantos':[390,80],'Colmenar Viejo':[390,-10],'Coslada':[660,350],'San Fernando':[750,350],'Torrejón de Ardoz':[840,350],'Alcalá de Henares':[930,260],'Meco':[1020,170],'Azuqueca de Henares':[1110,80],'Alovera':[1200,80],'Guadalajara':[1290,-10],'Rivas-Vaciamadrid':[750,530],'Arganda':[840,620],'Humanes':[300,710],'Ciempozuelos':[660,800],'Daganzo':[840,170],'Camarma de Esteruelas':[930,80],'Cobeña':[750,80]
}

;

for(const c of scenarios.madrid.cities){

    if(madridCoords[c.name])[c.x,c.y]=madridCoords[c.name];

    if(['Alcalá de Henares','Guadalajara','Móstoles','Fuenlabrada','Leganés','Getafe','Alcorcón','Torrejón de Ardoz','Alcobendas','Parla','Las Rozas','San Sebastián de los Reyes'].includes(c.name)){

        c.hub=true;

        c.p=120;

  
  }

}


for(const c of scenarios.marseille.cities)if(['Aix-en-Provence','Aubagne','La Ciotat','Vitrolles','Marignane'].includes(c.name)){

    c.hub=true;

    c.p=120;

}


for(const c of scenarios.spain.cities)if(['Barcelona','València','Sevilla','Málaga','Zaragoza','Bilbao','Murcia','Alicante','Valladolid','Lisboa','Porto','Córdoba','Vigo','A Coruña','Granada'].includes(c.name)){

    c.hub=true;

    c.p=120;

}


for(const c of scenarios.kansai.cities)if(['Kyoto','Kobe','Nara','Sakai','Himeji','Wakayama','Higashiosaka','Otsu'].includes(c.name)){

    c.hub=true;

    c.p=120;

}


for(const c of scenarios.seoul.cities)if(["Incheon","Suwon","Goyang","Seongnam","Yongin","Pyeongtaek","Cheonan"].includes(c.name)){

    c.hub=true;

    c.p=120;

}


for(const v of Object.values(scenarios))if(v.hubs)for(const c of v.cities)if(v.hubs.includes(c.name)){

    c.hub=true;

    c.p=120;

}


for(const c of scenarios.rhein.cities)if(['Bonn','Düsseldorf','Duisburg','Essen','Bochum','Dortmund','Gelsenkirchen','Wuppertal','Mülheim','Herne','Solingen','Leverkusen','Neuss'].includes(c.name)){

    c.hub=true;

    c.p=120;

}



const zaragozaCoords={

    'Zaragoza':[500,400],'Utebo':[340,240],'Casetas':[260,240],'Sobradiel':[180,160],'Torres de Berrellén':[100,160],'Alagón':[20,80],'Pinseque':[180,320],'Garrapinillos':[340,400],'Aeropuerto':[260,480],'La Muela':[100,640],'María de Huerva':[420,640],'Cadrete':[420,560],'Cuarte de Huerva':[420,480],'Santa Isabel':[660,320],'Villamayor':[740,240],'San Juan de Mozarrifar':[580,240],'Villanueva de Gállego':[580,160],'Zuera':[580,0],'Pastriz':[740,400],'La Puebla de Alfindén':[820,320],'Alfajarín':[900,320],'Nuez de Ebro':[980,320],'El Burgo de Ebro':[820,560],'Fuentes de Ebro':[980,640]
}

;


for(const c of scenarios.zaragoza.cities){

    if(zaragozaCoords[c.name])[c.x,c.y]=zaragozaCoords[c.name];

    if(['Utebo','Casetas','Alagón','Cuarte de Huerva','Zuera','La Puebla de Alfindén','Fuentes de Ebro'].includes(c.name)){

        c.hub=true;

        c.p=120;

  
  }

}


function baseGeography(){

    if(activeMap==='valencia')return `<path d="${rounded([[690,-1000],[690,-90],[670,-70],[670,170],[710,210],[710,280],[690,300],[690,345],[720,375],[720,750],[1600,1630],[1600,-1000]],18,true)}" fill="#c5e0e8"/><path d="${rounded([[-600,245],[140,245],[190,195],[245,195],[345,295],[510,295],[565,350],[665,350]],20)}" fill="none" stroke="#b8d5b6" stroke-width="12" stroke-linecap="round"/><path d="${rounded([[-600,350],[150,350],[200,300],[250,300],[325,375],[515,375],[560,420],[750,420]],20)}" fill="none" stroke="#c5e0e8" stroke-width="12" stroke-linecap="round"/><path d="${rounded([[545,560],[595,510],[625,510],[665,550],[665,640],[615,690],[585,690],[535,640],[535,570]],18,true)}" fill="#c5e0e8"/><g fill="#7699a4" font-size="13" letter-spacing="3"><text x="755" y="200" transform="rotate(90 755 200)">MAR MEDITERRÁNEO</text><text x="550" y="610">ALBUFERA</text></g>`;

    let river=(pts,color,w)=>`<path d="${rounded(pts,18)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`;

    if(activeMap==='barcelona')return `<path d="${rounded([[-900,1300],[-250,650],[-180,690],[-80,690],[0,650],[60,630],[150,630],[210,600],[310,600],[390,600],[450,600],[490,620],[520,590],[520,550],[560,510],[560,470],[620,410],[700,370],[780,290],[860,290],[940,210],[1040,110],[1200,-50],[1800,-50],[1800,1900],[-900,1900]],8,true)}" fill="#c5e0e8"/>`+river([[100,-500],[100,250],[200,350],[200,470],[310,580],[330,600]],'#c5e0e8',10)+river([[650,-500],[650,180],[560,270],[560,470]],'#c5e0e8',8)+`<path d="M300 290 L350 240 H410 L460 290 L420 330 H350 Z M420 465 L450 435 H480 L500 465 L470 495 H440 Z" fill="#d0ddc4" stroke="#b8c9ae"/><g fill="#71856d" font-size="13" font-weight="600" text-anchor="middle"><text x="380" y="280">Tibidabo</text><text x="460" y="462">Montjuïc</text><text x="160" y="-30">Montserrat</text><text x="340" y="-110">Sant Llorenç del Munt</text><text x="800" y="-70">Montseny</text></g><g fill="#7196a4" font-size="18" font-style="italic"><text x="730" y="550">Mar Mediterráneo</text><text x="80" y="710">Costa del Garraf</text><text x="890" y="350">Costa del Maresme</text></g>`;

    if(activeMap==='zaragoza')return river([[-600,100],[100,100],[300,300],[600,300],[800,500],[1400,500]],'#c5e0e8',18)+river([[650,-500],[650,100],[570,180],[570,300]],'#c5e0e8',10);

    if(activeMap==='bilbao')return `<path d="${rounded([[-900,-900],[900,-900],[900,-400],[500,-400],[100,0],[-100,0],[-900,800]],20,true)}" fill="#c5e0e8"/>`+river([[ -100,-20],[-40,40],[140,40],[220,120],[220,200],[300,280],[420,280],[540,400],[540,520],[620,600],[620,740],[800,920]],'#c5e0e8',14);

    if(activeMap==='frankfurt')return river([[-80,-300],[-80,480],[0,560],[0,900]],'#c5e0e8',18)+river([[1100,420],[780,420],[700,500],[540,500],[460,580],[140,580],[60,500],[-80,500]],'#c5e0e8',13);

    if(activeMap==='milano')return `<path d="${rounded([[430,-220],[470,-180],[470,-100],[430,-60],[390,-100],[390,-180]],12,true)}" fill="#c5e0e8"/>`+river([[60,-300],[60,240],[-20,320],[-20,560],[140,720],[140,1000]],'#c5e0e8',12)+river([[140,600],[300,600],[380,520],[460,520]],'#b8d5b6',10);

    if(activeMap==='rhein')return river([[620,950],[620,760],[540,680],[540,600],[460,520],[460,360],[420,320],[420,160],[460,120],[460,-40],[380,-120],[380,-500]],'#c5e0e8',18)+river([[1200,-40],[1000,-40],[920,40],[760,40],[680,-40],[520,-40],[440,-120],[380,-120]],'#c5e0e8',9);

    return river([[230,-500],[230,120],[310,200],[310,360],[440,490],[440,650],[600,810],[600,1400]],'#c5e0e8',12)+river([[200,0],[200,200],[300,300],[300,400]],'#b8d5b6',24)
}


function rawGeography(){

    let areas={

        valencia:[[[-500,-400],[100,-400],[180,-320],[180,-160],[100,-80],[-60,-80],[-220,80],[-500,80]]],barcelona:[[[-500,-500],[700,-500],[700,-300],[500,-100],[200,-100],[0,100],[-500,100]]],madrid:[[[-500,-500],[600,-500],[600,-300],[400,-100],[160,-100],[-80,140],[-500,140]]],zaragoza:[[[-500,-500],[1200,-500],[1200,-300],[800,-300],[600,-100],[200,-100],[0,-300],[-500,-300]]],bilbao:[[[-500,500],[-100,500],[100,700],[400,700],[600,900],[1000,900],[1000,1300],[-500,1300]]],frankfurt:[[[-500,-400],[400,-400],[400,-160],[240,0],[0,0],[-500,0]]],milano:[[[-500,-600],[1300,-600],[1300,-320],[900,-320],[700,-120],[500,-120],[300,-320],[-500,-320]]],rhein:[[[800,400],[1200,400],[1400,600],[1400,1000],[600,1000],[600,600]]],castellon:[[[-500,-500],[260,-500],[260,-100],[100,60],[100,220],[-60,380],[-60,900],[-500,900]]]
  
  }

    ;

    let relief=(areas[activeMap]||[]).map(p=>`<path d="${rounded(p,24,true)}" fill="#dce4d0" stroke="#cbd7c0" stroke-width="2"/>`).join('');

    let river=p=>`<path d="${rounded(p,18)}" fill="none" stroke="#c5e0e8" stroke-width="13" stroke-linecap="round"/>`;

    if(activeMap==='london')return relief+river([[-500,500],[100,500],[180,420],[340,420],[420,500],[580,500],[660,420],[820,420],[900,500],[1200,500]]);

    if(activeMap==='castellon')return relief+`<path d="${rounded([[800,-1000],[800,0],[760,40],[760,240],[720,280],[720,600],[680,640],[680,1000],[1600,1920],[1600,-1000]],20,true)}" fill="#c5e0e8"/>`+river([[-400,400],[100,400],[180,480],[340,480],[420,400],[460,400],[540,480],[760,480]]);

    return relief+baseGeography()
}


const extraGeography={

    "randstad": [[[[-986, -706], [-78, -706], [-145, -238], [-187, -93], [-265, 110], [-337, 246], [-415, 323], [-571, 485], [-986, 824]], [[78, -408], [389, -408], [389, -153], [234, -128], [130, -26], [62, -51], [62, -212]]], [[[-415, 348], [-311, 382], [-218, 408], [-125, 433], [104, 433]]]], "manchester": [[[[-1100, -651], [-600, -651], [-537, -179], [-556, -84], [-531, 0], [-500, 52], [-512, 115], [-587, 189], [-694, 294], [-1100, 504]]], [[[-500, 52], [-450, 126], [-362, 168], [-319, 147], [-225, 115], [-131, 84], [-25, 63]]]], "pearl": [[[[-173, 463], [618, 463], [618, 320], [430, 348], [336, 373], [275, 348], [245, 291], [204, 262], [185, 197], [143, 160], [117, 201], [128, 287], [143, 336], [83, 389], [-4, 402]]], [[[-287, -12], [-136, 12], [-23, 21], [53, 21], [90, 82], [143, 160]]]], "jakarta": [[[[-1075, -714], [1221, -714], [1221, -168], [491, -168], [177, -126], [52, -105], [-84, -84], [-219, -136], [-418, -178], [-1075, -168]]], [[[21, 546], [31, 336], [10, 178], [21, 21], [21, -105]]]], "lagos": [[[[-929, 158], [1054, 158], [1054, 42], [532, 42], [167, 52], [10, 63], [-303, 63], [-929, 74]], [[21, -32], [52, -105], [94, -157], [198, -105], [365, -157], [584, -105], [584, -63], [376, -63], [219, -42], [94, -21]]], [[[42, -283], [42, -210], [52, -157], [52, -105]]]]
}

;


for(const c of scenarios.tokyo.cities)if(['Saitama','Yokohama','Kawasaki','Chiba','Funabashi','Kawaguchi','Kashiwa','Matsudo','Tachikawa','Fuchū','Ichikawa','Mito','Utsunomiya','Maebashi','Takasaki','Hachiōji','Kumagaya','Tsukuba','Odawara'].includes(c.name)){

    c.hub=true;

    c.p=120;

}


function geography(){

    if(activeMap==='zaragoza'){

        const area=p=>`<path d="${rounded(p,15,true)}" fill="#dce4d0" stroke="#cbd7c0" stroke-width="2"/>`,river=(p,w)=>`<path d="${rounded(p,12)}" fill="none" stroke="#c5e0e8" stroke-width="${w}" stroke-linecap="round"/>`,label=(x,y,n,c='#789078',a=0)=>`<text x="${x}" y="${y}" transform="rotate(${a} ${x} ${y})" fill="${c}" font-size="14" letter-spacing="1">${n}</text>`;

        return area([[-500,420],[-80,420],[0,500],[0,580],[160,740],[160,1000],[-500,1000]])+area([[540,-400],[1100,-400],[1100,100],[900,100],[780,-20],[700,-20],[540,-180]])+area([[550,780],[750,580],[850,680],[1050,680],[1250,880],[1250,1100],[550,1100]])+river([[-500,0],[-40,0],[65,105],[65,145],[200,280],[360,280],[440,360],[560,360],[640,440],[800,440],[880,520],[1040,520],[1200,680]],15)+river([[640,-400],[640,100],[620,120],[620,300],[560,360]],9)+river([[360,1000],[360,760],[460,660],[460,460],[500,420],[500,360]],8)+river([[-500,600],[-120,220],[-120,160],[-40,105],[65,105]],8)+label(45,715,'Sierra de Algairén')+label(15,565,'La Muela')+label(760,45,'Montes de Zuera')+label(850,760,'La Plana de Zaragoza')+label(265,265,'Río Ebro','#7699a4')+label(655,145,'Río Gállego','#7699a4',90)+label(475,580,'Río Huerva','#7699a4',90)+label(-65,220,'Río Jalón','#7699a4',-45);

 
  
  }

    if(activeMap==='madrid'){

        let mountain=(p)=>`<path d="${rounded(p,12,true)}" fill="#dce4d0"/>`,river=(p)=>`<path d="${rounded(p,9)}" fill="none" stroke="#b6d7e1" stroke-width="8" stroke-linecap="round"/>`,label=(x,y,n,c='#789078',a=0)=>`<text x="${x}" y="${y}" transform="rotate(${a} ${x} ${y})" fill="${c}" font-size="15" letter-spacing="1.5">${n}</text>`;

        return mountain([[-600,-500],[650,-500],[650,-300],[470,-120],[300,-120],[120,60],[-60,60],[-240,240],[-600,240]])+mountain([[1030,420],[1210,240],[1600,240],[1600,1100],[1210,1100],[1030,920]])+river([[220,-500],[220,-140],[310,-50],[310,100],[400,190],[400,310],[440,350],[440,450],[530,540],[530,650],[620,740],[710,740],[800,830],[800,1050]])+river([[650,-500],[650,-170],[700,-120],[700,200],[790,290],[790,440],[700,530],[700,680],[710,740]])+river([[1600,-220],[1400,-220],[1220,-40],[1140,-40],[960,140],[960,230],[870,320],[790,320]])+river([[-300,1100],[100,1100],[280,920],[460,920],[550,960],[730,960],[800,890],[1000,890],[1180,710],[1600,710]])+river([[-160,-400],[-160,100],[-70,190],[-70,460],[20,550],[20,850],[100,930],[100,1100]])+label(-100,-110,'SIERRA DE GUADARRAMA')+label(100,-210,'Peñalara')+label(-140,30,'La Maliciosa')+label(1120,570,'PÁRAMOS DE LA ALCARRIA')+label(410,220,'Manzanares','#7699a4',90)+label(710,110,'Jarama','#7699a4',90)+label(1090,10,'Henares','#7699a4',-45)+label(930,915,'Tajo','#7699a4')+label(-85,600,'Guadarrama','#7699a4',90);

  
  }

    if(activeMap==='busan'){

        let w='#c5e0e8',a=p=>`<path d="${rounded(p,8,true)}" fill="${w}"/>`;

        return a([[-800,150],[-500,150],[-420,115],[-390,145],[-390,180],[-425,215],[-425,290],[-390,325],[-310,325],[-275,290],[-275,205],[-310,170],[-310,130],[-240,150],[-175,150],[-105,175],[-35,140],[35,105],[105,70],[175,35],[245,-35],[315,-105],[390,-180],[390,-450],[800,-450],[800,800],[-800,800]])+`<path d="${rounded([[-180,-550],[-180,-350],[-105,-275],[-150,-230],[-150,-100],[-140,-90],[-140,90],[-105,125],[-105,175]],8)}" fill="none" stroke="${w}" stroke-width="10"/><path d="${rounded([[-500,-400],[-400,-300],[-300,-300],[-220,-380],[-120,-380],[-220,-480]],8,true)}" fill="#dce4d0"/><text x="160" y="230" fill="#7699a4" font-size="17" letter-spacing="3">ESTRECHO DE COREA</text>`;

  
  }

    if(activeMap==='uae'){

        let w='#c5e0e8',a=(p,f)=>`<path d="${rounded(p,8,true)}" fill="${f}"/>`;

        return a([[-1500,-1200],[1300,-1200],[1300,-900],[850,-900],[800,-850],[740,-790],[680,-730],[610,-660],[540,-590],[470,-520],[400,-450],[330,-380],[260,-310],[190,-240],[140,-190],[100,-150],[65,-115],[0,-100],[-45,-55],[-45,25],[-90,70],[-150,70],[-220,140],[-1500,140]],w)+a([[990,-1200],[1500,-1200],[1500,1000],[990,1000],[990,-180],[980,-190],[980,-680],[990,-690]],w)+a([[820,-780],[890,-710],[890,-560],[860,-530],[860,-350],[810,-300],[810,-150],[750,-90],[710,-130],[710,-350],[760,-400],[760,-600]],'#dce4d0')+`<g fill="#7699a4" font-size="16" letter-spacing="3"><text x="70" y="-410">GOLFO PÉRSICO</text><text x="1020" y="-400" transform="rotate(90 1020 -400)">GOLFO DE OMÁN</text></g>`;

  
  }

    if(extraGeography[activeMap]){

        let [polys,rivers]=extraGeography[activeMap];

        return polys.map(p=>`<path d="${rounded(p,9,true)}" fill="#c5e0e8"/>`).join('')+rivers.map(p=>`<path d="${rounded(p,8)}" fill="none" stroke="#c5e0e8" stroke-width="9" stroke-linecap="round"/>`).join('');

  
  }

    if(activeMap==='seoul'){

        let w='#c5e0e8',a=(p,f)=>`<path d="${rounded(p,14,true)}" fill="${f}"/>`,r=(p,n)=>`<path d="${rounded(p,12)}" fill="none" stroke="${w}" stroke-width="${n}" stroke-linecap="round"/>`;

        return a([[-1500,-900],[-420,-900],[-420,-310],[-380,-270],[-380,-150],[-420,-110],[-420,30],[-370,80],[-370,140],[-400,170],[-400,250],[-310,340],[-310,420],[-230,500],[-230,580],[-300,650],[-300,760],[-180,880],[-180,1400],[-1500,1400]],w)+a([[-600,90],[-530,90],[-480,140],[-480,200],[-550,240],[-610,180]],'#f5f4ed')+a([[420,-800],[1200,-800],[1200,1100],[740,1100],[740,550],[650,460],[650,180],[450,-20],[450,-250],[350,-350]],'#dce4d0')+a([[-100,-800],[300,-800],[300,-560],[180,-440],[0,-440],[-100,-540]],'#dce4d0')+r([[750,-60],[590,-60],[510,20],[420,20],[340,100],[230,100],[150,20],[60,20],[-20,80],[-100,80],[-180,0],[-260,0],[-380,-120]],14)+r([[560,-330],[560,-170],[510,-120],[510,20]],9)+`<text x="-670" y="410" fill="#7699a4" font-size="20" letter-spacing="3">MAR AMARILLO</text><text x="320" y="75" fill="#7699a4" font-size="14">RÍO HAN</text>`;

  
  }

    if(activeMap==='kansai'){

        let water='#c5e0e8',area=(p,f)=>`<path d="${rounded(p,14,true)}" fill="${f}"/>`,river=(p,w)=>`<path d="${rounded(p,12)}" fill="none" stroke="${water}" stroke-width="${w}" stroke-linecap="round"/>`;

        return area([[-1300,50],[-520,50],[-400,50],[-340,110],[-220,110],[-130,20],[-75,20],[-75,110],[-130,165],[-130,240],[-210,320],[-210,450],[-270,510],[-270,650],[-130,790],[-130,1100],[-1300,1100]],water)+area([[-1300,-700],[100,-700],[100,-540],[-40,-400],[-240,-400],[-440,-200],[-650,-200],[-800,-350],[-1300,-350]],'#dce4d0')+area([[580,-700],[1000,-700],[1000,900],[400,900],[250,750],[250,550],[430,370],[430,100],[580,-50]],'#dce4d0')+area([[455,-650],[560,-650],[600,-610],[600,-520],[530,-450],[470,-450],[440,-480],[440,-550]],water)+river([[475,-450],[475,-345],[395,-265],[310,-265],[240,-195],[240,-110],[140,-10],[80,-10],[-30,100],[-100,100]],12)+river([[450,310],[300,310],[220,230],[110,230],[0,120],[-90,120]],9)+`<text x="-450" y="280" fill="#7699a4" font-size="20" letter-spacing="3">BAHÍA DE OSAKA</text><text x="485" y="-550" fill="#7699a4" font-size="15">BIWA</text>`;

  
  }

    if(activeMap==='france')return `<rect x="-1800" y="-500" width="3800" height="2200" fill="#c5e0e8"/>
<!-- Países vecinos en gris: Reino Unido, Benelux, Alemania, Suiza, Italia y Península Ibérica -->
<path d="${rounded([[-500,-400],[220,-400],[250,-170],[120,20],[-80,0],[-500,-120]],18,true)}" fill="#d7dcd8" stroke="#aab8a7" stroke-width="2"/>
<path d="${rounded([[600,-350],[1500,-350],[1500,500],[1250,520],[1120,380],[1030,180],[900,80],[720,100],[650,-20]],18,true)}" fill="#d7dcd8" stroke="#aab8a7" stroke-width="2"/>
<path d="${rounded([[1030,450],[1450,450],[1500,1450],[1150,1450],[1040,1200],[1120,950],[1080,720]],18,true)}" fill="#d7dcd8" stroke="#aab8a7" stroke-width="2"/>
<path d="${rounded([[-500,1080],[100,1080],[280,1200],[600,1320],[1000,1300],[1150,1450],[-500,1450]],18,true)}" fill="#d7dcd8" stroke="#aab8a7" stroke-width="2"/>
<!-- Francia metropolitana: contorno aproximado basado en la silueta hexagonal real -->
<path d="${rounded([[120,250],[180,150],[350,100],[520,55],[690,90],[820,130],[930,230],[1010,350],[1080,500],[1120,650],[1160,790],[1140,900],[1120,970],[1050,1040],[950,1100],[840,1080],[700,1100],[580,1160],[450,1110],[340,1040],[250,960],[170,900],[100,850],[35,760],[-35,650],[-95,540],[-110,440],[-60,360],[35,310]],22,true)}" fill="#edf0e7" stroke="#899891" stroke-width="3"/>
<!-- Córcega -->
<path d="${rounded([[1110,1080],[1150,1060],[1180,1110],[1170,1190],[1135,1240],[1100,1190]],12,true)}" fill="#edf0e7" stroke="#899891" stroke-width="2"/>
<!-- Alpes, Pirineos, Macizo Central y Vosgos -->
<path d="${rounded([[780,720],[850,680],[930,730],[1000,820],[960,900],[880,850],[820,790]],14)}" fill="none" stroke="#d5dfc8" stroke-width="32"/>
<path d="${rounded([[260,930],[350,980],[450,1010],[550,1040],[650,1060]],12)}" fill="none" stroke="#d5dfc8" stroke-width="30"/>
<path d="${rounded([[470,420],[540,500],[590,590],[640,680],[690,740]],12)}" fill="none" stroke="#d5dfc8" stroke-width="26"/>
<path d="${rounded([[850,220],[900,300],[920,390],[900,470]],10)}" fill="none" stroke="#d5dfc8" stroke-width="22"/>
<!-- Sena, Loira, Garona y Ródano -->
<path d="${rounded([[500,390],[460,350],[410,330],[360,300],[300,260]],10)}" fill="none" stroke="#c5e0e8" stroke-width="10"/>
<path d="${rounded([[650,650],[570,620],[490,590],[400,570],[320,550],[220,560],[140,590]],10)}" fill="none" stroke="#c5e0e8" stroke-width="10"/>
<path d="${rounded([[500,1030],[470,950],[430,880],[390,820],[350,760]],10)}" fill="none" stroke="#c5e0e8" stroke-width="10"/>
<path d="${rounded([[850,760],[830,840],[820,920],[790,1000],[760,1080]],10)}" fill="none" stroke="#c5e0e8" stroke-width="10"/>
<g fill="#89948f" font-size="25" letter-spacing="3"><text x="-300" y="-180">REINO UNIDO</text><text x="1100" y="80">ALEMANIA</text><text x="1240" y="680">SUIZA</text><text x="1270" y="1080">ITALIA</text><text x="100" y="1280">ESPAÑA</text><text x="420" y="540" fill="#607673">FRANCIA</text></g>`;

    if(activeMap==='shanghai')return `<rect x="-900" y="-500" width="3000" height="2400" fill="#edf0e7"/><path d="M850 -500 H1800 V1800 H800 V1100 L850 1050 V900 L790 840 H710 L650 780 V700 L710 640 V550 L770 490 V350 L710 290 V180 L850 40 Z" fill="#c5e0e8"/><path d="M780 690 H840 L880 730 V790 H810 L780 760 Z" fill="#edf0e7"/><path d="M-100 100 H230 L320 190 H500 L590 280 H710 L770 340" fill="none" stroke="#c5e0e8" stroke-width="24" stroke-linejoin="round" id="shYangtze"/><path d="M410 670 V580 L500 490 V400 L590 310" fill="none" stroke="#c5e0e8" stroke-width="9" stroke-linejoin="round" id="shHuangpu"/><path d="M-100 850 H80 L170 940 H350 L440 850 H560 L710 700" fill="none" stroke="#c5e0e8" stroke-width="13" stroke-linejoin="round" id="shQiantang"/><path d="M100 430 H170 L210 470 V530 L170 570 H100 L60 530 V470 Z" fill="#c5e0e8"/><g fill="#d5dfc8"><path d="M-100 610 H40 L100 670 V760 L40 820 H-100Z"/><path d="M-80 980 H120 L210 1070 V1200 H-80Z"/><path d="M300 980 H450 L540 1070 H650 V1200 H300Z"/></g><g fill="#74866b" font-size="18"><text x="-80" y="700">Montes Tianmu</text><text x="-40" y="1080">Montes Dapan</text><text x="330" y="1100">Montes Tiantai</text></g><g fill="#648d9b" font-size="16"><text><textPath href="#shYangtze" startOffset="35%">Río Yangtsé</textPath></text><text><textPath href="#shHuangpu" startOffset="22%">Río Huangpu</textPath></text><text><textPath href="#shQiantang" startOffset="25%">Río Qiantang</textPath></text><text x="85" y="505">Lago Tai</text><text x="830" y="440">Mar de China Oriental</text><text x="730" y="650">Bahía de Hangzhou</text><text x="850" y="820">Islas Zhoushan</text></g>`;

    if(activeMap==='spain')return `<rect x="-2000" y="-2000" width="5000" height="5000" fill="#c5e0e8"/><path d="M65 45 L85 25 L115 25 L135 45 L170 45 L190 65 L215 65 L225 55 L265 55 L280 70 L310 70 L315 65 L370 65 L385 80 L420 80 L430 70 L475 70 L485 80 L530 80 L545 65 L575 65 L590 80 L620 80 L635 65 L665 65 L680 80 L710 80 L730 100 L755 100 L765 110 L800 110 L815 125 L845 125 L900 125 L915 140 L945 140 L990 140 L1010 120 L1035 120 L1055 140 L1090 140 L1120 170 L1120 175 L1090 205 L1090 220 L1060 250 L1050 250 L1010 290 L990 310 L990 335 L955 370 L950 370 L930 390 L930 410 L900 440 L900 445 L875 470 L875 480 L875 525 L900 550 L900 565 L910 575 L910 610 L880 640 L880 650 L850 680 L840 680 L810 710 L810 725 L790 745 L790 765 L760 795 L750 795 L725 820 L700 820 L695 825 L650 825 L630 845 L600 845 L595 850 L550 850 L530 870 L500 870 L460 910 L460 915 L450 925 L420 925 L395 900 L380 900 L355 875 L350 875 L315 840 L295 820 L275 820 L230 820 H145 L125 800 H90 L70 780 V745 L80 735 V690 L65 675 V635 L50 620 V590 L35 575 V540 L45 530 V485 L35 475 V420 L50 405 V365 L60 355 V310 L70 300 V265 L90 245 L90 240 L90 230 L55 230 L55 210 L80 185 L45 185 L45 165 L70 140 L55 125 L55 95 L65 85 L65 45 Z" fill="#edf0e7" /><path d="M90 245 H145 L165 265 H220 L245 290 V320 L225 340 V370 L245 390 V420 L215 450 V470 L235 490 V515 L215 535 V555 L235 575 V595 L205 625 V650 L185 670 V700 L205 720 V745 L230 770 V820" fill="none" stroke="#9ca9a2" stroke-width="2" stroke-dasharray="6 4"/><path d="M665 65 L680 80 L710 80 L730 100 L755 100 L765 110 L800 110 L815 125 L845 125 L900 125 L915 140 L945 140 L990 140 L1010 120 L1035 120 L1055 140 L1090 140 L1120 170 L1120 175 L1160 135 L1200 135 L1240 95 L1240 -250 L665 -250 L665 65 Z" fill="#d7dcd8" /><path d="M270 115 L280 105 L380 105 L395 120 L480 120 L490 110 L580 110 L610 140 L610 145 L595 160 L500 160 L490 150 L390 150 L355 115 L270 115 Z" fill="#d5dfc8" /><path d="M730 115 L750 135 L830 135 L845 150 L950 150 L955 145 L1030 145 L1010 165 L1010 180 L900 180 L880 160 L800 160 L755 115 L730 115 Z" fill="#d5dfc8" /><path d="M360 335 L395 300 L430 300 L445 315 L510 315 L525 300 L590 300 L625 335 L640 335 L610 365 L550 365 L545 360 L450 360 L425 335 L360 335 Z" fill="#d5dfc8" /><path d="M680 315 L695 300 L730 300 L780 350 L810 350 L830 370 L830 420 L815 435 L780 435 L725 380 L720 380 L680 340 L680 315 Z" fill="#d5dfc8" /><path d="M480 720 L485 715 L580 715 L610 745 L670 745 L685 760 L760 760 L735 785 L735 790 L725 780 L650 780 L630 760 L550 760 L510 720 L480 720 Z" fill="#d5dfc8" /><path d="M680 175 L735 230 L740 230 L800 290 L830 320 L880 320 L910 350 L950 350 L965 335 L990 335" fill="none" stroke="#c5e0e8" stroke-width="4" stroke-linejoin="round"/><path d="M600 245 L595 250 L520 250 L485 285 L440 285 L435 290 L350 290 L320 320 L250 320 L125 445 L125 610" fill="none" stroke="#c5e0e8" stroke-width="4" stroke-linejoin="round"/><path d="M690 440 L660 470 L600 470 L460 470 L440 490 L350 490 L230 490 L100 490" fill="none" stroke="#c5e0e8" stroke-width="4" stroke-linejoin="round"/><path d="M660 630 L625 665 L580 665 L570 675 L490 675 L430 735 L400 735 L335 800 L320 800 L300 820 L275 820" fill="none" stroke="#c5e0e8" stroke-width="4" stroke-linejoin="round"/><path d="M260 1030 L300 990 L340 990 L380 950 L420 950 L440 970 L465 970 L480 955 L505 955 L525 975 L580 975 L620 935 L690 935 L740 985 L820 985 L900 1065 L900 1250 L260 1250 Z" fill="#d7dcd8"/><path d="M465 970 L480 955 L495 955 L495 970 L480 985 L465 985 Z" fill="#edf0e7" stroke="#9ca9a2" stroke-width="2"/><path d="M447 901 H460 V915 L453 922 H447 Z" fill="#d7dcd8" stroke="#89948f" stroke-width="1.5"/><path d="M447 901 H460" stroke="#66766d" stroke-width="2" stroke-dasharray="3 2"/><path d="M130 285 H175 L205 315 V345 L185 365 H150 L130 345 Z M145 385 H190 L215 410 V440 L195 460 H170 L145 435 Z" fill="#d5dfc8"/><path d="M250 320 L220 350 H140 L120 370 H65 M230 490 H190 L150 530 H110 L65 575 M160 680 L140 700 H90" fill="none" stroke="#c5e0e8" stroke-width="4" stroke-linejoin="round"/><path d="M900 125 H925 L945 145 V165 H915 L900 150 Z" fill="#edf0e7" stroke="#89948f" stroke-width="1.5"/><g fill="#89948f" font-size="24" letter-spacing="3"><text x="120" y="475" transform="rotate(-90 120 475)">PORTUGAL</text><text x="540" y="1050">MARRUECOS</text><text x="900" y="65">FRANCIA</text></g>`;

    if(activeMap==='rio')return `<path d="${rounded([[-1200,820],[100,820],[300,780],[620,780],[720,680],[720,520],[650,450],[650,300],[550,200],[550,0],[720,0],[800,180],[800,380],[840,420],[840,650],[980,740],[1800,740],[1800,1500],[-1200,1500]],20,true)}" fill="#c5e0e8"/><path d="${rounded([[-900,-400],[1400,-400],[1400,-260],[900,-300],[500,-180],[100,-220],[-300,-140],[-900,-180]],30,true)}" fill="#dce4d0"/><path d="${rounded([[-100,540],[180,540],[260,620],[100,630],[-100,600]],18,true)}" fill="#dce4d0"/>`;

    if(activeMap==='marseille'){

        const w='#c5e0e8',land='#dce4d0',poly=(p,c)=>`<path d="${rounded(p,9,true)}" fill="${c}"/>`,river=(p,width=7)=>`<path d="${rounded(p,7)}" fill="none" stroke="${w}" stroke-width="${width}"/>`,label=(x,y,t,c='#71816a',size=19)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" font-style="italic" text-anchor="middle" pointer-events="none">${t}</text>`;

        return poly([[-900,400],[-180,400],[-100,360],[20,360],[60,400],[180,400],[240,440],[320,440],[340,480],[400,480],[400,540],[440,580],[440,640],[500,700],[580,700],[620,660],[660,700],[700,720],[760,720],[800,760],[860,740],[940,740],[980,700],[1060,700],[1120,760],[1600,760],[1600,1500],[-900,1500]],w)+poly([[-210,-40],[-60,-40],[0,20],[35,80],[35,160],[65,200],[35,240],[35,300],[-10,340],[-100,340],[-160,280],[-210,180]],w)+river([[-100,340],[-100,400]],15)+poly([[610,-160],[700,-250],[1080,-250],[1180,-150],[1080,-50],[900,-50],[820,-100],[700,-100]],land)+poly([[610,180],[720,180],[800,260],[800,300],[720,300],[640,260]],land)+poly([[850,170],[960,60],[1160,60],[1250,150],[1160,240],[1040,240],[960,320],[880,320]],land)+poly([[480,590],[560,550],[640,550],[700,610],[660,650],[580,650],[540,680]],land)+poly([[260,220],[320,280],[320,360],[260,400],[220,340],[220,260]],land)+river([[1120,330],[1000,330],[920,410],[840,410],[780,470],[700,470],[620,550],[540,550],[480,610],[440,640]])+river([[980,-240],[900,-160],[820,-160],[740,-80],[660,-80],[580,-20],[420,-20],[340,60],[180,60],[80,100],[35,100]])+river([[560,260],[520,300],[520,380],[460,440],[400,440],[340,480]],5)+label(890,-180,'Montagne Sainte-Victoire')+label(710,235,'Massif de l’Étoile')+label(1080,180,'Massif du Garlaban')+label(590,620,'Massif des Calanques')+label(270,310,'Chaîne de l’Estaque')+label(-95,140,'Étang de Berre','#608c9b')+label(900,395,'Huveaune','#608c9b',15)+label(340,35,'Arc','#608c9b',15)+label(470,405,'Aygalades','#608c9b',14)+label(100,480,'Côte Bleue','#608c9b')+label(700,805,'Côte des Calanques','#608c9b')+label(300,850,'Mer Méditerranée','#608c9b',28);

 
  
  }

    if(activeMap==='tokyo'){


        const water='#b8dce8',land='#dce5d1',coast='#91b8a9',hill='#cbd9c1',ridge='#b5c9a9',dark='#8ea991';


        const poly=(p,c,stroke='none',sw=3)=>`<path d="${rounded(p,0,true)}" fill="${c}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="miter"/>`;


        const line=(p,c,width=5)=>`<path d="${rounded(p,0)}" fill="none" stroke="${c}" stroke-width="${width}" stroke-linecap="square" stroke-linejoin="miter"/>`;


        const label=(x,y,n,c='#74866f',size=19)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" text-anchor="middle" letter-spacing="1.2" pointer-events="none">${n}</text>`;


        const river=(id,p,n,width=9)=>`<path id="kanto-${id}" d="${rounded(p,0)}" fill="none" stroke="${water}" stroke-width="${width}" stroke-linecap="square" stroke-linejoin="miter"/><text font-size="14" fill="#477887" stroke="${land}" stroke-width="3" paint-order="stroke" pointer-events="none"><textPath href="#kanto-${id}" startOffset="50%" text-anchor="middle">${n}</textPath></text>`;


        const sea=poly([[-1100,-1000],[2200,-1000],[2200,1900],[-1100,1900]],water);


        const mainland=poly([
[-780,-760],[-500,-840],[-180,-840],[100,-780],[340,-700],[580,-620],[820,-520],[1040,-420],[1240,-300],[1440,-140],[1600,40],[1740,220],[1800,440],[1740,620],[1640,760],[1520,900],[1400,1040],[1260,1180],[1100,1300],[900,1380],[700,1400],[500,1360],[300,1280],[100,1160],[-100,1000],[-280,820],[-440,620],[-580,400],[-700,160],[-780,-120]
],land,coast,5);


        const chichibu=poly([
[-820,-760],[-580,-820],[-420,-740],[-300,-660],[-220,-560],[-100,-500],[20,-420],[140,-340],[260,-260],[380,-180],[500,-100],[620,-20],[700,80],[620,160],[500,100],[380,20],[260,-60],[140,-140],[20,-220],[-100,-300],[-220,-380],[-340,-460],[-460,-540],[-580,-620],[-820,-620]
],ridge,dark,3);


        const northAlps=poly([
[-500,-900],[80,-900],[300,-820],[500,-740],[700,-660],[900,-580],[1100,-500],[1300,-400],[1460,-300],[1380,-220],[1220,-300],[1040,-380],[860,-460],[660,-540],[460,-620],[260,-700],[-500,-700]
],hill);


        const tanza=poly([
[-720,520],[-560,500],[-400,540],[-280,620],[-160,700],[-40,780],[80,860],[200,940],[320,1020],[440,1100],[520,1180],[440,1260],[280,1200],[120,1120],[-40,1040],[-200,960],[-360,880],[-520,800],[-680,720]
],hill,dark,3);


        const boso=poly([
[940,300],[1100,280],[1260,340],[1420,420],[1580,500],[1740,600],[1800,720],[1740,860],[1660,1000],[1580,1140],[1500,1280],[1400,1400],[1280,1460],[1180,1380],[1260,1240],[1340,1100],[1420,960],[1500,820],[1540,700],[1420,620],[1260,540],[1100,460],[960,420]
], '#d4dfca',coast,4);


        const miura=poly([
[260,900],[380,900],[460,980],[500,1080],[540,1180],[500,1280],[420,1320],[340,1240],[300,1140],[260,1040]
],'#d4dfca',coast,3);


        const tokyoBay=poly([
[620,500],[700,520],[780,560],[840,620],[900,680],[940,760],[940,840],[900,920],[840,1000],[760,1060],[680,1100],[600,1100],[540,1060],[500,1000],[480,920],[500,840],[540,760],[560,680],[580,600]
],water,'#82afbd',5);


        const innerBay=poly([
[660,560],[740,580],[800,640],[840,700],[860,780],[840,860],[800,920],[740,980],[680,1020],[620,1000],[580,940],[560,880],[580,800],[600,720]
],'#b1d8e4','#91bdc9',2);


        const bayShore=line([[620,500],[700,520],[780,560],[840,620],[900,680],[940,760],[940,840],[900,920],[840,1000],[760,1060],[680,1100],[600,1100],[540,1060],[500,1000],[480,920],[500,840],[540,760],[560,680],[580,600],[620,500]],'#6c9eac',5);


        const bayChannels=
line([[620,620],[680,660],[720,720],[760,780],[780,840]],'#8fc1d0',4)+
line([[560,900],[620,900],[680,880],[740,840],[800,800]],'#8fc1d0',3)+
line([[660,560],[700,620],[740,680],[800,720]],'#8fc1d0',3);


        const rivers=
river('tone',[[180,-760],[340,-680],[500,-600],[660,-520],[820,-440],[980,-360],[1140,-280],[1300,-200],[1460,-120]],'Río Tone',15)+
river('arakawa',[[340,-300],[420,-220],[420,-140],[500,-60],[500,20],[580,100],[580,180],[660,260],[660,340],[740,420]],'Río Arakawa',13)+
river('edo',[[820,-200],[820,-120],[900,-40],[900,40],[900,120],[980,200],[980,280],[1060,360],[1060,440]],'Río Edo',10)+
river('tama',[[-460,600],[-300,600],[-220,680],[-60,680],[20,760],[180,760],[260,840],[420,840],[500,920]],'Río Tama',12)+
river('sumida',[[500,80],[580,160],[580,240],[660,320],[660,400],[740,480],[740,560]],'Río Sumida',8)+
river('sagami',[[-460,1000],[-300,1000],[-220,1080],[-60,1080],[20,1160],[180,1160],[260,1240]],'Río Sagami',9)+
river('kinu',[[820,-680],[900,-600],[980,-520],[980,-440],[1060,-360],[1060,-280],[1140,-200]],'Río Kinu',9)+
river('nakagawa',[[980,-120],[1060,-40],[1060,40],[1140,120],[1140,200],[1220,280]],'Río Naka',8);


        const lakes=
poly([[20,-520],[100,-600],[260,-600],[340,-520],[260,-440],[100,-440]],water,'#91bdc9',2)+
poly([[-380,120],[-300,40],[-220,40],[-140,120],[-220,200],[-300,200]],water,'#91bdc9',2)+
poly([[260,-300],[340,-360],[420,-320],[460,-240],[380,-180],[300,-220]],water,'#91bdc9',2);


        const terraces=
line([[-600,-500],[-440,-420],[-280,-340],[-120,-260],[40,-180],[200,-100],[360,-20]],'#a7bd9e',5)+
line([[-520,300],[-360,360],[-200,440],[-40,520],[120,600]],'#a7bd9e',5)+
line([[80,-620],[240,-540],[400,-460],[560,-380],[720,-300]],'#a7bd9e',4);


        const ports=
line([[620,520],[660,560],[700,560]],'#6c9eac',6)+
line([[520,1020],[480,1060],[440,1060]],'#6c9eac',6)+
line([[900,720],[980,720],[1020,680]],'#6c9eac',6);


        return sea+mainland+chichibu+northAlps+tanza+boso+miura+tokyoBay+innerBay+bayShore+bayChannels+lakes+terraces+rivers+ports+
label(-380,-250,'CORDILLERA DE CHICHIBU')+label(-300,760,'SIERRA DE TANZAWA')+
label(460,-570,'LLANURA DE KANTŌ')+label(1510,1010,'PENÍNSULA DE BŌSŌ')+
label(720,820,'BAHÍA DE TOKIO','#477887',27)+label(1120,1120,'OCÉANO PACÍFICO','#477887',23)+
label(80,1320,'COSTA DE SAGAMI','#477887',16)+label(1480,-360,'IBARAKI','#74866f',17)+
label(-100,-40,'GUNMA','#74866f',17)+label(1040,-520,'TOCHIGI','#74866f',17)+
label(700,1135,'CANAL DE URAGA','#477887',14)+label(1110,650,'CHIBA','#74866f',17);


  
  }

    return rawGeography()
}



// Greater London: schematic octilinear geography.
for(const c of scenarios.london.cities){

    if(['London','Watford','Enfield','Romford','Croydon','Bromley','Slough','Hounslow','Stratford','Lewisham','Kingston','Woking'].includes(c.name)){

        c.hub=true;

        c.p=120;

  
  }

}


const geography42=geography;


geography=function(){

    if(activeMap!=='london')return geography42();

    const w='#c5e0e8',land='#dce4d0',poly=(p,c)=>`<polygon points="${p.map(v=>v.join(',')).join(' ')}" fill="${c}"/>`,label=(x,y,n,c='#71816a')=>`<text x="${x}" y="${y}" fill="${c}" font-size="19" text-anchor="middle" pointer-events="none">${n}</text>`,river=(id,p,n,width=8)=>`<path id="lon-${id}" d="${p.map((v,i)=>(i?'L':'M')+v.join(' ')).join(' ')}" fill="none" stroke="${w}" stroke-width="${width}" stroke-linejoin="round"/><text font-size="13" fill="#477887" stroke="${w}" stroke-width="2" paint-order="stroke" pointer-events="none"><textPath href="#lon-${id}" startOffset="50%" text-anchor="middle">${n}</textPath></text>`;

    return poly([[-600,-350],[160,-350],[240,-270],[240,-190],[160,-110],[-80,-110],[-240,50],[-600,50]],land)+poly([[-600,820],[-120,820],[0,940],[240,940],[320,860],[420,860],[500,940],[800,940],[920,820],[1300,820],[1500,1020],[1500,1500],[-600,1500]],land)+poly([[1170,470],[1300,340],[1600,340],[1800,140],[2000,140],[2000,850],[1500,850],[1320,670],[1170,520]],w)+river('thames',[[-600,540],[-140,540],[-60,620],[100,620],[180,540],[340,540],[420,460],[580,460],[660,380],[780,380],[860,460],[1020,460],[1080,520],[1170,520]],'River Thames',16)+river('lea',[[650,-350],[650,-110],[610,-70],[610,130],[650,170],[650,270],[700,320],[700,380]],'River Lea',7)+river('colne',[[-10,-200],[-10,120],[70,200],[70,340],[110,380],[110,530],[100,540]],'River Colne',7)+river('mole',[[220,1100],[220,900],[180,860],[180,700],[220,660],[220,580],[260,540]],'River Mole',7)+river('wandle',[[460,820],[460,700],[400,640],[400,560],[420,540],[420,460]],'River Wandle',6)+poly([[560,30],[600,30],[620,50],[620,110],[600,130],[560,130],[540,110],[540,50]],w)+poly([[15,455],[55,455],[75,475],[75,515],[55,535],[15,535],[-5,515],[-5,475]],w)+label(-100,-190,'Chiltern Hills')+label(730,1000,'North Downs')+label(-130,920,'Surrey Hills')+label(580,15,'Lee Valley reservoirs','#608c9b')+label(25,550,'Queen Mary Reservoir','#608c9b')+label(1390,560,'Thames Estuary','#608c9b')+label(1700,420,'North Sea','#608c9b');

}

;



// North West England: octilinear schematic, coordinates in map units.
{


     const v=scenarios.manchester;

    v.name='North West England';

    v.desc='Merseyside · Greater Manchester · Cheshire · Lancashire';


     const removed=new Set(['Prestwich','Hyde','Prescot','Atherton','Formby','Knutsford']);


     const pos={

        'Manchester':[0,0],'Salford':[-55,0],'Liverpool':[-460,80],'St Helens':[-320,0],'Warrington':[-240,80],'Wigan':[-240,-80],'Bolton':[-120,-120],'Bury':[-40,-120],'Rochdale':[80,-120],'Oldham':[80,-40],'Middleton':[20,-60],'Ashton-under-Lyne':[100,0],'Stockport':[80,80],'Sale':[-60,60],'Altrincham':[-100,100],'Wilmslow':[0,160],'Macclesfield':[80,240],'Northwich':[-240,240],'Runcorn':[-320,160],'Widnes':[-320,100],'Huyton':[-400,80],'Kirkby':[-400,-40],'Bootle':[-460,0],'Crosby':[-480,-60],'Southport':[-480,-220],'Ormskirk':[-400,-140],'Skelmersdale':[-320,-80],'Chorley':[-240,-200],'Leigh':[-160,0],'Birkenhead':[-530,120],'Wallasey':[-560,40],'Ellesmere Port':[-440,210],'Chester':[-440,310],'Aeropuerto Manchester':[-40,160],'Aeropuerto Liverpool':[-380,140],'Puerto de Liverpool':[-480,20]
  
  }

    ;


     v.cities=v.cities.filter(c=>!removed.has(c.name));

    for(const c of v.cities){

        if(pos[c.name])[c.x,c.y]=pos[c.name];

  
  }


}


const geography44=geography;


geography=function(){

    if(activeMap!=='manchester')return geography44();

    const w='#c5e0e8',g='#dce4d0',path=p=>p.map((v,i)=>(i?'L':'M')+v.join(' ')).join(' '),area=(p,c)=>`<path d="${path(p)} Z" fill="${c}"/>`,label=(x,y,n,c='#71816a',a=0)=>`<text x="${x}" y="${y}" transform="rotate(${a} ${x} ${y})" fill="${c}" font-size="15" text-anchor="middle" pointer-events="none">${n}</text>`,river=(id,p,n,width=8)=>`<path id="nw-${id}" d="${path(p)}" fill="none" stroke="${w}" stroke-width="${width}" stroke-linejoin="round"/><text font-size="12" fill="#477887" stroke="${w}" stroke-width="2" paint-order="stroke" pointer-events="none"><textPath href="#nw-${id}" startOffset="50%" text-anchor="middle">${n}</textPath></text>`;


    return area([[-900,-600],[-520,-600],[-520,-180],[-550,-150],[-550,-70],[-520,-40],[-520,0],[-500,20],[-500,60],[-460,100],[-400,160],[-400,180],[-440,180],[-480,140],[-520,100],[-540,80],[-580,40],[-620,80],[-620,160],[-660,200],[-660,300],[-760,400],[-900,400]],w)+area([[140,-400],[400,-400],[400,400],[200,400],[140,340],[140,160],[180,120],[180,20],[140,-20]],g)+area([[-340,-400],[-100,-400],[-60,-360],[-60,-280],[-120,-220],[-200,-220],[-260,-280],[-340,-280]],g)+area([[-340,300],[-260,300],[-200,360],[-200,450],[-340,450]],g)+river('mersey',[[-400,170],[-350,170],[-300,120],[-220,120],[-160,60],[-100,60],[-60,20],[-20,20],[20,60],[60,60]],'River Mersey',10)+river('irwell',[[-100,-240],[-100,-180],[-80,-160],[-80,-80],[-40,-40],[-40,0],[-20,20]],'River Irwell',7)+river('douglas',[[-200,-260],[-200,-180],[-220,-160],[-220,-100],[-280,-40],[-360,-40],[-420,-100],[-520,-100],[-550,-70]],'River Douglas',7)+river('weaver',[[-200,360],[-200,280],[-220,260],[-220,200],[-280,140]],'River Weaver',7)+river('dee',[[-260,440],[-340,360],[-400,360],[-460,300],[-520,300],[-620,200],[-660,200]],'River Dee',10)+label(-570,-210,'Irish Sea','#608c9b',-90)+label(-550,-95,'Sefton Coast','#608c9b',-90)+label(-550,165,'Mersey Estuary','#608c9b',45)+label(-620,270,'Dee Estuary','#608c9b',45)+label(200,-100,'Pennines','#71816a',90)+label(190,230,'Peak District','#71816a',90)+label(-180,-280,'West Pennine Moors')+label(-270,340,'Mid Cheshire Ridge');

}

;



// Rio de Janeiro: revised octilinear geography and metropolitan hubs.
{


     const v=scenarios.rio;

    const hubs=new Set(['Rio de Janeiro','Nova Iguaçu','Duque de Caxias','São João de Meriti','Belford Roxo','São Gonçalo','Niterói','Itaboraí','Maricá']);


     const pos={

        'Rio de Janeiro':[500,500],'Copacabana':[580,660],'Ipanema':[420,660],'Botafogo':[500,580],'Tijuca':[340,500],'Méier':[260,420],'Madureira':[100,340],'Bangu':[-140,340],'Campo Grande':[-380,340],'Santa Cruz':[-620,340],'Barra da Tijuca':[100,660],'Recreio':[-220,660],'Jacarepaguá':[100,500],'Deodoro':[-60,260],'Nilópolis':[-140,180],'São João de Meriti':[20,100],'Belford Roxo':[-60,20],'Nova Iguaçu':[-300,20],'Mesquita':[-220,100],'Queimados':[-460,20],'Duque de Caxias':[260,100],'Magé':[660,-140],'Guapimirim':[900,-140],'Itaboraí':[1140,100],'São Gonçalo':[980,260],'Niterói':[900,500],'Maricá':[1220,580],'Galeão':[420,220],'Santos Dumont':[590,510],'Puerto de Río':[550,400]
  
  }

    ;


     for(const c of v.cities){

        if(pos[c.name])[c.x,c.y]=pos[c.name];

        if(hubs.has(c.name)){

            c.hub=true;

            c.p=Math.max(c.p,100)
    
    }

  
  }


}


const geography45=geography;


geography=function(){

    if(activeMap!=='rio')return geography45();

    const w='#c5e0e8',g='#dce4d0',path=p=>p.map((v,i)=>(i?'L':'M')+v.join(' ')).join(' '),area=(p,c)=>`<path d="${path(p)} Z" fill="${c}"/>`,label=(x,y,n,c='#71816a',a=0)=>`<text x="${x}" y="${y}" transform="rotate(${a} ${x} ${y})" fill="${c}" font-size="16" text-anchor="middle" pointer-events="none">${n}</text>`,river=(id,p,n,width=9)=>`<path id="rio-${id}" d="${path(p)}" fill="none" stroke="${w}" stroke-width="${width}" stroke-linejoin="round"/><text font-size="12" fill="#477887" stroke="${w}" stroke-width="2" paint-order="stroke" pointer-events="none"><textPath href="#rio-${id}" startOffset="50%" text-anchor="middle">${n}</textPath></text>`;


    return area([[-1000,760],[-320,760],[-280,720],[200,720],[240,760],[560,760],[640,680],[640,560],[680,520],[680,360],[560,240],[560,160],[480,80],[480,-20],[540,-80],[780,-80],[840,-20],[840,140],[800,180],[800,440],[840,480],[840,600],[920,680],[1160,680],[1200,720],[1600,720],[1600,1200],[-1000,1200]],w)+area([[350,170],[450,170],[490,210],[490,250],[450,290],[350,290],[310,250],[310,210]],'#f5f4ed')+area([[-1000,-450],[1500,-450],[1500,-260],[1100,-260],[1020,-180],[780,-180],[700,-260],[400,-260],[320,-180],[-80,-180],[-160,-100],[-480,-100],[-560,-180],[-1000,-180]],g)+area([[-570,410],[-450,410],[-370,490],[-370,570],[-450,650],[-570,650],[-650,570],[-650,490]],g)+area([[-220,400],[-100,400],[-20,480],[-20,560],[-100,640],[-220,640],[-300,560],[-300,480]],g)+area([[190,530],[290,530],[370,610],[370,650],[330,690],[290,690],[190,690],[150,650],[150,570]],g)+area([[1030,350],[1150,350],[1230,430],[1230,470],[1190,510],[1150,510],[1030,510],[990,470],[990,390]],g)+area([[160,680],[210,680],[230,700],[210,720],[160,720],[140,700]],w)+area([[445,690],[485,690],[505,710],[485,730],[445,730],[425,710]],w)+area([[1090,610],[1150,610],[1170,630],[1150,650],[1090,650],[1070,630]],w)+river('iguacu',[[-420,-100],[-420,-40],[-380,0],[-380,80],[-300,160],[-140,160],[-60,240],[180,240],[260,320],[560,320],[600,360]],'Rio Iguaçu')+river('sarapuí',[[-240,260],[-160,260],[-80,340],[20,340],[100,260],[180,260]],'Rio Sarapuí',7)+river('estrela',[[300,-180],[300,-100],[380,-20],[380,20],[440,80],[480,80]],'Rio Estrela',8)+river('macacu',[[1100,-260],[1100,-180],[1020,-100],[1020,-20],[940,60],[840,60]],'Rio Macacu')+label(0,-230,'Serra do Mar')+label(750,-230,'Serra dos Órgãos')+label(-510,530,'Maciço da Pedra Branca')+label(-160,520,'Maciço do Gericinó')+label(260,600,'Maciço da Tijuca')+label(1110,430,'Serra da Tiririca')+label(700,300,'Baía de Guanabara','#608c9b',90)+label(200,745,'Lagoa da Tijuca','#608c9b')+label(470,750,'Lagoa Rodrigo de Freitas','#608c9b')+label(1120,670,'Lagoa de Maricá','#608c9b')+label(-350,795,'Costa de Sepetiba','#608c9b')+label(470,810,'Costa de Copacabana','#608c9b')+label(850,840,'Oceano Atlântico','#608c9b');

}

;



// Castelló: population quartiles, approximate resident population ranking.
{


     const v=scenarios.castellon,rank=['Castelló de la Plana','Vila-real','Burriana','La Vall d’Uixó','Onda','Almassora','Benicàssim','L’Alcora','Nules','Grau de Castelló','Orpesa','Alcalà de Xivert','Betxí','Moncofa','Borriol','Les Alqueries','Cabanes','Torreblanca','Sant Joan de Moró','Alcossebre','Xilxes','Artana','Vilafamés','Vilavella'];


     for(const c of v.cities){

        let i=rank.indexOf(c.name);

        if(i<0)continue;

        c.hub=i<6;

        c.level=i<6?3:i<12?3:i<18?2:1;

        c.p=i===0?180:c.hub?100:20*c.level;

  
  }


}


const geography46=geography;


geography=function(){

    if(activeMap!=='castellon')return geography46();

    const w='#c5e0e8',g='#dce4d0',path=p=>p.map((v,i)=>(i?'L':'M')+v.join(' ')).join(' '),area=(p,c)=>`<path d="${path(p)} Z" fill="${c}"/>`,label=(x,y,n,c='#71816a',a=0)=>`<text x="${x}" y="${y}" transform="rotate(${a} ${x} ${y})" fill="${c}" font-size="15" text-anchor="middle">${n}</text>`,river=(id,p,n,width=8)=>`<path id="cs-${id}" d="${path(p)}" fill="none" stroke="${w}" stroke-width="${width}"/><text font-size="12" fill="#477887" stroke="${w}" stroke-width="2" paint-order="stroke"><textPath href="#cs-${id}" startOffset="45%" text-anchor="middle">${n}</textPath></text>`;


    return area([[850,-500],[850,-200],[810,-160],[810,0],[730,80],[730,240],[710,260],[710,380],[750,420],[750,520],[670,600],[670,720],[630,760],[630,840],[550,920],[550,1200],[1300,1200],[1300,-500]],w)+area([[-500,-500],[360,-500],[360,-300],[280,-220],[280,-60],[200,20],[200,180],[120,260],[-500,260]],g)+area([[-500,440],[80,440],[160,520],[160,600],[240,680],[240,760],[160,840],[-500,840]],g)+area([[380,160],[460,160],[540,240],[540,300],[480,360],[420,300],[380,260]],g)+area([[580,-30],[620,-30],[640,-10],[640,30],[620,50],[580,50],[560,30],[560,-10]],w)+area([[60,350],[100,350],[120,370],[120,390],[100,410],[60,410],[40,390],[40,370]],w)+river('millars',[[-400,400],[-120,400],[-40,480],[120,480],[200,560],[360,560],[440,640],[630,640],[670,600]],'Riu Millars',11)+river('sec',[[240,280],[320,280],[400,360],[460,360],[540,440],[750,440]],'Riu Sec')+river('belcaire',[[-100,780],[60,780],[140,860],[300,860],[380,940],[550,940]],'Riu Belcaire')+river('coves',[[320,-300],[400,-220],[480,-220],[560,-140],[640,-140],[810,-140]],'Riu de les Coves')+label(0,-100,'Serra d’en Galceran')+label(20,660,'Serra d’Espadà')+label(460,220,'Desert de les Palmes')+label(600,15,'Prat de Cabanes-Torreblanca','#477887')+label(80,425,'Embassament de Sitjar','#477887')+label(830,340,'Costa dels Tarongers','#608c9b',90)+label(950,550,'Mar Mediterrani','#608c9b',90);

}

;



// Milano: approximate population ranking, excluding airports.
{


     const v=scenarios.milano, rank=['Milano','Monza','Bergamo','Novara','Como','Busto Arsizio','Sesto San Giovanni','Cinisello Balsamo','Pavia','Legnano','Gallarate','Rho','Lissone','Seregno','Lodi','Desio','Rozzano','Saronno','Cantù','Bollate','Pioltello','Segrate','Abbiategrasso','San Donato','Corsico','Lainate','Magenta','Gorgonzola','Bresso','Melzo','Arese','Melegnano','Locate di Triulzi'];


     for(const c of v.cities){

        if(c.special)continue;

        const i=rank.indexOf(c.name);

        if(i<0)continue;

        const q=Math.floor(i*4/rank.length);

        c.hub=q===0;

        c.level=q===0?3:4-q;

        c.p=i===0?180:c.hub?100:20*c.level;

  
  }


}


const geography48=geography;


geography=function(){

    if(activeMap!=='milano')return geography48();

    const w='#c5e0e8',g='#dce4d0',path=p=>p.map((v,i)=>(i?'L':'M')+v.join(' ')).join(' '),area=(p,c)=>`<path d="${path(p)} Z" fill="${c}"/>`,label=(x,y,n,c='#71816a')=>`<text x="${x}" y="${y}" fill="${c}" font-size="15" text-anchor="middle">${n}</text>`,river=(id,p,n,width=9)=>`<path id="mi-${id}" d="${path(p)}" fill="none" stroke="${w}" stroke-width="${width}"/><text font-size="12" fill="#477887" stroke="${w}" stroke-width="2" paint-order="stroke"><textPath href="#mi-${id}" startOffset="50%" text-anchor="middle">${n}</textPath></text>`;


    return area([[-500,-500],[1400,-500],[1400,-220],[1100,-220],[1020,-140],[820,-140],[740,-220],[340,-220],[260,-140],[100,-140],[20,-220],[-500,-220]],g)+area([[-300,950],[0,950],[80,870],[240,870],[320,950],[1300,950],[1300,1200],[-300,1200]],g)+area([[-150,-300],[-90,-300],[-50,-260],[-50,-100],[-90,-60],[-150,-120]],w)+area([[420,-320],[460,-320],[500,-280],[500,-160],[540,-120],[540,-100],[500,-140],[460,-100],[420,-140]],w)+area([[980,-300],[1020,-300],[1060,-260],[1060,-180],[1020,-140],[980,-180]],w)+river('ticino',[[-90,-60],[-90,140],[-130,180],[-130,260],[-50,340],[-50,580],[110,740],[270,740],[430,900]],'Ticino',12)+river('adda',[[540,-100],[620,-20],[700,-20],[780,60],[900,60],[900,380],[860,420],[860,740],[1020,900]],'Adda',11)+river('lambro',[[620,-120],[620,40],[700,120],[700,280],[620,360],[620,600],[580,640],[580,900]],'Lambro',7)+river('po',[[-400,900],[430,900],[510,980],[940,980],[1020,900],[1400,900]],'Po',15)+river('naviglio',[[ -50,460],[220,460],[300,380],[420,380]],'Naviglio Grande',6)+label(220,-190,'Prealpi Lombarde')+label(780,-245,'Alpi Orobie')+label(50,1010,'Appennino Pavese')+label(-120,-180,'Lago Maggiore','#477887')+label(460,-240,'Lago di Como','#477887')+label(1020,-230,'Lago d’Iseo','#477887');

}

;



// Bilbao: population quartiles and octilinear metropolitan geography.
{


     const v=scenarios.bilbao;


     const rank=['Bilbao','Barakaldo','Getxo','Portugalete','Santurtzi','Basauri','Leioa','Galdakao','Sestao','Erandio','Llodio','Arrigorriaga','Trapagaran','Sopela','Etxebarri','Ortuella','Muskiz','Berango','Zalla','Derio','Güeñes','Plentzia','Ugao-Miraballes','Zamudio','Sondika','Lezama','Alonsotegi'];


     const pos={

        'Bilbao':[500,400],'Barakaldo':[340,320],'Sestao':[260,240],'Portugalete':[180,240],'Santurtzi':[100,160],'Puerto de Bilbao':[-20,80],'Getxo':[180,0],'Leioa':[260,80],'Erandio':[340,160],'Loiu':[460,80],'Sondika':[460,240],'Derio':[620,160],'Zamudio':[700,160],'Lezama':[780,160],'Galdakao':[740,400],'Basauri':[660,480],'Etxebarri':[580,400],'Arrigorriaga':[660,560],'Ugao-Miraballes':[660,640],'Llodio':[580,800],'Alonsotegi':[340,560],'Güeñes':[180,640],'Zalla':[100,720],'Muskiz':[-60,320],'Ortuella':[100,320],'Trapagaran':[180,400],'Berango':[260,-80],'Sopela':[340,-160],'Plentzia':[500,-240]
  
  }

    ;


     v.desc='Ría de Bilbao · Abra · Txorierri · Enkarterri';


     for(const c of v.cities){

        if(pos[c.name])[c.x,c.y]=pos[c.name];

        if(c.special)continue;

        const i=rank.indexOf(c.name);

        if(i<0)throw Error(c.name);

        const q=Math.floor(i*4/rank.length);

        c.hub=q===0;

        c.level=q===0?3:4-q;

        c.p=i===0?180:c.hub?100:20*c.level;

  
  }


}


const geography49=geography;


geography=function(){

    if(activeMap!=='bilbao')return geography49();

    const w='#c5e0e8',g='#dce4d0',path=p=>p.map((v,i)=>(i?'L':'M')+v.join(' ')).join(' '),area=(p,c)=>`<path d="${path(p)} Z" fill="${c}"/>`,label=(x,y,n,c='#71816a',a=0)=>`<text x="${x}" y="${y}" transform="rotate(${a} ${x} ${y})" fill="${c}" font-size="15" text-anchor="middle">${n}</text>`,river=(id,p,n,width=8)=>`<path id="bi-${id}" d="${path(p)}" fill="none" stroke="${w}" stroke-width="${width}" stroke-linejoin="round"/><text font-size="12" fill="#477887" stroke="${w}" stroke-width="2" paint-order="stroke"><textPath href="#bi-${id}" startOffset="50%" text-anchor="middle">${n}</textPath></text>`;


    return area([[-900,-800],[1400,-800],[1400,-400],[700,-400],[620,-320],[460,-320],[380,-240],[220,-240],[140,-160],[140,-80],[60,0],[60,80],[-20,160],[-100,160],[-180,240],[-300,240],[-380,320],[-900,320]],w)
+area([[-300,440],[-100,440],[-20,520],[60,520],[140,600],[140,680],[60,760],[-300,760]],g)
+area([[240,640],[400,640],[480,720],[480,880],[400,960],[160,960],[160,720]],g)
+area([[740,560],[900,560],[980,640],[980,1000],[740,1000],[700,960],[700,600]],g)
+area([[540,-100],[700,-100],[780,-20],[780,60],[620,60],[540,-20]],g)
+area([[300,400],[380,400],[420,440],[420,480],[380,520],[300,520],[260,480],[260,440]],g)
+area([[40,470],[80,470],[100,490],[100,510],[80,530],[40,530],[20,510],[20,490]],w)
+area([[850,280],[890,280],[910,300],[910,340],[890,360],[850,360],[830,340],[830,300]],w)
+river('nervion',[[60,80],[100,80],[140,120],[140,200],[220,280],[300,280],[380,360],[460,360],[540,440],[620,440],[620,520],[700,600],[700,720],[620,800],[620,1000]],'Nerbioi / Ría de Bilbao',15)
+river('kadagua',[[-100,820],[20,820],[100,740],[180,740],[260,660],[260,580],[340,500],[380,500],[460,420],[460,360]],'Kadagua',8)
+river('asua',[[860,100],[780,100],[740,140],[580,140],[540,180],[420,180],[380,220],[300,220],[260,260],[240,280]],'Asua',7)
+river('ibaizabal',[[1000,460],[920,460],[840,380],[760,380],[680,460],[640,460],[620,440]],'Ibaizabal',9)
+river('butron',[[900,-160],[820,-160],[740,-240],[580,-240],[540,-280],[500,-280],[460,-320]],'Butroe',7)
+river('barbadun',[[-140,600],[-140,440],[-100,400],[-100,320],[-140,280],[-180,240]],'Barbadun',7)
+label(-180,-100,'Itsaso Kantauriarra / Mar Cantábrico','#608c9b')+label(-40,25,'El Abra','#608c9b')+label(300,-275,'Costa de Uribe','#608c9b')+label(-100,570,'Montes de Triano')+label(350,465,'Pagasarri')+label(320,850,'Sierra de Ganekogorta')+label(840,800,'Macizo del Gorbea')+label(660,-45,'Monte Jata')+label(60,550,'Embalse de Oiola','#477887')+label(870,380,'Embalse de Lekubaso','#477887');

}

;



// Lagos: approximate relative population of districts and satellite towns.
{


     const v=scenarios.lagos,rank=['Lagos','Ikorodu','Ota','Ikeja','Agege','Mushin','Ojo','Ikotun','Surulere','Oshodi','Yaba','Badagry','Epe','Isolo','Egbeda','Ejigbo','Festac','Lekki','Ajah','Ketu','Ogba','Ojodu','Mile 12','Igbogbo','Ibeju','Mowe','Ibafo','Magodo','Berger','Agbara','Okokomaiko','Ijanikin','Sangotedo','Awoyaya','Imota','Agbowa','Ijede','Owode','Ibeshe','Eleko','Victoria Island','Ikoyi'];


     const pos={

        'Lagos':[0,0],'Ikoyi':[70,0],'Victoria Island':[70,70],'Lekki':[150,70],'Ajah':[230,70],'Sangotedo':[310,70],'Awoyaya':[390,70],'Ibeju':[470,70],'Eleko':[550,70],'Epe':[630,-170],'Ikorodu':[150,-240],'Ibeshe':[150,-160],'Igbogbo':[230,-240],'Ijede':[310,-240],'Imota':[390,-320],'Agbowa':[470,-320],'Yaba':[0,-80],'Surulere':[-80,-80],'Mushin':[-80,-160],'Oshodi':[-80,-240],'Ikeja':[-80,-320],'Agege':[-160,-320],'Ogba':[-80,-400],'Ojodu':[0,-400],'Berger':[80,-400],'Magodo':[80,-320],'Ketu':[0,-240],'Mile 12':[80,-240],'Owode':[80,-160],'Isolo':[-160,-160],'Ejigbo':[-240,-160],'Ikotun':[-320,-160],'Egbeda':[-320,-240],'Ota':[-400,-320],'Festac':[-160,0],'Ojo':[-240,0],'Okokomaiko':[-320,0],'Ijanikin':[-400,0],'Agbara':[-480,0],'Badagry':[-640,0],'Mowe':[80,-560],'Ibafo':[80,-480],'Apapa':[-80,0],'Aeropuerto Murtala Muhammed':[-160,-240]
  
  }

    ;


     for(const c of v.cities){

        if(pos[c.name])[c.x,c.y]=pos[c.name];

        if(c.special)continue;

        let i=rank.indexOf(c.name);

        if(i<0)throw Error(c.name);

        let q=Math.floor(i*4/rank.length);

        c.hub=q===0;

        c.level=q===0?3:4-q;

        c.p=i===0?180:c.hub?100:20*c.level;

  
  }


     v.desc='Lagos Lagoon · Badagry · Ogun · Lekki';


}


const geography50=geography;


geography=function(){

    if(activeMap!=='lagos')return geography50();

    const w='#c5e0e8',g='#dce4d0',path=p=>p.map((v,i)=>(i?'L':'M')+v.join(' ')).join(' '),area=(p,c)=>`<path d="${path(p)} Z" fill="${c}"/>`,label=(x,y,n,c='#71816a')=>`<text x="${x}" y="${y}" fill="${c}" font-size="15" text-anchor="middle">${n}</text>`,river=(id,p,n,width=8)=>`<path id="lg-${id}" d="${path(p)}" fill="none" stroke="${w}" stroke-width="${width}"/><text font-size="12" fill="#477887" stroke="${w}" stroke-width="2" paint-order="stroke"><textPath href="#lg-${id}" startOffset="50%" text-anchor="middle">${n}</textPath></text>`;


    return area([[-1000,130],[-240,130],[-200,170],[0,170],[40,130],[800,130],[1000,330],[-1000,330]],w)
+area([[35,-35],[115,-115],[115,-195],[195,-195],[275,-115],[435,-115],[515,-195],[595,-195],[595,-115],[675,-35],[675,25],[195,25],[155,-15],[75,-15]],w)
+area([[680,-260],[760,-260],[840,-180],[840,-100],[760,-20],[720,-20],[680,-60]],w)
+area([[-720,-75],[-560,-75],[-520,-35],[-440,-35],[-400,5],[-360,45],[-200,45],[-160,85],[-80,85],[-40,125],[-720,125]],w)
+area([[-650,-600],[-450,-600],[-370,-520],[-370,-440],[-450,-360],[-650,-360]],g)
+area([[250,-590],[570,-590],[650,-510],[650,-430],[570,-350],[410,-350],[330,-430],[250,-430]],g)
+area([[350,-85],[430,-85],[470,-45],[430,-5],[350,-5],[310,-45]],g)
+river('ogun',[[200,-650],[200,-490],[160,-450],[160,-370],[200,-330],[200,-290],[240,-250],[240,-170]],'Ogun River',12)
+river('oju', [[-250,-600],[-250,-520],[-210,-480],[-210,-400],[-250,-360],[-250,-280],[-290,-240],[-290,-80],[-250,-40],[-250,40]],'Owo River')
+river('creek',[[-720,45],[-560,45],[-520,85],[-280,85],[-240,125],[-40,125]],'Badagry Creek',10)
+river('epe',[[670,-75],[710,-75],[750,-35]],'Epe Channel',10)
+label(370,-55,'Lagos Lagoon','#477887')+label(760,-145,'Lekki Lagoon','#477887')+label(-470,105,'Badagry Lagoon','#477887')+label(330,110,'Lekki Peninsula','#608c9b')+label(0,225,'Gulf of Guinea · Atlantic Ocean','#608c9b')+label(-520,-490,'Ogun uplands')+label(450,-470,'Ogun forest belt')+label(390,-45,'Mangroves');

}

;


// v52: nuevos escenarios; orden de población aproximado, aeropuertos y puertos aparte.
function newRegionalMap(name,desc,rows){

    const ordinary=rows.filter(r=>!r[3]);

    return {

        name,desc,cities:rows.map(([name,x,y,special],i)=>{

            let q=Math.floor(i*4/ordinary.length),hub=!special&&q===0,level=special?3:hub?3:Math.max(1,4-q);return {

                name,x,y,p:i===0?180:special==='airport'?100:special==='port'?80:hub?100:20*level,q:[],level,hub,...(special?{

                    special
        
        }

                :{

        
        }

                )
      
      }

    
    }

        )
  
  }

}


scenarios.cairo=newRegionalMap('El Cairo','Nilo · Giza · Delta · Desierto oriental',[
['El Cairo',100,0],['Giza',-80,80],['Shubra El Kheima',100,-160],['6th of October',-400,80],['Helwan',180,400],['New Cairo',420,80],['Obour',420,-240],['10th of Ramadan',660,-320],['Badr',660,-80],['Qalyub',20,-320],['Qanater',-140,-400],['Sheikh Zayed',-400,-80],['El Marg',260,-160],['Nasr City',260,0],['Maadi',100,240],['Haram',-160,160],['Abu Nomros',-80,240],['Hawamdiya',-80,400],['El Saff',260,560],['Ayyat',-80,560],['Bulaq',-80,0],['Kerdasa',-240,0],['Awsim',-240,-160],['Khanka',260,-320],['Shibin El Qanater',260,-480],['Banha',20,-560],['Qaha',20,-400],['Tukh',20,-480],['Madinaty',500,-80],['Mostakbal City',500,80],['Aeropuerto de El Cairo',420,-80,'airport']]);


scenarios.cascadia=newRegionalMap('Seattle–Vancouver','Puget Sound · Fraser Valley · Cascades',[
['Seattle',100,480],['Vancouver',-140,-560],['Surrey',100,-480],['Burnaby',20,-560],['Tacoma',20,800],['Richmond',-140,-480],['Bellevue',260,480],['Abbotsford',420,-400],['Coquitlam',180,-560],['Everett',180,240],['Kent',180,640],['Bellingham',100,-160],['Federal Way',100,720],['Renton',260,640],['Langley',260,-480],['Delta',20,-400],['Redmond',340,400],['Kirkland',260,400],['Marysville',260,160],['Shoreline',100,320],['North Vancouver',-60,-720],['New Westminster',100,-560],['Maple Ridge',340,-560],['Mission',420,-560],['Lynnwood',180,320],['Edmonds',20,320],['Mount Vernon',180,0],['Burlington',180,-80],['Ferndale',20,-240],['Blaine',20,-320],['White Rock',100,-400],['Arlington',340,80],['Stanwood',20,80],['Mukilteo',20,240],['Anacortes',-140,0],['Port de Vancouver',-220,-560,'port'],['Aeropuerto de Vancouver',-220,-480,'airport'],['Seattle–Tacoma Airport',100,640,'airport']]);


const geography51=geography;


geography=function(){

    if(!['cairo','cascadia'].includes(activeMap))return geography51();

    const w='#c5e0e8',g='#dce4d0',path=p=>p.map((v,i)=>(i?'L':'M')+v.join(' ')).join(' '),area=(p,c)=>`<path d="${path(p)} Z" fill="${c}"/>`,label=(x,y,n,c='#71816a')=>`<text x="${x}" y="${y}" fill="${c}" font-size="15" text-anchor="middle">${n}</text>`,river=(id,p,n,width=8)=>`<path id="v52-${id}" d="${path(p)}" fill="none" stroke="${w}" stroke-width="${width}"/><text font-size="12" fill="#477887" stroke="${w}" stroke-width="2" paint-order="stroke"><textPath href="#v52-${id}" startOffset="50%" text-anchor="middle">${n}</textPath></text>`;


    if(activeMap==='cairo')return area([[-700,-750],[150,-750],[150,-650],[-10,-490],[-90,-490],[-250,-330],[-700,-330]],g)+area([[350,200],[850,200],[850,750],[350,750],[270,670],[270,280]],'#e5ddc8')+area([[-650,230],[-250,230],[-170,310],[-170,750],[-650,750]],'#e5ddc8')+river('nile',[[0,750],[0,330],[40,290],[40,130],[0,90],[0,-190],[-40,-230],[-40,-390],[-120,-470],[-120,-750]],'Nilo',24)+river('damietta',[[-40,-390],[40,-470],[120,-470],[200,-550],[200,-750]],'Ramal de Damieta',12)+river('ismailia',[[0,-100],[180,-100],[260,-20],[340,-20],[420,-100],[580,-100],[740,-260]],'Canal de Ismailía',7)+label(-390,-520,'Delta del Nilo')+label(570,450,'Desierto oriental')+label(-430,450,'Desierto occidental')+label(340,200,'Mokattam');


    return area([[-800,-850],[-320,-850],[-320,-650],[-400,-570],[-400,-330],[-240,-170],[-240,70],[-160,150],[-160,390],[-80,470],[-80,710],[-160,790],[-800,790]],w)+area([[-320,-460],[-240,-460],[-160,-380],[-160,-220],[-240,-140],[-320,-220]],w)+area([[140,360],[180,360],[220,400],[220,560],[180,600],[140,560]],w)+area([[480,-800],[800,-800],[800,1000],[480,1000],[400,920],[400,760],[480,680],[480,120],[400,40],[400,-200],[480,-280]],g)+area([[-60,-840],[440,-840],[440,-760],[360,-680],[40,-680],[-60,-780]],g)+river('fraser',[[650,-440],[490,-440],[410,-360],[250,-360],[170,-440],[90,-440],[10,-360],[-150,-360],[-310,-520]],'Fraser River',12)+river('skagit',[[650,-40],[490,-40],[410,40],[250,40],[170,120],[10,120],[-150,40]],'Skagit River',8)+river('snohomish',[[450,240],[370,240],[290,320],[210,240],[50,240],[-110,400]],'Snohomish River',8)+label(-470,-430,'Strait of Georgia','#477887')+label(-390,490,'Puget Sound','#477887')+label(185,500,'Lake Washington','#477887')+label(600,180,'Cascade Range')+label(180,-790,'Coast Mountains')+label(570,740,'Mount Rainier');

}

;



// v53: Hanoi and Bucharest, schematic metropolitan geography.
scenarios.hanoi=newRegionalMap('Hanói','Sông Hồng · Hồ Tây · Ba Vì',[
['Hanói',0,0],['Hà Đông',-160,160],['Long Biên',160,0],['Bắc Ninh',480,-240],['Đông Anh',0,-240],['Gia Lâm',240,80],['Thanh Trì',0,240],['Sơn Tây',-560,-160],['Hoài Đức',-240,0],['Thanh Oai',-160,320],['Sóc Sơn',80,-480],['Mê Linh',-240,-320],['Thường Tín',80,400],['Đan Phượng',-320,-160],['Phúc Thọ',-480,-80],['Quốc Oai',-400,160],['Thạch Thất',-480,80],['Chương Mỹ',-320,320],['Từ Sơn',320,-160],['Văn Giang',320,160],['Văn Lâm',400,80],['Yên Mỹ',400,240],['Phú Xuyên',80,560],['Ứng Hòa',-160,480],['Mỹ Đức',-400,480],['Xuân Mai',-480,320],['Phú Minh',160,480],['Kim Chung',-80,-320],['Trâu Quỳ',240,0],['Phù Đổng',240,-160],['Phố Nối',480,160],['Đông Dư',160,160],['Nội Bài',0,-400,'airport']]);


scenarios.bucharest=newRegionalMap('Bucarest','Dâmbovița · Colentina · Codrii Vlăsiei',[
['Bucarest',0,0],['Voluntari',160,-160],['Popești-Leordeni',160,160],['Chiajna',-160,0],['Bragadiru',-160,160],['Pantelimon',240,0],['Otopeni',0,-320],['Buftea',-240,-320],['Măgurele',-80,240],['Chitila',-160,-160],['Afumați',320,-160],['Corbeanca',-80,-400],['Domnești',-320,160],['Berceni',80,320],['Cernica',320,80],['Dobroești',160,-80],['Tunari',160,-320],['Ștefăneștii de Jos',240,-240],['Snagov',160,-560],['Balotești',0,-480],['Jilava',0,240],['1 Decembrie',0,400],['Glina',240,160],['Clinceni',-240,240],['Ciorogârla',-400,80],['Dragomirești-Vale',-320,-80],['Mogoșoaia',-160,-240],['Gruiu',320,-560],['Moara Vlăsiei',240,-400],['Găneasa',400,-80],['Vidra',80,480],['Dascălu',400,-320],['Henri Coandă',80,-400,'airport']]);


const geography52=geography;


geography=function(){

    if(!['hanoi','bucharest'].includes(activeMap))return geography52();

    const w='#c5e0e8',g='#dce4d0',path=p=>p.map((v,i)=>(i?'L':'M')+v.join(' ')).join(' '),area=(p,c)=>`<path d="${path(p)} Z" fill="${c}"/>`,label=(x,y,n,c='#71816a')=>`<text x="${x}" y="${y}" fill="${c}" font-size="15" text-anchor="middle">${n}</text>`,river=(id,p,n,width=8)=>`<path id="v53-${id}" d="${path(p)}" fill="none" stroke="${w}" stroke-width="${width}"/><text font-size="12" fill="#477887" stroke="${w}" stroke-width="2" paint-order="stroke"><textPath href="#v53-${id}" startOffset="50%" text-anchor="middle">${n}</textPath></text>`;


    if(activeMap==='hanoi')return area([[-760,-260],[-640,-260],[-600,-220],[-600,20],[-680,100],[-760,100]],g)+area([[-640,360],[-560,360],[-480,440],[-480,680],[-640,680]],g)+area([[-40,-650],[200,-650],[240,-610],[240,-530],[160,-450],[120,-450],[40,-530],[-40,-530]],g)+area([[-95,-100],[-55,-100],[-25,-70],[-25,-40],[-55,-10],[-95,-10],[-115,-30],[-115,-80]],w)+area([[-620,100],[-580,100],[-540,140],[-540,180],[-580,220],[-620,220]],w)+river('hong',[[-760,-340],[-520,-340],[-400,-220],[-320,-220],[-200,-100],[-120,-100],[40,60],[40,140],[120,220],[120,340],[200,420],[200,680]],'Sông Hồng',22)+river('duong',[[40,-20],[120,-100],[200,-100],[280,-20],[440,-20],[560,100]],'Sông Đuống',12)+river('day',[[-480,-240],[-360,-120],[-360,80],[-280,160],[-280,400],[-200,480],[-200,680]],'Sông Đáy')+river('nhue',[[-120,20],[-80,60],[-80,220],[-40,260],[-40,420],[40,500],[40,680]],'Sông Nhuệ')+label(-680,-80,'Ba Vì')+label(-570,560,'Hương Sơn')+label(100,-590,'Sóc Sơn')+label(-70,-65,'Hồ Tây','#477887')+label(-580,155,'Hồ Đồng Mô','#477887');


    return area([[-440,-680],[-200,-680],[-120,-600],[-120,-480],[-200,-400],[-360,-400],[-440,-480]],g)+area([[240,-680],[480,-680],[560,-600],[560,-440],[480,-360],[400,-360],[320,-440],[240,-440]],g)+area([[400,200],[560,200],[640,280],[640,480],[480,480],[400,400]],g)+area([[60,-610],[100,-610],[140,-570],[220,-570],[260,-530],[220,-490],[180,-490],[140,-530],[100,-530],[60,-570]],w)+area([[350,10],[390,10],[430,50],[430,90],[390,130],[350,130]],w)+area([[-110,-230],[-70,-230],[-30,-190],[-30,-150],[-70,-110],[-110,-110]],w)+river('dambovita',[[-560,-80],[-400,-80],[-320,0],[-240,0],[-160,80],[-40,80],[40,160],[120,160],[200,240],[320,240],[440,360],[560,360]],'Dâmbovița',12)+river('colentina',[[-440,-400],[-360,-400],[-280,-320],[-200,-320],[-120,-240],[-40,-240],[40,-160],[120,-160],[200,-80],[280,-80],[360,0],[360,80]],'Colentina',10)+river('arges',[[-560,320],[-400,320],[-320,400],[-160,400],[-80,480],[80,640],[400,640]],'Argeș',12)+river('sabar',[[-440,240],[-360,320],[-200,320],[-120,400],[-40,400],[40,480],[200,480],[360,640]],'Sabar',7)+label(-300,-550,'Codrii Vlăsiei')+label(440,-550,'Pădurea Snagov')+label(520,330,'Pădurea Cernica')+label(160,-550,'Lacul Snagov','#477887')+label(390,70,'Lacul Cernica','#477887')+label(-70,-180,'Lacul Herăstrău','#477887')+label(-300,520,'Câmpia Română');

}

;



// v54: Saint Petersburg and Adelaide; approximate population ordering.
scenarios.petersburg=newRegionalMap('San Petersburgo','Neva · Golfo de Finlandia · Lago Ládoga',[
['San Petersburgo',0,0],['Murino',80,-160],['Kolpino',240,240],['Gátchina',-160,480],['Pushkin',80,320],['Kudrovo',160,80],['Sertolovo',-160,-320],['Peterhof',-320,160],['Vsevolozhsk',320,-160],['Krasnoye Selo',-240,320],['Sestroretsk',-320,-240],['Kronstadt',-560,-80],['Lomonósov',-480,160],['Pavlovsk',80,400],['Otradnoye',400,240],['Kirovsk',560,160],['Kommunar',0,480],['Shlisselburg',640,80],['Zelenogorsk',-560,-400],['Tosno',400,480],['Yanino',240,0],['Bugry',0,-160],['Novoselye',-240,160],['Strelna',-160,160],['Metallostroy',160,240],['Roshchino',-480,-480],['Toksovo',160,-320],['Razmetelevo',320,80],['Ulyanovka',320,400],['Mga',560,320],['Sinyavino',640,240],['Pargolovo',-80,-240],['Pulkovo',0,240,'airport'],['Puerto de San Petersburgo',-120,80,'port']]);


scenarios.adelaide=newRegionalMap('Adelaida','Gulf St Vincent · River Torrens · Mount Lofty',[
['Adelaida',0,0],['Mount Barker',400,240],['Gawler',160,-560],['Mawson Lakes',80,-240],['Salisbury',80,-320],['Morphett Vale',-80,400],['Golden Grove',240,-320],['Hallett Cove',-240,320],['Modbury',240,-160],['Prospect',0,-80],['Port Adelaide',-320,-160],['Glenelg',-240,160],['Marion',-80,240],['Blackwood',80,240],['Elizabeth',80,-400],['Seaford',-160,560],['Norwood',80,0],['Unley',0,80],['Henley Beach',-320,0],['Semaphore',-400,-160],['Brighton',-240,240],['Tea Tree Gully',320,-160],['Woodville',-160,-160],['Para Hills',160,-240],['Stirling',240,160],['Aldgate',320,240],['Hahndorf',400,160],['McLaren Vale',0,560],['Willunga',0,640],['Lobethal',480,-80],['Virginia',-80,-480],['Two Wells',-160,-640],['Aeropuerto de Adelaida',-160,80,'airport'],['Outer Harbor',-400,-320,'port']]);


const geography53=geography;


geography=function(){

    if(!['petersburg','adelaide'].includes(activeMap))return geography53();

    const w='#c5e0e8',g='#dce4d0',path=p=>p.map((v,i)=>(i?'L':'M')+v.join(' ')).join(' '),area=(p,c)=>`<path d="${path(p)} Z" fill="${c}"/>`,label=(x,y,n,c='#71816a')=>`<text x="${x}" y="${y}" fill="${c}" font-size="15" text-anchor="middle">${n}</text>`,river=(id,p,n,width=8)=>`<path id="v54-${id}" d="${path(p)}" fill="none" stroke="${w}" stroke-width="${width}"/><text font-size="12" fill="#477887" stroke="${w}" stroke-width="2" paint-order="stroke"><textPath href="#v54-${id}" startOffset="50%" text-anchor="middle">${n}</textPath></text>`;


    if(activeMap==='petersburg')return area([[-900,-360],[-600,-360],[-440,-200],[-280,-200],[-200,-120],[-120,-120],[-40,-40],[-40,40],[-120,120],[-600,120],[-680,200],[-900,200]],w)+area([[-600,-110],[-520,-110],[-490,-80],[-520,-50],[-600,-50],[-630,-80]],'#f5f4ed')+area([[680,-500],[1000,-500],[1000,120],[760,120],[680,40],[680,-120],[600,-200],[600,-420]],w)+area([[-700,-650],[-240,-650],[-160,-570],[-160,-450],[-240,-370],[-400,-370],[-480,-450],[-700,-450]],g)+area([[-440,440],[-320,440],[-240,520],[-240,680],[-440,680]],g)+area([[320,-480],[400,-480],[440,-440],[440,-400],[400,-360],[320,-360],[280,-400],[280,-440]],w)+river('neva',[[680,40],[600,120],[480,120],[400,200],[320,200],[240,120],[120,120],[40,40],[-40,40]],'Neva',16)+river('okhta',[[240,-280],[240,-120],[160,-40],[160,40],[120,80],[120,120]],'Okhta')+river('izhora',[[160,560],[160,400],[200,360],[200,280],[240,240],[240,120]],'Izhora')+river('sestra',[[-240,-520],[-240,-360],[-280,-320],[-280,-240],[-320,-200]],'Sestra')+label(-460,30,'Golfo de Finlandia','#608c9b')+label(840,-180,'Lago Ládoga','#608c9b')+label(360,-420,'Lago Lembolovo','#608c9b')+label(-420,-580,'Istmo de Carelia')+label(-340,610,'Alturas de Duderhof');


    return area([[-850,-850],[-460,-850],[-460,-400],[-440,-380],[-440,-280],[-360,-200],[-360,80],[-280,160],[-280,320],[-240,360],[-240,480],[-200,520],[-200,800],[-850,800]],w)+area([[360,-720],[720,-720],[720,800],[280,800],[280,560],[200,480],[200,320],[160,280],[160,200],[200,160],[200,0],[280,-80],[280,-400],[360,-480]],g)+area([[100,300],[140,300],[180,340],[180,380],[140,420],[100,420],[60,380],[60,340]],w)+area([[300,-280],[340,-280],[380,-240],[380,-200],[340,-160],[300,-160],[260,-200],[260,-240]],w)+river('torrens',[[600,-80],[480,-80],[400,0],[320,0],[240,80],[160,80],[80,40],[40,40],[-40,40],[-120,40],[-200,120],[-280,120],[-320,80],[-360,80]],'River Torrens / Karrawirra Parri',10)+river('gawler',[[560,-560],[320,-560],[240,-480],[80,-480],[0,-400],[-240,-400],[-320,-320],[-440,-320]],'Gawler River')+river('onkaparinga',[[480,400],[400,400],[320,480],[240,480],[160,560],[80,560],[0,480],[-160,480],[-240,400]],'Onkaparinga River',10)+label(-560,80,'Gulf St Vincent','#608c9b')+label(530,350,'Mount Lofty Ranges')+label(480,-350,'Adelaide Hills')+label(120,360,'Happy Valley Reservoir','#608c9b')+label(320,-220,'Kangaroo Creek Reservoir','#608c9b')+label(-520,-500,'Barker Inlet','#608c9b');

}

;



// v55: Buenos Aires, approximate population ranking and schematic geography.
scenarios.buenosaires=newRegionalMap('Buenos Aires','Río de la Plata · Delta del Paraná · Riachuelo',[
['Buenos Aires',160,0],['La Plata',480,640],['San Justo',-160,160],['Merlo',-480,160],['Quilmes',320,320],['Lanús',160,160],['Lomas de Zamora',80,240],['Moreno',-560,0],['Florencio Varela',320,480],['San Miguel',-400,-240],['Avellaneda',240,160],['Berazategui',400,400],['Morón',-240,0],['Tigre',-80,-400],['San Isidro',0,-240],['Vicente López',80,-160],['Ramos Mejía',-160,0],['Caseros',-160,-80],['Ciudadela',-80,0],['Hurlingham',-320,-160],['Ituzaingó',-400,0],['José C. Paz',-480,-240],['Grand Bourg',-320,-320],['Pilar',-640,-400],['Escobar',-400,-480],['Don Torcuato',-240,-320],['Victoria',-80,-320],['Martínez',0,-160],['Adrogué',80,400],['Burzaco',80,480],['Monte Grande',-80,400],['Ezeiza',-160,480],['Guernica',160,560],['Longchamps',80,560],['Glew',80,640],['Hudson',480,480],['City Bell',480,560],['Ensenada',560,560],['Berisso',640,640],['General Rodríguez',-720,0],['Aeroparque Jorge Newbery',160,-160,'airport'],['Aeropuerto de Ezeiza',-240,480,'airport'],['Puerto de Buenos Aires',240,-40,'port']]);


const geography54=geography;


geography=function(){

    if(activeMap!=='buenosaires')return geography54();

    const w='#c5e0e8',g='#dce4d0',path=p=>p.map((v,i)=>(i?'L':'M')+v.join(' ')).join(' '),area=(p,c)=>`<path d="${path(p)} Z" fill="${c}"/>`,label=(x,y,n,c='#71816a')=>`<text x="${x}" y="${y}" fill="${c}" font-size="15" text-anchor="middle">${n}</text>`,river=(id,p,n,width=8)=>`<path id="ba-${id}" d="${path(p)}" fill="none" stroke="${w}" stroke-width="${width}"/><text font-size="12" fill="#477887" stroke="${w}" stroke-width="2" paint-order="stroke"><textPath href="#ba-${id}" startOffset="35%">${n}</textPath></text>`;


    return area([[-900,-800],[900,-800],[900,900],[840,900],[840,760],[680,600],[680,520],[520,360],[520,280],[360,120],[280,120],[280,-80],[200,-160],[120,-240],[40,-320],[-40,-400],[-120,-480],[-240,-600],[-900,-600]],w)+area([[-640,-600],[-320,-600],[-240,-520],[-160,-520],[-80,-440],[-160,-440],[-240,-360],[-320,-360],[-400,-440],[-640,-440]],g)+area([[-800,320],[-560,320],[-480,400],[-480,560],[-560,640],[-800,640]],g)+area([[240,560],[320,560],[400,640],[400,800],[240,800],[160,720],[160,640]],g)+area([[-400,400],[-360,400],[-320,440],[-320,480],[-360,520],[-400,520],[-440,480],[-440,440]],w)+river('parana',[[-800,-560],[-560,-560],[-480,-480],[-320,-480],[-240,-400],[-160,-400],[-80,-320],[40,-320]],'Paraná de las Palmas',14)+river('lujan',[[-800,-240],[-640,-240],[-560,-320],[-480,-320],[-400,-400],[-240,-400],[-160,-320],[-80,-320],[40,-320]],'Río Luján',8)+river('reconquista',[[-720,80],[-560,80],[-480,0],[-400,-80],[-320,-80],[-240,-160],[-240,-240],[-160,-320],[-80,-320]],'Río Reconquista',8)+river('riachuelo',[[-600,400],[-440,400],[-360,320],[-280,320],[-200,240],[-120,240],[-40,160],[40,160],[120,80],[200,80],[280,80]],'Matanza–Riachuelo',10)+river('samborombon',[[-400,800],[-240,800],[-160,720],[0,720],[80,800],[320,800],[400,880]],'Río Samborombón',7)+label(620,-100,'Río de la Plata','#608c9b')+label(-400,-530,'Delta del Paraná')+label(-380,550,'Laguna de Rocha','#477887')+label(-650,550,'Pampa ondulada')+label(300,740,'Humedales del sur')+label(520,260,'Costa rioplatense','#608c9b');

}

;



// v56: Doha metropolitan area, approximate population ranking.
scenarios.doha=newRegionalMap('Doha','Golfo Pérsico · Doha Bay · Lusail',[
['Doha',0,0],['Al Rayyan',-240,0],['Al Wakrah',160,400],['Lusail',80,-320],['Umm Salal Mohammed',-160,-400],['Al Khor',160,-720],['Al Wukair',0,400],['Al Thumama',80,240],['Muaither',-320,80],['Al Gharrafa',-240,-160],['Al Sadd',-80,0],['Al Waab',-160,80],['Al Aziziyah',-240,160],['Al Dafna',80,-160],['Al Hilal',0,160],['Al Duhail',-80,-240],['Al Kharaitiyat',-240,-320],['Al Egla',80,-400],['Al Markhiya',-80,-160],['Abu Hamour',-160,240],['Al Mamoura',-80,160],['Rawdat Al Khail',0,80],['Umm Salal Ali',-160,-560],['Al Daayen',0,-560],['Simaisma',160,-560],['Al Sakhama',-80,-480],['Al Meshaf',80,320],['Ain Khaled',-240,240],['Al Sailiya',-400,160],['Al Shahaniya',-560,-80],['Aeropuerto Hamad',240,160,'airport'],['Puerto Hamad',240,640,'port']]);


const geography55=geography;


geography=function(){

    if(activeMap!=='doha')return geography55();

    const w='#c5e0e8',g='#e5dfc8',path=p=>p.map((v,i)=>(i?'L':'M')+v.join(' ')).join(' '),area=(p,c)=>`<path d="${path(p)} Z" fill="${c}"/>`,label=(x,y,n,c='#81795f')=>`<text x="${x}" y="${y}" fill="${c}" font-size="15" text-anchor="middle">${n}</text>`;

    return area([[240,-900],[900,-900],[900,900],[320,900],[320,720],[240,640],[240,480],[320,400],[320,80],[240,0],[160,0],[160,-80],[240,-160],[240,-480],[320,-560],[240,-640]],w)+area([[-720,-800],[-480,-800],[-400,-720],[-400,-480],[-480,-400],[-720,-400]],g)+area([[-720,320],[-480,320],[-400,400],[-400,720],[-480,800],[-720,800]],g)+area([[240,-240],[280,-240],[320,-200],[320,-160],[280,-120],[240,-120],[200,-160],[200,-200]],'#f5f4ed')+label(570,-100,'Golfo Pérsico','#608c9b')+label(240,-65,'Doha Bay','#608c9b')+label(260,-265,'The Pearl')+label(-550,-570,'Desierto de Catar')+label(-550,550,'Rawdat y sabkhas')+label(400,-700,'Bahía de Al Khor','#608c9b')+label(430,550,'Costa de Al Wakrah','#608c9b');

}

;



// v59: Oran, approximate population order, schematic coastal geography.
scenarios.oran=newRegionalMap('Orán','Mediterráneo · Murdjadjo · Grande Sebkha',[
['Orán',0,0],['Bir El Djir',160,0],['Es Sénia',0,160],['Sidi Chami',160,240],['Arzew',640,-320],['Gdyel',400,-160],['Bethioua',640,-160],['Aïn El Turk',-320,-160],['Hassi Bounif',320,160],['Misserghin',-240,240],['Boutlelis',-480,320],['Oued Tlelat',240,480],['Hassi Ben Okba',320,0],['Ben Freha',480,0],['Sidi Ben Yebka',560,-240],['El Ançor',-480,-80],['Bousfer',-400,-160],['El Kerma',80,320],['Tafraoui',160,560],['Boufatis',400,320],['Hassi Mefsoukh',480,-80],['Aïn El Bia',560,-80],['Marsat El Hadjadj',800,-160],['Mers El Kébir',-160,-80],['Aïn El Karma',-560,160],['Sidi Bakhti',-640,240],['El Braya',400,480],['Cap Falcon',-400,-240],['Aeropuerto Ahmed Ben Bella',0,240,'airport'],['Puerto de Orán',80,-80,'port']]);


const geography58=geography;


geography=function(){

    if(activeMap!=='oran')return geography58();

    const w='#c5e0e8',g='#dce4d0',path=p=>p.map((v,i)=>(i?'L':'M')+v.join(' ')).join(' '),area=(p,c)=>`<path d="${path(p)} Z" fill="${c}"/>`,label=(x,y,n,c='#71816a')=>`<text x="${x}" y="${y}" fill="${c}" font-size="15" text-anchor="middle">${n}</text>`,river=(id,p,n)=>`<path id="oran-${id}" d="${path(p)}" fill="none" stroke="${w}" stroke-width="7"/><text font-size="12" fill="#477887"><textPath href="#oran-${id}" startOffset="30%">${n}</textPath></text>`;

    return area([[-900,-650],[1000,-650],[1000,-300],[800,-300],[720,-380],[560,-380],[480,-300],[400,-300],[240,-140],[80,-140],[0,-100],[-160,-140],[-240,-220],[-480,-300],[-560,-220],[-900,-220]],w)+area([[-500,-40],[-340,-40],[-260,40],[-180,40],[-100,120],[-180,200],[-340,200],[-500,40]],g)+area([[-620,400],[-460,400],[-380,480],[-220,480],[-140,560],[-220,640],[-460,640],[-620,480]],w)+area([[480,240],[640,240],[720,320],[720,480],[640,560],[480,560],[400,480],[480,400]],g)+area([[560,40],[680,40],[720,80],[720,120],[680,160],[560,160],[520,120],[520,80]],w)+river('tlel',[[320,640],[320,560],[240,480],[160,480],[80,400],[0,400],[-80,480],[-140,540]],'Oued Tlelat')+label(0,-420,'Mar Mediterráneo','#608c9b')+label(-300,90,'Murdjadjo')+label(-390,575,'Grande Sebkha d’Oran','#608c9b')+label(620,110,'Salines d’Arzew','#608c9b')+label(600,420,'Monts d’Arzew')+label(250,-210,'Golfo de Orán','#608c9b');

}

;



// v60: Grand Tunis, schematic geography and approximate population ranking.
scenarios.tunis=newRegionalMap('Túnez','Grand Tunis · Lac de Tunis · Golfe de Tunis',[
['Túnez',0,0],['Ariana',0,-240],['Ben Arous',160,240],['La Marsa',480,-320],['Ettadhamen',-240,-160],['Douar Hicher',-320,-80],['Mnihla',-240,-320],['El Mourouj',80,400],['Le Kram',480,-80],['La Goulette',480,80],['Radès',400,240],['Hammam Lif',560,400],['Mégrine',240,160],['Manouba',-320,0],['Raoued',80,-480],['Soukra',240,-240],['Carthage',480,-160],['Sidi Hassine',-320,240],['Fouchana',0,560],['Mohamedia',-160,560],['Mornag',320,640],['Hammam Chott',640,480],['Borj Cédria',720,560],['Sidi Bou Saïd',560,-240],['Gammarth',480,-480],['Kalaat El Andalous',0,-720],['Sidi Thabet',-320,-560],['Tebourba',-640,-160],['Djedeida',-480,-160],['Oued Ellil',-480,0],['Borj Louzir',160,-320],['Mornaguia',-560,320],['Aeropuerto Tunis-Carthage',160,-160,'airport'],['Puerto de Radès',400,160,'port']]);


const geography59=geography;


geography=function(){

    if(activeMap!=='tunis')return geography59();

    const w='#c5e0e8',g='#dce4d0',path=p=>p.map((v,i)=>(i?'L':'M')+v.join(' ')).join(' '),area=(p,c)=>`<path d="${path(p)} Z" fill="${c}"/>`,label=(x,y,n,c='#71816a')=>`<text x="${x}" y="${y}" fill="${c}" font-size="15" text-anchor="middle">${n}</text>`,river=(id,p,n)=>`<path id="tunis-${id}" d="${path(p)}" fill="none" stroke="${w}" stroke-width="8"/><text font-size="12" fill="#477887"><textPath href="#tunis-${id}" startOffset="20%">${n}</textPath></text>`;

    return area([[120,-920],[1000,-920],[1000,900],[880,900],[880,640],[800,560],[720,480],[640,400],[560,320],[560,160],[520,120],[520,-120],[600,-200],[600,-360],[520,-440],[400,-560],[240,-560],[160,-640],[160,-800],[120,-840]],w)+area([[80,-80],[160,-80],[200,-120],[360,-120],[440,-40],[440,40],[360,120],[240,120],[160,40],[80,40]],w)+area([[-280,80],[-200,80],[-120,160],[-120,240],[-200,320],[-280,320],[-360,240],[-360,160]],w)+area([[160,-640],[240,-640],[320,-560],[320,-480],[240,-400],[160,-400],[120,-440],[120,-600]],w)+area([[-800,400],[-640,400],[-560,480],[-560,640],[-480,720],[-560,800],[-800,800]],g)+area([[400,640],[560,640],[640,720],[640,880],[400,880],[320,800],[320,720]],g)+river('medjerda',[[-800,-400],[-640,-400],[-560,-480],[-400,-480],[-320,-560],[-160,-560],[-80,-640],[80,-640],[160,-720]],'Oued Medjerda')+river('meliane',[[0,800],[80,720],[160,720],[240,640],[240,560],[320,480],[400,480],[480,400],[560,320]],'Oued Méliane')+label(780,-160,'Golfe de Tunis','#608c9b')+label(270,0,'Lac de Tunis','#608c9b')+label(-240,210,'Sebkhet Séjoumi','#608c9b')+label(220,-520,'Sebkhet Ariana','#608c9b')+label(-650,650,'Djebel Ammar / reliefs occidentaux')+label(490,780,'Djebel Boukornine')+label(690,-410,'Côte de Carthage','#608c9b');

}

;



// v61: San Francisco Bay Area, approximate population quartiles.
scenarios.sanfrancisco=newRegionalMap('San Francisco','San Francisco Bay · Pacific Ocean · Santa Cruz Mountains',[
['San Francisco',-240,-160],['San José',240,640],['Oakland',80,-160],['Fremont',320,320],['Santa Rosa',-320,-800],['Hayward',240,160],['Sunnyvale',80,560],['Concord',400,-400],['Santa Clara',160,560],['Berkeley',80,-320],['Richmond',0,-400],['San Mateo',-160,240],['Daly City',-320,-80],['San Leandro',160,0],['Redwood City',-80,400],['Mountain View',0,480],['Alameda',80,-80],['Union City',320,240],['Walnut Creek',400,-240],['Palo Alto',-80,480],['South San Francisco',-240,80],['San Rafael',-240,-480],['Novato',-240,-640],['Cupertino',80,640],['Milpitas',320,480],['San Bruno',-240,160],['Pacifica',-400,160],['Menlo Park',-80,320],['Martinez',400,-560],['Pleasanton',480,240],['Livermore',640,240],['Dublin',480,160],['San Ramon',480,0],['Danville',480,-160],['Orinda',240,-320],['Lafayette',320,-320],['Mill Valley',-320,-400],['Sausalito',-240,-320],['Half Moon Bay',-400,400],['Los Gatos',160,720],['SFO',-160,160,'airport'],['OAK',160,80,'airport'],['SJC',240,560,'airport'],['Puerto de Oakland',40,-160,'port']]);


const geography60=geography;


geography=function(){

    if(activeMap!=='sanfrancisco')return geography60();

    const w='#c5e0e8',g='#dce4d0',path=p=>p.map((v,i)=>(i?'L':'M')+v.join(' ')).join(' '),area=(p,c)=>`<path d="${path(p)} Z" fill="${c}"/>`,label=(x,y,n,c='#71816a')=>`<text x="${x}" y="${y}" fill="${c}" font-size="15" text-anchor="middle">${n}</text>`,river=(id,p,n)=>`<path id="sf-${id}" d="${path(p)}" fill="none" stroke="${w}" stroke-width="8"/><text font-size="12" fill="#477887"><textPath href="#sf-${id}" startOffset="20%">${n}</textPath></text>`;


    return area([[-1100,-1100],[-480,-1100],[-480,-560],[-400,-480],[-400,-320],[-320,-240],[-400,-160],[-480,-80],[-480,480],[-400,560],[-400,960],[-1100,960]],w)+area([[-320,-240],[-240,-240],[-160,-320],[-80,-400],[-40,-360],[-40,-240],[0,-200],[0,-80],[80,0],[80,80],[160,160],[160,240],[240,320],[240,400],[160,480],[80,400],[0,320],[-80,240],[-80,160],[-160,80],[-160,-80],[-200,-120],[-240,-120],[-320,-200]],w)+area([[-160,-560],[-80,-640],[80,-640],[160,-560],[160,-480],[80,-400],[-40,-400],[-160,-520]],w)+area([[160,-560],[240,-640],[560,-640],[640,-560],[560,-480],[240,-480]],w)+area([[-400,240],[-320,240],[-240,320],[-240,480],[-160,560],[-160,720],[-240,800],[-400,800]],g)+area([[560,-320],[720,-320],[800,-240],[800,80],[720,160],[560,160],[520,120],[520,-200]],g)+area([[-440,-760],[-400,-760],[-360,-720],[-360,-560],[-400,-520],[-440,-560]],g)+area([[320,-120],[360,-120],[400,-80],[400,-40],[360,0],[320,-40]],w)+river('guadalupe',[[240,800],[240,720],[320,640],[320,560],[240,480],[240,400]],'Guadalupe River')+river('alameda',[[720,400],[640,400],[560,320],[480,320],[400,400],[240,400]],'Alameda Creek')+label(-680,100,'Pacific Ocean','#608c9b')+label(0,120,'San Francisco Bay','#608c9b')+label(0,-550,'San Pablo Bay','#608c9b')+label(400,-600,'Carquinez Strait','#608c9b')+label(-300,650,'Santa Cruz Mountains')+label(680,-80,'Diablo Range')+label(-420,-650,'Marin Hills')+label(365,-60,'San Pablo Reservoir','#608c9b')+label(-260,-255,'Golden Gate','#608c9b');

}

;



// v62: Greater Athens and Attica, schematic population order.
scenarios.athens=newRegionalMap('Atenas','Ática · Golfo Sarónico · Parnitha · Himeto',[
['Atenas',0,0],['El Pireo',-160,240],['Peristeri',-160,-80],['Acharnes',-80,-400],['Kallithea',0,160],['Nikaia',-240,160],['Glyfada',240,480],['Ilion',-240,-160],['Chalandri',240,-240],['Kifisia',240,-480],['Marousi',240,-320],['Nea Smyrni',80,240],['Agios Dimitrios',160,320],['Zografou',160,0],['Egaleo',-160,80],['Palaio Faliro',80,320],['Keratsini',-320,160],['Agia Paraskevi',320,-160],['Vyronas',160,80],['Petroupoli',-320,-160],['Chaidari',-320,0],['Alimos',160,400],['Elefsina',-560,0],['Aspropyrgos',-480,-160],['Megara',-880,0],['Koropi',560,240],['Gerakas',400,-240],['Pallini',480,-160],['Paiania',480,80],['Spata',640,0],['Rafina',800,-160],['Nea Makri',800,-320],['Maratón',800,-560],['Dionysos',480,-480],['Agios Stefanos',400,-640],['Thrakomakedones',-80,-560],['Fyli',-320,-400],['Mandra',-640,-160],['Voula',320,560],['Vari',480,560],['Esperides',240,560],['Pikermi',640,-160],['Aeropuerto de Atenas',720,160,'airport'],['Puerto del Pireo',-240,280,'port']]);


const geography61=geography;


geography=function(){

    if(activeMap!=='athens')return geography61();

    const w='#c5e0e8',g='#dce4d0',path=p=>p.map((v,i)=>(i?'L':'M')+v.join(' ')).join(' '),area=(p,c)=>`<path d="${path(p)} Z" fill="${c}"/>`,label=(x,y,n,c='#71816a')=>`<text x="${x}" y="${y}" fill="${c}" font-size="15" text-anchor="middle">${n}</text>`;

    return area([[-1100,80],[-880,80],[-800,160],[-640,160],[-560,80],[-480,80],[-400,160],[-320,240],[-240,280],[-160,320],[-80,320],[0,400],[80,480],[160,560],[240,640],[320,720],[480,800],[640,900],[-1100,900]],w)+area([[880,-900],[1100,-900],[1100,900],[800,900],[800,720],[880,640],[880,400],[960,320],[960,80],[880,0],[880,-240],[960,-320],[960,-480],[880,-560]],w)+area([[-720,-720],[-240,-720],[-160,-640],[-160,-480],[-240,-400],[-480,-400],[-720,-640]],g)+area([[400,-80],[480,0],[480,160],[400,240],[400,400],[320,480],[240,400],[320,320],[320,0]],g)+area([[480,-560],[640,-560],[720,-480],[640,-320],[480,-320],[400,-400]],g)+area([[-760,320],[-600,320],[-520,400],[-520,560],[-600,640],[-760,640],[-840,560],[-840,400]],'#f5f4ed')+area([[640,-640],[720,-640],[760,-600],[720,-560],[640,-560],[600,-600]],w)+label(-550,730,'Golfo Sarónico','#608c9b')+label(1000,-100,'Golfo de Eubea','#608c9b')+label(-460,-600,'Parnitha')+label(390,190,'Himeto')+label(560,-420,'Pentélico')+label(-680,480,'Salamina')+label(680,-610,'Lago de Maratón','#608c9b')+label(-560,125,'Bahía de Elefsina','#608c9b');

}

;




// 0.75: Vladivostok and Mumbai. Schematic, original octilinear cartography.
// Coordinates in a dedicated square grid; all paths retain straight 0°, 45°, or 90° segments.
const coastalMaps75={

    "vladivostok":{

        "name":"Vladivostok","desc":"Primorie · Bahías de Amur y Ussuri · Isla Russki","scale":44,"frame":[-34,-31,34,36],"land":[[[-34,-31],[34,-31],[34,36],[29,36],[29,31],[26,28],[28,26],[28,20],[25,17],[25,13],[22,10],[22,7],[25,4],[25,1],[22,-2],[22,-5],[19,-8],[19,-11],[17,-13],[15,-13],[13,-11],[13,-8],[15,-6],[15,-3],[12,0],[13,1],[13,4],[16,7],[16,10],[14,12],[12,12],[11,11],[11,8],[9,6],[6,6],[5,7],[7,9],[9,11],[10,12],[12,14],[12,15],[10.0,17.0],[10,18],[7,18],[5,16],[5,14],[7,12],[5,10],[3,10],[2,11],[0,11],[-2,9],[-2,6],[-4,4],[-4,1],[-2,-1],[-2,-4],[-4,-6],[-4,-9],[-7,-12],[-7,-15],[-10,-18],[-14,-18],[-17,-15],[-18.0,-14.0],[-18,-12],[-16,-10],[-16,-7],[-19,-4],[-19,0],[-21,2],[-20,3],[-17,3],[-16,4],[-16,6],[-19,9],[-21,9],[-23,11],[-23,14],[-21,16],[-21,19],[-24,22],[-24,26],[-22,28],[-22,31],[-24,33],[-24,36],[-34,36]],[[-1,15],[1,13],[3,13],[4,14],[4,18],[7,21],[7,24],[4,27],[1,27],[-1,25],[-2,25],[-4,23],[-6,23],[-8,21],[-8,18],[-5,15],[-3,15],[-2,16],[-2,19],[0,21],[2,21],[2,19],[0,17],[-1,17]],[[-10,25],[-7,25],[-5,27],[-5,30],[-7,32],[-10,32],[-12,30],[-12,27]],[[-8,33],[-6,33],[-4,35],[-4,36],[-10,36],[-10,35]],[[20,21],[23,21],[25,23],[25,26],[23,28],[20,28],[18,26],[18,23]],[[13,24],[14,23],[16,23],[17,24],[17,26],[15,28],[13,26]],[[-13,15],[-12,14],[-10,14],[-9,15],[-9,17],[-11,19],[-13,17]]],"terrain":[[[[-33,-28],[-25,-28],[-21,-24],[-21,-19],[-26,-14],[-29,-14],[-33,-18]],"forest"],[[[-32,-12],[-26,-12],[-23,-9],[-23,-4],[-25,-2],[-25,7],[-29,11],[-34,11],[-32.0,9.0]],"forest"],[[[-34,16],[-29,16],[-27,18],[-27,27],[-31,31],[-34,31]],"forest"],[[[0,-26],[5,-26],[9,-22],[9,-18],[6,-15],[6,-9],[9,-6],[9,-2],[6,1],[2,1],[-1,-2],[-1,-7],[1,-9],[1,-16],[-2,-19],[-2,-24]],"forest"],[[[21,-28],[29,-28],[33,-24],[33,-12],[31,-10],[26,-10],[23,-13],[23,-19],[21,-21]],"forest"],[[[28,0],[34,0],[34,17],[31,20],[28,17],[28,12],[25,9],[25,4],[28.0,1.0]],"forest"],[[[-4,15],[0,15],[3,18],[3,23],[1.0,25.0],[0,25],[-3.0,22.0],[-4,22],[-6,20],[-6,17]],"forest"],[[[-31,-22],[-27,-22],[-25,-20],[-27,-18],[-30,-18],[-32,-20],[-31.0,-21.0]],"ridge"],[[[2,-21],[5,-21],[7,-19],[7,-14],[5,-12],[3,-12],[1,-14],[1,-19],[2.0,-20.0]],"ridge"],[[[27,-25],[30,-25],[32,-23],[32,-16],[29,-13],[26,-16],[26,-23],[27.0,-24.0]],"ridge"],[[[29,3],[32,3],[34,5],[34,12],[32,14],[30,12],[30,8],[28,6],[29.0,5.0]],"ridge"]],"lakes":[[[-8,-25],[-6,-25],[-5,-24],[-5,-22],[-6,-21],[-8,-23]],[[11,-22],[13,-22],[14,-21],[14,-19],[12,-19],[11,-20]]],"rivers":[["Razdolnaya",[[-22,-31],[-22,-28],[-20,-26],[-18,-26],[-16,-24],[-16,-21],[-14,-19]],8],["Artemovka",[[23,-30],[23,-26],[21,-24],[21,-21],[18,-18],[18,-15],[17,-14]],7],["Shkotovka",[[34,-12],[31,-12],[29,-10],[27,-10],[25,-8],[23,-8]],6]],"labels":[[-11,0,"Bahía de Amur","water"],[19,5,"Bahía de Ussuri","water"],[4,11.8,"Cuerno de Oro","water"],[-1,12.5,"Bósforo Oriental","water"],[2,27.5,"Isla Russki","water"],[-6,32.2,"Isla Popov","water"],[2,-23,"Península Muraviov-Amurski","land"],[-30,-23,"Primorie","land"],[26,-15,"Sijoté-Alín","land"],[15,32,"Golfo de Pedro el Grande","water"]],"cities":[["Vladivostok",1.0,7.0],["Artiom",14.0,-17.75],["Ussuriysk",-22.0,-25.0],["Volno-Nadezhdinskoye",-6.0,-18.0],["Tavrichanka",-17.0,-20.0],["Shkotovo",25.0,-6.75],["Bolshói Kamen",28.0,9.0],["Vtoraya Rechka",1.0,1.0],["Pervaya Rechka",1.0,4.0],["Churkin",10.0,15.0],["Trudovoye",12.0,-12.0],["Sedanka",1.0,-5.0],["Okeanskaya",1.0,-9.0],["Sanatornaya",1.0,-12.0],["Sakharny Klyuch",7.0,-13.0],["Snegovaya",5.0,0.0],["Balyaeva",5.0,4.0],["Lugovaya",10.0,4.0],["Tikhaya",13.0,8.0],["Patrokl",14.0,10.0],["Zarya",1.0,-2.0],["Morgorodok",5.0,-3.0],["Snegovaya Pad",9.0,-3.0],["Shamora",11.0,-5.0],["Gornostay",12.0,2.0],["De-Friz",-5.0,-19.25],["Novy",-9.0,-22.0],["Kiparisovo",-12.0,-26.0],["Razdolnoye",-17.0,-27.0],["Baranovsky",-20.0,-29.0],["Mnogoudobnoye",25.0,-14.0],["Artiomovski",18.0,-22.0],["Surazhevka",20.0,-26.0],["Knevichi",11.0,-24.0],["Oleniy",16.0,-27.0],["Solovey-Klyuch",-3.0,-23.0],["Prokhladnoye",-10.0,-20.0],["Sirenevka",-13.0,-23.0],["Krasny Yar",-26.0,-21.0],["Perevoznaya",-28.0,20.0],["Barabash",-29.0,14.0],["Bezverkhovo",-26.0,27.0],["Peschanaya",-19.0,5.0],["Amba",-28.0,-1.0],["Smolyaninovo",29.0,-6.0],["Sukhodol",30.0,3.0],["Fokino",28.0,14.0],["Dunay",31.0,18.0],["Rudnevo",30.0,25.0],["Ayaks",3.0,17.0],["Podnozhye",-4.0,18.0],["Rynda",-3.0,20.0],["Voevoda",3.0,24.0],["Ekipazhny",6.0,22.0],["Popov",-8.0,28.0],["Reyneke",-7.0,34.75],["Putyatin",21.5,24.5],["Aeropuerto de Vladivostok",15.0,-24.0,"airport"],["Puerto de Vladivostok",0.0,8.5,"port"],["Puerto de Bolshói Kamen",29.0,12.0,"port"]]
  
  }

    ,"mumbai":{

        "name":"Mumbai","desc":"Mar Arábigo · Thane · Navi Mumbai · Ghats occidentales","scale":48,"frame":[-25,-32,37,35],"land":[[[-25,-32],[37,-32],[37,35],[13,35],[13,32],[16,29],[16,27],[18,25],[18,23],[20,21],[20,19],[18,17],[15,17],[13,19],[13,21],[10,24],[8,24],[8,22],[10,20],[10,17],[12,15],[15,15],[17,13],[17,11],[15,9],[12,9],[12,6],[10,4],[10,1],[12,-1],[12,-4],[10,-6],[10,-9],[12,-11],[12,-14],[10,-16],[7,-16],[5,-18],[2,-18],[0,-20],[-1.0,-21.0],[-4,-21],[-5.0,-22.0],[-6,-22],[-10,-22],[-12,-22],[-16,-22],[-19,-25],[-21,-27],[-25,-27]],[[-13,-17],[-10,-17],[-8,-19],[-5,-19],[-3,-17],[2,-17],[4,-15],[7,-15],[9,-13],[9,-10],[7,-8],[8,-7],[8,-2],[6,0],[6,4],[8,6],[8,10],[6,12],[4,12],[3,13],[3,16],[1,18],[2,19],[2,23],[0,25],[0,29],[-2,31],[-5,31],[-5,28],[-3,26],[-5,24],[-7,24],[-7,22],[-5,20],[-5,18],[-7,16],[-7,14],[-6,13],[-9,10],[-9,8],[-12,5],[-12,3],[-10,1],[-10,-2],[-12,-4],[-14,-4],[-16,-6],[-16,-8],[-13,-11],[-15,-13],[-15,-15]],[[-1,35],[0.0,34.0],[0,33],[3,33],[5,31],[7,31],[9,29],[12,29],[12,32],[9,35]],[[5,16],[6,15],[7,15],[8,16],[8,18],[7,19],[5,19],[4,18],[5.0,17.0]],[[4,21],[5,20],[6,20],[7,21],[7,24],[6,25],[5,25],[4,24],[3,23],[3,22]],[[-14,-21],[-13,-21],[-12.5,-20.5],[-13,-20],[-14,-20],[-14.5,-20.5]],[[-16,-11],[-17,-12],[-18,-11],[-18,-9],[-17,-8],[-16,-9]]],"terrain":[[[[-17,-31],[-11,-31],[-8,-28],[-8,-24],[-11,-21],[-16,-21],[-19,-24],[-19,-28],[-17.0,-30.0]],"forest"],[[[0,-15],[3,-15],[6,-12],[6,-8],[4,-6],[4,-3],[1,0],[-1,-2],[-1,-6],[1,-8],[0,-9],[-2,-11],[-2,-13]],"forest"],[[[18,-30],[25,-30],[29,-26],[29,-20],[26,-17],[26,-10],[29,-7],[29,-1],[25,3],[22,3],[18,-1],[18,-5],[20,-7],[20,-14],[18,-16]],"forest"],[[[31,-12],[36,-12],[37,-11],[37,10],[34,13],[31,10],[31,4],[29,2],[29,-8],[31.0,-10.0]],"forest"],[[[23,10],[27,10],[31,14],[31,21],[34,24],[34,31],[30.0,35.0],[29,35],[22,35],[20,33],[20,28],[23,25],[23,21],[21,19],[21,13],[23.0,11.0]],"forest"],[[[3,-13],[5,-11],[5,-8],[3,-6],[1,-8],[1,-11]],"ridge"],[[[24,-28],[27,-25],[27,-20],[24,-17],[22,-19],[22,-26]],"ridge"],[[[31,-12],[34,-9],[34,-2],[32,0],[30,-2],[30,-10],[31.0,-11.0]],"ridge"],[[[26,13],[29,16],[29,22],[32,25],[32,30],[30,32],[27,29],[27,24],[24,21],[24,15]],"ridge"]],"lakes":[[[3,-7],[4,-8],[5,-7],[5,-5],[4,-4],[3,-5]],[[1,-11],[2,-12],[3,-11],[3,-10],[2,-9],[1,-10]],[[0,-2],[2,-2],[3,-1],[2,0],[0,0],[-1,-1]],[[27,-13],[29,-13],[30,-12],[29,-11],[27,-11],[26,-12]]],"rivers":[["Ulhas",[[31,-32],[29,-30],[26,-30],[23,-27],[20,-27],[18,-25],[14,-25],[11,-22],[7,-22],[4,-19]],9],["Mithi",[[1,-1],[0,0],[0,3],[-2,5],[-4,5],[-6,7],[-9,7]],6],["Dahisar",[[-1,-11],[-3,-11],[-5,-9],[-8,-9],[-10,-7],[-13,-7]],5],["Panvel",[[29,9],[26,9],[24,11],[21,11],[19,13],[17,13]],7]],"labels":[[-18,10,"Mar Arábigo","water"],[0,-20.4,"Vasai Creek","water"],[10.2,0,"Thane Creek","water"],[-15,-2,"Malad Creek","water"],[-10,15,"Bahía de Mahim","water"],[-10,26,"Back Bay","water"],[5,27,"Puerto de Mumbai","water"],[24,-9,"Ghats occidentales","land"],[2,-13,"P. N. Sanjay Gandhi","land"],[11,26,"Elephanta","water"],[19,15,"Panvel Creek","water"]],"cities":[["Mumbai CSMT",-2.0,22.0],["Thane",6.0,-12.0],["Navi Mumbai",15.0,3.0],["Kalyan",20.0,-17.0],["Vasai",-12.0,-25.0],["Virar",-15.0,-29.0],["Bhiwandi",11.0,-23.75],["Dadar",-3.0,17.0],["Bandra",-5.0,12.0],["Andheri",-5.0,3.0],["Borivali",-6.0,-11.0],["Mira Road",-8.0,-16.0],["Panvel",22.0,13.0],["Dombivli",17.0,-15.0],["Ulhasnagar",23.0,-17.0],["Ambernath",26.0,-17.0],["Badlapur",29.0,-15.0],["Palava",20.0,-9.0],["Mulund",5.0,-8.5],["Nahur",5.5,-4.0],["Bhandup",4.0,-2.0],["Kanjurmarg",3.0,1.0],["Vikhroli",3.0,4.0],["Ghatkopar",4.0,7.0],["Chembur",5.0,10.0],["Kurla",-1.0,7.0],["Sion",-1.0,11.0],["Matunga",-3.0,14.0],["Wadala",0.0,15.0],["Sewri",0.0,19.0],["Cotton Green",-2.0,20.0],["Byculla",-4.0,19.0],["Churchgate",-4.0,23.0],["Colaba",-3.0,29.0],["Cuffe Parade",-3.0,27.0],["Marine Lines",-4.0,21.0],["Prabhadevi",-4.25,16.0],["Lower Parel",-2.0,18.25],["Mahim",-5.0,14.0],["Khar",-5.0,10.0],["Santacruz",-5.0,7.25],["Vile Parle",-5.25,5.0],["Jogeshwari",-5.0,0.0],["Goregaon",-5.0,-3.0],["Malad",-6.0,-6.0],["Kandivali",-6.0,-8.0],["Dahisar",-6.0,-14.0],["Bhayandar",-10.0,-16.0],["Gorai",-14.0,-7.0],["Uttan",-13.0,-14.0],["Madh",-11.0,3.0],["Versova",-9.0,1.0],["Powai",1.0,2.0],["Chandivali",1.0,5.0],["Mankhurd",6.0,8.0],["Trombay",6.5,10.0],["Kalwa",14.0,-11.0],["Mumbra",14.0,-7.0],["Airoli",14.0,-2.0],["Rabale",15.0,0.0],["Ghansoli",17.0,0.0],["Kopar Khairane",17.0,3.0],["Vashi",14.0,6.0],["Sanpada",17.0,6.0],["Juinagar",19.0,6.0],["Nerul",19.0,9.0],["Seawoods",19.75,11.0],["CBD Belapur",22.0,9.0],["Kharghar",24.75,9.0],["Taloja",25.0,5.0],["Kamothe",24.0,12.0],["Kalamboli",25.25,11.0],["Uran",11.0,20.0],["Dronagiri",12.25,19.0],["Nhava Sheva",13.0,17.0],["Pen",23.0,28.0],["Alibag",5.0,33.0],["Nalasopara",-13.0,-27.0],["Naigaon",-8.0,-23.0],["Juchandra",-5.0,-23.0],["Kaman",-4.0,-27.0],["Anjur",10.0,-27.0],["Titwala",25.0,-25.0],["Shahad",23.0,-21.0],["Karjat",32.0,7.0],["Khopoli",32.0,17.0],["Matheran",28.0,3.0],["Chowk",28.0,19.0],["Rasayani",25.0,22.0],["Elephanta",5.0,23.0],["Aeropuerto CSMIA",-1.25,5.5,"airport"],["Aeropuerto Navi Mumbai",24.0,16.0,"airport"],["Puerto de Mumbai",0.0,21.0,"port"],["Puerto JNPT",15.0,16.0,"port"]]
  
  }

}

;


for (const [id,d] of Object.entries(coastalMaps75)) {


      const scale=d.scale;


      const [x0,y0,x1,y1]=d.frame;


      const scenario=newRegionalMap(d.name,d.desc,d.cities.map(([name,x,y,special])=>[name,x*scale,y*scale,special]));


      scenario.bounds={

        x:x0*scale,y:y0*scale,w:(x1-x0)*scale,h:(y1-y0)*scale
  
  }

    ;


      scenarios[id]=scenario;


}


const geography75Previous=geography;


geography=function(){


      const d=coastalMaps75[activeMap];

    if(!d)return geography75Previous();


      const scale=d.scale,w='#c5e0e8',land='#dce4d0',ridge='#c4d2b7';


      const p=(coords,close=false)=>coords.map(([x,y],i)=>(i?'L':'M')+(x*scale)+' '+(y*scale)).join(' ')+(close?' Z':'');


      const area=(coords,color,attrs='')=>`<path d="${p(coords,true)}" fill="${color}" ${attrs}/>`;


      const [x0,y0,x1,y1]=d.frame;


      const frame=[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];


      // A single water mask, with actual holes for all mainland and island landmasses.
  // Terrain is underneath the mask, so hills cannot spill into the sea.
  const ocean=p(frame,true)+' '+d.land.map(q=>p(q,true)).join(' ');


      let out=d.terrain.map(([q,kind])=>area(q,kind==='ridge'?ridge:land,kind==='ridge'?'stroke="#b8c8ad" stroke-width="2"':'')).join('');


      out+=`<path d="${ocean}" fill="${w}" fill-rule="evenodd" stroke="#a9c8cc" stroke-width="2" stroke-linejoin="round"/>`;


      out+=d.lakes.map(q=>area(q,w,'stroke="#a9c8cc" stroke-width="1.5"')).join('');


      for(const [name,q,width] of d.rivers) {


            out+=`<path d="${p(q)}" fill="none" stroke="${w}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;


            // A small unobtrusive name near the upper river section.
    const [x,y]=q[Math.min(2,q.length-1)];


            out+=`<text x="${x*scale+11}" y="${y*scale-13}" font-size="18" fill="#608c9b" text-anchor="start" pointer-events="none">${name}</text>`;


  
  
  }


      for(const [x,y,name,kind] of d.labels)out+=`<text x="${x*scale}" y="${y*scale}" fill="${kind==='water'?'#608c9b':'#71816a'}" font-size="${kind==='water'?23:21}" text-anchor="middle" pointer-events="none">${name}</text>`;


      return out;


}

;


// Georgia (country): original, schematic national overview based on geographic coordinates.
// Neighbours are background only; all playable stations are in Georgia.
(function(){


     const R=440,cx=43.25,cy=42.25,project=(lon,lat)=>[(lon-cx)*R*.77,(cy-lat)*R];
 const border=[
 [40.01,43.53],[40.17,43.45],[40.38,43.49],[40.55,43.38],[40.8,43.32],[41.02,43.22],[41.16,43.23],[41.27,43.13],[41.4,43.18],[41.52,43.14],[41.68,43.02],[41.84,43.07],[42.03,43.01],[42.19,42.96],[42.35,43.04],[42.55,42.99],[42.69,43.03],[42.83,42.97],[43.03,42.90],[43.14,42.78],[43.32,42.77],[43.42,42.85],[43.58,42.84],[43.7,42.75],[43.88,42.76],[44.04,42.68],[44.18,42.74],[44.38,42.73],[44.5,42.68],[44.67,42.77],[44.82,42.75],[44.95,42.70],[45.08,42.74],[45.24,42.69],[45.38,42.73],[45.5,42.64],[45.64,42.70],[45.81,42.62],[46.0,42.60],[46.14,42.51],[46.29,42.42],[46.43,42.40],[46.58,42.30],[46.67,42.18],[46.6,42.05],[46.45,41.96],[46.51,41.88],[46.31,41.78],[46.28,41.68],[46.15,41.61],[46.26,41.49],[46.06,41.37],[45.92,41.31],[45.8,41.22],[45.61,41.2],[45.44,41.25],[45.28,41.29],[45.16,41.37],[45.0,41.32],[44.84,41.29],[44.7,41.31],[44.55,41.25],[44.37,41.26],[44.25,41.2],[44.06,41.22],[43.9,41.15],[43.77,41.1],[43.57,41.18],[43.43,41.22],[43.27,41.19],[43.13,41.15],[42.99,41.19],[42.8,41.21],[42.65,41.30],[42.48,41.36],[42.34,41.35],[42.23,41.44],[42.04,41.47],[41.91,41.52],[41.76,41.51],[41.65,41.55],
 // The coastline from Sarpi to the Psou follows the Black Sea south to north.
 [41.57,41.55],[41.56,41.62],[41.61,41.68],[41.69,41.72],[41.77,41.82],[41.81,41.94],[41.79,42.05],[41.75,42.14],[41.7,42.2],[41.67,42.25],[41.62,42.33],[41.58,42.42],[41.52,42.49],[41.45,42.54],[41.37,42.59],[41.28,42.64],[41.2,42.68],[41.11,42.73],[41.03,42.78],[40.94,42.83],[40.84,42.88],[40.75,42.94],[40.66,43.0],[40.58,43.05],[40.51,43.12],[40.44,43.2],[40.35,43.28],[40.25,43.34],[40.16,43.4],[40.08,43.46]
 ];
 const towns=[
 ['Tiflis',44.80,41.72],['Kutaisi',42.70,42.27],['Batumi',41.64,41.65],['Rustavi',45.0,41.55],['Zugdidi',41.87,42.51],['Gori',44.11,41.98],['Poti',41.68,42.15],['Sukhumi',41.0,43.0],['Khashuri',43.59,41.99],['Samtredia',42.34,42.16],['Senaki',42.06,42.27],['Zestaponi',43.04,42.11],['Marneuli',44.81,41.48],['Telavi',45.48,41.92],['Ozurgeti',42.0,41.92],['Kobuleti',41.77,41.82],['Akhaltsikhe',42.99,41.64],['Chiatura',43.3,42.28],['Tskaltubo',42.6,42.33],['Borjomi',43.38,41.84],['Kaspi',44.42,41.93],['Mtskheta',44.72,41.85],['Gardabani',45.09,41.46],['Bolnisi',44.53,41.45],['Akhalkalaki',43.48,41.40],['Gurjaani',45.80,41.74],['Sagarejo',45.33,41.73],['Lagodekhi',46.28,41.83],['Kvareli',45.82,41.95],['Sighnaghi',45.92,41.62],['Dedoplistskaro',46.11,41.47],['Dusheti',44.70,42.08],['Stepantsminda',44.64,42.66],['Tianeti',44.96,42.11],['Vale',42.83,41.62],['Ninotsminda',43.59,41.27],['Tsalka',44.09,41.60],['Tetritsqaro',44.46,41.54],['Dmanisi',44.20,41.33],['Aspindza',43.25,41.57],['Akhaldaba',43.47,41.93],['Surami',43.55,42.03],['Kareli',43.90,42.02],['Tskhinvali',43.98,42.23],['Sachkhere',43.42,42.35],['Kharagauli',43.20,42.02],['Baghdati',42.82,42.07],['Vani',42.51,42.08],['Khoni',42.42,42.32],['Terjola',42.98,42.17],['Tkibuli',42.99,42.35],['Ambrolauri',43.15,42.52],['Oni',43.45,42.58],['Tsageri',42.77,42.65],['Mestia',42.73,43.05],['Jvari',42.03,42.72],['Tsalenjikha',42.07,42.60],['Chokhatauri',42.24,42.02],['Lanchkhuti',42.03,42.09],['Khobi',41.90,42.32],['Anaklia',41.57,42.39],['Khelvachauri',41.67,41.60],['Keda',41.95,41.65],['Shuakhevi',42.19,41.68],['Khulo',42.31,41.64],['Gagra',40.27,43.32],['Pitsunda',40.34,43.18],['Gudauta',40.63,43.10],['New Athos',40.81,43.08],['Ochamchire',41.47,42.71],['Tkvarcheli',41.70,42.84],['Gali',42.00,42.63],
 ['Aeropuerto de Tiflis',44.96,41.67,'airport'],['Aeropuerto de Kutaisi',42.48,42.18,'airport'],['Aeropuerto de Batumi',41.61,41.62,'airport'],['Puerto de Batumi',41.66,41.67,'port'],['Puerto de Poti',41.66,42.18,'port']
 ];
 // Coastline is simplified for readability; move only points outside its land polygon
 // to the nearest inland position. Labels remain associated with their real localities.
 const pointInside=(p,poly)=>{

        let hit=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){

            const a=poly[i],b=poly[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])hit=!hit
    
    }

        return hit
  
  }

    ;
 const polys=towns.map(([name,lon,lat,special])=>{

        if(!pointInside([lon,lat],border)){

            let found;for(let r=.015;r<=.4&&!found;r+=.015)for(let a=0;a<16;a++){

                const p=[lon+r*Math.cos(a*Math.PI/8),lat+r*Math.sin(a*Math.PI/8)];if(pointInside(p,border)){

                    found=p;break
        
        }

      
      }

            if(found)[lon,lat]=found
    
    }

        const [x,y]=project(lon,lat);return [name,Math.round(x),Math.round(y),special]
  
  }

    );
 const data=newRegionalMap('Georgia','Cáucaso · Mar Negro · Valles de Rioni y Mtkvari',polys);
 data.bounds={

        x:-1330,y:-680,w:2660,h:1440
  
  }

    ;scenarios.georgia=data;
 const old=geography;
 geography=function(){

        if(activeMap!=='georgia')return old();
  const path=(pts,close=false)=>pts.map(([lon,lat],i)=>{

            let [x,y]=project(lon,lat);return (i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)
    
    }

        ).join(' ')+(close?' Z':'');
  const fill=(p,c)=>`<path d="${path(p,true)}" fill="${c}"/>`;
  const river=(p,w)=>`<path d="${path(p)}" fill="none" stroke="#c5e0e8" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const label=(lon,lat,t,color='#73827f',size=23)=>{

            let [x,y]=project(lon,lat);return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" fill="${color}" pointer-events="none">${t}</text>`
    
    }

        ;
  let country=path(border,true),sea=[[39.1,43.8],[40.01,43.53],[40.08,43.46],[40.16,43.4],[40.25,43.34],[40.35,43.28],[40.44,43.2],[40.51,43.12],[40.58,43.05],[40.66,43],[40.75,42.94],[40.84,42.88],[40.94,42.83],[41.03,42.78],[41.11,42.73],[41.2,42.68],[41.28,42.64],[41.37,42.59],[41.45,42.54],[41.52,42.49],[41.58,42.42],[41.62,42.33],[41.67,42.25],[41.7,42.2],[41.75,42.14],[41.79,42.05],[41.81,41.94],[41.77,41.82],[41.69,41.72],[41.61,41.68],[41.56,41.62],[41.57,41.55],[41.52,41.46],[41.4,41.38],[39.1,41.38]];
  // Gray background depicts surrounding countries. Clip relief to Georgia.
  let out=`<defs><clipPath id="georgia-clip"><path d="${country}"/></clipPath></defs><rect x="-1600" y="-950" width="3200" height="2200" fill="#d3d5d3"/>`+fill(sea,'#c5e0e8')+`<path d="${country}" fill="#f5f4ed" stroke="#94a5a1" stroke-width="3" stroke-linejoin="round"/>`;
  out+=`<g clip-path="url(#georgia-clip)">`;
  out+=fill([[40.1,43.49],[40.6,43.50],[41.5,43.38],[42.3,43.22],[43.1,43.18],[43.9,43.11],[44.6,43.04],[45.4,42.99],[46.3,42.87],[46.5,42.57],[45.9,42.45],[45.1,42.5],[44.5,42.42],[43.8,42.56],[43.1,42.67],[42.4,42.68],[41.7,42.75],[41.1,42.91],[40.5,43.08]],'#dce4d0');
  out+=fill([[41.3,41.55],[41.9,41.91],[42.5,41.85],[43.1,41.80],[43.7,41.68],[44.2,41.59],[44.6,41.49],[44.6,41.16],[41.3,41.1]],'#dce4d0');
  out+=fill([[40.3,43.5],[41.5,43.4],[42.6,43.25],[43.7,43.06],[44.4,42.94],[45.3,42.97],[46.1,42.79],[46.3,42.62],[45.6,42.66],[44.8,42.68],[44.1,42.62],[43.4,42.73],[42.7,42.81],[41.9,42.9],[41.0,43.06]],'#c4d2b7');
  out+=river([[42.8,42.8],[42.9,42.6],[42.8,42.43],[42.72,42.29],[42.54,42.19],[42.31,42.17],[42.07,42.19],[41.83,42.16],[41.68,42.15]],10);
  out+=river([[42.6,41.25],[42.84,41.44],[42.99,41.64],[43.25,41.62],[43.37,41.84],[43.54,41.95],[43.8,41.95],[44.1,41.98],[44.39,41.94],[44.72,41.85],[44.8,41.72],[45,41.54],[45.19,41.39],[45.4,41.3]],9);
  out+=river([[45.16,42.42],[45.37,42.2],[45.55,42.08],[45.8,41.94],[46.08,41.83],[46.3,41.7]],7);
  out+=river([[42.7,43.15],[42.4,42.98],[42.23,42.82],[42.06,42.72],[41.93,42.56],[41.76,42.4]],7);
  out+=fill([[43.68,41.35],[43.76,41.39],[43.83,41.36],[43.79,41.29],[43.70,41.28]],'#c5e0e8');
  out+='</g>';
  out+=label(41.8,43.28,'GRAN CÁUCASO','#788b78',25)+label(42.4,41.50,'CÁUCASO MENOR','#788b78',21)+label(42.2,42.1,'Rioni','#608c9b',18)+label(44.2,41.85,'Mtkvari','#608c9b',18)+label(45.75,42.15,'Alazani','#608c9b',18);
  out+=label(39.8,42.3,'MAR NEGRO','#608c9b',27)+label(43.2,43.52,'RUSIA','#858d8b',30)+label(41.4,41.05,'TURQUÍA','#858d8b',27)+label(44.25,40.93,'ARMENIA','#858d8b',27)+label(46.5,41.03,'AZERBAIYÁN','#858d8b',27);
  return out;
 
  
  }

    ;
}

)();


// 0.77: schematic octilinear geography; coordinates are intended for gameplay, not navigation.
(function(){


     const prev=geography;
 const oct=(a,b)=>{

        let [x,y]=a,dx=b[0]-x,dy=b[1]-y,m=Math.min(Math.abs(dx),Math.abs(dy));return m&&Math.abs(dx)!==Math.abs(dy)?[[x+Math.sign(dx)*m,y+Math.sign(dy)*m],b]:[b]
  
  }

    ;
 const clean=p=>p.map(([x,y])=>[Math.round(x),Math.round(y)]);
 const points=(p,closed=false)=>{

        p=clean(p);let out=[p[0]];for(let i=1;i<p.length;i++)out.push(...oct(p[i-1],p[i]));if(closed)out.push(...oct(p.at(-1),p[0]));return out
  
  }

    ;
 const path=(p,close=false)=>points(p,close).map(([x,y],i)=>(i?'L':'M')+x+' '+y).join(' ')+(close?' Z':'');
 const area=(p,c,extra='')=>`<path d="${path(p,true)}" fill="${c}" ${extra}/>`;
 const stroke=(p,c,width)=>`<path d="${path(p)}" fill="none" stroke="${c}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
 const label=(x,y,n,c='#71816a',size=20)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" text-anchor="middle" pointer-events="none">${n}</text>`;
 const land='#f5f4ed',sea='#c5e0e8',neighbor='#d2d7d4',wood='#dce4d0',high='#c4d2b7';
 // Keep stations on visible land and separated in the static schematic.
 const inPoly=(p,poly)=>{

        let hit=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){

            const a=poly[i],b=poly[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])hit=!hit
    
    }

        return hit
  
  }

    ;
 const edgeDistance=(p,poly)=>{

        let min=Infinity;for(let i=0,j=poly.length-1;i<poly.length;j=i++){

            const a=poly[j],b=poly[i],dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)));min=Math.min(min,Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy))
    
    }

        return min
  
  }

    ;
 function placeStations(s,lands){


          const shapes=lands.map(poly=>points(poly,true)),placed=[];
  for(const [i,c] of s.cities.entries()){


               const origin=[c.x,c.y],current=shapes.filter(p=>inPoly(origin,p));
   const target=current.length?current:shapes;
   const margin=i===0||c.hub?28:17;
   const valid=p=>target.some(poly=>inPoly(p,poly)&&edgeDistance(p,poly)>=margin)&&placed.every(q=>Math.hypot(p[0]-q[0],p[1]-q[1])>=30);
   let result=valid(origin)?origin:null;
   for(let r=4;!result&&r<=240;r+=4){

                const cand=[];for(let t=0;t<32;t++){

                    let a=t*Math.PI/16,p=[Math.round(origin[0]+r*Math.cos(a)),Math.round(origin[1]+r*Math.sin(a))];if(valid(p))cand.push(p)
        
        }

                if(cand.length)result=cand.sort((a,b)=>Math.hypot(a[0]-origin[0],a[1]-origin[1])-Math.hypot(b[0]-origin[0],b[1]-origin[1]))[0]
      
      }


               if(result){

                [c.x,c.y]=result;placed.push(result)
      
      }

            else console.warn('Estación sin ajuste costero:',s.name,c.name);
  
    
    }


          s.coastalLayoutValidated=true;
 
  
  }


     // France projected geographic coordinates. Borders and coast intentionally stylized on 45° grid.
 const F=(lon,lat)=>[Math.round((lon-2.0)*170),Math.round((47-lat)*235)];
 const fr=p=>p.map(([x,y])=>F(x,y));
 const france=fr([
 [-4.78,48.38],[-4.75,48.63],[-4.36,48.70],[-4.06,48.73],[-3.73,48.85],[-3.38,48.82],[-3.00,48.82],[-2.75,48.64],[-2.42,48.61],[-2.14,48.69],[-1.88,48.65],[-1.55,48.65],[-1.52,49.12],[-1.85,49.39],[-1.94,49.70],[-1.65,49.72],[-1.31,49.60],[-1.05,49.40],[-0.79,49.36],[-0.38,49.32],[-0.12,49.45],[0.12,49.45],[0.50,49.38],[0.13,49.49],[0.07,49.58],[0.33,49.71],[0.50,49.86],[0.78,49.91],[1.02,50.06],[1.22,50.23],[1.35,50.41],[1.55,50.63],[1.60,50.82],[1.86,50.95],[2.25,51.04],[2.52,51.08],[2.55,50.84],[2.85,50.77],[3.12,50.78],[3.27,50.55],[3.48,50.53],[3.7,50.44],[4.15,50.15],[4.34,50.0],[4.6,49.98],[4.74,50.13],[4.87,50.02],[4.82,49.79],[5.16,49.69],[5.48,49.57],[5.8,49.54],[6.05,49.46],[6.27,49.46],[6.5,49.31],[6.7,49.19],[6.99,49.19],[7.2,49.03],[7.59,49.04],[7.98,48.97],[8.18,48.82],[8.11,48.65],[7.99,48.47],[7.73,48.18],[7.61,47.76],[7.56,47.59],[7.30,47.49],[7.18,47.53],[6.91,47.42],[6.80,47.34],[6.57,47.46],[6.39,47.32],[6.15,47.17],[6.09,46.94],[6.15,46.72],[6.10,46.43],[6.25,46.28],[6.46,46.36],[6.72,46.34],[6.95,46.21],[7.04,45.93],[6.85,45.78],[6.94,45.67],[7.04,45.49],[6.88,45.29],[7.12,45.15],[7.08,44.94],[6.77,44.76],[6.92,44.47],[7.04,44.27],[7.37,44.17],[7.64,44.1],[7.55,43.98],[7.52,43.77],[7.42,43.75],
 [7.23,43.68],[6.99,43.55],[6.7,43.53],[6.46,43.27],[6.2,43.12],[5.94,43.09],[5.67,43.18],[5.43,43.19],[5.21,43.31],[4.92,43.43],[4.7,43.39],[4.47,43.45],[4.22,43.54],[3.98,43.56],[3.74,43.48],[3.46,43.30],[3.13,43.1],[2.98,42.85],[3.06,42.62],[3.18,42.45],[2.98,42.42],[2.85,42.51],[2.54,42.42],[2.38,42.45],[2.13,42.38],[1.86,42.49],[1.61,42.55],[1.45,42.60],[1.18,42.55],[0.98,42.71],[0.67,42.69],[0.45,42.75],[0.1,42.71],[-0.15,42.75],[-0.41,42.79],[-0.69,42.76],[-0.99,42.82],[-1.19,42.68],[-1.36,42.65],[-1.55,42.76],[-1.79,43.0],[-1.79,43.38],[-1.51,43.50],[-1.35,43.66],[-1.25,43.89],[-1.22,44.14],[-1.18,44.43],[-1.13,44.68],[-1.19,44.90],[-1.17,45.18],[-1.12,45.48],[-1.16,45.65],[-1.02,45.76],[-1.13,45.93],[-1.16,46.15],[-1.32,46.24],[-1.31,46.41],[-1.62,46.65],[-1.93,46.90],[-2.14,47.12],[-2.51,47.22],[-2.82,47.46],[-3.1,47.47],[-3.42,47.73],[-3.65,47.75],[-3.89,47.85],[-4.1,47.8],[-4.45,47.98],[-4.74,48.05],[-4.66,48.23],[-4.51,48.32]
 ]);
 const corsica=fr([[9.42,43.01],[9.50,42.75],[9.53,42.48],[9.52,42.10],[9.43,41.80],[9.22,41.55],[8.94,41.46],[8.72,41.55],[8.62,41.77],[8.74,42.01],[8.60,42.20],[8.62,42.42],[8.78,42.58],[9.02,42.69],[9.18,42.85],[9.33,43.01]]);
 const franceCoords={


         'París':[2.35,48.86],'Lille':[3.06,50.63],'Dunkerque':[2.37,51.04],'Calais':[1.85,50.95],'Amiens':[2.30,49.90],'Reims':[4.03,49.26],'Rouen':[1.10,49.44],'Le Havre':[0.11,49.49],'Caen':[-0.37,49.18],'Rennes':[-1.68,48.11],'Brest':[-4.49,48.39],'Quimper':[-4.10,48.00],'Nantes':[-1.55,47.22],'Angers':[-0.55,47.47],'Tours':[0.68,47.39],'Orléans':[1.91,47.90],'Dijon':[5.04,47.32],'Besançon':[6.02,47.24],'Strasbourg':[7.75,48.58],'Metz':[6.18,49.12],'Nancy':[6.18,48.69],'Troyes':[4.07,48.30],'Auxerre':[3.57,47.80],'Bourges':[2.40,47.08],'Poitiers':[0.34,46.58],'La Rochelle':[-1.15,46.16],'Limoges':[1.26,45.83],'Clermont-Ferrand':[3.09,45.78],'Lyon':[4.84,45.76],'Saint-Étienne':[4.39,45.44],'Grenoble':[5.72,45.19],'Annecy':[6.13,45.90],'Chambéry':[5.92,45.56],'Bordeaux':[-0.58,44.84],'Périgueux':[0.72,45.18],'Pau':[-0.37,43.30],'Bayonne':[-1.47,43.49],'Toulouse':[1.44,43.60],'Montpellier':[3.88,43.61],'Nîmes':[4.36,43.84],'Avignon':[4.81,43.95],'Marseille':[5.37,43.30],'Toulon':[5.93,43.12],'Nice':[7.26,43.70],'Perpignan':[2.90,42.70],'Narbonne':[3.00,43.18],'Carcassonne':[2.35,43.21],'Tarbes':[0.08,43.23],'Grenoble-Alpes aeropuerto':[5.34,45.36],'Aeropuerto Charles de Gaulle':[2.55,49.01]
  
  }

    ;
 for(const c of scenarios.france.cities){

        const ll=franceCoords[c.name];if(ll)[c.x,c.y]=F(...ll)
  
  }


     for(const [name,lon,lat,level] of [['Bastia',9.45,42.69,2],['Ajaccio',8.74,41.92,2],['Corte',9.15,42.31,1],['Calvi',8.75,42.57,1],['Porto-Vecchio',9.28,41.59,1]]){

        let [x,y]=F(lon,lat);scenarios.france.cities.push({

            name,x,y,level,p:level*20,q:[]
    
    }

        )
  
  }


     scenarios.france.bounds={

        x:-1390,y:-1100,w:3000,h:2850
  
  }

    ;placeStations(scenarios.france,[france,corsica]);
 function franceGeo(){


          const box=[[-1600,-1400],[2000,-1400],[2000,1950],[-1600,1950]];
  // The grey mainland is cut by the Atlantic/Channel and Mediterranean; France is drawn on top.
  const atlantic=fr([[-8,53],[3,53],[2.52,51.08],[2.25,51.04],[1.86,50.95],[1.60,50.82],[1.22,50.23],[0.50,49.86],[0.07,49.58],[0.12,49.45],[-0.79,49.36],[-1.31,49.60],[-1.94,49.70],[-1.52,49.12],[-1.55,48.65],[-2.42,48.61],[-3.00,48.82],[-4.06,48.73],[-4.75,48.63],[-4.78,48.38],[-4.51,48.32],[-4.74,48.05],[-4.10,47.8],[-3.42,47.73],[-2.82,47.46],[-2.14,47.12],[-1.62,46.65],[-1.31,46.41],[-1.15,46.16],[-1.16,45.65],[-1.17,45.18],[-1.13,44.68],[-1.18,44.14],[-1.25,43.89],[-1.51,43.5],[-1.8,43.35],[-8,43.35]]);
  const med=fr([[3.18,42.45],[3.06,42.62],[3.13,43.1],[3.46,43.3],[3.74,43.48],[3.98,43.56],[4.22,43.54],[4.7,43.39],[5.21,43.31],[5.67,43.18],[5.94,43.09],[6.2,43.12],[6.46,43.27],[6.7,43.53],[6.99,43.55],[7.23,43.68],[7.42,43.75],[8.1,43.78],[8.4,44],[12,44],[12,40],[1,40],[1,42.4]]);
  const britain=fr([[-6,53],[2,53],[2,51.25],[1.3,51.08],[0.8,50.9],[0.25,50.75],[-0.3,50.8],[-0.8,50.6],[-1.4,50.55],[-2,50.6],[-2.8,50.4],[-3.4,50.2],[-4.0,50.2],[-4.6,50.1],[-5.3,50.08],[-5.7,50.3],[-6,50.6]]);
  let out=area(box,neighbor)+area(atlantic,sea)+area(med,sea)+area(britain,neighbor)+area(france,land,'stroke="#9aa8a0" stroke-width="3"')+area(corsica,land,'stroke="#9aa8a0" stroke-width="3"');
  out+=`<defs><clipPath id="france-land-77"><path d="${path(france,true)}"/><path d="${path(corsica,true)}"/></clipPath></defs><g clip-path="url(#france-land-77)">`;
  out+=area(fr([[-1.9,43.1],[-1,43.4],[0.4,43.25],[1.5,43.05],[2.9,42.75],[3.1,42.4],[-1.9,42.4]]),wood);
  out+=area(fr([[5.7,46.45],[6.55,46.40],[7.05,45.90],[7.28,44.9],[7.5,43.8],[6.6,43.75],[5.9,44.2],[5.4,45.0],[5.35,45.75]]),wood);
  out+=area(fr([[1.5,46],[2.4,46.25],[3.55,46.15],[4.2,45.55],[4.15,44.55],[3.15,44.4],[2.1,44.75],[1.7,45.2]]),wood);
  out+=area(fr([[6.65,49.15],[7.45,49],[7.65,48.45],[7.25,47.72],[6.75,47.78],[6.55,48.4]]),wood);
  out+=area(fr([[6.2,46.25],[6.85,46.2],[7.1,45.2],[7.15,44.35],[6.6,44.1],[6.05,45.0]]),high);
  out+=stroke(fr([[4.72,47.35],[4.0,47.7],[3.45,48.12],[2.35,48.86],[1.1,49.44],[0.11,49.49]]),sea,9);
  out+=stroke(fr([[3.95,44.85],[3.25,45.3],[3.65,46.55],[2.5,47.1],[1.91,47.90],[0.68,47.39],[-0.55,47.47],[-1.55,47.22]]),sea,10);
  out+=stroke(fr([[0.7,42.8],[1.44,43.6],[0.5,44.08],[-0.1,44.56],[-0.58,44.84],[-0.82,45.16]]),sea,10);
  out+=stroke(fr([[6.2,46.30],[5.97,46.1],[5.1,45.95],[4.84,45.76],[4.77,45.13],[4.81,43.95],[4.7,43.39]]),sea,10);
  out+=stroke(fr([[7.6,47.65],[7.6,48.2],[7.75,48.58],[8.0,48.97]]),sea,8);
  out+=area(fr([[6.1,46.48],[6.8,46.4],[6.93,46.3],[6.73,46.24],[6.25,46.29]]),sea);
  out+='</g>';
  const L=(lon,lat,text,col='#7f8985',size=25)=>{

            let [x,y]=F(lon,lat);return label(x,y,text,col,size)
    
    }

        ;
  return out+L(-2.2,51.4,'REINO UNIDO')+L(7.7,43.6,'MÓNACO',undefined,14)+L(-3.3,49.9,'MANCHE','#648d9b')+L(-3,45.1,'GOLFE DE GASCOGNE','#648d9b')+L(5.1,42.8,'MÉDITERRANÉE','#648d9b')+L(-2.0,42,'ESPAGNE')+L(0.7,42.3,'ANDORRE')+L(3.1,51.5,'BELGIQUE')+L(6.1,50.3,'LUXEMBOURG',undefined,18)+L(8.7,49.1,'ALLEMAGNE')+L(7.7,46.8,'SUISSE')+L(8.3,44.6,'ITALIE')+L(2.8,45.4,'Massif central','#7b8e73',18)+L(6.45,45.3,'Alpes','#7b8e73',18)+L(0.0,42.65,'Pyrénées','#7b8e73',18);
 
  
  }


     // Bahrain and its principal islands, with surrounding Saudi and Qatari shores.
 const main=[[390,120],[470,100],[530,100],[565,135],[590,160],[620,160],[650,190],[650,250],[620,280],[620,330],[650,360],[650,450],[630,470],[630,530],[610,550],[610,625],[580,655],[580,730],[550,760],[550,835],[520,865],[480,865],[450,835],[450,780],[425,755],[425,700],[400,675],[400,615],[380,595],[380,530],[355,505],[355,450],[330,425],[330,365],[350,345],[350,300],[330,280],[330,235],[350,215],[350,175]];
 const muharraq=[[680,100],[740,100],[770,130],[770,160],[800,190],[800,225],[775,250],[715,250],[680,215],[650,215],[650,175],[675,150]];
 const sitra=[[670,310],[700,310],[720,330],[720,405],[700,425],[675,425],[655,405],[655,340]];
 const umm=[[190,260],[240,260],[270,290],[270,350],[240,380],[190,380],[160,350],[160,290]];
 const hawar=[[850,650],[880,650],[900,670],[900,750],[880,770],[855,745],[855,700],[845,690]];
 const bRows=[['Manama',565,175],['Riffa',500,420],['Muharraq',715,175],['Hamad Town',400,455],['Isa Town',480,340],['Sitra',685,370],['Budaiya',365,215],['Madinat Zayed',410,330],['Jidhafs',490,205],['Aali',450,390],['Sanad',540,360],['Hidd',775,220],['Busaiteen',690,145],['Arad',745,200],['Saar',410,260],['Buri',415,380],['Janabiya',380,290],['Jasra',345,350],['Karzakan',375,400],['Dar Kulaib',405,515],['Sadad',365,455],['Zallaq',410,575],['Sakhir',500,585],['Awali',510,500],['Madinat Hamad sur',435,550],['Askar',600,620],['Jaww',600,540],['Durrat Al Bahrain',495,820],['Zinj',535,225],['Adliya',570,230],['Seef',520,160],['Juffair',610,210],['Tubli',520,285],['Nuwaidrat',585,350],['Maameer',605,325],['Nabih Saleh',640,290],['Diyar Al Muharraq',755,125],['Al Hajar',430,315],['Al Markh',400,360],['Bahrain Bay',585,145],['Zayed norte',450,300],['Puerto Khalifa bin Salman',775,235,'port'],['Aeropuerto internacional de Baréin',745,150,'airport'],['Puerto de Sitra',695,340,'port'],['Isla Hawar',875,700],['Umm an Nasan',215,320]];
 const bahrain=newRegionalMap('Baréin','Manama · Muharraq · Riffa · islas Hawar',bRows);bahrain.bounds={

        x:-40,y:-40,w:1040,h:1040
  
  }

    ;placeStations(bahrain,[main,muharraq,sitra,umm,hawar,[[620,260],[640,260],[650,270],[650,290],[640,300],[620,300],[610,290],[610,270]],[[785,90],[805,90],[815,100],[815,120],[805,130],[785,130],[775,120],[775,100]]]);scenarios.bahrain=bahrain;
 function bahrainGeo(){


          const frame=[[-100,-100],[1100,-100],[1100,1100],[-100,1100]],saudi=[[-100,-100],[35,-100],[35,80],[80,125],[80,235],[45,270],[45,485],[80,520],[80,760],[30,810],[-100,810]],qatar=[[960,400],[1100,400],[1100,1100],[910,1100],[910,910],[940,880],[940,760],[920,740],[920,650],[940,630],[940,510],[960,490]];
  let out=area(frame,sea)+area(saudi,neighbor)+area(qatar,neighbor)+[main,muharraq,sitra,umm,hawar,[[620,260],[640,260],[650,270],[650,290],[640,300],[620,300],[610,290],[610,270]],[[785,90],[805,90],[815,100],[815,120],[805,130],[785,130],[775,120],[775,100]]].map(p=>area(p,land,'stroke="#a9c8cc" stroke-width="2"')).join('');
  out+=area([[400,260],[445,260],[460,275],[460,310],[435,335],[405,305]],wood)+area([[480,570],[530,570],[550,590],[550,660],[530,680],[485,680],[470,665],[470,600]],'#e5d9bb');
  // Causeway appears as a geographic landmark, not a pre-built train line.
  out+=stroke([[40,310],[160,310],[240,310],[350,310]],'#aebcb7',5)+stroke([[620,230],[650,200],[680,200]],'#aebcb7',5)+stroke([[620,350],[655,350]],'#aebcb7',4);
  return out+label(85,100,'ARABIA SAUDÍ','#7f8985',20)+label(970,470,'CATAR','#7f8985',20)+label(120,600,'GOLFO DE BARÉIN','#648d9b',20)+label(780,545,'GOLFO PÉRSICO','#648d9b',20)+label(480,725,'ISLA DE BARÉIN','#71816a',18)+label(735,80,'MUHARRAQ','#71816a',16)+label(875,810,'ISLAS HAWAR','#648d9b',16)+label(190,245,'UMM AN NASAN','#648d9b',13);
 
  
  }


     geography=function(){

        return activeMap==='france'?franceGeo():activeMap==='bahrain'?bahrainGeo():prev()
  
  }

    ;
}

)();


// 0.78: Original schematic maps. All coast and landscape paths use only 0°, 45°, 90° segments.
(function(){


     const prior=geography;
 const oct=(a,b)=>{

        let [x,y]=a,dx=b[0]-x,dy=b[1]-y,m=Math.min(Math.abs(dx),Math.abs(dy));return m&&Math.abs(dx)!==Math.abs(dy)?[[x+Math.sign(dx)*m,y+Math.sign(dy)*m],b]:[b]
  
  }

    ;
 const points=(p,closed=false)=>{

        p=p.map(([x,y])=>[Math.round(x),Math.round(y)]);let out=[p[0]];for(let i=1;i<p.length;i++)out.push(...oct(p[i-1],p[i]));if(closed)out.push(...oct(p.at(-1),p[0]));return out
  
  }

    ;
 const path=(p,closed=false)=>points(p,closed).map(([x,y],i)=>(i?'L':'M')+x+' '+y).join(' ')+(closed?' Z':'');
 const area=(p,c,extra='')=>`<path d="${path(p,true)}" fill="${c}" ${extra}/>`;
 const stroke=(p,c,w,extra='')=>`<path d="${path(p)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
 const text=(x,y,n,c='#71816a',size=22)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" text-anchor="middle" pointer-events="none">${n}</text>`;
 const land='#f5f4ed',sea='#c5e0e8',neighbor='#d2d7d4',wood='#dce4d0',high='#c4d2b7';
 const inside=(p,poly)=>{

        let hit=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){

            const a=poly[i],b=poly[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])hit=!hit
    
    }

        return hit
  
  }

    ;
 const edgeDistance=(p,poly)=>{

        let min=Infinity;for(let i=0,j=poly.length-1;i<poly.length;j=i++){

            let a=poly[j],b=poly[i],dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)));min=Math.min(min,Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy))
    
    }

        return min
  
  }

    ;
 function placeStations(s,lands){


          const shapes=lands.map(poly=>points(poly,true)),placed=[];
  for(const [i,c] of s.cities.entries()){


               const origin=[c.x,c.y],current=shapes.filter(p=>inside(origin,p)),target=current.length?current:shapes,margin=i===0||c.hub?28:17;
   const valid=p=>target.some(poly=>inside(p,poly)&&edgeDistance(p,poly)>=margin)&&placed.every(q=>Math.hypot(p[0]-q[0],p[1]-q[1])>=30);
   let result=valid(origin)?origin:null;
   for(let r=5;!result&&r<=280;r+=5){

                const cand=[];for(let t=0;t<32;t++){

                    let a=t*Math.PI/16,p=[Math.round(origin[0]+r*Math.cos(a)),Math.round(origin[1]+r*Math.sin(a))];if(valid(p))cand.push(p)
        
        }

                if(cand.length)result=cand.sort((a,b)=>Math.hypot(a[0]-origin[0],a[1]-origin[1])-Math.hypot(b[0]-origin[0],b[1]-origin[1]))[0]
      
      }


               if(result){

                [c.x,c.y]=result;placed.push(result)
      
      }

            else console.warn('Estación sin ajuste costero:',s.name,c.name);
  
    
    }


          s.coastalLayoutValidated=true;
 
  
  }


     // National Italy. Positions are geographically inspired, adjusted for legibility and the stylized coast.
 const I=(lon,lat)=>[Math.round((lon-12)*155),Math.round((42-lat)*170)], ip=p=>p.map(([x,y])=>I(x,y));
 const italy=ip([[6.65,45.1],[6.85,45.4],[6.85,45.8],[7.0,45.9],[7.1,46.1],[7.4,46.0],[7.8,46.05],[8.2,46.45],[8.48,46.45],[8.8,46.05],[9.05,46.27],[9.3,46.5],[9.6,46.35],[9.9,46.55],[10.45,46.85],[10.8,46.86],[11.1,46.95],[11.7,46.99],[12.2,47.08],[12.45,46.75],[13,46.6],[13.55,46.57],[13.7,46.5],[13.68,46.2],[13.92,45.85],[13.75,45.65],[13.45,45.65],[13.0,45.65],[12.4,45.42],[12.25,45.1],[12.25,44.82],[12.4,44.5],[12.6,44.2],[13.0,43.9],[13.5,43.6],[13.7,43.43],[13.77,43.13],[14.2,42.85],[14.7,42.55],[15.1,41.95],[15.5,41.9],[15.9,41.88],[16.18,41.71],[16.18,41.48],[15.8,41.35],[16.14,41.1],[16.55,40.93],[17,40.8],[17.45,40.65],[18,40.35],[18.48,40.1],[18.55,39.82],[18.36,39.75],[18.12,39.9],[17.9,40.05],[17.6,40.25],[17.32,40.4],[17.16,40.47],[16.95,40.46],[16.65,40.3],[16.4,40.1],[16.55,39.85],[16.65,39.6],[16.7,39.28],[17.1,39.0],[17.15,38.85],[16.9,38.72],[16.62,38.84],[16.46,38.65],[16.33,38.35],[16.15,38.05],[15.85,37.93],[15.66,38.2],[15.75,38.5],[15.9,38.8],[15.7,39.05],[15.5,39.3],[15.2,39.65],[15.0,40.0],[14.7,40.2],[14.45,40.4],[14.65,40.63],[14.5,40.7],[14.25,40.8],[13.9,40.8],[13.6,41.05],[13.22,41.25],[12.9,41.35],[12.5,41.7],[12.25,41.9],[11.9,42.1],[11.6,42.45],[11.2,42.6],[10.9,42.9],[10.6,43.2],[10.3,43.5],[10.2,43.8],[10.05,44.02],[9.7,44.12],[9.4,44.22],[9.0,44.32],[8.7,44.42],[8.3,44.26],[7.9,43.99],[7.5,43.82],[7.6,44.14],[7.35,44.3],[7.15,44.48],[6.9,44.75],[6.7,44.9]]);
 const sicily=ip([[12.4,38.2],[12.8,38.27],[13.3,38.2],[13.7,38.15],[14.15,38.12],[14.65,38.02],[15.2,38.25],[15.62,38.25],[15.5,37.75],[15.3,37.5],[15.2,37.0],[15.07,36.69],[14.7,36.72],[14.35,36.85],[14.05,37.1],[13.5,37.3],[13.0,37.55],[12.5,37.6],[12.3,37.8]]);
 const sardinia=ip([[8.3,41.2],[8.75,41.3],[9.15,41.25],[9.55,41.2],[9.7,40.9],[9.55,40.5],[9.7,40.1],[9.65,39.55],[9.4,39.2],[9.2,38.9],[8.8,39.0],[8.4,39.1],[8.3,39.5],[8.15,40],[8.3,40.4],[8.1,40.7]]);
 const italyCities=[['Roma',12.496,41.90],['Milano',9.19,45.46],['Napoli',14.27,40.85],['Torino',7.69,45.07],['Palermo',13.36,38.12],['Genova',8.93,44.41],['Bologna',11.34,44.49],['Firenze',11.25,43.77],['Bari',16.87,41.12],['Catania',15.09,37.50],['Venezia',12.33,45.44],['Verona',10.99,45.44],['Messina',15.55,38.19],['Padova',11.88,45.41],['Trieste',13.77,45.65],['Brescia',10.21,45.54],['Parma',10.33,44.80],['Prato',11.10,43.88],['Taranto',17.24,40.46],['Modena',10.93,44.65],['Reggio Calabria',15.65,38.11],['Reggio Emilia',10.63,44.70],['Perugia',12.39,43.11],['Ravenna',12.20,44.42],['Livorno',10.31,43.55],['Cagliari',9.12,39.22],['Foggia',15.54,41.46],['Rimini',12.57,44.06],['Salerno',14.77,40.68],['Ferrara',11.62,44.84],['Sassari',8.56,40.73],['Latina',12.90,41.47],['Giugliano',14.19,40.93],['Monza',9.27,45.58],['Bergamo',9.67,45.70],['Pescara',14.21,42.46],['Trento',11.12,46.07],['Bolzano',11.35,46.50],['Siracusa',15.28,37.07],['Forlì',12.04,44.22],['Vicenza',11.55,45.55],['Terni',12.64,42.56],['Novara',8.62,45.45],['Piacenza',9.69,45.05],['Ancona',13.52,43.62],['Arezzo',11.88,43.46],['Udine',13.24,46.07],['Cesena',12.24,44.14],['Lecce',18.17,40.35],['Pesaro',12.91,43.91],['La Spezia',9.82,44.11],['Pisa',10.40,43.72],['Catanzaro',16.60,38.90],['Brindisi',17.94,40.64],['Lucca',10.50,43.84],['Treviso',12.24,45.67],['Como',9.08,45.81],['Lamezia Terme',16.31,38.96],['Cosenza',16.25,39.30],['Campobasso',14.67,41.56],['Matera',16.60,40.67],['Potenza',15.81,40.64],['Aosta',7.32,45.74],['Trapani',12.51,38.02],['Agrigento',13.58,37.31],['Ragusa',14.73,36.93],['Olbia',9.50,40.92],['Oristano',8.59,39.91],['Nuoro',9.33,40.32],['Viterbo',12.11,42.42],['L’Aquila',13.40,42.35],['Siena',11.33,43.32],['Grosseto',11.11,42.76],['Caserta',14.33,41.07],['Imperia',8.03,43.89],['Ventimiglia',7.60,43.79],['Aeropuerto Roma Fiumicino',12.25,41.78,'airport'],['Aeropuerto Milano Malpensa',8.73,45.63,'airport'],['Puerto de Génova',8.88,44.40,'port'],['Puerto de Nápoles',14.28,40.83,'port']];
 const ital=newRegionalMap('Italia','Alpes · Apeninos · Sicilia · Cerdeña',italyCities.map(([n,lon,lat,s])=>{

        let [x,y]=I(lon,lat);return [n,x,y,s]
  
  }

    ));
 ital.bounds={

        x:-1100,y:-1050,w:2400,h:2150
  
  }

    ;placeStations(ital,[italy,sicily,sardinia]);scenarios.italy=ital;
 function italyGeo(){


          const box=[[-1400,-1200],[1700,-1200],[1700,1400],[-1400,1400]],north=ip([[5.5,48.5],[20,48.5],[20,46.1],[14.2,46.1],[13.7,46.5],[13,46.6],[12.4,47.05],[11.5,46.98],[10.45,46.85],[9.6,46.35],[9,46.3],[8.5,46.45],[8.2,46.45],[7.8,46.05],[7.1,46.1],[6.65,45.1],[5.5,45.0]]);
  let out=area(box,sea)+area(north,neighbor)+[italy,sicily,sardinia].map(p=>area(p,land,'stroke="#9aa8a0" stroke-width="3"')).join('');
  out+=`<defs><clipPath id="italy-clip-78"><path d="${path(italy,true)}"/><path d="${path(sicily,true)}"/><path d="${path(sardinia,true)}"/></clipPath></defs><g clip-path="url(#italy-clip-78)">`;
  out+=area(ip([[6.7,45.2],[6.8,46.5],[9.2,47.3],[12,47.3],[13.8,46.8],[13.8,46.1],[12,46.35],[10.3,46.1],[8.7,45.65],[7.4,44.95]]),wood);
  out+=area(ip([[7,45.6],[7,46.5],[10.3,47],[13.4,46.9],[13.3,46.5],[11.6,46.5],[9.7,46.3],[8.4,46],[7.6,45.4]]),high);
  out+=area(ip([[8.5,44.6],[9.7,44.7],[11,44.3],[12.4,43.5],[13.3,42.9],[14.3,42.2],[15.2,41.5],[16,40.7],[16.7,39.5],[16.5,38.3],[15.5,38.1],[15.4,39.4],[14.8,40.3],[13.9,41],[12.8,41.7],[12,42.5],[10.8,43.3],[9.6,44.0],[8.8,44.0]]),wood);
  out+=stroke(ip([[7.1,44.7],[7.5,45.05],[8.2,45.1],[8.9,45.1],[9.7,45.05],[10.4,45.0],[11.1,44.98],[11.8,45.0],[12.4,44.95]]),sea,9);
  out+=stroke(ip([[12.4,43.8],[12.6,43.3],[12.3,42.9],[12.5,42.4],[12.5,41.9],[12.3,41.75]]),sea,7);
  out+=area(ip([[10.6,45.9],[10.8,45.9],[10.8,45.5],[10.65,45.4],[10.55,45.6]]),sea);
  out+='</g>';
  const L=(lon,lat,t,c='#71816a',size=22)=>{

            let [x,y]=I(lon,lat);return text(x,y,t,c,size)
    
    }

        ;
  return out+L(8.7,46.7,'ALPES')+L(12.1,42.8,'APENINOS')+L(9.4,40,'CERDEÑA')+L(13.9,37.7,'SICILIA')+L(8.4,42,'MAR TIRRENO','#648d9b')+L(17,43.3,'MAR ADRIÁTICO','#648d9b')+L(17.3,38.8,'MAR JÓNICO','#648d9b')+L(7.7,44.7,'FRANCIA','#7f8985')+L(9.0,46.8,'SUIZA','#7f8985')+L(12.1,47.3,'AUSTRIA','#7f8985')+L(14.5,46.2,'ESLOVENIA','#7f8985');
 
  
  }


     // Kantō: the Tokyo Bay shoreline is a connected notch, open to Uraga Channel.
 const kanto=[[-1000,-1000],[1600,-1000],[1650,-950],[1650,-750],[1730,-670],[1730,-500],[1800,-430],[1800,-210],[1760,-170],[1760,90],[1840,170],[1840,430],[1800,470],[1800,650],[1720,730],[1720,850],[1640,930],[1640,1050],[1550,1140],[1550,1260],[1460,1350],[1460,1420],[1340,1420],[1260,1340],[1260,1260],[1200,1200],[1200,1080],[1140,1020],[1140,900],[1080,840],[1080,740],[1010,670],[1010,610],[950,550],[920,550],[890,580],[830,580],[800,610],[760,610],[730,640],[730,700],[680,750],[680,840],[650,870],[650,980],[620,1010],[620,1150],[660,1190],[660,1290],[600,1350],[550,1350],[500,1300],[460,1300],[430,1270],[300,1270],[260,1230],[100,1230],[30,1300],[-120,1300],[-200,1220],[-320,1220],[-420,1120],[-520,1120],[-600,1040],[-700,1040],[-800,940],[-1000,940]];
 scenarios.tokyo.bounds={

        x:-1100,y:-1100,w:3200,h:2700
  
  }

    ;placeStations(scenarios.tokyo,[kanto]);
 function kantoGeo(){


          const box=[[-1200,-1200],[2200,-1200],[2200,1700],[-1200,1700]];
  let out=area(box,sea)+area(kanto,land,'stroke="#91b8a9" stroke-width="5"');
  out+=`<defs><clipPath id="kanto-clip-78"><path d="${path(kanto,true)}"/></clipPath></defs><g clip-path="url(#kanto-clip-78)">`;
  out+=area([[-1050,-1050],[0,-1050],[180,-870],[180,-700],[0,-520],[-150,-520],[-300,-370],[-470,-370],[-700,-600],[-1050,-600]],wood);
  out+=area([[-1000,0],[-650,0],[-520,130],[-520,300],[-400,420],[-400,570],[-300,670],[-300,800],[-450,950],[-800,950],[-1000,750]],wood);
  out+=area([[-900,720],[-600,720],[-500,820],[-500,920],[-400,1020],[-400,1120],[-600,1120],[-900,820]],high);
  out+=area([[1370,690],[1660,690],[1710,740],[1710,900],[1600,1010],[1600,1120],[1500,1220],[1380,1220],[1320,1160],[1320,740]],wood);
  out+=stroke([[-240,-790],[-80,-630],[80,-630],[160,-550],[320,-550],[400,-470],[600,-470],[680,-390],[840,-390],[920,-310],[1100,-310],[1180,-230],[1340,-230],[1420,-150],[1580,-150],[1740,10]],sea,12);
  out+=stroke([[-330,500],[-170,500],[-90,580],[70,580],[150,660],[310,660],[390,740],[550,740],[630,820]],sea,10);
  out+=stroke([[520,-200],[520,-40],[600,40],[600,200],[680,280],[680,440],[760,520],[760,610]],sea,9);
  out+=stroke([[860,-150],[860,10],[940,90],[940,250],[1020,330],[1020,490],[970,540]],sea,9);
  out+=area([[1160,-130],[1290,-130],[1350,-70],[1350,-10],[1270,70],[1150,70],[1090,10],[1090,-60]],sea);
  out+=area([[-420,180],[-300,180],[-240,240],[-300,300],[-420,300],[-480,240]],sea);
  out+='</g>';
  return out+text(-550,-310,'MONTAÑAS DE CHICHIBU')+text(-650,790,'TANZAWA')+text(320,-670,'LLANURA DE KANTŌ')+text(1460,960,'PENÍNSULA DE BŌSŌ')+text(845,975,'BAHÍA DE TOKIO','#648d9b',29)+text(780,1380,'CANAL DE URAGA','#648d9b',20)+text(-50,1450,'BAHÍA DE SAGAMI','#648d9b')+text(1800,1120,'OCÉANO PACÍFICO','#648d9b')+text(1240,-40,'LAGO KASUMIGAURA','#648d9b',17)+text(210,-510,'Río Tone','#648d9b',17)+text(200,640,'Río Tama','#648d9b',17);
 
  
  }


     // Iberian Peninsula in the existing game coordinates, including Portugal and Ceuta.
 const iberia=[[30,25],[125,25],[145,45],[210,45],[230,65],[300,65],[320,45],[370,45],[390,65],[480,65],[500,45],[540,45],[560,65],[650,65],[670,85],[750,85],[780,55],[840,55],[870,85],[915,85],[950,120],[1000,120],[1030,90],[1080,90],[1110,120],[1110,155],[1090,175],[1090,205],[1120,235],[1120,270],[1090,300],[1040,300],[1010,330],[980,360],[960,380],[960,415],[930,445],[930,490],[920,500],[920,550],[940,570],[940,620],[920,640],[920,660],[890,690],[860,690],[840,710],[810,710],[790,730],[790,790],[760,820],[720,820],[690,850],[650,850],[620,880],[570,880],[540,910],[510,910],[490,930],[450,930],[430,950],[410,950],[390,930],[370,930],[350,910],[325,910],[300,885],[290,850],[250,850],[220,820],[170,820],[140,850],[80,850],[30,800],[30,730],[5,705],[5,650],[30,625],[30,600],[0,570],[0,520],[20,500],[20,440],[40,420],[40,365],[20,345],[20,300],[45,275],[45,235],[30,220],[30,190],[50,170],[50,150],[20,120],[20,90],[0,70],[0,55]];
 const ceuta=[[450,950],[510,950],[530,970],[530,990],[500,1020],[455,1020],[435,1000],[435,965]];
 const S=1.6,ib=p=>p.map(([x,y])=>[x*S,y*S]);
 for(const c of scenarios.spain.cities){

        c.x=Math.round(c.x*S);c.y=Math.round(c.y*S)
  
  }


     scenarios.spain.bounds={

        x:-240,y:-220,w:2340,h:2070
  
  }

    ;placeStations(scenarios.spain,[ib(iberia),ib(ceuta)]);
 function spainGeo(){


          const box=[[-300,-300],[2300,-300],[2300,1900],[-300,1900]],france=ib([[700,-200],[1400,-200],[1400,340],[1130,340],[1110,260],[1120,230],[1090,200],[1090,175],[1110,155],[1110,120],[1080,90],[1030,90],[1000,120],[950,120],[915,85],[870,85],[840,55],[780,55],[750,85],[700,85]]),morocco=ib([[0,980],[435,980],[455,1000],[500,1000],[530,970],[1250,970],[1250,1250],[0,1250]]);
  let out=area(box,sea)+area(france,neighbor)+area(morocco,neighbor)+area(ib(iberia),land,'stroke="#9aa8a0" stroke-width="3"')+area(ib(ceuta),land,'stroke="#9aa8a0" stroke-width="3"');
  out+=`<defs><clipPath id="iberia-clip-78"><path d="${path(ib(iberia),true)}"/><path d="${path(ib(ceuta),true)}"/></clipPath></defs><g clip-path="url(#iberia-clip-78)">`;
  out+=area(ib([[30,80],[180,80],[250,150],[340,150],[410,80],[590,80],[650,140],[600,190],[430,190],[370,250],[260,250],[190,180],[70,180]]),wood);
  out+=area(ib([[570,70],[680,70],[740,130],[790,80],[850,80],[900,130],[940,90],[1030,90],[1090,150],[1050,210],[920,210],[870,160],[800,200],[720,200],[660,140],[600,140]]),high);
  out+=area(ib([[250,275],[420,275],[470,325],[520,325],[590,395],[590,440],[500,440],[450,390],[340,390],[250,300]]),wood);
  out+=area(ib([[420,700],[600,700],[650,750],[720,750],[770,800],[720,850],[640,850],[590,800],[520,800],[470,750]]),wood);
  out+=stroke(ib([[740,190],[680,250],[600,250],[540,310],[460,310],[380,390],[300,390],[220,470],[80,470]]),sea,9);
  out+=stroke(ib([[700,280],[760,340],[830,340],[900,270],[990,270],[1040,220]]),sea,9);
  out+=stroke(ib([[500,530],[460,570],[390,570],[330,630],[260,630],[170,720],[80,720]]),sea,8);
  out+=stroke(ib([[600,640],[560,680],[490,680],[430,740],[370,740],[300,810]]),sea,8);
  out+=stroke(ib([[185,300],[185,390],[160,415],[160,480],[130,510],[130,550],[90,590]]),'#aab5ac',3,'stroke-dasharray="8 7"');
  out+='</g>';
  return out+text(260,450,'PORTUGAL')+text(950,700,'ESPAÑA')+text(1710,10,'FRANCIA','#7f8985')+text(950,1730,'MARRUECOS','#7f8985')+text(-100,850,'OCÉANO ATLÁNTICO','#648d9b')+text(1650,1200,'MAR MEDITERRÁNEO','#648d9b')+text(1250,135,'PIRINEOS')+text(780,200,'CORDILLERA CANTÁBRICA')+text(980,1350,'SIERRA NEVADA')+text(830,490,'Río Duero','#648d9b',17)+text(600,680,'Río Tajo','#648d9b',17)+text(1050,1150,'Guadalquivir','#648d9b',17);
 
  
  }


     geography=function(){

        return activeMap==='italy'?italyGeo():activeMap==='tokyo'?kantoGeo():activeMap==='spain'?spainGeo():prior()
  
  }

    ;
}

)();


// Nápoles and Campania: original schematic coastline and terrain, 0°, 45°, 90°.
(function(){


     const prev=geography;
 const oct=(a,b)=>{

        let [x,y]=a,dx=b[0]-x,dy=b[1]-y,m=Math.min(Math.abs(dx),Math.abs(dy));return m&&Math.abs(dx)!==Math.abs(dy)?[[x+Math.sign(dx)*m,y+Math.sign(dy)*m],b]:[b]
  
  }

    ;
 const pts=(p,closed=false)=>{

        p=p.map(([x,y])=>[Math.round(x),Math.round(y)]);let out=[p[0]];for(let i=1;i<p.length;i++)out.push(...oct(p[i-1],p[i]));if(closed)out.push(...oct(p.at(-1),p[0]));return out
  
  }

    ;
 const path=(p,closed=false)=>pts(p,closed).map(([x,y],i)=>(i?'L':'M')+x+' '+y).join(' ')+(closed?' Z':'');
 const area=(p,c,extra='')=>`<path d="${path(p,true)}" fill="${c}" ${extra}/>`;
 const line=(p,c,w)=>`<path d="${path(p)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
 const label=(x,y,n,c='#71816a',size=22)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" text-anchor="middle" pointer-events="none">${n}</text>`;
 const land='#f5f4ed',sea='#c5e0e8',wood='#dce4d0',high='#c4d2b7';
 const mainland=[[-1000,-1000],[1900,-1000],[1900,1450],[1450,1450],[1450,1300],[1380,1230],[1380,1150],[1310,1080],[1310,1010],[1240,940],[1140,940],[1090,890],[1040,890],[990,840],[930,840],[890,800],[820,800],[780,760],[710,760],[670,720],[630,720],[580,670],[540,670],[490,620],[430,620],[390,660],[320,660],[280,700],[180,700],[140,660],[100,660],[60,620],[60,570],[120,510],[180,510],[220,470],[280,470],[320,430],[360,430],[400,390],[400,340],[350,290],[290,290],[250,250],[180,250],[130,200],[60,200],[20,160],[-60,160],[-110,110],[-170,110],[-210,70],[-270,70],[-310,30],[-370,30],[-410,-10],[-470,-10],[-510,-50],[-570,-50],[-620,-100],[-620,-150],[-680,-210],[-680,-300],[-760,-380],[-760,-490],[-850,-580],[-850,-700],[-1000,-850]];
 const ischia=[[-760,300],[-610,300],[-550,360],[-550,440],[-610,500],[-760,500],[-820,440],[-820,360]];
 const procida=[[-480,220],[-400,220],[-360,260],[-360,310],[-400,350],[-480,350],[-520,310],[-520,260]];
 const capri=[[-50,800],[100,800],[150,850],[150,920],[100,970],[-50,970],[-100,920],[-100,850]];
 const rows=[
 ['Nápoles',0,70],['Salerno',1040,750],['Caserta',200,-530],['Giugliano in Campania',-280,-190],['Pozzuoli',-390,-70],['Torre del Greco',300,210],['Castellammare di Stabia',520,480],['Afragola',100,-220],['Casoria',40,-160],['Acerra',270,-230],['Portici',200,190],['Ercolano',250,240],['Pompei',500,330],['Scafati',590,290],['Nola',520,-170],['Aversa',-70,-390],['Marano di Napoli',-220,-80],['Mugnano di Napoli',-150,-160],['Arzano',-40,-210],['Casavatore',50,-110],['Melito di Napoli',-110,-260],['Villaricca',-300,-120],['Quarto',-390,-150],['Bacoli',-520,-55],['Monte di Procida',-565,-105],['Qualiano',-330,-270],['Pomigliano d’Arco',220,-110],['Sant’Anastasia',300,20],['Somma Vesuviana',380,-60],['Ottaviano',455,10],['San Giuseppe Vesuviano',510,100],['Terzigno',480,180],['Boscoreale',540,220],['Boscotrecase',440,260],['Torre Annunziata',400,300],['San Giorgio a Cremano',145,100],['San Sebastiano al Vesuvio',220,60],['Cercola',175,-25],['Volla',120,-90],['Ercolano Scavi',295,280],['Gragnano',570,480],['Sant’Antonio Abate',650,380],['Angri',700,320],['Nocera Inferiore',800,290],['Nocera Superiore',875,340],['Pagani',745,250],['Sarno',745,100],['Mercato San Severino',980,200],['Avellino',1300,20],['Benevento',1350,-500],['Maddaloni',350,-460],['Marcianise',200,-380],['Santa Maria Capua Vetere',70,-620],['Capua',-40,-710],['Volla nord',130,-150],['Frattamaggiore',0,-310],['Caivano',120,-350],['Cardito',50,-280],['Sorrento',160,570],['Piano di Sorrento',250,565],['Meta',320,545],['Vico Equense',400,530],['Massa Lubrense',110,620],['Positano',360,650],['Amalfi',650,690],['Ravello',720,620],['Vietri sul Mare',930,740],['Battipaglia',1340,850],['Eboli',1430,720],['Procida',-440,275],['Ischia',-660,390],['Forio',-760,390],['Casamicciola Terme',-660,335],['Capri',20,870],['Anacapri',-50,870],['Aeropuerto de Nápoles',100,-40,'airport'],['Puerto de Nápoles',50,140,'port'],['Puerto de Salerno',1010,800,'port']
 ];
 // Replace duplicate/fictitious district with a real municipality.
 rows.find(r=>r[0]==='Volla nord')[0]='Casalnuovo di Napoli';
 const region=newRegionalMap('Nápoles','Campania · Vesubio · Golfo de Nápoles · Costa Amalfitana',rows);
 region.bounds={

        x:-1050,y:-950,w:2900,h:2350
  
  }

    ;
 const inside=(p,poly)=>{

        let hit=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){

            const a=poly[i],b=poly[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])hit=!hit
    
    }

        return hit
  
  }

    ;
 const edgeDistance=(p,poly)=>{

        let min=Infinity;for(let i=0,j=poly.length-1;i<poly.length;j=i++){

            let a=poly[j],b=poly[i],dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)));min=Math.min(min,Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy))
    
    }

        return min
  
  }

    ;
 const islands=[mainland,ischia,procida,capri],shapes=islands.map(p=>pts(p,true)),placed=[];
 for(const [i,c] of region.cities.entries()){


          const origin=[c.x,c.y],current=shapes.filter(p=>inside(origin,p)),target=current.length?current:shapes,margin=i===0||c.hub?28:17;
  const valid=p=>target.some(poly=>inside(p,poly)&&edgeDistance(p,poly)>=margin)&&placed.every(q=>Math.hypot(p[0]-q[0],p[1]-q[1])>=35);
  let result=valid(origin)?origin:null;
  for(let r=5;!result&&r<=350;r+=5)for(let t=0;t<32;t++){

            let a=t*Math.PI/16,p=[Math.round(origin[0]+r*Math.cos(a)),Math.round(origin[1]+r*Math.sin(a))];if(valid(p)){

                result=p;break
      
      }

    
    }


          if(result){

            [c.x,c.y]=result;placed.push(result)
    
    }

        else console.warn('Estación sin ajuste costero:',region.name,c.name);
 
  
  }


     region.coastalLayoutValidated=true;scenarios.naples=region;
 function naplesGeo(){


          const box=[[-1100,-1050],[1950,-1050],[1950,1500],[-1100,1500]];
  let out=area(box,sea)+islands.map(p=>area(p,land,'stroke="#9aa8a0" stroke-width="3"')).join('');
  out+=`<defs><clipPath id="naples-clip-79">${islands.map(p=>`<path d="${path(p,true)}"/>`).join('')}</clipPath></defs><g clip-path="url(#naples-clip-79)">`;
  out+=area([[180,-920],[700,-920],[800,-820],[800,-700],[680,-580],[550,-580],[480,-510],[300,-510],[180,-630]],wood);
  out+=area([[1050,-850],[1650,-850],[1780,-720],[1780,-510],[1640,-370],[1500,-370],[1380,-250],[1150,-250],[1030,-370]],wood);
  out+=area([[250,0],[420,0],[520,100],[520,200],[430,290],[300,290],[220,210],[220,60]],wood);
  out+=area([[320,70],[410,70],[460,120],[460,170],[410,220],[320,220],[270,170],[270,120]],high);
  out+=area([[100,520],[350,520],[450,620],[600,620],[730,750],[700,810],[550,810],[450,710],[250,710],[150,610]],wood);
  out+=area([[-755,345],[-665,345],[-615,395],[-615,435],[-655,475],[-745,475],[-785,435],[-785,375]],wood);
  out+=line([[-550,-750],[-380,-580],[-230,-580],[-140,-490],[30,-490],[110,-410],[250,-410]],sea,8);
  out+=line([[1300,-300],[1170,-170],[1170,-80],[1080,10],[1080,140],[1000,220],[1000,400],[920,480],[920,700]],sea,8);
  out+=area([[345,125],[390,125],[410,145],[390,165],[345,165],[325,145]],land);
  out+='</g>';
  return out+label(370,50,'VESUBIO','#71816a',20)+label(-100,380,'GOLFO DE NÁPOLES','#648d9b',26)+label(60,1060,'ISLA DE CAPRI','#648d9b',18)+label(-680,560,'ISLA DE ISCHIA','#648d9b',18)+label(-440,395,'PROCIDA','#648d9b',17)+label(770,910,'GOLFO DE SALERNO','#648d9b',23)+label(490,770,'COSTA AMALFITANA','#71816a',19)+label(1450,-340,'APENINOS','#71816a',20);
 
  
  }


     geography=function(){

        return activeMap==='naples'?naplesGeo():prev()
  
  }

    ;
}

)();


// Delhi–NCR: original schematic geography, with 0°, 45°, 90° waterways and landforms.
(function(){


     const prev=geography;
 const oct=(a,b)=>{

        let [x,y]=a,dx=b[0]-x,dy=b[1]-y,m=Math.min(Math.abs(dx),Math.abs(dy));return m&&Math.abs(dx)!==Math.abs(dy)?[[x+Math.sign(dx)*m,y+Math.sign(dy)*m],b]:[b]
  
  }

    ;
 const pts=(p,closed=false)=>{

        p=p.map(([x,y])=>[Math.round(x),Math.round(y)]);let out=[p[0]];for(let i=1;i<p.length;i++)out.push(...oct(p[i-1],p[i]));if(closed)out.push(...oct(p.at(-1),p[0]));return out
  
  }

    ;
 const path=(p,closed=false)=>pts(p,closed).map(([x,y],i)=>(i?'L':'M')+x+' '+y).join(' ')+(closed?' Z':'');
 const area=(p,c,extra='')=>`<path d="${path(p,true)}" fill="${c}" ${extra}/>`;
 const line=(p,c,w,extra='')=>`<path d="${path(p)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
 const label=(x,y,n,c='#71816a',size=22)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" text-anchor="middle" pointer-events="none">${n}</text>`;
 const sea='#c5e0e8',wood='#dce4d0',high='#c4d2b7';
 const yamuna=[[80,-1540],[80,-1380],[160,-1300],[160,-1060],[240,-980],[240,-660],[320,-580],[320,-340],[240,-260],[240,60],[320,140],[320,460],[400,540],[400,860],[480,940],[480,1420]];
 const hindon=[[960,-1480],[960,-1320],[880,-1240],[880,-1000],[800,-920],[800,-680],[720,-600],[720,-360],[640,-280],[640,40],[560,120],[560,280],[480,360],[480,460],[400,540]];
 const rows=[
  ['Nueva Delhi',0,80],['Delhi antigua',0,-80],['Ghaziabad',640,-80],['Noida',440,160],['Gurugram',-480,480],['Faridabad',160,560],['Sonipat',-80,-720],['Meerut',1120,-640],['Greater Noida',720,480],['Bahadurgarh',-880,-160],['Rohtak',-1280,-640],['Panipat',-160,-1240],['Hapur',1280,-80],['Palwal',240,1120],['Ballabhgarh',160,800],['Modinagar',880,-400],['Muradnagar',800,-240],['Bahadurgarh norte',-960,-240],['Dwarka',-560,240],['Najafgarh',-800,320],
  ['Connaught Place',-80,80],['Karol Bagh',-160,0],['Paharganj',-80,0],['Kashmere Gate',80,-160],['Civil Lines',80,-240],['Sadar Bazar',0,-160],['Patel Nagar',-240,0],['Rajendra Place',-160,80],['Chanakyapuri',-80,160],['Lodhi Road',80,240],['Sarojini Nagar',-80,240],['Lajpat Nagar',80,320],['Saket',0,400],['Mehrauli',-160,400],['Vasant Kunj',-320,400],['Mahipalpur',-400,320],['Vasant Vihar',-240,320],['Munirka',-160,240],['Hauz Khas',-80,320],['Okhla',160,400],['Nehru Place',80,400],['Kalkaji',160,320],['Badarpur',80,480],['Tughlakabad',0,480],['Jasola',240,400],
  ['Shahdara',320,-160],['Dilshad Garden',400,-240],['Anand Vihar',400,-80],['Preet Vihar',320,0],['Mayur Vihar',400,80],['Patparganj',320,80],['Vivek Vihar',400,-160],['Loni',400,-400],['Indirapuram',560,0],['Vaishali',480,-80],['Kaushambi',480,-160],['Vasundhara',560,-160],['Sahibabad',560,-240],['Vijay Nagar',640,0],['Dadri',800,400],['Surajpur',640,400],['Jewar',960,1120],['Bulandshahr',1280,480],['Sikandrabad',1040,480],['Baghpat',400,-800],['Baraut',560,-1040],['Kundli',0,-640],['Narela',0,-560],['Alipur',80,-480],['Burari',80,-400],['Rohini',-400,-320],['Pitampura',-320,-240],['Shalimar Bagh',-240,-240],['Azadpur',-160,-240],['Model Town',-80,-240],['Mukherjee Nagar',0,-240],['Bawana',-480,-560],['Rithala',-480,-320],['Sultanpuri',-560,-240],['Nangloi',-640,-160],['Mundka',-720,-160],['Paschim Vihar',-480,-80],['Punjabi Bagh',-400,0],['Rajouri Garden',-400,80],['Janakpuri',-480,80],['Uttam Nagar',-640,160],['Tilak Nagar',-560,80],['Kirti Nagar',-320,80],['Palam',-560,320],['Bijwasan',-640,400],['Kapashеra',-560,400],['Manesar',-800,640],['Sohna',-480,880],['Rewari',-1200,880],['Pataudi',-1040,640],['Jhajjar',-1280,160],['Knowledge Park',880,320],['Greater Noida West',720,240],['Noida Sector 62',560,80],['Noida Sector 18',480,160],['Noida Sector 52',560,160],['Noida Sector 137',560,320],['Ballabhgarh sur',160,880],['NIT Faridabad',80,560],['Surajkund',0,560],['Faridabad Sector 15',240,640],['Faridabad Sector 28',160,640],['Faridabad Sector 37',80,640],['Gurugram Cyber City',-400,400],['Gurugram centro',-400,560],['Golf Course Road',-320,480],['Sushant Lok',-320,560],['Badshahpur',-480,640],['Panchgaon',-720,720],
  ['Aeropuerto Indira Gandhi',-480,240,'airport'],['Terminal Anand Vihar',480,-240,'port']
 ];
 // Keep only actual named municipalities, neighbourhoods and rail/airport destinations.
 rows.find(r=>r[0]==='Bahadurgarh norte')[0]='Asaudha';
 rows.find(r=>r[0]==='Ballabhgarh sur')[0]='Asaoti';
 rows.find(r=>r[0]==='Kapashеra')[0]='Kapashera';
 // A railway terminal is not a seaport; keep its actual district as an ordinary city.
 const terminal=rows.find(r=>r[0]==='Terminal Anand Vihar');terminal[0]='Terminal de Anand Vihar';terminal.splice(3,1);
 const region=newRegionalMap('Delhi','Nueva Delhi · Yamuna · Gurugram · Noida · Faridabad',rows);
 region.bounds={

        x:-1500,y:-1660,w:3000,h:3150
  
  }

    ;
 const canalA=[[-1360,-880],[-1120,-880],[-1040,-800],[-800,-800],[-720,-720],[-480,-720],[-400,-640],[-160,-640],[-80,-560],[80,-560],[240,-400]];
 const canalB=[[-1360,1120],[-1200,1120],[-1120,1040],[-960,1040],[-880,960],[-720,960],[-640,880],[-480,880]];
 const rivers=[yamuna,hindon,canalA,canalB].map(r=>pts(r)),placed=[];
 const segmentDistance=(p,a,b)=>{

        const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)
  
  }

    ;
 const distanceToLine=(p,line)=>Math.min(...line.slice(1).map((b,i)=>segmentDistance(p,line[i],b)));
 for(const c of region.cities){


          const origin=[c.x,c.y],valid=p=>rivers.every(r=>distanceToLine(p,r)>=35)&&placed.every(q=>Math.hypot(p[0]-q[0],p[1]-q[1])>=45)&&p[0]>-1450&&p[0]<1450&&p[1]>-1600&&p[1]<1430;
  let result=valid(origin)?origin:null;
  for(let r=5;!result&&r<=300;r+=5)for(let t=0;t<32;t++){

            let a=t*Math.PI/16,p=[Math.round(origin[0]+r*Math.cos(a)),Math.round(origin[1]+r*Math.sin(a))];if(valid(p)){

                result=p;break
      
      }

    
    }


          if(result){

            [c.x,c.y]=result;placed.push(result)
    
    }

        else console.warn('Estación sin ajuste:',region.name,c.name);
 
  
  }


     region.coastalLayoutValidated=true;scenarios.delhi=region;
 function delhiGeo(){


          let out='';
  // The ridge is the northern extension of the Aravalli range. The Yamuna plain lies to its east.
  out+=area([[-930,1050],[-690,1050],[-610,970],[-610,730],[-520,640],[-520,470],[-430,380],[-430,230],[-330,130],[-330,-60],[-240,-150],[-240,-300],[-140,-400],[-20,-400],[40,-340],[40,-180],[-40,-100],[-40,70],[-140,170],[-140,330],[-240,430],[-240,580],[-330,670],[-330,850],[-430,950],[-430,1110],[-530,1210],[-850,1210],[-930,1130]],wood);
  out+=area([[-770,950],[-630,950],[-570,890],[-570,730],[-480,640],[-480,490],[-390,400],[-390,270],[-300,180],[-300,60],[-220,-20],[-150,-20],[-120,10],[-120,130],[-210,220],[-210,380],[-310,480],[-310,630],[-400,720],[-400,880],[-480,960],[-480,1060],[-600,1180],[-760,1180]],high);
  out+=area([[-1450,-1500],[-1050,-1500],[-970,-1420],[-970,-1250],[-1100,-1120],[-1380,-1120],[-1450,-1190]],wood);
  out+=area([[1080,-1400],[1400,-1400],[1460,-1340],[1460,-1050],[1350,-940],[1160,-940],[1080,-1020]],wood);
  out+=line(yamuna,sea,18)+line(hindon,sea,11);
  // Tributaries and canals avoid the station markers while preserving the map's octilinear style.
  out+=line(canalA,sea,8);
  out+=line(canalB,sea,7);
  out+=area([[-650,-1050],[-550,-1050],[-500,-1000],[-500,-940],[-550,-890],[-650,-890],[-700,-940],[-700,-1000]],sea);
  out+=area([[-1060,1120],[-970,1120],[-920,1170],[-970,1220],[-1060,1220],[-1110,1170]],sea);
  return out+label(-300,0,'DELHI RIDGE','#71816a',20)+label(-560,980,'COLINAS ARAVALLI','#71816a',21)+label(215,-1220,'RÍO YAMUNA','#648d9b',21)+label(760,-760,'RÍO HINDON','#648d9b',18)+label(-1060,-1220,'HARYANA','#71816a',20)+label(1210,-1100,'UTTAR PRADESH','#71816a',20)+label(-600,-870,'LAGUNA DE BHINDUWAS','#648d9b',16)+label(-1030,1270,'LAGO SULTANPUR','#648d9b',16);
 
  
  }


     geography=function(){

        return activeMap==='delhi'?delhiGeo():prev()
  
  }

    ;
}

)();


// Nueva York: esquema octilineal de la costa y la red metropolitana.
(function(){


     const prev=geography;
 const oct=(a,b)=>{

        let [x,y]=a,dx=b[0]-x,dy=b[1]-y,m=Math.min(Math.abs(dx),Math.abs(dy));return m&&Math.abs(dx)!==Math.abs(dy)?[[x+Math.sign(dx)*m,y+Math.sign(dy)*m],b]:[b]
  
  }

    ;
 const path=(p,closed=false)=>{

        let q=[p[0]];for(let i=1;i<p.length;i++)q.push(...oct(p[i-1],p[i]));if(closed)q.push(...oct(p.at(-1),p[0]));return q.map(([x,y],i)=>(i?'L':'M')+x+' '+y).join(' ')+(closed?' Z':'')
  
  }

    ;
 const area=(p,c,extra='')=>`<path d="${path(p,true)}" fill="${c}" ${extra}/>`;
 const line=(p,c,w)=>`<path d="${path(p)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
 const text=(x,y,n)=>`<text x="${x}" y="${y}" fill="#648d9b" font-size="25" text-anchor="middle" pointer-events="none">${n}</text>`;
 const rows=[
 ['Manhattan',0,80],['Brooklyn',400,420],['Queens',740,40],['Bronx',300,-540],['Staten Island',-320,940],['Jersey City',-300,200],['Newark',-740,80],['Yonkers',-20,-900],['Hoboken',-220,40],['Harlem',80,-280],['Midtown',0,-40],['Lower Manhattan',-70,260],['Washington Heights',40,-470],['Inwood',30,-620],['Upper West Side',-25,-180],['Upper East Side',110,-190],['Chelsea',-65,45],['Greenwich Village',-80,140],['Tribeca',-90,210],['Financial District',-70,300],
 ['Long Island City',240,-20],['Astoria',300,-150],['Flushing',700,-220],['Jamaica',760,210],['Forest Hills',550,80],['Jackson Heights',470,-90],['Woodside',370,-60],['Bayside',930,-220],['Whitestone',800,-380],['College Point',650,-400],['Elmhurst',470,0],['Corona',570,-60],['Ridgewood',400,130],['Maspeth',420,70],['Howard Beach',780,360],['Rockaway Beach',900,580],['Far Rockaway',1100,550],
 ['Downtown Brooklyn',230,290],['Williamsburg',260,150],['Greenpoint',240,70],['Bushwick',410,190],['Bedford–Stuyvesant',350,260],['Crown Heights',440,330],['Park Slope',250,400],['Sunset Park',180,490],['Bay Ridge',120,610],['Coney Island',380,670],['Brighton Beach',460,650],['Flatbush',430,450],['Canarsie',600,450],['Bensonhurst',280,550],['Sheepshead Bay',480,550],
 ['Fordham',300,-670],['Riverdale',170,-800],['Kingsbridge',160,-690],['Morrisania',280,-440],['Hunts Point',400,-370],['Pelham Bay',550,-580],['Co-op City',580,-730],['Mott Haven',200,-350],['Mount Vernon',240,-1000],['New Rochelle',620,-1050],['White Plains',350,-1320],
 ['St. George',-270,760],['Stapleton',-190,810],['New Dorp',-350,970],['Tottenville',-570,1100],['Bayonne',-360,510],['Elizabeth',-700,410],['Harrison',-550,40],['Kearny',-480,-80],['Secaucus',-380,-200],['Union City',-280,-130],['Fort Lee',-140,-540],['Hackensack',-400,-680],['Paterson',-760,-850],['Passaic',-670,-620],['Clifton',-740,-700],['New Brunswick',-1200,650],['Edison',-1030,550],['Woodbridge',-850,660],['Perth Amboy',-700,820],['Hempstead',1200,60],['Garden City',1150,-70],['Long Beach',1220,470],['Westbury',1370,-100],['Mineola',1280,-140],
 ['Aeropuerto JFK',930,340,'airport'],['Aeropuerto LaGuardia',430,-200,'airport'],['Aeropuerto Newark',-710,240,'airport'],['Puerto de Nueva York',-150,620,'port']
 ];
 const region=newRegionalMap('Nueva York','Manhattan · Brooklyn · Queens · Bronx · Nueva Jersey',rows);region.bounds={

        x:-1500,y:-1450,w:3200,h:2900
  
  }

    ;scenarios.newyork=region;
 function nyGeo(){

        const water='#c5e0e8',land='#f5f4ed',park='#dce4d0';let out=area([[-1550,-1500],[1750,-1500],[1750,1500],[-1550,1500]],water);
 const shapes=[
 [[-1550,-1500],[40,-1500],[40,-1000],[-40,-920],[-40,-650],[-130,-560],[-130,-390],[-210,-310],[-210,-100],[-270,-40],[-270,100],[-330,160],[-330,310],[-400,380],[-400,530],[-520,650],[-650,650],[-760,760],[-1050,760],[-1200,910],[-1550,910]],
 [[-100,300],[-100,160],[-50,110],[-50,-170],[0,-220],[0,-430],[60,-490],[60,-670],[140,-750],[160,-620],[120,-580],[120,-380],[160,-340],[160,-180],[110,-130],[110,40],[70,80],[70,220],[0,290]],
 [[130,-1500],[1750,-1500],[1750,-550],[1120,-550],[1050,-480],[780,-480],[700,-400],[600,-400],[520,-320],[420,-320],[340,-240],[260,-240],[180,-320],[180,-480],[120,-540],[120,-900],[130,-910]],
 [[220,-190],[340,-310],[550,-310],[620,-380],[1000,-380],[1100,-480],[1750,-480],[1750,420],[1490,420],[1430,480],[1160,480],[1100,540],[900,540],[840,480],[720,480],[650,550],[590,550],[520,620],[320,620],[260,560],[120,560],[80,520],[80,390],[160,310],[160,170],[230,100],[230,-20],[180,-70]],
 [[-480,700],[-250,700],[-160,790],[-160,900],[-260,1000],[-260,1060],[-390,1190],[-560,1190],[-650,1100],[-650,990],[-570,910],[-570,790]],
 [[660,570],[750,570],[800,620],[1110,620],[1160,570],[1370,570],[1410,610],[1370,650],[750,650]]
 ];out+=shapes.map(p=>area(p,land,'stroke="#9aa8a0" stroke-width="4"')).join('');
 out+=area([[5,-260],[60,-315],[85,-290],[85,-130],[20,-65],[-5,-90]],park)+area([[350,360],[420,360],[460,400],[430,430],[350,430],[320,400]],park)+area([[600,-700],[900,-700],[960,-640],[900,-580],[680,-580]],park)+area([[-1000,-1000],[-700,-1000],[-620,-920],[-620,-820],[-720,-720],[-930,-720],[-1000,-790]],park);
 out+=line([[-430,-1500],[-430,-1200],[-350,-1120],[-350,-900],[-300,-850],[-300,-700],[-250,-650],[-250,-400],[-220,-370]],water,18);
 return out+text(-340,-410,'RÍO HUDSON')+text(235,-410,'EAST RIVER')+text(0,590,'BAHÍA DE NUEVA YORK')+text(1050,-500,'LONG ISLAND SOUND')+text(800,760,'OCÉANO ATLÁNTICO');
  
  }


     geography=function(){

        return activeMap==='newyork'?nyGeo():prev()
  
  }

    ;
}

)();


// Viena–Bratislava: esquema regional octilineal del corredor del Danubio.
(function(){


     const prev=geography;
 const oct=(a,b)=>{

        let [x,y]=a,dx=b[0]-x,dy=b[1]-y,m=Math.min(Math.abs(dx),Math.abs(dy));return m&&Math.abs(dx)!==Math.abs(dy)?[[x+Math.sign(dx)*m,y+Math.sign(dy)*m],b]:[b]
  
  }

    ;
 const path=(p,closed=false)=>{

        let q=[p[0]];for(let i=1;i<p.length;i++)q.push(...oct(p[i-1],p[i]));if(closed)q.push(...oct(p.at(-1),p[0]));return q.map(([x,y],i)=>(i?'L':'M')+x+' '+y).join(' ')+(closed?' Z':'')
  
  }

    ;
 const area=(p,c)=>`<path d="${path(p,true)}" fill="${c}"/>`;
 const line=(p,c,w,extra='')=>`<path d="${path(p)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
 const label=(x,y,n,c='#71816a',size=22)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" text-anchor="middle" pointer-events="none">${n}</text>`;
 const rows=[
 ['Viena',-600,-40],['Bratislava',620,80],['Wiener Neustadt',-650,760],['Baden',-750,420],['Mödling',-650,300],['Schwechat',-370,160],['Klosterneuburg',-690,-300],['Korneuburg',-580,-480],['Stockerau',-850,-600],['Gänserndorf',-100,-430],['Hainburg an der Donau',360,60],['Bruck an der Leitha',50,430],['Malacky',400,-640],['Pezinok',850,-320],['Senec',1050,50],['Dunajská Streda',1200,650],['Trnava',1350,-430],['Eisenstadt',-200,740],['Neusiedl am See',250,560],['Sopron',260,1050],
 ['Floridsdorf',-470,-200],['Donaustadt',-320,-140],['Leopoldstadt',-500,0],['Hietzing',-760,40],['Favoriten',-570,110],['Simmering',-440,110],['Ottakring',-720,-100],['Meidling',-700,160],['Liesing',-720,250],['Purkersdorf',-970,-20],['Tulln an der Donau',-1080,-420],['Pressbaum',-1140,100],['Perchtoldsdorf',-800,280],['Vösendorf',-600,230],['Guntramsdorf',-660,370],['Traiskirchen',-610,430],['Bad Vöslau',-740,500],['Mannswörth',-300,200],['Fischamend',-200,200],['Orth an der Donau',-80,-50],['Groß-Enzersdorf',-220,-200],['Deutsch-Wagram',-290,-320],['Strasshof',-170,-370],['Marchegg',180,-250],['Engelhartstetten',150,-120],['Petronell-Carnuntum',210,120],['Bad Deutsch-Altenburg',290,130],['Wolfsthal',440,110],['Kittsee',490,270],['Prellenkirchen',310,300],['Parndorf',180,410],['Nickelsdorf',450,470],['Gänserndorf Süd',-100,-340],['Mistelbach',-150,-800],['Wolkersdorf',-380,-580],['Deutsch-Wagram Nord',-330,-410],
 ['Bratislava Staré Mesto',580,10],['Petržalka',590,200],['Ružinov',730,80],['Nové Mesto',690,-40],['Karlova Ves',500,-40],['Devín',410,-50],['Devinska Nová Ves',430,-200],['Dúbravka',550,-180],['Rača',700,-220],['Vajnory',820,-100],['Podunajské Biskupice',800,200],['Vrakuňa',850,130],['Rusovce',640,330],['Jarovce',540,320],['Šamorín',920,400],['Dunajská Lužná',850,300],['Stupava',440,-400],['Modra',970,-420],['Svätý Jur',760,-250],['Pezinok sever',850,-430],['Bernolákovo',1020,-80],['Ivanka pri Dunaji',920,-20],['Galanta',1450,300],['Sereď',1510,-180],['Hainburg sur',360,180],
 ['Aeropuerto de Viena',-300,270,'airport'],['Aeropuerto de Bratislava',800,-20,'airport'],['Puerto de Viena',-400,40,'port'],['Puerto de Bratislava',740,160,'port']
 ];
 rows.find(r=>r[0]==='Gänserndorf Süd')[0]='Obersiebenbrunn';rows.find(r=>r[0]==='Deutsch-Wagram Nord')[0]='Aderklaa';rows.find(r=>r[0]==='Pezinok sever')[0]='Limbach';rows.find(r=>r[0]==='Hainburg sur')[0]='Berg';
 const region=newRegionalMap('Viena–Bratislava','Danubio · Marchfeld · Pequeños Cárpatos · Lago de Neusiedl',rows);region.bounds={

        x:-1400,y:-1080,w:3200,h:2450
  
  }

    ;scenarios.viennabratislava=region;
 function regionalGeo(){

        const water='#c5e0e8',wood='#dce4d0',high='#c4d2b7';let out='';
 out+=area([[-1400,-980],[-900,-980],[-740,-820],[-740,-650],[-860,-530],[-1040,-530],[-1140,-430],[-1400,-430]],wood);
 out+=area([[-1400,-350],[-1050,-350],[-970,-270],[-970,-120],[-880,-30],[-880,150],[-780,250],[-780,420],[-880,520],[-1150,520],[-1250,420],[-1400,420]],wood);
 out+=area([[500,-1030],[900,-1030],[1000,-930],[1000,-760],[1100,-660],[1100,-500],[1020,-420],[900,-420],[820,-500],[820,-620],[720,-720],[720,-840],[600,-960]],wood);
 out+=area([[650,-1010],[840,-1010],[920,-930],[920,-800],[1010,-710],[1010,-590],[950,-530],[880,-600],[880,-690],[790,-780],[790,-880]],high);
 out+=area([[-350,930],[-120,930],[-40,1010],[-40,1100],[-120,1180],[-350,1180],[-430,1100],[-430,1010]],wood);
 // The Danube flows east from Vienna, then south-east past Bratislava.
 out+=line([[-1450,-480],[-1210,-480],[-1130,-400],[-950,-400],[-850,-300],[-690,-300],[-610,-220],[-470,-220],[-370,-120],[-190,-120],[-90,-20],[100,-20],[180,60],[360,60],[450,-30],[550,-30],[650,70],[650,160],[750,260],[950,260],[1050,360],[1250,360],[1350,460],[1750,460]],water,25);
 out+=line([[350,-1050],[350,-780],[300,-730],[300,-510],[250,-460],[250,-300],[200,-250],[200,-110],[290,-20]],water,12);
 out+=line([[-1250,860],[-1060,860],[-990,790],[-990,630],[-910,550],[-910,400]],water,8);
 out+=area([[100,590],[220,590],[280,650],[280,830],[220,890],[220,1030],[160,1090],[90,1020],[90,890],[40,840],[40,650]],water);
 out+=line([[300,-1050],[300,-710],[250,-660],[250,-400],[200,-350],[200,-190],[300,-90],[350,-90],[450,10],[510,10],[510,270],[450,330],[450,530],[530,610],[530,900]],'#b9bdb3',4,'stroke-dasharray="14 14"');
 return out+label(-880,240,'BOSQUE DE VIENA')+label(920,-850,'PEQUEÑOS CÁRPATOS')+label(-80,-170,'DANUBIO','#648d9b')+label(210,-600,'RÍO MORAVA','#648d9b',19)+label(140,1160,'LAGO DE NEUSIEDL','#648d9b',20)+label(-750,-900,'AUSTRIA','#879184',24)+label(1130,-760,'ESLOVAQUIA','#879184',24)+label(500,1190,'HUNGRÍA','#879184',22);
 
  
  }


     geography=function(){

        return activeMap==='viennabratislava'?regionalGeo():prev()
  
  }

    ;
}

)();


