/* ---------- definitions ---------- */
const B={
 coal:{n:'Coal plant',s:2,cost:3000,up:40,r:7,fx:{pol:70,ugly:60},pw:800,d:'Lots of cheap power, lots of smog. Keep it far from homes.'},
 wind:{n:'Wind turbine',s:1,cost:700,up:6,pw:100,d:'Clean power. Small, so build a row of them.'},
 solar:{n:'Solar farm',s:4,cost:20000,up:100,pw:6000,un:800,d:'Clean and strong, but pricey.'},
 nuclear:{n:'Nuclear plant',s:6,cost:400000,up:600,pw:60000,un:2000,r:5,fx:{ugly:30},d:'Huge, clean power: 10 times a solar farm, with no smog. Its scientists raise education across the whole city (+12), and factories turn into clean tech far more easily. Costs 20 times a solar farm and needs a 6x6 space.'},
 pump:{n:'Water plant',s:4,cost:8000,up:70,wa:14000,d:'Pumps and cleans fresh water for the whole city. Works best down in the valleys, near rivers and lakes.'},
 sewage:{n:'Waste treatment plant',s:4,cost:6000,up:60,r:6,fx:{pol:20,ugly:45},waste:4000,un:300,d:'Treats wastewater and adds Waste capacity.'},
 dump:{n:'Landfill',s:2,cost:800,up:10,r:5,fx:{pol:40,ugly:60},waste:500,d:'Handles waste. Smelly, so keep it away from homes.'},
 recycle:{n:'Recycling center',s:2,cost:3000,up:30,waste:700,un:800,d:'Takes more waste than a landfill and stays clean.'},
 police:{n:'Police station',s:2,cost:900,up:30,r:12.6,fx:{police:100},d:'Cuts crime and breaks up protests. Strongest right around the station, fading slowly well past the circle. Safer streets raise land value.'},
 firest:{n:'Fire station',s:2,cost:900,up:30,r:18,fx:{fire:100},d:'Puts out fires fast and stops them spreading.'},
 clinic:{n:'Hospital',s:2,cost:2500,up:50,r:20,fx:{health:100},un:300,d:'Keeps people healthy and happy.'},
 school:{n:'School',s:2,cost:1200,up:35,r:12,fx:{edu:100},d:'A neighbourhood school: strong right nearby, not far beyond. Smarter workers earn more, pay more tax and commit less crime. Raises land value.'},
 library:{n:'Library',s:4,cost:3200,up:30,r:12,fx:{edu:45,fun:15,lv:12},un:300,d:'A grand public library with a reading garden: learning and a quiet place to hang out for the whole district.'},
 museum:{n:'Museum',s:2,cost:3500,up:30,tour:25,r:10,fx:{edu:30,fun:35,lv:25},un:800,d:'Learning plus a big land value boost.'},
 univ:{n:'University',s:4,cost:8000,tour:10,up:90,r:22,soft:1,fx:{edu:70,lv:12},use:15,un:1500,d:'A gentle boost to education spread far across town (it fades slowly with distance), plus +10 education across the whole city. Turns factories into clean tech.'},
 park:{n:'Park',s:1,cost:150,up:2,r:4,fx:{fun:35,lv:18,pol:-20},use:0,wuse:1,d:'Fun, cleaner air. Families love parks. Over the years it grows gardens, a running track and a fountain. Next to water it gets a pier.'},
 playground:{n:'Playground',s:1,cost:250,up:3,r:4,fx:{fun:45,lv:8},use:0,wuse:0,d:'Kids love it, so families move in.'},
 fountain:{n:'Fountain',s:1,cost:400,tour:3,up:3,r:3,fx:{fun:20,lv:30},use:1,wuse:2,d:'Pretty. Raises land value a lot for its size.'},
 restaurant:{n:'Restaurant',s:1,cost:600,up:-12,r:5,fx:{fun:25,lv:5},un:300,d:'A fun night out. Earns a little money every month.'},
 lawn:{n:'Lawn',s:1,cost:60,up:1,r:3,fx:{fun:10,lv:10,pol:-8},use:0,wuse:0,fill:1,d:'Grass with a footpath that joins up with the parks next to it.'},
 grove:{n:'Grove',s:1,cost:90,up:1,r:3,fx:{fun:12,lv:14,pol:-18},use:0,wuse:0,fill:1,d:'Grass and a cluster of trees. Cleans the air.'},
 monument:{n:'Monument',s:1,cost:600,tour:2,up:2,r:4,fx:{fun:15,lv:25},use:0,wuse:0,fill:1,un:500,d:'A statue or obelisk on a little plaza. Tourists stop to look.'},
 meadow:{n:'Meadow',s:2,cost:300,up:2,r:5,fx:{fun:25,lv:15,pol:-15},use:0,wuse:0,d:'Open grass with winding paths that join up with the parks around it.'},
 rosegarden:{n:'Rose garden',s:2,cost:900,up:6,r:5,fx:{fun:20,lv:28},use:0,wuse:2,d:'Beds of roses and a rose arch. Lovely for a stroll.'},
 formal:{n:'Formal garden',s:3,cost:2200,tour:8,up:12,r:7,fx:{fun:30,lv:35},use:1,wuse:3,d:'Clipped hedges, topiary and a fountain. Raises land value a lot.'},
 ballfield:{n:'Ball fields',s:4,cost:3000,up:20,r:10,fx:{fun:60,health:20,lv:10},use:3,un:300,d:'Baseball and soccer for the whole neighbourhood. Lit up for night games.'},
 track:{n:'Running track',s:4,cost:2500,up:15,r:9,fx:{fun:40,health:45,lv:8},use:1,un:300,d:'A sports oval around a soccer pitch. Keeps people fit.'},
 pool:{n:'Community pool',s:2,cost:1800,up:25,r:8,fx:{fun:55,health:25,lv:10},un:300,d:'Splashy fun that keeps people fit.'},
 rink:{n:'Ice rink',s:2,cost:2800,up:30,tour:15,r:9,fx:{fun:70,lv:12},un:800,d:'Skating all year round. Big fun.'},
 zoo:{n:'Zoo',s:4,cost:6000,up:30,tour:90,r:13,fx:{fun:85,lv:15},use:10,un:1500,d:'A day out for the whole city. Brings tourists who spend money.'},
 theme:{n:'Theme park',s:4,cost:12000,up:50,tour:220,r:16,fx:{fun:100,lv:10},use:20,un:3000,d:'The biggest fun in town. Tourists bring lots of money.'},
 casino:{n:'Casino',s:4,cost:5000,up:-160,r:7,fx:{fun:30,crim:35},un:800,d:'Earns big money every month, but brings crime nearby. Put police close by.'},
 stadium:{n:'Stadium',s:4,cost:10000,up:40,tour:80,r:12,fx:{fun:60,ugly:10},use:15,un:1500,d:'Game days bring fans and tourists. Loud crowds nearby.'},
 seaport:{n:'Seaport',s:3,cost:8000,up:35,r:5,fx:{pol:25,ugly:30},jobs:40,un:800,d:'Build it on the shore. Ships bring trade: lots of industry demand and jobs. Noisy and a bit dirty.'},
 airport:{n:'Airport',s:4,cost:15000,up:60,r:6,fx:{pol:30,ugly:35},jobs:60,use:20,un:1500,d:'Planes bring visitors and business: boosts shops and industry. Loud, so keep it away from homes.'},
 station:{n:'Train station',s:2,cost:1500,up:20,un:800,d:'Build it anywhere, then run a railway into it (or build it beside one): its track lines up with the railway. Two connected stations take up to 95% of car trips off nearby roads (more on longer lines); the effect is strong for dozens of squares around the station, and every extra station on the line makes each one stronger and reach further and boost business and land value.'},
};
// prices: buildings cost 2.5x their listed base and upkeep doubles (earnings stay as listed)
for(const k in B){B[k].cost=Math.round(B[k].cost*2.5/50)*50;if(B[k].up>0)B[k].up*=2;if(B[k].pw)B[k].pw*=4;if(B[k].wa)B[k].wa*=2}
const UTIL=['coal','wind','solar','nuclear','pump','sewage','dump','recycle'];
const Z={R:{n:'Houses',z:1,cost:12,d:'Low density: single-family houses. Over the years neighbours combine lots into bigger homes (1x2, then 2x2 estates). Families love them. Tip: start your drag on a road to zone both sides of it.'},
 RH:{n:'Apartments',z:1,den:1,cost:20,d:'High density: apartments that grow from small blocks into tower complexes up to 4x4. Lots of people, but more power, water and crime. Tip: start your drag on a road to zone both sides of it.'},
 C:{n:'Shops',z:2,cost:15,d:'Low density: corner stores that grow into strip malls and supermarkets (up to 2x2). Commerce needs educated workers. Pays sales and property tax. Tip: start your drag on a road to zone both sides of it.'},
 CH:{n:'Offices',z:2,den:1,cost:25,d:'High density: office towers that grow into 4x4 skyscrapers. Need well-educated workers (build schools). Pay sales, office and property tax: the richest taxes in town. Tip: start your drag on a road to zone both sides of it.'},
 I:{n:'Workshops',z:3,cost:15,d:'Low density: workshops and warehouses (up to 2x2). Jobs for workers without much schooling. Some pollution. Tip: start your drag on a road to zone both sides of it.'},
 IH:{n:'Factories',z:3,den:1,cost:25,d:'High density: big factories up to 4x4. Lots of jobs for less educated workers and lots of smog. Near schools they turn into clean tech. Tip: start your drag on a road to zone both sides of it.'}};
