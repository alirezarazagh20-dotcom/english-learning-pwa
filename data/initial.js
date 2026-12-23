const TENSES=[
['ps','Present Simple','حال ساده','فاعل + شکل ساده فعل (برای he/she/it معمولاً s یا es). منفی: do/does not + فعل ساده. سوال: Do/Does + فاعل + فعل؟','عادت‌ها، برنامه ثابت و واقعیت.','I work every day. / She does not work on Friday. / Does he work here?'],
['pc','Present Continuous','حال استمراری','فاعل + am/is/are + فعل ing. منفی: not بعد از فعل to be. سؤال: am/is/are قبل از فاعل.','کاری که اکنون یا در دوره فعلی در جریان است.','I am working now. / She is not sleeping. / Are they coming?'],
['pp','Present Perfect','حال کامل','فاعل + have/has + قسمت سوم فعل. منفی: have/has not. سؤال: Have/Has + فاعل + قسمت سوم؟','تجربه یا کاری در گذشته که ارتباطش با حال مهم است.','I have finished my work. / She has not arrived. / Have you eaten?'],
['ppc','Present Perfect Continuous','حال کامل استمراری','فاعل + have/has + been + فعل ing. منفی: have/has not been. سؤال: Have/Has + فاعل + been + ing؟','کاری که از گذشته تا حال ادامه داشته یا اثر فعلی دارد.','I have been studying for an hour. / He has not been sleeping well. / Have you been waiting?'],
['past','Past Simple','گذشته ساده','فاعل + قسمت دوم فعل. منفی: did not + فعل ساده. سؤال: Did + فاعل + فعل ساده؟','کار پایان‌یافته در زمان مشخص گذشته.','I worked yesterday. / She did not go. / Did you call?'],
['pastc','Past Continuous','گذشته استمراری','فاعل + was/were + فعل ing. منفی: was/were not. سؤال: Was/Were + فاعل + ing؟','کاری در حال انجام در لحظه‌ای از گذشته.','I was working at eight. / They were not waiting. / Were you sleeping?'],
['pastp','Past Perfect','گذشته کامل','فاعل + had + قسمت سوم فعل. منفی: had not. سؤال: Had + فاعل + قسمت سوم؟','کاری که پیش از کار یا زمان دیگری در گذشته انجام شده بود.','I had eaten before work. / She had not left. / Had you finished?'],
['pastpc','Past Perfect Continuous','گذشته کامل استمراری','فاعل + had + been + فعل ing. منفی: had not been. سؤال: Had + فاعل + been + ing؟','کاری که تا نقطه‌ای در گذشته مدتی ادامه داشته بود.','I had been working for two hours. / They had not been waiting long. / Had you been studying?']
];
const GR_TYPES={positive:'جمله مثبت',negative:'جمله منفی',question:'جمله سؤالی',blank:'جای خالی',order:'مرتب‌سازی',transform:'تبدیل زمان',correct:'اصلاح اشتباه'};
const seedGrammar={
ps:[
['positive','من هر روز تجهیزات را بررسی می‌کنم.','I check the equipment every day.','ems'],
['negative','این جمله را منفی کن: She works at night.','She does not work at night.','routine'],
['question','از این جمله سؤال بله/خیر بساز: You wear a helmet.','Do you wear a helmet?','hse'],
['blank','He ___ (go) to work by bus.','He goes to work by bus.','daily'],
['order','کلمات را مرتب کن.','We practice the emergency plan every month.','crisis'],
['transform','I checked the ambulance yesterday. (every day)','I check the ambulance every day.','ems'],
['correct','She go to the gym every morning.','She goes to the gym every morning.','routine'],
['blank','They ___ (eat) lunch at home.','They eat lunch at home.','daily']],
pc:[
['positive','من اکنون با بیمار صحبت می‌کنم.','I am talking to the patient now.','ems'],
['negative','They are waiting. (منفی)','They are not waiting.','daily'],
['question','He is checking the machine. (سؤالی)','Is he checking the machine?','hse'],
['blank','We ___ (study) English right now.','We are studying English right now.','routine'],
['order','کلمات را مرتب کن.','The team is helping people now.','crisis'],
['transform','She reads a book every day. (now)','She is reading a book now.','daily'],
['correct','I is wearing a helmet.','I am wearing a helmet.','hse'],
['blank','The driver ___ (rest) now.','The driver is resting now.','ems']],
pp:[
['positive','من گزارش را تمام کرده‌ام.','I have finished the report.','hse'],
['negative','He has called the doctor. (منفی)','He has not called the doctor.','ems'],
['question','You have eaten breakfast. (سؤالی)','Have you eaten breakfast?','routine'],
['blank','She ___ (arrive) at the station.','She has arrived at the station.','ems'],
['order','کلمات را مرتب کن.','We have prepared the emergency plan.','crisis'],
['transform','I lost my keys yesterday. (بدون زمان مشخص؛ هنوز کلیدها را ندارم)','I have lost my keys.','daily'],
['correct','They has checked the equipment.','They have checked the equipment.','hse'],
['blank','He ___ (never visit) this city.','He has never visited this city.','daily']],
ppc:[
['positive','من دو ساعت است که انگلیسی می‌خوانم.','I have been studying English for two hours.','routine'],
['negative','She has been sleeping well. (منفی)','She has not been sleeping well.','daily'],
['question','They have been waiting for a bus. (سؤالی)','Have they been waiting for a bus?','daily'],
['blank','He ___ (work) here since Monday.','He has been working here since Monday.','hse'],
['order','کلمات را مرتب کن.','We have been checking the ambulance for an hour.','ems'],
['transform','I am helping families now. (از صبح تاکنون)','I have been helping families since morning.','crisis'],
['correct','She have been reading for an hour.','She has been reading for an hour.','routine'],
['blank','They ___ (practice) all morning.','They have been practicing all morning.','crisis']],
past:[
['positive','من دیروز به باشگاه رفتم.','I went to the gym yesterday.','routine'],
['negative','She checked the equipment. (منفی)','She did not check the equipment.','hse'],
['question','He talked to the patient. (سؤالی)','Did he talk to the patient?','ems'],
['blank','We ___ (buy) milk yesterday.','We bought milk yesterday.','daily'],
['order','کلمات را مرتب کن.','The team visited the town last week.','crisis'],
['transform','I take a taxi to work every day. (yesterday)','I took a taxi to work yesterday.','routine'],
['correct','Did you went home?','Did you go home?','daily'],
['blank','The nurse ___ (write) a note.','The nurse wrote a note.','ems']],
pastc:[
['positive','من ساعت هشت در حال کار بودم.','I was working at eight.','routine'],
['negative','They were checking the room. (منفی)','They were not checking the room.','hse'],
['question','You were helping a patient. (سؤالی)','Were you helping a patient?','ems'],
['blank','He ___ (cook) when I called.','He was cooking when I called.','daily'],
['order','کلمات را مرتب کن.','We were practicing the plan yesterday afternoon.','crisis'],
['transform','She is reading now. (at nine yesterday)','She was reading at nine yesterday.','daily'],
['correct','I were waiting for the bus.','I was waiting for the bus.','routine'],
['blank','The workers ___ (talk) at noon.','The workers were talking at noon.','hse']],
pastp:[
['positive','قبل از شروع شیفت، ناهار خورده بودم.','I had eaten lunch before my shift started.','ems'],
['negative','He had finished the report. (منفی)','He had not finished the report.','hse'],
['question','They had left before noon. (سؤالی)','Had they left before noon?','daily'],
['blank','She ___ (study) before the test began.','She had studied before the test began.','routine'],
['order','کلمات را مرتب کن.','The team had prepared the plan before the drill.','crisis'],
['transform','I have checked the bag. (before the call came)','I had checked the bag before the call came.','ems'],
['correct','She had went home before I arrived.','She had gone home before I arrived.','daily'],
['blank','We ___ (close) the door before the rain started.','We had closed the door before the rain started.','daily']],
pastpc:[
['positive','قبل از شروع جلسه، یک ساعت مشغول مطالعه بودم.','I had been studying for an hour before the meeting started.','routine'],
['negative','He had been sleeping well. (منفی)','He had not been sleeping well.','daily'],
['question','They had been waiting for an hour. (سؤالی)','Had they been waiting for an hour?','daily'],
['blank','She ___ (work) for two hours when the alarm rang.','She had been working for two hours when the alarm rang.','hse'],
['order','کلمات را مرتب کن.','We had been helping people since morning.','crisis'],
['transform','I have been checking the equipment for an hour. (before the alarm rang)','I had been checking the equipment for an hour before the alarm rang.','ems'],
['correct','He had been work for two hours.','He had been working for two hours.','routine'],
['blank','They ___ (practice) for an hour before lunch.','They had been practicing for an hour before lunch.','crisis']]
};
const extraWords={
daily:'apple|سیب|I eat an apple.;milk|شیر|I drink milk.;water|آب|I need water.;bread|نان|This bread is fresh.;cheese|پنیر|I like cheese.;shop|فروشگاه|The shop is open.;money|پول|I have some money.;friend|دوست|She is my friend.;family|خانواده|My family is here.;door|در|Please close the door.;window|پنجره|Open the window.;phone|تلفن|My phone is new.;book|کتاب|I read a book.;chair|صندلی|This chair is blue.;table|میز|The cup is on the table.;cup|فنجان|I have a cup.;tea|چای|I drink tea.;coffee|قهوه|Do you drink coffee?;street|خیابان|The street is quiet.;price|قیمت|What is the price?;ticket|بلیت|I buy a ticket.;train|قطار|The train is late.;walk|پیاده رفتن|I walk home.;happy|خوشحال|I am happy.;hungry|گرسنه|I am hungry.',
routine:'morning|صبح|I work in the morning.;night|شب|I sleep at night.;brush|مسواک زدن|I brush my teeth.;shower|دوش گرفتن|I take a shower.;get dressed|لباس پوشیدن|I get dressed at seven.;commute|رفت‌وآمد کاری|I commute by bus.;work|کار کردن|I work every day.;rest|استراحت|I need a rest.;clean|تمیز کردن|I clean my room.;cook|آشپزی کردن|I cook dinner.;dinner|شام|Dinner is ready.;sleep|خوابیدن|I sleep at night.;read|خواندن|I read a book.;write|نوشتن|I write a note.;listen|گوش دادن|I listen to music.;watch|تماشا کردن|I watch TV.;late|دیر|I am late.;weekend|آخر هفته|I rest on the weekend.;appointment|وقت ملاقات|I have an appointment.;schedule|برنامه زمانی|This is my schedule.;habit|عادت|Reading is a good habit.',
ems:'nurse|پرستار|The nurse is here.;doctor|پزشک|The doctor is at work.;injury|آسیب|He has an injury.;pain|درد|Where is the pain?;fever|تب|She has a fever.;cough|سرفه|He has a cough.;bleeding|خونریزی|There is bleeding.;breathing|تنفس|We check breathing.;pulse|نبض|I check the pulse.;oxygen|اکسیژن|The oxygen cylinder is full.;gloves|دستکش|I wear gloves.;mask|ماسک|The mask is clean.;first aid|کمک‌های اولیه|We learn first aid.;dispatch|مرکز اعزام|I call dispatch.;station|پایگاه|The station is nearby.;referral|ارجاع|This is a referral.;symptom|علامت بیماری|Pain is a symptom.;dizzy|سرگیجه داشتن|I feel dizzy.;conscious|هوشیار|He is conscious.;medical history|سابقه پزشکی|I ask about medical history.;arrival|رسیدن|We report our arrival.;transport|انتقال|We arrange transport.;call|تماس|We received a call.',
hse:'worker|کارگر|The worker wears boots.;factory|کارخانه|I work at a factory.;gloves|دستکش|Wear your gloves.;boots|چکمه|I wear safety boots.;goggles|عینک حفاظتی|These are safety goggles.;permit|مجوز|We need a permit.;training|آموزش|We have training today.;report|گزارش|I write a report.;control|کنترل|We discuss risk control.;exposure|مواجهه|We measure exposure.;chemical|ماده شیمیایی|This chemical has a label.;noise|صدا|Noise is a hazard.;dust|گرد و غبار|There is dust here.;spill|نشت یا ریزش|Report the spill.;fire|آتش|Call the fire team.;ventilation|تهویه|We check ventilation.;ladder|نردبان|The ladder is here.;scaffold|داربست|We inspect the scaffold.;harness|هارنس|I check my harness.;isolation|جداسازی|Isolation is important.;audit|ممیزی|The audit is today.;waste|پسماند|We separate waste.;pollution|آلودگی|We reduce pollution.',
crisis:'preparedness|آمادگی|Preparedness is important.;recovery|بازتوانی|Recovery takes time.;rescue|نجات|The rescue team is ready.;shelter|پناهگاه|Families need shelter.;earthquake|زلزله|There was an earthquake.;storm|طوفان|The storm is over.;warning|هشدار|We received a warning.;evacuation route|مسیر تخلیه|This is the evacuation route.;command|فرماندهی|The team follows command.;communication|ارتباطات|Communication is important.;resources|منابع|We need more resources.;supplies|تدارکات|The supplies are ready.;relief|امدادرسانی|We provide relief.;assessment|ارزیابی|We start an assessment.;coordination|هماهنگی|Coordination helps the team.;community|جامعه محلی|We help the community.;damage|خسارت|We report damage.;need|نیاز|We ask about each need.;plan|برنامه|We review the plan.;alert|اعلان هشدار|I received an alert.;safe area|منطقه امن|Go to the safe area.;simulation|شبیه‌سازی|We have a simulation.'
};
const EXTRA_TOPICS=[{id:'shopping',name:'خرید',icon:'▣'},{id:'travel',name:'سفر',icon:'✈'},{id:'friends',name:'مکالمه دوستانه',icon:'◉'},{id:'work',name:'محیط کار',icon:'▤'},{id:'hospital',name:'بیمارستان',icon:'✚'}];
const dialogues=[
['daily','در کافه','A|Hello! What would you like?|سلام! چه میل دارید؟\nB|I would like a cup of tea, please.|لطفاً یک فنجان چای می‌خواهم.\nA|Would you like some cake?|کیک هم می‌خواهید؟\nB|Yes, please. Thank you.|بله لطفاً. ممنون.'],
['routine','بعد از کار','A|What do you do after work?|بعد از کار چه می‌کنی؟\nB|I go to the gym.|به باشگاه می‌روم.\nA|Do you study English at night?|شب انگلیسی می‌خوانی؟\nB|Yes, I study for twenty minutes.|بله، بیست دقیقه مطالعه می‌کنم.'],
['ems','گفت‌وگو با بیمار','A|Hello. My name is Ali.|سلام، نام من علی است.\nB|Hello. I feel tired.|سلام، احساس خستگی می‌کنم.\nA|What is your name?|نام شما چیست؟\nB|My name is Sam.|نام من سم است.\nA|Where do you have pain?|کجا درد دارید؟\nB|My arm hurts.|بازویم درد می‌کند.'],
['ems','در پایگاه اورژانس','A|Is the ambulance ready?|آمبولانس آماده است؟\nB|Yes, I checked the equipment.|بله تجهیزات را بررسی کردم.\nA|When does your shift start?|شیفتت چه زمانی شروع می‌شود؟\nB|It starts at seven.|ساعت هفت شروع می‌شود.'],
['hse','بازرسی محل کار','A|Is this work area safe?|آیا محل کار ایمن است؟\nB|There is a wet floor.|کف خیس است.\nA|Did you report the hazard?|خطر را گزارش کردی؟\nB|Yes, I wrote a report.|بله گزارش نوشتم.'],
['crisis','پس از مانور','A|How was the drill?|مانور چطور بود؟\nB|It was useful.|مفید بود.\nA|What did you learn?|چه یاد گرفتی؟\nB|I learned how to follow the plan.|یاد گرفتم چگونه برنامه را دنبال کنم.'],
['shopping','خرید پیراهن','A|How much is this shirt?|قیمت این پیراهن چقدر است؟\nB|It is twenty dollars.|بیست دلار است.\nA|Do you have a blue one?|آبی هم دارید؟\nB|Yes, here it is.|بله، بفرمایید.'],
['travel','در ایستگاه قطار','A|Where is the train station?|ایستگاه قطار کجاست؟\nB|It is near the bank.|نزدیک بانک است.\nA|Can I walk there?|می‌توانم پیاده بروم؟\nB|Yes, it is five minutes away.|بله، پنج دقیقه فاصله دارد.'],
['friends','دیدار دوستانه','A|Hi! How are you?|سلام! حالت چطور است؟\nB|I am fine, thank you.|خوبم ممنون.\nA|Are you free tomorrow?|فردا وقت داری؟\nB|Yes, let’s meet in the park.|بله، در پارک همدیگر را ببینیم.'],
['work','در محل کار','A|Good morning. Are you busy?|صبح بخیر، مشغولی؟\nB|I am writing a report.|در حال نوشتن گزارش هستم.\nA|Can we talk after lunch?|می‌توانیم بعد از ناهار صحبت کنیم؟\nB|Of course.|حتماً.'],
['hospital','پذیرش بیمارستان','A|Good morning. How can I help you?|صبح بخیر، چگونه کمک کنم؟\nB|I have an appointment.|وقت ملاقات دارم.\nA|What is your name?|نام شما چیست؟\nB|My name is Sara.|نام من سارا است.']
];
const translations=[
['daily','من هر روز چای می‌نوشم.','I drink tea every day.'],['daily','او الان در آشپزخانه است.','She is in the kitchen now.'],['daily','دیروز شیر خریدم.','I bought milk yesterday.'],['daily','قیمت این چقدر است؟','How much is this?'],['daily','من کلیدهایم را گم کرده‌ام.','I have lost my keys.'],['daily','لطفاً در را ببند.','Please close the door.'],
['routine','من ساعت هفت بیدار می‌شوم.','I wake up at seven.'],['routine','دیشب انگلیسی خواندم.','I studied English last night.'],['routine','بعد از شیفت به باشگاه می‌روم.','I go to the gym after my shift.'],['routine','او اکنون کتاب می‌خواند.','She is reading a book now.'],['routine','آیا هر روز ورزش می‌کنی؟','Do you exercise every day?'],['routine','من یک ساعت است که درس می‌خوانم.','I have been studying for an hour.'],
['ems','من کارشناس فوریت‌های پزشکی هستم.','I am a paramedic.'],['ems','آمبولانس آماده است.','The ambulance is ready.'],['ems','من دیروز تجهیزات را بررسی کردم.','I checked the equipment yesterday.'],['ems','حال شما چطور است؟','How do you feel?'],['ems','بیمار کجا درد دارد؟','Where does the patient have pain?'],['ems','آیا به بیمارستان رفتی؟','Did you go to the hospital?'],['ems','ما اکنون با بیمار صحبت می‌کنیم.','We are talking to the patient now.'],
['hse','او کلاه ایمنی می‌پوشد.','He wears a helmet.'],['hse','من خطر را گزارش کردم.','I reported the hazard.'],['hse','ما امروز بازرسی داریم.','We have an inspection today.'],['hse','تجهیزات حفاظت فردی مهم هستند.','Personal protective equipment is important.'],['hse','آیا گزارش را تمام کرده‌ای؟','Have you finished the report?'],
['crisis','ما امروز مانور داریم.','We have a drill today.'],['crisis','تیم به خانواده‌ها کمک کرد.','The team helped families.'],['crisis','این منطقه امن است.','This is a safe area.'],['crisis','ما برنامه اضطراری را تمرین می‌کنیم.','We practice the emergency plan.'],['crisis','آنان آب و غذا آوردند.','They brought water and food.'],
['shopping','من یک پیراهن آبی می‌خواهم.','I want a blue shirt.'],['travel','ایستگاه قطار کجاست؟','Where is the train station?'],['friends','فردا وقت داری؟','Are you free tomorrow?'],['work','من در حال نوشتن گزارش هستم.','I am writing a report.'],['hospital','من وقت ملاقات دارم.','I have an appointment.']
];
function seedItems(){
 const a=[];
 for(const [topic,rows] of Object.entries(wordsData))for(const [en,fa,example] of rows)a.push({kind:'word',topic,level:'A1',en,fa,example});
 for(const [topic,rows] of Object.entries(extraWords))for(const row of rows.split(';')){const [en,fa,example]=row.split('|');a.push({kind:'word',topic,level:'A2',en,fa,example})}
 for(const [tense,rows] of Object.entries(seedGrammar))for(const [type,prompt,answer,topic] of rows)a.push({kind:'grammar',topic,level:tense==='ps'||tense==='past'?'A1':'A2',tense,type,prompt,answer,alts:[],explain:TENSES.find(t=>t[0]===tense)[3]});
 for(const [topic,rows] of Object.entries(grammarData))for(const [present,past,explain] of rows){a.push({kind:'grammar',topic,level:'A1',tense:'past',type:'transform',prompt:present,answer:past,alts:[],explain});a.push({kind:'grammar',topic,level:'A1',tense:'ps',type:'transform',prompt:past,answer:present,alts:[],explain})}
 for(const [topic,fa,answer] of translations)a.push({kind:'translation',topic,level:'A1',prompt:fa,answer,alts:[],explain:'ترتیب معمول جمله: فاعل + فعل + بقیه جمله. به زمان فعل و واژه‌های کلیدی توجه کن.'});
 for(const [topic,title,body] of dialogues)a.push({kind:'conversation',topic,level:'A1',title,lines:body.split('\n').map(l=>{const [role,en,fa]=l.split('|');return {role,en,fa}})});
 return a;
}
