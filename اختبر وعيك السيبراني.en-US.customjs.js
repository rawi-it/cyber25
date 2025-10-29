/* ==== عدّاد الزوار ==== */
(function(){
  const el=document.querySelector('.counter'),URL='https://sn95-visitor.alharbi-rawiah.workers.dev/';
  const set=v=>el&&(el.textContent='عدد الزوار: '+v);
  fetch(URL,{cache:'no-store',mode:'cors'}).then(r=>r.json()).then(d=>{
    const n=parseInt(d.value,10); set(Number.isFinite(n)&&n>=0?n:'—');
  }).catch(()=>set('—'));
})();

/* === بنك الأسئلة (أضِيفي لاحقًا باقي الأسئلة) === */
/* === بنك الأسئلة (النسخة الجديدة) === */
/*const baseQuestions = [
  {text:'ما الهدف من تحديث نظام التشغيل بانتظام؟',answer:'حماية الجهاز من الثغرات وتحسين الأمان',distractors:['تغيير المظهر فقط','زيادة سرعة الإنترنت','تنزيل تطبيقات جديدة']},
  {text:'(Firewall) ما المقصود بجدار الحماية؟',answer:'أداة تمنع الوصول غير المصرح به وتراقب حركة البيانات',distractors:['برنامج لتسريع التصفح','أداة لتنظيف الجهاز','وسيلة لتخزين الملفات']},
  {text:'ما أهمية النسخ الاحتياطي للبيانات؟',answer:'حفظ البيانات من الفقد أو التلف',distractors:['زيادة مساحة التخزين','تسريع الجهاز','مشاركة الملفات مع الآخرين']},
  {text:'ما العلامة التي تدل على أن حسابك تم اختراقه؟',answer:'ظهور نشاط أو تغييرات لم تقم بها',distractors:['بطء في الجهاز','امتلاء الذاكرة','انقطاع الإنترنت']},
  {text:'(Two-Factor Authentication) ما المقصود بالمصادقة الثنائية؟',answer:'التحقق بخطوتين لتأكيد هوية المستخدم',distractors:['تسجيل الدخول بكلمة مرور فقط','استخدام بصمة الإصبع فقط','حفظ كلمة المرور تلقائيًا']},
  {text:'ما التصرف الخاطئ عند استخدام البريد الإلكتروني؟',answer:'تسجيل البريد في مواقع غير مرتبطة بالعمل',distractors:['إرسال معلومات حساسة بالتشفير','استخدام البريد لأغراض العمل فقط','التواصل مع الزملاء داخليًا']},
  {text:'ما السلوك غير المسموح عند استخدام الأنظمة والبريد الوزاري؟',answer:'استخدامها لمصلحة شخصية',distractors:['استخدامها في العمل','استخدامها ضمن الصلاحيات','استخدامها بعد الإذن']},
  {text:'ما الإجراء الصحيح عند مغادرة المكتب؟',answer:'قفل الشاشة أو تسجيل الخروج',distractors:['ترك الجهاز مفتوحًا','فصل الكهرباء عن الجهاز','إغلاق المتصفح فقط']},
  {text:'ما الإجراء الخاطئ في الاجتماعات المرئية؟',answer:'استخدام برامج أو أدوات غير مصرح بها',distractors:['استخدام أدوات رسمية','عقد اجتماعات عمل','إرسال الدعوات عبر البريد الرسمي']},
  {text:'ما الخطر في مشاركة معلوماتك الشخصية على الإنترنت؟',answer:'سرقة الهوية أو استغلال البيانات',distractors:['تحسين الإعلانات','زيادة عدد المتابعين','تسريع الإنترنت']}
];*/
/*++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++*/