Z.AP={n:'Airport zone',port:1,cost:60,un:300,d:'Paint a long zone, at least 6 tiles long and 5 wide. The outer ring stays grass behind a high security fence. It starts as a grass airstrip with a small control tower and terminal and grows into a regional, city and finally an international airport as the town grows (the biggest needs about 12x6 tiles). Planes boost shops, industry and tourism. Loud, so keep it away from homes.'};
Z.PK={n:'Park zone',park:1,cost:5,d:'Paint green space near a road. The parks department fills it by itself with parks, playgrounds, lawns, groves, monuments, meadows, rose gardens, formal gardens, fountains, pools, ball fields, running tracks and ice rinks (paid from city funds, as you can afford them). Bulldoze a park and the zone stays.'};
Z.UZ={n:'University zone',port:3,cost:40,un:1500,d:'Paint a campus zone (at least 3x3). A university grows here in four stages as the town grows: first a great hall round a green quad, then lecture halls, labs, dorms, a library and sports fields. The bigger the zone, the bigger the campus and the further its education reaches. Needs a road and power.'};
Z.ZZ={n:'Zoo zone',port:4,cost:40,un:1500,d:'Paint a zoo zone (at least 3x3). It opens with a first set of enclosures and grows in four stages: elephants, giraffes, penguins, an aviary, an aquarium and a petting farm. Bigger zoos bring more fun, more land value and more tourists. Needs a road and power.'};
Z.TZ={n:'Theme park zone',port:5,cost:60,un:3000,d:'Paint a theme park zone (at least 3x3). It opens with its first rides and grows in four stages: roller coasters, a big wheel, a drop tower, a log flume, bumper cars and a castle. Bigger parks bring more fun and many more tourists. Needs a road and power.'};
Z.EZ={n:'Power zone',port:8,cost:30,d:'Paint a power zone (at least 3x3). It starts up quickly and grows in stages: bigger zones make much more power. What gets built depends on how educated the city is: with little schooling it burns coal (cheap but smoky); a well educated city builds solar farms and wind turbines, and a highly educated one adds a clean nuclear plant on big zones.'};
Z.WZ={n:'Water zone',port:9,cost:30,d:'Paint a water zone (at least 3x3). It grows in stages into a waterworks with pumps, water towers, reservoirs and filter beds. The bigger the zone, the more water it supplies.'};
Z.GZ={n:'Waste',port:11,cost:43,d:'Paint a Waste zone at least 3x3 beside a road. It treats wastewater and handles solid waste. Larger zones and better education increase capacity.'};
Z.CZ={n:'Casino zone',port:6,cost:50,un:800,d:'Paint a casino zone (at least 3x3). It opens as a card club and grows into a casino, a casino resort and finally a casino strip as the town grows. The bigger the zone, the bigger the main casino: a 3x3 zone gets a small casino, 4x4 a resort, 6x6 or more a giant one, and the rest fills with hotel towers, pools, a show theatre, a wedding chapel, a fountain lake, a nightclub, a buffet hall and a parking garage. Earns money every month but brings crime nearby: put police close by. Needs a road and power.'};
Z.SZ={n:'Stadium zone',port:7,cost:60,un:1500,d:'Paint a stadium zone (at least 3x3). It opens as a sports ground and grows into a stadium, a sports park and a mega stadium complex as the town grows. The bigger the zone, the bigger the main ground: a 3x3 zone gets a small ground, 4x4 a full stadium, 6x6 or more a giant bowl, and the rest fills with car parks, a parking garage, tailgate parties, vendor stalls, a team store and ticket office, a shuttle bus terminal, a fan zone with a big screen and an indoor arena. Game days bring fans and tourists; loud crowds nearby. Needs a road and power.'};
Z.SP={n:'Seaport zone',port:2,cost:50,un:200,d:'Paint it along the shore so it touches the water. It starts as a fishing dock and grows into a cargo wharf, a container port and a mega port as industry grows (bigger zones allow bigger ports). Ships boost industry and exports. Noisy and a bit dirty.'};
const ZN={1:['House','Apartment building'],2:['Shop','Office building'],3:['Workshop','Factory']};
/* one building, as Look names it */
const ZG={1:['#6fcc58','#8fcf74'],2:['#d3d9e0','#bcc6d4'],3:['#cfc6b2','#c2b59a']},ZM={1:['#3fb85c','#14804a'],2:['#3d8bfd','#1f4fa8'],3:['#e8a91c','#9a6a08']};
// lot sizes neighbours can combine into, smallest first
const FPS=[[1,1],[1,2],[1,3],[1,4],[2,2],[2,3],[2,4],[2,5],[3,3],[3,4],[3,5],[3,6],[4,4],[4,5],[4,6],[5,5],[5,6],[6,6]],SZALL=FPS.slice(1).flatMap(([a,b])=>a===b?[[a,b]]:[[a,b],[b,a]]),
 LSZ=SZALL,LCAP=[1,2,2,3,3,4,4,6,6,8,9,12,16,20,25,30,36],HSZ=SZALL;
