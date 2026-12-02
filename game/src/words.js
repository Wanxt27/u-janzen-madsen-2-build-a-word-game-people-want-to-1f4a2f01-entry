// words.js — WORDWEAVE's built-in dictionary and letter values.
// Every word here is common English, authored for this game. Words are 3+ letters.
// The list is grouped by starting letter so the chain rule (next word must begin
// with the previous word's last letter) always has somewhere to go.

export const WORDS = [
  // A
  'able','about','above','act','add','age','ago','air','all','also','and','animal','another','answer','any','ape','apple','april','area','arm','art','ask','asleep','at','ate','away','awful','axe',
  // B
  'baby','back','bad','bag','ball','band','bank','bar','bare','bark','barn','base','bat','bath','be','beach','bean','bear','beat','bed','bee','beef','been','beer','before','beg','begin','behind','bell','below','belt','bend','best','bet','better','big','bill','bird','birth','bit','bite','black','blade','blame','blank','blast','blaze','blend','bless','blind','block','blood','blow','blue','board','boat','body','boil','bold','bolt','bomb','bond','bone','book','boot','born','boss','both','bottle','bottom','bowl','box','boy','brain','branch','brave','bread','break','breath','brick','bridge','bright','bring','broad','broke','brook','broom','brother','brown','brush','bubble','bucket','build','bump','bunch','burn','burst','bury','bus','bush','busy','but','buy','buzz','by',
  // C
  'cab','cage','cake','call','calm','came','camp','can','cap','car','card','care','carry','cart','case','cash','cast','cat','catch','cause','cave','cease','cell','cent','chain','chair','chalk','chance','change','chant','chaos','chap','charge','charm','chart','chase','chat','cheap','check','cheek','cheer','cheese','chest','chew','chick','chief','child','chill','chin','chip','choice','choose','chop','church','circle','city','civil','claim','class','clay','clean','clear','clerk','clever','click','cliff','climb','clip','clock','close','cloth','cloud','club','clue','coach','coal','coast','coat','code','coffee','coin','cold','collect','color','comb','come','comfort','comic','common','cook','cool','cope','copy','core','corn','cost','cotton','couch','cough','could','count','county','couple','course','court','cousin','cover','crack','craft','crash','cream','create','credit','creek','crew','crime','crisp','cross','crowd','crown','cruel','crush','cry','cup','cure','curious','curl','current','curtain','curve','cut','cycle',
  // D
  'dad','daily','dairy','dance','danger','dare','dark','data','date','dawn','day','dead','deal','dear','death','debate','debt','decay','decide','deep','deer','defeat','defend','define','degree','delay','delight','deliver','demand','demo','den','dense','deny','depart','depend','depth','deputy','derive','desert','design','desk','despite','detail','detect','develop','device','devil','dew','dial','diamond','diary','dice','die','diet','differ','dig','digital','dim','dine','dinner','direct','dirt','dirty','disc','discover','dish','dismiss','display','distance','distant','dive','divide','do','doctor','dog','doll','domain','donate','door','dose','dot','double','doubt','dough','down','dozen','drag','drain','drama','draw','dream','dress','drift','drill','drink','drive','drop','drum','dry','duck','due','dull','dump','dust','duty',
  // E
  'each','eager','eagle','ear','early','earn','earth','ease','east','easy','eat','echo','edge','edit','effect','effort','egg','either','elbow','elder','elect','element','elephant','elite','else','email','emerge','emotion','employ','empty','end','enemy','energy','engage','engine','enjoy','enough','enter','entire','entry','envelope','equal','equip','era','erase','error','escape','essay','essence','estate','even','event','every','evidence','evil','exact','exam','example','exceed','exchange','excite','excuse','exercise','exist','exit','expand','expect','expert','explain','explore','export','expose','express','extend','extra','eye',
  // F
  'face','fact','factor','fail','fair','faith','fall','false','fame','family','famous','fan','fancy','far','farm','fashion','fast','fat','fate','father','fault','favor','fear','feather','feature','fee','feed','feel','feet','fell','fellow','fence','fever','few','field','fierce','fight','figure','file','fill','film','final','finance','find','fine','finger','finish','fire','firm','first','fish','fit','fix','flag','flame','flash','flat','flavor','flee','fleet','flesh','flex','flight','float','flood','floor','flour','flow','flower','fluent','fluid','fly','focus','fog','fold','folk','follow','fond','food','fool','foot','for','force','forest','forget','fork','form','former','forth','fortune','forward','found','frame','free','freeze','fresh','friend','frog','from','front','frost','fruit','fuel','full','fun','fund','funny','fur','future',
  // G
  'gain','game','gap','garden','gas','gate','gather','gave','gear','gem','gender','gene','general','gentle','get','ghost','giant','gift','girl','give','glad','glass','glide','global','glory','glove','glow','glue','go','goal','goat','god','gold','golf','gone','good','goose','got','govern','grab','grace','grade','grain','grand','grant','grape','graph','grasp','grass','grateful','grave','gray','great','green','greet','grid','grief','grin','grip','grocery','ground','group','grow','growth','guard','guess','guest','guide','guilty','guitar','gun','guy',
  // H
  'habit','hair','half','hall','hand','handle','hang','happen','happy','hard','harm','harvest','hat','hate','have','hawk','hay','hazard','he','head','heal','health','hear','heart','heat','heavy','heel','height','hello','help','hen','her','here','hero','hers','hey','hidden','hide','high','hill','him','hint','hire','his','history','hit','hobby','hold','hole','holiday','hollow','holy','home','honest','honey','honor','hook','hope','horizon','horn','horse','hose','hospital','host','hot','hotel','hour','house','how','however','huge','human','humor','hunt','hurry','hurt','husband','hut',
  // I
  'ice','icon','idea','ideal','idle','if','ignore','ill','image','imagine','impact','imply','import','improve','in','inch','include','income','indeed','index','indoor','infant','info','initial','injury','inner','input','insect','inside','insist','inspire','install','instead','instrument','insult','intact','intake','integer','intend','intense','interest','internal','into','invent','invest','invite','involve','iron','island','issue','it','item','its','itself',
  // J
  'jacket','jam','jar','jazz','jeans','jet','jewel','job','join','joint','joke','joy','judge','juice','jump','june','jungle','junior','just',
  // K
  'keen','keep','key','kick','kid','kill','kind','king','kiss','kit','kitchen','kite','knee','knife','knock','know','known',
  // L
  'lab','label','lack','ladder','lady','lake','lamp','land','lane','language','lap','large','last','late','laugh','launch','law','lawn','lay','layer','lazy','lead','leaf','league','lean','learn','least','leather','leave','lecture','left','leg','legal','lemon','lend','length','lens','less','lesson','let','letter','level','liar','library','lid','lie','life','lift','light','like','likely','limb','limit','line','link','lion','lip','liquid','list','listen','little','live','load','loan','local','lock','log','lone','long','look','loose','lord','lose','loss','lot','loud','love','low','luck','lunch',
  // M
  'machine','mad','made','magic','mail','main','major','make','male','mall','man','manage','manner','many','map','march','mark','market','marriage','marry','mask','mass','master','match','mate','math','matter','may','maybe','mayor','me','meal','mean','measure','meat','media','meet','member','memory','mental','mention','menu','mere','merit','mess','metal','meter','method','middle','might','mild','mile','milk','mill','mind','mine','minor','minus','minute','mirror','miss','mistake','mix','mobile','mode','model','modern','modest','mom','moment','money','monitor','monkey','month','mood','moon','moral','more','morning','most','mother','motion','motor','mount','mouse','mouth','move','movie','much','mud','multiple','music','must','mutual','my','myself','myth',
  // N
  'nail','name','narrow','nation','native','natural','nature','near','neat','necessary','neck','need','needle','negative','neighbor','neither','nerve','nest','net','network','neutral','never','new','news','next','nice','night','nine','no','noble','nod','noise','none','noon','nor','normal','north','nose','note','nothing','notice','notion','novel','now','nuclear','number','nurse','nut',
  // O
  'oak','obey','object','observe','obtain','obvious','occasion','ocean','odd','off','offer','office','officer','often','oil','ok','old','on','once','one','onion','only','onto','open','operate','opinion','oppose','option','or','orange','orbit','order','ordinary','organ','origin','other','our','out','outcome','outer','output','outside','oven','over','owe','own','owner',
  // P
  'pace','pack','page','pain','paint','pair','palace','pale','pan','panel','panic','paper','parade','parent','park','part','party','pass','past','path','patient','pattern','pause','pay','peace','peach','peak','peanut','pear','pen','pencil','people','pepper','per','perfect','perform','perhaps','period','permit','person','pet','phase','phone','photo','phrase','physical','piano','pick','picnic','picture','piece','pig','pile','pilot','pin','pink','pipe','pirate','pitch','pity','place','plain','plan','plane','planet','plant','plastic','plate','play','plaza','please','plenty','plot','plug','plus','pocket','poem','poet','point','pole','police','policy','pond','pool','poor','pop','popular','port','pose','position','possible','post','pot','potato','pound','pour','powder','power','praise','pray','precise','predict','prefer','prepare','present','press','pretty','prevent','price','pride','priest','prime','print','prior','prison','private','prize','probably','problem','process','produce','profile','profit','program','project','promise','prompt','proof','proper','propose','protect','proud','prove','provide','public','pull','pulse','pump','punch','pupil','pure','purple','purpose','push','put','puzzle',
  // Q
  'quality','queen','quick','quiet','quit','quite','quiz',
  // R
  'race','radio','rail','rain','raise','rally','ran','range','rank','rapid','rare','rate','rather','raw','ray','reach','react','read','ready','real','reason','rebel','recall','recent','recipe','record','red','reduce','refer','reflect','reform','refuse','regard','region','regret','regular','reject','relate','relax','release','relief','rely','remain','remark','remedy','remember','remind','remote','remove','rent','repair','repeat','replace','reply','report','represent','request','require','rescue','research','reserve','reset','resist','resort','resource','respect','respond','rest','result','retire','return','reveal','review','reward','rice','rich','ride','right','ring','rise','risk','river','road','roar','roast','rock','rocket','role','roll','roof','room','root','rope','rose','rough','round','route','row','royal','rub','rude','rug','rule','run','rural','rush',
  // S
  'sad','safe','sail','salad','sale','salt','same','sample','sand','sat','save','say','scale','scan','scare','scene','school','science','scope','score','scout','scrap','scream','screen','screw','sea','seal','search','season','seat','second','secret','section','sector','secure','see','seed','seek','seem','seen','segment','select','sell','send','senior','sense','sent','sentence','separate','series','serious','serve','session','set','settle','seven','several','severe','sew','shade','shadow','shake','shall','shame','shape','share','sharp','shave','she','sheep','sheet','shelf','shell','shift','shine','ship','shirt','shock','shoe','shoot','shop','shore','short','shot','should','shout','show','shut','shy','sick','side','sigh','sight','sign','signal','silent','silk','silly','silver','similar','simple','since','sing','single','sink','sir','sister','sit','site','situation','six','size','ski','skill','skin','skirt','sky','sleep','slice','slide','slight','slim','slip','slope','slow','small','smart','smell','smile','smoke','smooth','snake','snap','snow','so','soap','soccer','social','sock','soda','soft','soil','solar','sold','sole','solid','solve','some','son','song','soon','sorry','sort','soul','sound','soup','source','south','space','spare','speak','special','speech','speed','spell','spend','sphere','spill','spin','spirit','spite','split','spoke','sport','spot','spray','spread','spring','square','stable','staff','stage','stain','stair','stake','stand','star','start','state','station','stay','steady','steak','steal','steam','steel','steep','stem','step','stick','still','sting','stir','stock','stomach','stone','stood','stop','store','storm','story','stove','straight','strange','straw','stream','street','stress','stretch','strict','strike','string','strip','stroke','strong','structure','struggle','student','study','stuff','stupid','style','subject','submit','subtle','suburb','such','sudden','suffer','sugar','suit','summer','sun','super','supply','support','sure','surface','surge','surprise','surround','survey','survive','suspect','sustain','swap','swear','sweat','sweep','sweet','swim','swing','switch','symbol','system',
  // T
  'table','tackle','tail','take','tale','talent','talk','tall','tank','tap','tape','target','task','taste','tax','tea','teach','team','tear','tech','tell','temple','ten','tend','tennis','tent','term','test','text','than','thank','that','the','their','them','theme','then','theory','there','these','they','thick','thin','thing','think','third','this','though','thought','thousand','threat','three','throat','through','throw','thumb','thus','ticket','tide','tie','tight','till','time','tin','tiny','tip','tire','title','to','toast','today','toe','together','toilet','token','told','tomato','tomorrow','tone','tongue','tonight','too','tool','tooth','top','topic','total','touch','tough','tour','toward','towel','tower','town','toy','trace','track','trade','trail','train','trait','transfer','trap','travel','tray','tread','treat','tree','trend','trial','tribe','trick','trim','trip','troop','trouble','truck','true','trust','truth','try','tube','tune','turn','twice','twin','type',
  // U
  'ugly','uncle','under','undo','unfair','uniform','union','unit','united','universe','unknown','unless','until','up','upon','upper','upset','urban','urge','us','use','used','useful','user','usual','utility',
  // V
  'valid','valley','value','van','various','vast','vegetable','vehicle','vendor','venture','verb','verify','version','very','vessel','veteran','via','victim','victory','video','view','village','vine','vintage','virtual','virus','visible','vision','visit','visual','vital','vivid','vocal','voice','volume','vote',
  // W
  'wage','wait','wake','walk','wall','want','war','warm','warn','wash','waste','watch','water','wave','way','weak','wealth','weapon','wear','weather','weave','weaver','web','wedding','week','weigh','weight','welcome','well','west','wet','whale','what','wheel','when','where','which','while','whisper','white','who','whole','why','wide','wife','wild','will','win','wind','window','wine','wing','winner','winter','wipe','wire','wise','wish','with','within','without','witness','wolf','woman','wonder','wood','wool','word','work','world','worry','worth','would','wound','wrap','wrist','write','wrong',
  // Y
  'yard','year','yell','yellow','yes','yet','yield','you','young','your','youth',
  // Z
  'zero','zone','zoo',
];

export const WORD_SET = new Set(WORDS);

// Letter values: rare letters pay more, like the tiles say.
export const LETTER_VALUES = {
  a: 1, b: 3, c: 3, d: 2, e: 1, f: 4, g: 2, h: 4, i: 1, j: 8, k: 5, l: 1, m: 3,
  n: 1, o: 1, p: 3, q: 10, r: 1, s: 1, t: 1, u: 1, v: 4, w: 4, x: 8, y: 4, z: 10,
};

export function letterValue(ch) {
  return LETTER_VALUES[ch] ?? 1;
}

export function isWord(word) {
  return word.length >= 3 && WORD_SET.has(word.toLowerCase());
}

// Try to read a word from picked tiles. A wild tile (letter '*') may stand for any
// single letter: try every letter in its place and take the first real word found.
export function resolveWord(letters) {
  const wild = letters.indexOf('*');
  if (wild === -1) {
    const word = letters.join('');
    return isWord(word) ? word : null;
  }
  for (const ch of 'abcdefghijklmnopqrstuvwxyz') {
    const trial = letters.slice();
    trial[wild] = ch;
    const word = trial.join('');
    if (isWord(word)) return word;
  }
  return null;
}