/* === بنك الأسئلة (معدل) === */
const baseQuestions = [
  {
    text: 'وصلتك رسالة مع رابط على الواتساب "تسجيل فوري لوظائف موسم الحج براتب 10,000 ريال!". شكلك متحمس، وش بتسوي',
    answer: 'أتأكد من الرابط وأبحث عن الإعلان في المصادر الرسمية أولاً',
    distractors: ['أسجل فوراً، فرصة ما تتعوض','أحوّل الرسالة للقروبات، خلّ الناس تستفيد','أرسلها لأصحابي وأخليها مقلب لهم']
  },
  {
    text: 'صديقك أرسل لك صورة وهوية شخص على الخاص ويقول "انشرها، هذا الشخص نصّاب". كيف بتتصرف',
    answer: 'أنصح صديقي وأوضح له ان هذا "تشهير" وممكن يعرضنا للمساءلة القانونية',
    distractors: ['أنشرها في كل مكان، لازم أفضح النصاب وأحذّر الناس','أتجاهل الموضوع، مالي دخل','أهدد الشخص برسالة خاصة']
  },
  {
    text: 'استخدمت تطبيق "تعديل صور بالذكاء الاصطناعي" وطلب صلاحية الوصول إلى جهات الاتصال والموقع والمايكروفون. وش الوضع؟',
    answer: 'غريبة! تطبيق صور وش يبي بجهات اتصالي؟ برفض وأحذف التطبيق',
    distractors: ['عادي، كل التطبيقات تطلب كذا. بوافق','أوافق مؤقتاً وأعدّل الصور، وبعدين أحذف الصلاحيات','أعطي كل الصلاحيات لأن المتجر يضمن الأمان']
  },
  {
    text: 'في لعبة أونلاين، جاك عرض "شحن عملات اللعبة بنص السعر" من لاعب ما تعرفه، بس لازم تعطيه بيانات حسابك. تسويها؟',
    answer: 'مستحيل، هذا "تصيد" وسرقة حساب',
    distractors: ['أكيد، فرصة توفير رهيبة','أطلب منه يشحن لي أول بعدين أعطيه البيانات','أعطيه كلمة مرور مؤقتة ثم أغيرها بعد الشحن']
  },
  {
    text: 'وصلك مقطع صوتي على الواتساب بصوت شخص تعرفه بس أول مرة يطلب منك تحويل مبلغ مالي ضروري وحالاً. وش أول شي يخطر في بالك؟',
    answer: 'Deepfake أشك بالموضوع، واتصل عليه فيديو أو أقابله، ممكن يكون الصوت مولّد بالذكاء الاصطناعي',
    distractors: ['أحوّل المبلغ فوراً، الصوت واضح وهذا شخص أعرفه','أرد و أسأله عن التفاصيل، ليش محتاج الفلوس؟','أحول مبلغ صغير جداً كاختبار']
  },
  {
    text: '(Qwerty1234567) هل حسابك في انستجرام آمن اذا كان كلمة هي',
    answer: 'لا، هذه من أشهر كلمات المرور السهلة، وممكن تتخمّن في ثواني',
    distractors: ['نعم، طويلة وفيها حروف وأرقام','نص ونص، بضيف عليها رمز وتصير قوية','استخدمها في كل الحسابات عشان ما أنساها']
  },
  {
    text: 'قررت تبيع جوالك القديم في السوق. وش أهم خطوة تسويها قبل تسلم الجهاز للمشتري؟',
    answer: 'أفرمت الجوال من الإعدادات (إعادة ضبط المصنع)',
    distractors: ['أسجل خروج من حساباتي وأحذف الصور','أسلمه زي ما هو، المشتري بيفرمته بنفسه','أثبت تطبيق تتبّع على الجهاز بدون موافقة المشتري']
  },
  {
    text: 'جاك ايميل من نتفلكس يقول ( اشتراك انتهى، ولك عرض خاص، جدد اشتراكك طول الحياة بقيمة 1 ريال، استخدم الرابط التالي للتسجيل والدفع). إيش بتسوي؟',
    answer: 'أحذف الإيميل، وأفتح تطبيق أو موقع نتفلكس الرسمي وأتأكد من حالة الاشتراك',
    distractors: ['أضغط على الرابط وأدخل بيانات بطاقتي بسرعة قبل يفوتني العرض','أرد على الإيميل وأستفسر منهم إذا الخبر صحيح','أحتفظ بالإيميل يمكن أحتاجه لاحقًا']
  },
  {
    text: 'شخص ينتحل شخصيتك على سناب شات ويطلب فلوس من أصدقائك. أول وأسرع إجراء تسويه هو',
    answer: 'أبلّغ فوراً عن الحساب المنتحل من داخل التطبيق، وأبلغ الجهات المختصة (تطبيق كلنا أمن)',
    distractors: ['أنشر ستوري في حسابي الأصلي أحذّر فيه المتابعين','أرسل رسالة للحساب المنتحل وأهدده','أغيّر اسم المستخدم فقط']
  },
  {
    text: 'Cookies عند تصفح المواقع أول مرة ما الذي يترتب على قبول ملفات تعريف الارتباط',
    answer: 'السماح للموقع بتتبع نشاطك وجمع بيانات عن اهتماماتك عشان يعرض لك إعلانات موجهة',
    distractors: ['مجرد إجراء روتيني عشان تختفي النافذة المزعجة','حماية الموقع لجهازي من الفيروسات','هذي شكلها فايروسات']
  }
];