const MISC={pline:{n:'Power line',cost:15,d:'Carries power across empty land and water. Roads, zones and buildings already pass power along, so you only need lines to reach places with no road. Over water $40.'},
 inspect:{n:'Look',d:'Shortcut: L or Esc. Click a tile to see how it is doing. Drag to move the map. Touchpad: swipe with two fingers to move, pinch to zoom. Keys: arrows or W A S D move, + and − zoom, 0 fits the whole map, Q and E turn it. Hold Ctrl with any tool to look and drag.'},
 bulldoze:{n:'Bulldozer',cost:10,d:'Shortcut: B. Drag a square to clear roads, trees and buildings and remove every kind of zone (homes, shops, industry, parks, seaports and airports). Land must be cleared before it can be zoned again.'},
 road:{n:'Road',cost:25,d:'Zones only grow within 5 tiles of a road. Too few roads cause traffic jams. Lay a second road right beside one and the two join into a wide road that carries twice the cars. Drag across water and it becomes a bridge automatically ($150 a tile over water). Drag to plan a route; it is built when you let go. Esc cancels.'},
 bridge:{n:'Bridge',cost:150,d:'A road that crosses rivers, lakes and bays: $150 a tile over water. Drag from shore to shore; any land along the way becomes ordinary road ($25 a tile).'},
 rail:{n:'Railway',cost:50,d:'Link two train stations. Trains take lots of cars off the roads: up to 85% of trips near each station, more on longer lines. Over water it becomes a rail bridge ($200). It can cross roads (a level crossing). Drag to plan, let go to build.'}};
const CATS=[['Build',['inspect','R','RH','C','CH','I','IH','road','bulldoze']],['Utilities',['pline','EZ','WZ','GZ']],['Civic',['police','firest','clinic','school','library','museum','UZ']],
 ['Fun',['PK','CZ','SZ','ZZ','TZ']],['Travel',['rail','station','AP','SP']]];
// civic buildings (safety, learning, fun) reach twice as far as their listed radius
for(const [n,ks] of CATS)if(['Civic','Fun'].includes(n))for(const k of ks)if(B[k]?.r)B[k].r*=2;
/* early ranks take a while; the gaps close up toward the top */
const RANKS=[[0,'Hamlet'],[500,'Village'],[1400,'Town'],[2600,'City'],[4500,'Big city'],[7500,'Metropolis'],[13000,'Megacity'],[25000,'Capital']],RANKCASH=[0,5000,10000,15000,25000,40000,60000,100000];
const POP=[0,8,16,26,36],POPH=[0,28,65,120,200],JC=[0,4,12,30,55],JI=[0,6,16,36,36],JCH=[0,10,26,55,90],JIH=[0,14,34,64,64];
