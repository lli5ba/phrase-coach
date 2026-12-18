// Mandarin deck for Phrase Coach: travel and everyday conversation, beginner to lower intermediate.
// Simplified characters, as zh-CN speech recognition returns them.
// P(english, note, hanzi, pinyin, [other accepted written forms])
// An optional "|" splits off the spoken hint; if used, put one in both hanzi and pinyin.
// Recognition gives characters, so the right words are checked but tones can't be graded.
(function () {
  const phrases = [];
  const ids = new Set();
  let cat = '';
  const C = (c) => { cat = c; };
  const P = (en, note, hz, py, alts = [], ctx = null) => {
    let id = hz.replace(/\|/g, '');
    while (ids.has(id)) id += '+';
    ids.add(id);
    // ja/kana/romaji are the app's generic field names for answer / reading / romanization
    phrases.push({ id, cat, en, note, ja: hz, kana: hz, romaji: py, alts, ctx });
  };
  // Q: someone asks you something in Mandarin first (played aloud), then you answer.
  const Q = (ctxZh, ctxEn, en, note, hz, py, alts = []) => P(en, note, hz, py, alts, { ja: ctxZh, en: ctxEn });

  function normalize(s) {
    return (s || '')
      .normalize('NFKC')
      .toLowerCase()
      .replace(/[\s,.!?;:'"，。！？；：、·…“”‘’（）()\-—~]/g, '');
  }
  // Graded by characters, like Japanese, except that a missing or extra negative
  // (不 / 没 / 别) always fails: 要辣 is not 不要辣.
  function lev(a, b) {
    let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[b.length];
  }
  const negs = (x) => (x.match(/[不没别]/g) || []).length;
  function match(h, t) {
    if (h === t) return 1;
    let s = 1 - lev(h, t) / Math.max(h.length, t.length);
    if (h.length > t.length && h.includes(t)) s = Math.max(s, 0.95); // a bit extra, e.g. 请问…
    if (negs(h) !== negs(t)) s = Math.min(s, 0.4);
    return s;
  }

  C('Basics');
  P('Hello', '', '你好', 'nǐ hǎo');
  P('Hello', 'polite, to older people or staff', '您好', 'nín hǎo');
  P('Good morning', '', '早上好', 'zǎoshang hǎo', ['早', '早安']);
  P('Good evening', '', '晚上好', 'wǎnshang hǎo');
  P('Good night', '', '晚安', 'wǎn ān');
  P('Thank you', '', '谢谢', 'xièxie', ['谢谢你', '谢谢您']);
  P('Thank you so much', '', '太谢谢你了', 'tài xièxie nǐ le', ['非常感谢', '非常感谢你', '太感谢了']);
  P("You're welcome", '', '不客气', 'bú kèqi', ['不用谢']);
  P('Excuse me', 'to get attention, or a light sorry', '不好意思', 'bù hǎo yìsi', ['打扰一下']);
  P("I'm sorry", 'apology', '对不起', 'duìbuqǐ');
  P("Yes, that's right", '', '对', 'duì', ['对的', '是的', '是']);
  P("No, that's not it", '', '不是', 'bú shì', ['不对']);
  P("It's okay / no worries", '', '没关系', 'méi guānxi');
  P("No thanks, I'm okay", 'politely declining', '不用了|谢谢', 'bú yòng le|xièxie', ['不用了', '不用谢谢']);
  P('Nice to meet you', '', '很高兴|认识你', 'hěn gāoxìng|rènshi nǐ', ['认识你很高兴', '很高兴认识您']);
  P('Goodbye', '', '再见', 'zàijiàn', ['拜拜']);
  P('See you later', '', '回头见', 'huítóu jiàn', ['待会儿见', '一会儿见']);
  P("I don't understand", 'what was said', '我听不懂', 'wǒ tīng bu dǒng', ['听不懂']);
  P('I understand', 'or: got it', '我明白了', 'wǒ míngbai le', ['明白了', '懂了', '我懂了']);
  P('Do you speak English?', '', '你会说|英语吗', 'nǐ huì shuō|Yīngyǔ ma', ['你会说英文吗', '您会说英语吗']);
  P('I only speak a little Chinese', '', '我只会说|一点儿中文', 'wǒ zhǐ huì shuō|yìdiǎnr Zhōngwén', ['我只会说一点中文', '我会说一点中文', '我会说一点儿中文']);
  P('Please say it again', '', '请再说|一遍', 'qǐng zài shuō|yí biàn', ['请再说一次']);
  P('Please speak slowly', '', '请说|慢一点', 'qǐng shuō|màn yìdiǎn', ['请说慢一点儿', '慢一点', '请慢点说', '请慢一点说']);
  P('What is this?', '', '这是什么', 'zhè shì shénme', ['这个是什么']);
  P('How do you say this in Chinese?', '', '这个用中文|怎么说', 'zhège yòng Zhōngwén|zěnme shuō', ['这个中文怎么说']);

  C('Getting around');
  P('Where is the train station?', '', '火车站|在哪里', 'huǒchēzhàn|zài nǎlǐ', ['火车站在哪儿', '车站在哪里', '车站在哪儿']);
  P('Where is the subway station?', '', '地铁站|在哪里', 'dìtiězhàn|zài nǎlǐ', ['地铁站在哪儿']);
  P('Where is the bathroom?', '', '洗手间|在哪里', 'xǐshǒujiān|zài nǎlǐ', ['洗手间在哪儿', '厕所在哪里', '厕所在哪儿']);
  P('How do I get there?', '', '去那里|怎么走', 'qù nàlǐ|zěnme zǒu', ['怎么走', '那里怎么走', '去那儿怎么走']);
  P('Is it far?', '', '远吗', 'yuǎn ma', ['远不远']);
  P('Can I walk there?', '', '走路|能到吗', 'zǒulù|néng dào ma', ['可以走路去吗', '能走路去吗', '走路可以到吗']);
  P('Please go here', 'to a taxi driver, showing your phone', '请去|这里', 'qǐng qù|zhèlǐ', ['去这里', '我要去这里', '请带我去这里']);
  P('Please stop here', '', '请在这里停', 'qǐng zài zhèlǐ tíng', ['在这儿停', '就停这儿', '停这里就可以']);
  P('Turn left', '', '左转', 'zuǒ zhuǎn', ['往左拐', '左拐', '往左转']);
  P('Turn right', '', '右转', 'yòu zhuǎn', ['往右拐', '右拐', '往右转']);
  P('Go straight', '', '一直走', 'yìzhí zǒu', ['直走', '往前走']);
  P('One ticket to Shanghai', 'example city', '一张|去上海的票', 'yì zhāng|qù Shànghǎi de piào', ['一张到上海的票', '1张去上海的票']);
  P('Which platform?', '', '几号站台', 'jǐ hào zhàntái', ['在几号站台']);
  P('Does this train go to Beijing?', 'example city', '这趟车|去北京吗', 'zhè tàng chē|qù Běijīng ma', ['这辆车去北京吗', '这个车去北京吗']);
  P('What time does it leave?', '', '几点出发', 'jǐ diǎn chūfā', ['什么时候出发', '几点开']);
  P('How long does it take?', '', '要多长时间', 'yào duō cháng shíjiān', ['需要多长时间', '要多久', '多久']);
  P("I'm lost", '', '我迷路了', 'wǒ mílù le');
  P('Could you help me?', '', '你能|帮我吗', 'nǐ néng|bāng wǒ ma', ['可以帮我一下吗', '你可以帮我吗', '能帮我一下吗']);
  P('How much to the airport?', 'taxi', '去机场|多少钱', 'qù jīchǎng|duōshao qián');
  P('Please use the meter', 'taxi', '请打表', 'qǐng dǎ biǎo', ['打表']);
  Q('去哪儿？', 'Where to?', 'To the airport, please', '', '去机场', 'qù jīchǎng', ['请去机场', '我要去机场', '机场']);

  C('Food & drink');
  Q('几位？', 'How many people?', 'Two people', '', '两位', 'liǎng wèi', ['两个人', '2位', '两个', '2个人']);
  Q('在这儿吃还是带走？', 'For here or to go?', 'To go', '', '带走', 'dài zǒu', ['打包', '外带']);
  Q('在这儿吃还是带走？', 'For here or to go?', 'For here', '', '在这儿吃', 'zài zhèr chī', ['在这里吃', '堂食']);
  Q('要袋子吗？', 'Do you need a bag?', "No bag, thanks", '', '不要袋子|谢谢', 'bú yào dàizi|xièxie', ['不用了谢谢', '不用', '不要']);
  Q('要加冰吗？', 'Do you want ice?', 'No ice', '', '不要冰', 'bú yào bīng', ['去冰', '不加冰']);
  Q('要加冰吗？', 'Do you want ice?', 'Just a little ice', '', '少冰', 'shǎo bīng', ['少放冰', '少放点冰']);
  P('The menu, please', '', '请给我|菜单', 'qǐng gěi wǒ|càidān', ['菜单', '有菜单吗', '可以看一下菜单吗']);
  P('Do you have an English menu?', '', '有英文菜单吗', 'yǒu Yīngwén càidān ma');
  P('What do you recommend?', '', '有什么|推荐的', 'yǒu shénme|tuījiàn de', ['你推荐什么', '有什么推荐']);
  P("I'll have this", '', '我要这个', 'wǒ yào zhège', ['要这个', '这个']);
  P('One more of these', '', '再来一个', 'zài lái yí ge', ['再要一个', '再来一份']);
  P('Not spicy, please', '', '不要辣', 'bú yào là', ['不辣', '不要放辣椒']);
  P('Just a little spicy', '', '微辣', 'wēi là', ['一点点辣', '少辣']);
  P("I'm vegetarian", '', '我吃素', 'wǒ chī sù', ['我是素食者']);
  P('A glass of water, please', '', '请给我|一杯水', 'qǐng gěi wǒ|yì bēi shuǐ', ['一杯水', '给我一杯水', '要一杯水']);
  P('Cheers!', '', '干杯', 'gānbēi');
  P("It's delicious!", '', '很好吃', 'hěn hǎochī', ['好吃', '真好吃', '太好吃了']);
  P("I'm full", '', '我吃饱了', 'wǒ chī bǎo le', ['吃饱了']);
  P('The check, please', '', '买单', 'mǎidān', ['结账', '埋单', '服务员买单']);
  P('Can I pay by card?', '', '可以刷卡吗', 'kěyǐ shuā kǎ ma', ['能刷卡吗']);
  P('Can I pay in cash?', '', '可以付现金吗', 'kěyǐ fù xiànjīn ma', ['能用现金吗', '可以用现金吗']);
  Q('微信还是支付宝？', 'WeChat or Alipay?', 'Alipay', '', '支付宝', 'zhīfùbǎo', ['用支付宝', '支付宝吧']);
  P("I'd like a coffee", '', '我要|一杯咖啡', 'wǒ yào|yì bēi kāfēi', ['一杯咖啡', '要一杯咖啡']);
  P('Iced, please', 'a drink', '要冰的', 'yào bīng de', ['冰的']);
  P('A large one', 'drink size', '大杯', 'dà bēi', ['要大杯']);
  P('Can I take the leftovers?', '', '可以打包吗', 'kěyǐ dǎbāo ma', ['能打包吗', '帮我打包']);
  Q('还要别的吗？', 'Anything else?', "That's all", '', '就这些', 'jiù zhèxiē', ['没有了', '不要了', '就这些了']);

  C('Shopping');
  P('How much is this?', '', '这个|多少钱', 'zhège|duōshao qián', ['多少钱']);
  P("That's too expensive!", '', '太贵了', 'tài guì le');
  P('Can you make it cheaper?', '', '能便宜|一点吗', 'néng piányi|yìdiǎn ma', ['便宜一点吧', '可以便宜点吗', '能便宜点吗']);
  P("I'm just looking", '', '我随便看看', 'wǒ suíbiàn kànkan', ['随便看看', '我只是看看', '我就看看']);
  P('Can I try it on?', '', '可以|试一下吗', 'kěyǐ|shì yíxià ma', ['我可以试试吗', '能试一下吗']);
  P('Do you have a bigger one?', '', '有大一点的吗', 'yǒu dà yìdiǎn de ma', ['有大号的吗']);
  P('Do you have a smaller one?', '', '有小一点的吗', 'yǒu xiǎo yìdiǎn de ma', ['有小号的吗']);
  P('Do you have other colors?', '', '有别的颜色吗', 'yǒu bié de yánsè ma', ['有其他颜色吗']);
  P("I'll take it", '', '我要了', 'wǒ yào le', ['我买了', '就要这个']);
  P('Can I have a receipt?', '', '可以给我|小票吗', 'kěyǐ gěi wǒ|xiǎopiào ma', ['要小票', '可以要发票吗', '能给我发票吗']);
  P("It's a gift", '', '这是礼物', 'zhè shì lǐwù', ['是礼物', '这是送人的']);
  P('Where can I buy a SIM card?', '', '哪里可以买|电话卡', 'nǎlǐ kěyǐ mǎi|diànhuàkǎ', ['在哪里买电话卡', '哪里能买电话卡']);

  C('Hotel');
  P('I have a reservation', '', '我有预订', 'wǒ yǒu yùdìng', ['我预订了房间', '我订了房间']);
  P("I'd like to check in", '', '我要|办入住', 'wǒ yào|bàn rùzhù', ['办理入住', '我要入住']);
  P("I'd like to check out", '', '我要退房', 'wǒ yào tuìfáng', ['退房']);
  P("What's the Wi-Fi password?", '', 'WiFi密码|是多少', 'WiFi mìmǎ|shì duōshao', ['wifi密码是什么', '无线网密码是多少', 'WiFi密码多少']);
  P('What time is breakfast?', '', '早餐几点', 'zǎocān jǐ diǎn', ['早饭几点', '早餐是几点']);
  P('Can I leave my luggage here?', '', '可以寄存|行李吗', 'kěyǐ jìcún|xíngli ma', ['能寄存行李吗', '行李可以放这里吗']);
  P("The air conditioning doesn't work", '', '空调坏了', 'kōngtiáo huài le');
  P("There's no hot water", '', '没有热水', 'méiyǒu rè shuǐ');
  P('Could you call me a taxi?', '', '能帮我叫|一辆出租车吗', 'néng bāng wǒ jiào|yí liàng chūzūchē ma', ['可以帮我叫车吗', '能帮我叫个车吗', '帮我叫一辆出租车']);

  C('Sightseeing');
  P('Can I take photos here?', '', '这里|可以拍照吗', 'zhèlǐ|kěyǐ pāizhào ma', ['可以拍照吗', '这里能拍照吗']);
  P('Could you take a photo of us?', '', '能帮我们|拍张照吗', 'néng bāng wǒmen|pāi zhāng zhào ma', ['可以帮我们拍照吗', '能帮我们拍一张吗']);
  P('One more, please', 'photo', '再拍一张', 'zài pāi yì zhāng', ['再来一张']);
  P('What time does it open?', '', '几点开门', 'jǐ diǎn kāimén');
  P('What time does it close?', '', '几点关门', 'jǐ diǎn guānmén');
  P('How much is a ticket?', '', '门票|多少钱', 'ménpiào|duōshao qián', ['票多少钱']);
  P('Two adult tickets', '', '两张|成人票', 'liǎng zhāng|chéngrén piào', ['两张票', '2张成人票']);
  P("It's so beautiful", '', '太美了', 'tài měi le', ['真漂亮', '好美啊', '真美']);
  P('Is there anything fun to do nearby?', '', '附近有什么|好玩的吗', 'fùjìn yǒu shénme|hǎowán de ma', ['附近有什么好玩的']);
  P('What is this place known for?', '', '这里有什么|有名的', 'zhèlǐ yǒu shénme|yǒumíng de', ['这里有什么特色', '这里什么有名']);

  C('Small talk');
  P("What's your name?", '', '你叫|什么名字', 'nǐ jiào|shénme míngzi', ['您叫什么名字']);
  P('Where are you from?', '', '你是哪里人', 'nǐ shì nǎlǐ rén', ['你从哪里来', '你是哪儿人']);
  P("I'm here on vacation", '', '我是来旅游的', 'wǒ shì lái lǚyóu de', ['我来旅游', '我来旅游的']);
  P('This is my first time in China', '', '这是我第一次|来中国', 'zhè shì wǒ dì yī cì|lái Zhōngguó', ['我第一次来中国']);
  P("I'm here for two weeks", 'example', '我在这里|待两个星期', 'wǒ zài zhèlǐ|dāi liǎng ge xīngqī', ['我待两周', '我在这儿待两个星期', '我在这里待两周']);
  P('How long have you lived here?', '', '你在这里|住了多久', 'nǐ zài zhèlǐ|zhù le duō jiǔ', ['你住这里多久了', '你在这儿住了多久']);
  P('Your English is really good', '', '你的英语|很好', 'nǐ de Yīngyǔ|hěn hǎo', ['你英语说得很好', '你英语很好']);
  P("I'm learning Chinese", '', '我在学中文', 'wǒ zài xué Zhōngwén', ['我正在学中文', '我在学汉语']);
  P('Chinese is so hard!', '', '中文好难', 'Zhōngwén hǎo nán', ['中文很难', '中文太难了']);
  P('What do you do for work?', '', '你是做什么|工作的', 'nǐ shì zuò shénme|gōngzuò de', ['你做什么工作']);
  P('Do you like it here?', '', '你喜欢这里吗', 'nǐ xǐhuan zhèlǐ ma');
  P('I really like it here', '', '我很喜欢这里', 'wǒ hěn xǐhuan zhèlǐ', ['我非常喜欢这里']);
  P("Where's somewhere good to eat?", '', '哪里有|好吃的', 'nǎlǐ yǒu|hǎochī de', ['附近有什么好吃的', '哪儿有好吃的']);
  P("How's the weather today?", '', '今天天气|怎么样', 'jīntiān tiānqì|zěnmeyàng');
  P("It's hot today", '', '今天好热', 'jīntiān hǎo rè', ['今天很热', '今天真热']);
  P("It's so cold", '', '好冷', 'hǎo lěng', ['很冷', '今天好冷', '太冷了']);
  P('Can I add you on WeChat?', '', '可以加你|微信吗', 'kěyǐ jiā nǐ|wēixìn ma', ['加个微信吧', '能加你微信吗']);
  P("Let's keep in touch", '', '保持联系', 'bǎochí liánxì', ['我们保持联系']);
  P('Have a safe trip', '', '一路平安', 'yílù píng ān', ['一路顺风']);
  P('Busy day today?', 'to a taxi driver', '今天忙吗', 'jīntiān máng ma', ['今天忙不忙']);
  P('Is the traffic bad?', '', '堵车吗', 'dǔchē ma', ['堵不堵', '路上堵吗']);
  P('Thanks for your hard work', 'to a driver, staff or host', '辛苦了', 'xīnkǔ le', ['您辛苦了', '辛苦你了']);

  C('Reactions');
  P('Really?', '', '真的吗', 'zhēn de ma', ['真的假的', '是吗']);
  P("That's great!", '', '太好了', 'tài hǎo le', ['太棒了']);
  P('Impressive!', '', '好厉害', 'hǎo lìhai', ['厉害', '真厉害', '太厉害了']);
  P('No problem', '', '没问题', 'méi wèntí');
  P('Okay', '', '好的', 'hǎo de', ['好', '行', '可以']);
  P('Of course', '', '当然', 'dāngrán', ['当然可以']);
  P('Oh, I see', '', '原来如此', 'yuánlái rúcǐ', ['原来是这样', '哦原来是这样']);
  P("That's interesting", '', '很有意思', 'hěn yǒu yìsi', ['有意思', '真有意思']);
  P("That's so funny", '', '太好笑了', 'tài hǎoxiào le', ['好好笑', '真好笑']);
  P('Wait a moment', '', '等一下', 'děng yíxià', ['等一等', '稍等', '稍等一下']);
  P('Let me think', '', '我想一想', 'wǒ xiǎng yi xiǎng', ['让我想想', '我想想']);
  P("Anything's fine", '', '都可以', 'dōu kěyǐ', ['都行', '随便']);
  P('Not bad', '', '还不错', 'hái búcuò', ['不错', '挺好的']);
  P('Me too', '', '我也是', 'wǒ yě shì');
  P('Never mind', '', '算了', 'suàn le');
  P('Oh no!', '', '糟糕', 'zāogāo', ['糟了', '完了']);

  C('Emergencies');
  P('Help!', '', '救命', 'jiùmìng');
  P('Call the police', '', '快报警', 'kuài bàojǐng', ['报警', '叫警察']);
  P('Call an ambulance', '', '叫救护车', 'jiào jiùhùchē', ['快叫救护车']);
  P('I need a doctor', '', '我需要|看医生', 'wǒ xūyào|kàn yīshēng', ['我要看医生']);
  P("I don't feel well", '', '我不舒服', 'wǒ bù shūfu', ['我身体不舒服']);
  P("Where's the hospital?", '', '医院在哪里', 'yīyuàn zài nǎlǐ', ['医院在哪儿']);
  P("Where's a pharmacy?", '', '药店在哪里', 'yàodiàn zài nǎlǐ', ['哪里有药店', '药店在哪儿']);
  P("I'm allergic to peanuts", 'example', '我对|花生过敏', 'wǒ duì|huāshēng guòmǐn');
  P('I lost my passport', '', '我的护照|丢了', 'wǒ de hùzhào|diū le', ['我把护照弄丢了', '护照丢了']);
  P('My phone was stolen', '', '我的手机|被偷了', 'wǒ de shǒujī|bèi tōu le', ['手机被偷了']);

  C('About me');
  P('I make travel videos', '', '我拍|旅行视频', 'wǒ pāi|lǚxíng shìpín', ['我做旅行视频', '我拍旅游视频']);
  P('Can I film here?', '', '这里可以|拍视频吗', 'zhèlǐ kěyǐ|pāi shìpín ma', ['可以拍视频吗', '我可以在这里拍视频吗']);
  P('Can I film you?', '', '可以拍你吗', 'kěyǐ pāi nǐ ma', ['我可以拍你吗', '能拍你吗']);
  P('I love trying new things', '', '我喜欢尝试|新东西', 'wǒ xǐhuan chángshì|xīn dōngxi', ['我喜欢尝试新事物']);
  P("I'm learning to snowboard", '', '我在学|单板滑雪', 'wǒ zài xué|dānbǎn huáxuě', ['我在学滑雪板', '我在学单板']);
  P('I like rock climbing', '', '我喜欢攀岩', 'wǒ xǐhuan pānyán');
  P('I work out every day', '', '我每天|都健身', 'wǒ měitiān|dōu jiànshēn', ['我每天健身', '我每天都锻炼']);
  P('Is there a gym nearby?', '', '附近有|健身房吗', 'fùjìn yǒu|jiànshēnfáng ma');
  P('I have two cats', '', '我有两只猫', 'wǒ yǒu liǎng zhī māo', ['我有2只猫', '我养了两只猫']);
  P('Do you have any pets?', '', '你有宠物吗', 'nǐ yǒu chǒngwù ma', ['你养宠物吗']);
  P("I'm learning Chinese with an app", '', '我用app|学中文', 'wǒ yòng app|xué Zhōngwén', ['我用应用学中文', '我用软件学中文']);

  const DECK_ZH = {
    code: 'zh',
    name: 'Mandarin',
    speechLang: 'zh-CN',
    romanized: true,
    romanLabel: 'pinyin',
    testPhrase: '你好',
    commandHelp: {
      repeat: ['再说一遍', 'zài shuō yí biàn'], giveup: ['不知道', 'bù zhīdào'],
      skip: ['跳过', 'tiàoguò'], stop: ['暂停', 'zàntíng'],
    },
    phrases,
    normalize,
    match,
    // Hands-free commands, matched only when the whole utterance is the command.
    commands: {
      repeat: ['再说一遍', '再说一次', '再来一遍', '重复'],
      giveup: ['不知道', '我不知道', '不会'],
      skip: ['跳过', '下一个'],
      stop: ['暂停', '停'],
    },
  };
  window.DECK_ZH = DECK_ZH;
  (window.PHRASE_DECKS = window.PHRASE_DECKS || []).push(DECK_ZH);
})();