/*++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++*/

/* === شاشة البدء (اسم + ابدأ) === */
document.addEventListener('DOMContentLoaded',()=>{
  const nameInput=document.getElementById('visitorName');
  const startBtn=document.getElementById('startBtn');
  const form=document.getElementById('startForm');

  const saved=(localStorage.getItem('quiz_name')||'').trim();
  if(saved){nameInput.value=saved; startBtn.disabled=false;}

  nameInput.addEventListener('input',()=>{startBtn.disabled=!(nameInput.value.trim().length>0);});
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const name=nameInput.value.trim(); if(!name) return;
    localStorage.setItem('quiz_name',name);
    startQuiz(); // الانتقال للسؤال الأول
  });

  setTimeout(()=>nameInput.focus({preventScroll:true}),0);
});

/* === حالة الاختبار ودوال مساعدة === */
let questions=[],userAnswers=[],currentIndex=0;
const qbox=()=>document.querySelector('.qbox');
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const getScore=()=>questions.reduce((s,q,i)=>s+(userAnswers[i]===q.answer?1:0),0);

/* بدء الاختبار */
function startQuiz(){
  const shuffledQs = shuffle(baseQuestions.slice()); // خلط ترتيب الأسئلة
  questions = shuffledQs.map(q=>({ 
    text:q.text,
    answer:q.answer,
    options: shuffle([q.answer, ...q.distractors]) // خلط خيارات كل سؤال
  }));
  userAnswers = Array(questions.length).fill(null);
  currentIndex = 0;
  renderQuestion(0);
}


/* عرض سؤال واحد (عام لكل الأسئلة) */
function renderQuestion(i){
  const q=questions[i];
  qbox().innerHTML=
  `<div class="q-wrap">
     <h2 class="q-title">${q.text}</h2>
     <div class="options-grid">
       ${q.options.map(o=>`<button class="opt-btn">${o}</button>`).join('')}
     </div>
     <div class="navbar">
       <button class="nav-btn" id="nextBtn">التالي</button>
       <div class="progress"><span id="pbar"></span></div>
       <button class="nav-btn" id="prevBtn">السابق</button>
     </div>
   </div>`;

  // عناصر التحكم
  const opts=[...qbox().querySelectorAll('.opt-btn')];
  const prevBtn=document.getElementById('prevBtn');
  const nextBtn=document.getElementById('nextBtn');
  const pbar=document.getElementById('pbar');

  // استرجاع اختيار سابق إن وجد
  if(userAnswers[i]!=null){
    const btn=opts.find(b=>b.textContent.trim()===userAnswers[i]);
    btn&&btn.classList.add('is-selected');
  }

  // تحديث حالة الأزرار والشريط
  const updateControls=()=>{
    prevBtn.disabled=(i===0);
    const answered=(userAnswers[i]!=null);
    nextBtn.disabled=!answered;
    nextBtn.textContent=(i===questions.length-1)?'إنهاء':'التالي';
    const pct=(questions.length>1)? Math.round((i/(questions.length-1))*100) : (answered?100:0);
    pbar.style.width=pct+'%';
  };

  // اختيار إجابة
  opts.forEach(b=>b.onclick=()=>{
    userAnswers[i]=b.textContent.trim();
    opts.forEach(x=>x.classList.remove('is-selected'));
    b.classList.add('is-selected');
    updateControls();
  });

  // تنقّل
  prevBtn.onclick=()=>{ if(i>0){ currentIndex=i-1; renderQuestion(currentIndex);} };
  nextBtn.onclick=()=>{
    if(nextBtn.disabled) return;
    if(i===questions.length-1){ finishQuiz(); }
    else { currentIndex=i+1; renderQuestion(currentIndex); }
  };

  updateControls();
}

function finishQuiz(){
  const name=(localStorage.getItem('quiz_name')||'').trim()||'ضيف';
  const score=questions.reduce((s,q,i)=>s+(userAnswers[i]===q.answer?1:0),0);
  const percent=Math.round((score/questions.length)*100);

  let desc='';
  if(percent>=90) desc='🛡️ ممتاز! وعيك السيبراني مرتفع جدًا، أنت قدوة في الحماية الرقمية 👏';
  else if(percent>=60) desc='💻 جيد جدًا! معرفتك بالأمن السيبراني قوية، وأنت قادر على حماية نفسك من أغلب التهديدات 👍';
  else if(percent>=30) desc='⚙️ مستوى متوسط… تحتاج تعزيز وعيك أكثر، فإهمالك قد يعرضك للخطر 🔐';
  else desc='🚨 ضعيف جدًا! أنت في خطر حقيقي على نفسك ومن حولك، سارع لتعلّم أساسيات الأمن السيبراني 🔒';

qbox().innerHTML=
  `<div class="q-wrap" style="text-align:center;line-height:1.0;">
     <h2 class="q-title" style="margin-bottom:.3rem;">النتيجة</h2>
     <p style="color:#fff;font-size:1.3rem;margin:.3rem 0 0;">
       <strong>${name}</strong> حققت: <strong>%${percent}</strong>
     </p>

     <p style="color:#fff;margin:.3rem 0;">${desc}</p>

     <div style="margin-top:.8rem;">
       <button class="nav-btn" id="retryBtn" style="width:50%;">إعادة الاختبار</button>
     </div>

     <hr style="margin:.3rem auto;width:80%;border:0;height:3px;background-color:rgba(255,255,255,0.3);border-radius:4px;">

<div style="text-align:center;margin-top:.6rem;">
  <span style="color:#fff;font-size:1.1rem;display:block;margin-bottom:.4rem;">
    شارك نتيجتك وتحدَّ أصدقاءك.. من الأكثر وعي سيبراني؟
  </span>
<div style="display:flex;justify-content:center;gap:.8rem;flex-wrap:wrap;">
  <a class="nav-btn" id="shareWA" style="padding:.7em 1em;font-size:1.3rem;width:auto;background:#24A595;border:2px solid #fff;color:#fff;font-weight:700;">واتساب</a>
  <a class="nav-btn" id="shareTG" style="padding:.7em 1em;font-size:1.3rem;width:auto;background:#24A595;border:2px solid #fff;color:#fff;font-weight:700;">تليجرام</a>
</div>
</div>
   </div>`;

document.getElementById('retryBtn').onclick=()=>{
  localStorage.removeItem('quiz_name'); // حذف الاسم
  location.reload(); // يعيد من أول صفحة الاسم
};

const shareMsg=`أنا ${name} حققت ${percent}% في اختبار الوعي السيبراني ⚡️
جرّب بنفسك وشارك نتيجتك:`;
const pageURL=location.href;

const waLink=`https://wa.me/?text=${encodeURIComponent(shareMsg+'\n'+pageURL)}`;
const tgLink=`https://t.me/share/url?url=${encodeURIComponent(pageURL)}&text=${encodeURIComponent(shareMsg)}`;

const wa=document.getElementById('shareWA');
const tg=document.getElementById('shareTG');
wa.setAttribute('href',waLink);
wa.setAttribute('target','_blank');
tg.setAttribute('href',tgLink);
tg.setAttribute('target','_blank');

document.getElementById('retryBtn').onclick=()=>{
  localStorage.removeItem('quiz_name');
  location.reload();
};

document.getElementById('retryBtn').onclick=()=>{
  localStorage.removeItem('quiz_name');
  location.reload(); // يرجع لشاشة الاسم
};

}
