// Japanese deck for Phrase Coach.
// P(english, note, japanese, kana, romaji, [other accepted written forms])
// "|" splits a phrase into chunks: the first chunk is the spoken hint.
// Keep the same number of "|" in japanese, kana and romaji.
(function () {
  const phrases = [];
  const ids = new Set();
  let cat = '';
  const C = (c) => { cat = c; };
  const P = (en, note, ja, kana, romaji, alts = [], ctx = null) => {
    let id = kana.replace(/\|/g, '');
    while (ids.has(id)) id += '+';
    ids.add(id);
    phrases.push({ id, cat, en, note, ja, kana, romaji, alts, ctx });
  };
  // Q: someone asks you something in Japanese (ctxJa, played aloud first), you answer.
  const Q = (ctxJa, ctxEn, en, note, ja, kana, romaji, alts = []) =>
    P(en, note, ja, kana, romaji, alts, { ja: ctxJa, en: ctxEn });

  C('Basics');
  P('Hello', '', 'こんにちは', 'こんにちは', 'konnichiwa');
  P('Good morning', '', 'おはよう|ございます', 'おはよう|ございます', 'ohayō|gozaimasu');
  P('Good evening', '', 'こんばんは', 'こんばんは', 'konbanwa');
  P('Good night', '', 'おやすみ|なさい', 'おやすみ|なさい', 'oyasumi|nasai');
  P('Thank you', 'polite', 'ありがとう|ございます', 'ありがとう|ございます', 'arigatō|gozaimasu', ['有難うございます']);
  P('Thanks', 'casual', 'ありがとう', 'ありがとう', 'arigatō', ['有難う']);
  P('Thank you very much', 'extra polite', 'どうも|ありがとう|ございます', 'どうも|ありがとう|ございます', 'dōmo|arigatō|gozaimasu');
  P("You're welcome", '', 'どう|いたしまして', 'どう|いたしまして', 'dō|itashimashite');
  P('Excuse me', 'to get attention, or a light sorry', 'すみません', 'すみません', 'sumimasen', ['すいません']);
  P("I'm sorry", 'apology', 'ごめん|なさい', 'ごめん|なさい', 'gomen|nasai');
  P('Yes', '', 'はい', 'はい', 'hai');
  P('No', '', 'いいえ', 'いいえ', 'iie', ['いえ']);
  P("No thanks, I'm okay", 'politely declining', '大丈夫|です', 'だいじょうぶ|です', 'daijōbu|desu');
  P('Please', 'when asking for something', 'お願い|します', 'おねがい|します', 'onegai|shimasu');
  P('Nice to meet you', '', 'はじめまして', 'はじめまして', 'hajimemashite', ['初めまして']);
  P('Pleased to meet you', 'said after introducing yourself', 'よろしく|お願いします', 'よろしく|おねがいします', 'yoroshiku|onegai shimasu', ['宜しくお願いします']);
  P('Goodbye', 'formal, or for a long time', 'さようなら', 'さようなら', 'sayōnara', ['さよなら']);
  P('See you!', 'casual', 'じゃあ|またね', 'じゃあ|またね', 'jā|mata ne', ['じゃあね', 'またね', 'じゃまたね']);
  P("I don't understand", '', 'わかりません', 'わかりません', 'wakarimasen', ['分かりません']);
  P('I understand', 'or: got it', 'わかりました', 'わかりました', 'wakarimashita', ['分かりました']);
  P('Do you speak English?', '', '英語を|話せますか', 'えいごを|はなせますか', 'eigo o|hanasemasu ka', ['英語話せますか', '英語は話せますか']);
  P('I speak only a little Japanese', '', '日本語は|少しだけ|話せます', 'にほんごは|すこしだけ|はなせます', 'nihongo wa|sukoshi dake|hanasemasu');
  P('One more time, please', '', 'もう一度|お願いします', 'もういちど|おねがいします', 'mō ichido|onegai shimasu', ['もう1度お願いします', 'もう一回お願いします', 'もう1回お願いします']);
  P('Please speak slowly', '', 'ゆっくり|話して|ください', 'ゆっくり|はなして|ください', 'yukkuri|hanashite|kudasai');
  P('What is this?', '', 'これは|何ですか', 'これは|なんですか', 'kore wa|nan desu ka');
  P('Just a moment, please', '', 'ちょっと|待って|ください', 'ちょっと|まって|ください', 'chotto|matte|kudasai');
  P('How do you say this in Japanese?', '', '日本語で|何と|言いますか', 'にほんごで|なんと|いいますか', 'nihongo de|nan to|iimasu ka', ['日本語でなんて言いますか', '日本語で何て言いますか']);
  P('What does that mean?', '', 'どういう|意味ですか', 'どういう|いみですか', 'dō iu|imi desu ka');

  C('Getting around');
  P('Where is the station?', '', '駅は|どこですか', 'えきは|どこですか', 'eki wa|doko desu ka');
  P('Where is the toilet?', '', 'トイレは|どこですか', 'トイレは|どこですか', 'toire wa|doko desu ka', ['お手洗いはどこですか']);
  P('Where is the exit?', '', '出口は|どこですか', 'でぐちは|どこですか', 'deguchi wa|doko desu ka');
  P('How do I get to Tokyo Station?', '', '東京駅には|どうやって|行きますか', 'とうきょうえきには|どうやって|いきますか', 'Tōkyō-eki ni wa|dō yatte|ikimasu ka', ['東京駅にはどうやって行けばいいですか', '東京駅までどうやって行きますか']);
  P('Is it far from here?', '', 'ここから|遠いですか', 'ここから|とおいですか', 'koko kara|tōi desu ka');
  P('Can I walk there?', '', '歩いて|行けますか', 'あるいて|いけますか', 'aruite|ikemasu ka');
  P('Which train goes to Kyoto?', '', '京都行きの|電車は|どれですか', 'きょうといきの|でんしゃは|どれですか', 'Kyōto-iki no|densha wa|dore desu ka');
  P('Does this train stop at Shinjuku?', '', 'この電車は|新宿に|止まりますか', 'このでんしゃは|しんじゅくに|とまりますか', 'kono densha wa|Shinjuku ni|tomarimasu ka');
  P('Which platform is it?', '', '何番線|ですか', 'なんばんせん|ですか', 'nanbansen|desu ka');
  P('Where can I buy a ticket?', '', '切符は|どこで|買えますか', 'きっぷは|どこで|かえますか', 'kippu wa|doko de|kaemasu ka');
  P('One ticket to Osaka, please', '', '大阪まで|一枚|お願いします', 'おおさかまで|いちまい|おねがいします', 'Ōsaka made|ichimai|onegai shimasu', ['大阪まで1枚お願いします']);
  P('What time is the last train?', '', '終電は|何時ですか', 'しゅうでんは|なんじですか', 'shūden wa|nanji desu ka');
  P('To this place, please', 'to a taxi driver, showing a map', 'ここまで|お願いします', 'ここまで|おねがいします', 'koko made|onegai shimasu');
  P('Please stop here', '', 'ここで|止めて|ください', 'ここで|とめて|ください', 'koko de|tomete|kudasai', ['ここで停めてください']);
  P("I'm lost", '', '道に|迷いました', 'みちに|まよいました', 'michi ni|mayoimashita');
  P('Is there a convenience store nearby?', '', '近くに|コンビニは|ありますか', 'ちかくに|コンビニは|ありますか', 'chikaku ni|konbini wa|arimasu ka');
  P('Could you call a taxi for me?', '', 'タクシーを|呼んで|もらえますか', 'タクシーを|よんで|もらえますか', 'takushī o|yonde|moraemasu ka');

    // --- getting around: taxis, buses, trains
  Q('どちらまでですか？', 'Where to?', 'To Shinjuku Station, please', 'to a taxi driver', '新宿駅まで|お願いします', 'しんじゅくえきまで|おねがいします', 'Shinjuku-eki made|onegai shimasu');
  P('To this address, please', 'showing your phone to a driver', 'この住所まで|お願いします', 'このじゅうしょまで|おねがいします', 'kono jūsho made|onegai shimasu');
  P('How long will it take?', '', 'どのくらい|かかりますか', 'どのくらい|かかりますか', 'dono kurai|kakarimasu ka', ['どれくらいかかりますか']);
  P('About how much will it cost?', '', 'いくらぐらい|かかりますか', 'いくらぐらい|かかりますか', 'ikura gurai|kakarimasu ka', ['いくらくらいかかりますか']);
  P('Please go straight', 'to a driver', 'まっすぐ|お願いします', 'まっすぐ|おねがいします', 'massugu|onegai shimasu', ['真っ直ぐお願いします']);
  P('Turn right here, please', '', 'ここを|右に|お願いします', 'ここを|みぎに|おねがいします', 'koko o|migi ni|onegai shimasu', ['ここで右にお願いします']);
  P('Turn left here, please', '', 'ここを|左に|お願いします', 'ここを|ひだりに|おねがいします', 'koko o|hidari ni|onegai shimasu', ['ここで左にお願いします']);
  P('Could you open the trunk?', '', 'トランクを|開けて|もらえますか', 'トランクを|あけて|もらえますか', 'toranku o|akete|moraemasu ka');
  Q('領収書はいりますか？', 'Do you need a receipt?', "No, I'm fine", '', 'いえ|大丈夫です', 'いえ|だいじょうぶです', 'ie|daijōbu desu', ['大丈夫です', 'いらないです']);
  P('Thank you for the ride', 'getting out of a taxi', 'ありがとう|ございました', 'ありがとう|ございました', 'arigatō|gozaimashita');
  P('Where is the bus stop?', '', 'バス停は|どこですか', 'バスていは|どこですか', 'basutei wa|doko desu ka');
  P('Does this bus go to Kyoto Station?', '', 'このバスは|京都駅に|行きますか', 'このバスは|きょうとえきに|いきますか', 'kono basu wa|Kyōto-eki ni|ikimasu ka');
  P('Can I use an IC card?', 'Suica, Pasmo, etc.', 'ICカードは|使えますか', 'アイシーカードは|つかえますか', 'aishī kādo wa|tsukaemasu ka', ['icカード使えますか', 'suicaは使えますか', 'suica使えますか']);
  P('Which exit number is it?', '', '何番出口|ですか', 'なんばんでぐち|ですか', 'nanban deguchi|desu ka');
  P('Is this seat free?', '', 'この席|空いていますか', 'このせき|あいていますか', 'kono seki|aite imasu ka', ['この席空いてますか']);
  P('Can I rent a bike here?', '', 'ここで|自転車を|借りられますか', 'ここで|じてんしゃを|かりられますか', 'koko de|jitensha o|kariraremasu ka', ['自転車を借りられますか']);

  C('Food & drink');
  Q('何名様ですか？', 'How many people?', 'Two people', '', '二人|です', 'ふたり|です', 'futari|desu', ['2人です']);
  P('Is there an English menu?', '', '英語の|メニューは|ありますか', 'えいごの|メニューは|ありますか', 'eigo no|menyū wa|arimasu ka', ['英語のメニューありますか']);
  P('What do you recommend?', '', 'おすすめは|何ですか', 'おすすめは|なんですか', 'osusume wa|nan desu ka', ['お勧めは何ですか', 'お薦めは何ですか']);
  P("I'll have this, please", 'pointing at the menu', 'これを|お願いします', 'これを|おねがいします', 'kore o|onegai shimasu', ['これお願いします', 'これください', 'これをください']);
  P('Water, please', '', 'お水を|お願いします', 'おみずを|おねがいします', 'o-mizu o|onegai shimasu', ['お水ください', 'お水をください', 'お水お願いします']);
  P('One beer, please', '', 'ビールを|一つ|お願いします', 'ビールを|ひとつ|おねがいします', 'bīru o|hitotsu|onegai shimasu', ['ビール1つお願いします', 'ビールを1つお願いします', 'ビール一つお願いします']);
  P('One more, please', '', 'もう一つ|お願いします', 'もうひとつ|おねがいします', 'mō hitotsu|onegai shimasu', ['もう1つお願いします']);
  P('Cheers!', '', '乾杯', 'かんぱい', 'kanpai');
  P("Let's eat!", 'said before a meal', 'いただきます', 'いただきます', 'itadakimasu', ['頂きます']);
  P('Thank you for the meal', 'said after eating', 'ごちそうさま|でした', 'ごちそうさま|でした', 'gochisōsama|deshita', ['ご馳走様でした', 'ごちそうさまです']);
  P('Delicious!', '', 'おいしい', 'おいしい', 'oishii', ['美味しい']);
  P('It was delicious', '', 'おいしかった|です', 'おいしかった|です', 'oishikatta|desu', ['美味しかったです']);
  P('Is this spicy?', '', 'これは|辛いですか', 'これは|からいですか', 'kore wa|karai desu ka', ['これ辛いですか']);
  P("I can't eat meat", '', '肉は|食べられません', 'にくは|たべられません', 'niku wa|taberaremasen');
  P("I'm vegetarian", '', 'ベジタリアン|です', 'ベジタリアン|です', 'bejitarian|desu');
  P('What kind of dish is this?', '', 'これは|何の|料理ですか', 'これは|なんの|りょうりですか', 'kore wa|nan no|ryōri desu ka');
  Q('氷は入れますか？', 'Would you like ice?', 'No ice, please', '', '氷なしで|お願いします', 'こおりなしで|おねがいします', 'kōri nashi de|onegai shimasu');
  P('How long is the wait?', '', 'どのくらい|待ちますか', 'どのくらい|まちますか', 'dono kurai|machimasu ka', ['どれくらい待ちますか']);
  Q('店内でお召し上がりですか？', 'Eating here?', 'To go, please', 'takeout', '持ち帰りで', 'もちかえりで', 'mochikaeri de', ['テイクアウトで', '持ち帰りでお願いします']);
  Q('お持ち帰りですか？', 'To go?', 'For here', 'eating in', '店内で', 'てんないで', 'tennai de', ['店内でお願いします']);
  P('The check, please', '', 'お会計を|お願いします', 'おかいけいを|おねがいします', 'o-kaikei o|onegai shimasu', ['お会計お願いします']);

    // --- ordering, cafés, convenience stores
  Q('何名様ですか？', 'How many people?', 'Just one', '', '一人|です', 'ひとり|です', 'hitori|desu', ['1人です']);
  Q('ご注文はお決まりですか？', 'Ready to order?', 'Not yet, sorry', '', 'まだです|すみません', 'まだです|すみません', 'mada desu|sumimasen', ['まだです', 'すみませんまだです']);
  Q('ご注文はお決まりですか？', 'Ready to order?', "Yes, I'll have this", 'pointing at the menu', 'はい|これを|お願いします', 'はい|これを|おねがいします', 'hai|kore o|onegai shimasu', ['これをお願いします', 'これお願いします', 'はいこれお願いします']);
  P('Excuse me, can I order?', 'calling staff over', 'すみません|注文|お願いします', 'すみません|ちゅうもん|おねがいします', 'sumimasen|chūmon|onegai shimasu', ['注文お願いします', '注文いいですか']);
  Q('お飲み物はいかがですか？', 'Anything to drink?', 'Green tea, please', '', 'お茶を|お願いします', 'おちゃを|おねがいします', 'o-cha o|onegai shimasu', ['お茶お願いします', 'お茶ください']);
  Q('サイズはどうしますか？', 'What size?', 'Medium, please', '', 'Mサイズで|お願いします', 'エムサイズで|おねがいします', 'emu saizu de|onegai shimasu', ['mサイズで', 'mでお願いします']);
  Q('氷は入れますか？', 'Would you like ice?', 'Less ice, please', '', '氷少なめで|お願いします', 'こおりすくなめで|おねがいします', 'kōri sukuname de|onegai shimasu', ['氷少なめで']);
  P('Not too spicy, please', '', '辛さ控えめで|お願いします', 'からさひかえめで|おねがいします', 'karasa hikaeme de|onegai shimasu');
  P("I'll have the same", "pointing at someone else's dish", '同じものを|お願いします', 'おなじものを|おねがいします', 'onaji mono o|onegai shimasu', ['同じのお願いします', '同じものをください']);
  P('Is there a set menu?', '', 'セットは|ありますか', 'セットは|ありますか', 'setto wa|arimasu ka');
  P('Could I have a fork?', '', 'フォークを|もらえますか', 'フォークを|もらえますか', 'fōku o|moraemasu ka', ['フォークありますか']);
  P('Separate checks, please', '', '別々で|お願いします', 'べつべつで|おねがいします', 'betsubetsu de|onegai shimasu', ['別々でお願いします']);
  P("I'm full", '', 'お腹いっぱい|です', 'おなかいっぱい|です', 'onaka ippai|desu', ['お腹いっぱい']);
  Q('袋はご利用ですか？', 'Do you need a bag?', 'Yes, please', '', 'はい|お願いします', 'はい|おねがいします', 'hai|onegai shimasu', ['お願いします', '袋お願いします']);
  Q('温めますか？', 'Shall I heat it up?', 'Yes, please heat it', 'convenience store', '温めて|ください', 'あたためて|ください', 'atatamete|kudasai', ['はい温めてください', 'お願いします', 'はいお願いします']);
  Q('温めますか？', 'Shall I heat it up?', "No, it's fine as is", '', 'そのままで|大丈夫です', 'そのままで|だいじょうぶです', 'sono mama de|daijōbu desu', ['そのままでいいです', '大丈夫です']);
  Q('お箸はお付けしますか？', 'Do you need chopsticks?', 'Yes, chopsticks please', '', 'お箸を|お願いします', 'おはしを|おねがいします', 'o-hashi o|onegai shimasu', ['お箸お願いします', 'はいお願いします']);
  Q('ポイントカードはお持ちですか？', 'Do you have a point card?', "No, I don't", '', '持って|いません', 'もって|いません', 'motte|imasen', ['持ってないです', 'ないです', 'いいえ']);
  Q('お支払いはどうされますか？', 'How will you pay?', 'By card, please', '', 'カードで|お願いします', 'カードで|おねがいします', 'kādo de|onegai shimasu', ['カードで']);
  Q('お支払いはどうされますか？', 'How will you pay?', 'Cash, please', '', '現金で|お願いします', 'げんきんで|おねがいします', 'genkin de|onegai shimasu', ['現金で']);

  C('Shopping');
  P('How much is this?', '', 'これは|いくらですか', 'これは|いくらですか', 'kore wa|ikura desu ka', ['これいくらですか']);
  P("I'm just looking", '', '見ているだけ|です', 'みているだけ|です', 'mite iru dake|desu', ['見てるだけです']);
  P("I'll take this one", '', 'これに|します', 'これに|します', 'kore ni|shimasu');
  P('Can I try this on?', '', '試着しても|いいですか', 'しちゃくしても|いいですか', 'shichaku shitemo|ii desu ka');
  P('Do you have a bigger size?', '', 'もっと|大きいサイズは|ありますか', 'もっと|おおきいサイズは|ありますか', 'motto|ōkii saizu wa|arimasu ka');
  P('Do you have other colors?', '', '他の色は|ありますか', 'ほかのいろは|ありますか', 'hoka no iro wa|arimasu ka', ['ほかの色はありますか']);
  P('Can I pay by card?', '', 'カードで|払えますか', 'カードで|はらえますか', 'kādo de|haraemasu ka', ['カード使えますか', 'カードは使えますか']);
  P('Is it cash only?', '', '現金だけ|ですか', 'げんきんだけ|ですか', 'genkin dake|desu ka', ['現金のみですか']);
  Q('袋はご利用ですか？', 'Do you need a bag?', "I don't need a bag", '', '袋は|いりません', 'ふくろは|いりません', 'fukuro wa|irimasen', ['袋はいらないです', '袋は大丈夫です']);
  P('Can I buy this tax-free?', '', '免税|できますか', 'めんぜい|できますか', 'menzei|dekimasu ka');
  P('A receipt, please', '', 'レシートを|お願いします', 'レシートを|おねがいします', 'reshīto o|onegai shimasu', ['レシートお願いします', 'レシートください']);
  P('Could you gift-wrap it?', '', 'プレゼント用に|包んで|もらえますか', 'プレゼントように|つつんで|もらえますか', 'purezento-yō ni|tsutsunde|moraemasu ka');

    Q('ほかに何かお探しですか？', 'Looking for anything else?', "No, that's all", '', 'これで|大丈夫です', 'これで|だいじょうぶです', 'kore de|daijōbu desu', ['以上です', 'これだけです']);
  Q('プレゼント用ですか？', 'Is it a gift?', "No, it's for me", '', 'いえ|自分用です', 'いえ|じぶんようです', 'ie|jibun-yō desu', ['自分用です']);

  C('Hotel');
  P('I have a reservation', '', '予約して|います', 'よやくして|います', 'yoyaku shite|imasu', ['予約してます']);
  P('Check-in, please', '', 'チェックインを|お願いします', 'チェックインを|おねがいします', 'chekkuin o|onegai shimasu', ['チェックインお願いします']);
  P('Check-out, please', '', 'チェックアウトを|お願いします', 'チェックアウトを|おねがいします', 'chekkuauto o|onegai shimasu', ['チェックアウトお願いします']);
  P('Can you keep my luggage?', '', '荷物を|預かって|もらえますか', 'にもつを|あずかって|もらえますか', 'nimotsu o|azukatte|moraemasu ka', ['荷物を預かってもらえませんか']);
  P("What's the Wi-Fi password?", '', 'Wi-Fiの|パスワードは|何ですか', 'ワイファイの|パスワードは|なんですか', 'waifai no|pasuwādo wa|nan desu ka');
  P('What time is breakfast?', '', '朝ごはんは|何時ですか', 'あさごはんは|なんじですか', 'asagohan wa|nanji desu ka', ['朝食は何時ですか']);
  P("The air conditioner isn't working", '', 'エアコンが|動きません', 'エアコンが|うごきません', 'eakon ga|ugokimasen', ['エアコンがつきません']);

    P('Can I check in early?', '', '早めに|チェックイン|できますか', 'はやめに|チェックイン|できますか', 'hayame ni|chekkuin|dekimasu ka');
  P('Could I have another towel?', '', 'タオルを|もう一枚|もらえますか', 'タオルを|もういちまい|もらえますか', 'taoru o|mō ichimai|moraemasu ka', ['タオルをもう1枚もらえますか']);

  C('Sightseeing');
  P('What time does it open?', '', '何時に|開きますか', 'なんじに|あきますか', 'nanji ni|akimasu ka');
  P('What time does it close?', '', '何時に|閉まりますか', 'なんじに|しまりますか', 'nanji ni|shimarimasu ka');
  P('How much is admission?', '', '入場料は|いくらですか', 'にゅうじょうりょうは|いくらですか', 'nyūjōryō wa|ikura desu ka');
  P('Two adults, please', 'buying tickets', '大人|二枚|お願いします', 'おとな|にまい|おねがいします', 'otona|nimai|onegai shimasu', ['大人2枚お願いします', '大人2人お願いします']);
  P('Can I take photos here?', '', 'ここで|写真を|撮っても|いいですか', 'ここで|しゃしんを|とっても|いいですか', 'koko de|shashin o|tottemo|ii desu ka', ['ここで写真撮ってもいいですか']);
  P('Could you take our photo?', '', '写真を|撮って|もらえますか', 'しゃしんを|とって|もらえますか', 'shashin o|totte|moraemasu ka', ['写真撮ってもらえますか', '写真を撮ってもらえませんか']);
  P('Should I take off my shoes?', '', '靴を|脱ぎますか', 'くつを|ぬぎますか', 'kutsu o|nugimasu ka', ['靴は脱ぎますか']);
  P('Any popular restaurants around here?', '', 'この辺で|人気の|お店は|ありますか', 'このへんで|にんきの|おみせは|ありますか', 'kono hen de|ninki no|o-mise wa|arimasu ka');
  P('Any places you recommend?', '', 'おすすめの|場所は|ありますか', 'おすすめの|ばしょは|ありますか', 'osusume no|basho wa|arimasu ka');

    P('Is there a hot spring nearby?', '', '近くに|温泉は|ありますか', 'ちかくに|おんせんは|ありますか', 'chikaku ni|onsen wa|arimasu ka');
  P('What is this area famous for?', '', 'この辺は|何が|有名ですか', 'このへんは|なにが|ゆうめいですか', 'kono hen wa|nani ga|yūmei desu ka');
  P('Any sights you recommend?', '', 'おすすめの|観光地は|ありますか', 'おすすめの|かんこうちは|ありますか', 'osusume no|kankōchi wa|arimasu ka');
  P('Where can I go hiking?', '', 'どこで|ハイキング|できますか', 'どこで|ハイキング|できますか', 'doko de|haikingu|dekimasu ka');

  C('Small talk');
  P('How are you?', '', 'お元気|ですか', 'おげんき|ですか', 'o-genki|desu ka');
  P("I'm good", '', '元気|です', 'げんき|です', 'genki|desu');
  P("What's your name?", '', 'お名前は|何ですか', 'おなまえは|なんですか', 'o-namae wa|nan desu ka');
  P('Where are you from?', '', '出身は|どこですか', 'しゅっしんは|どこですか', 'shusshin wa|doko desu ka', ['ご出身はどこですか', 'どちらから来ましたか']);
  P("I'm traveling", '', '旅行中|です', 'りょこうちゅう|です', 'ryokōchū|desu');
  P("It's my first time in Japan", '', '日本は|初めてです', 'にほんは|はじめてです', 'Nihon wa|hajimete desu');
  P('I love Japan', '', '日本が|大好きです', 'にほんが|だいすきです', 'Nihon ga|daisuki desu');
  P("I'm learning Japanese", '', '日本語を|勉強して|います', 'にほんごを|べんきょうして|います', 'nihongo o|benkyō shite|imasu', ['日本語を勉強してます', '日本語勉強してます']);
  P('What do you do for work?', '', 'お仕事は|何ですか', 'おしごとは|なんですか', 'o-shigoto wa|nan desu ka', ['お仕事は何をしていますか']);
  P('What are your hobbies?', '', '趣味は|何ですか', 'しゅみは|なんですか', 'shumi wa|nan desu ka');
  P("What's your favorite food?", '', '好きな|食べ物は|何ですか', 'すきな|たべものは|なんですか', 'suki na|tabemono wa|nan desu ka');
  P('Do you live around here?', '', 'この辺に|住んで|いますか', 'このへんに|すんで|いますか', 'kono hen ni|sunde|imasu ka', ['この辺に住んでますか']);
  P("It's hot today, isn't it?", '', '今日は|暑いですね', 'きょうは|あついですね', 'kyō wa|atsui desu ne');
  P("It's cold today, isn't it?", '', '今日は|寒いですね', 'きょうは|さむいですね', 'kyō wa|samui desu ne');
  P("Nice weather, isn't it?", '', 'いい天気|ですね', 'いいてんき|ですね', 'ii tenki|desu ne');
  P('Shall we get a drink together?', '', '一緒に|飲みませんか', 'いっしょに|のみませんか', 'issho ni|nomimasen ka');
  P('Want to swap Instagram?', '', 'インスタ|交換しませんか', 'インスタ|こうかんしませんか', 'insuta|kōkan shimasen ka');
  P('Today was fun', '', '今日は|楽しかったです', 'きょうは|たのしかったです', 'kyō wa|tanoshikatta desu');
  P("Let's meet again", '', 'また|会いましょう', 'また|あいましょう', 'mata|aimashō');
  P('Thank you for today', '', '今日は|ありがとう|ございました', 'きょうは|ありがとう|ございました', 'kyō wa|arigatō|gozaimashita');
  P('Congratulations!', '', 'おめでとう|ございます', 'おめでとう|ございます', 'omedetō|gozaimasu');
  P('Good luck!', 'or: do your best', '頑張って', 'がんばって', 'ganbatte');

    // --- chatting with a driver or someone you meet
  P('Excuse me, do you have a moment?', '', 'すみません|今|いいですか', 'すみません|いま|いいですか', 'sumimasen|ima|ii desu ka');
  P('Can I ask you something?', '', 'ちょっと|聞いても|いいですか', 'ちょっと|きいても|いいですか', 'chotto|kiitemo|ii desu ka');
  P('Are you from around here?', '', 'この辺の|出身ですか', 'このへんの|しゅっしんですか', 'kono hen no|shusshin desu ka');
  P('Are you busy today?', 'to a driver or shop staff', '今日は|忙しいですか', 'きょうは|いそがしいですか', 'kyō wa|isogashii desu ka');
  P('Any good places to eat around here?', '', 'この辺に|おいしい|お店は|ありますか', 'このへんに|おいしい|おみせは|ありますか', 'kono hen ni|oishii|o-mise wa|arimasu ka', ['この辺に美味しいお店はありますか']);
  P("It's a beautiful city", '', 'きれいな|町ですね', 'きれいな|まちですね', 'kirei na|machi desu ne', ['綺麗な町ですね', '綺麗な街ですね', 'きれいな街ですね']);
  P('Your English is really good', '', '英語が|上手ですね', 'えいごが|じょうずですね', 'eigo ga|jōzu desu ne');
  Q('日本語上手ですね！', 'Your Japanese is good!', 'Oh no, not yet', 'the humble reply', 'いえいえ|まだまだです', 'いえいえ|まだまだです', 'ie ie|mada mada desu', ['まだまだです']);
  P("I'm here on vacation", '', '休暇で|来ました', 'きゅうかで|きました', 'kyūka de|kimashita', ['旅行で来ました']);
  Q('日本は何回目ですか？', 'How many times have you been to Japan?', "It's my second time", '', '二回目|です', 'にかいめ|です', 'nikaime|desu', ['2回目です']);
  Q('どのくらい日本にいますか？', 'How long are you in Japan?', 'For two weeks', '', '二週間|です', 'にしゅうかん|です', 'nishūkan|desu', ['2週間です']);
  Q('どこに行きましたか？', 'Where have you been?', 'I went to Kyoto', '', '京都に|行きました', 'きょうとに|いきました', 'Kyōto ni|ikimashita');
  P("Next I'm going to Osaka", '', '次は|大阪に|行きます', 'つぎは|おおさかに|いきます', 'tsugi wa|Ōsaka ni|ikimasu');
  P('Japanese food is the best', '', '日本の|食べ物は|最高です', 'にほんの|たべものは|さいこうです', 'Nihon no|tabemono wa|saikō desu', ['日本の食べ物最高です']);
  P('Everyone is so kind', '', 'みんな|優しいですね', 'みんな|やさしいですね', 'minna|yasashii desu ne');
  P('Sorry, my Japanese is still bad', '', '日本語が|まだ|下手ですみません', 'にほんごが|まだ|へたですみません', 'nihongo ga|mada|heta de sumimasen');
  P('Could you write it down?', '', '書いて|もらえますか', 'かいて|もらえますか', 'kaite|moraemasu ka');
  P('What do you think?', '', 'どう|思いますか', 'どう|おもいますか', 'dō|omoimasu ka');
  P('It was nice talking with you', '', 'お話できて|楽しかったです', 'おはなしできて|たのしかったです', 'o-hanashi dekite|tanoshikatta desu');
  P('Have a nice day', '', '良い|一日を', 'よい|いちにちを', 'yoi|ichinichi o', ['いい一日を']);
  P('Take care', '', 'お気をつけて', 'おきをつけて', 'o-ki o tsukete', ['気をつけて']);

  C('Reactions');
  P('Really?', '', '本当|ですか', 'ほんとう|ですか', 'hontō|desu ka', ['ほんとですか']);
  P('I see', '', 'なるほど', 'なるほど', 'naruhodo');
  P("That's amazing", '', 'すごい|ですね', 'すごい|ですね', 'sugoi|desu ne', ['凄いですね']);
  P("That's interesting", '', '面白い|ですね', 'おもしろい|ですね', 'omoshiroi|desu ne');
  P("It's beautiful", '', 'きれい|ですね', 'きれい|ですね', 'kirei|desu ne', ['綺麗ですね']);
  P('So cute!', '', 'かわいい', 'かわいい', 'kawaii', ['可愛い']);
  P('Me too', '', '私も|です', 'わたしも|です', 'watashi mo|desu');
  P('I think so too', '', '私も|そう思います', 'わたしも|そうおもいます', 'watashi mo|sō omoimasu');
  P('Of course', '', 'もちろん', 'もちろん', 'mochiron', ['勿論']);
  P("That's fine", 'giving permission', 'いい|ですよ', 'いい|ですよ', 'ii|desu yo');
  P('Seriously?!', 'casual', 'マジで', 'マジで', 'maji de');
  P("I'm hungry", '', 'お腹が|空きました', 'おなかが|すきました', 'onaka ga|sukimashita', ['お腹空いた', 'お腹すいた', 'お腹が空いた', 'お腹すきました']);
  P("I'm tired", '', '疲れました', 'つかれました', 'tsukaremashita', ['疲れた']);
  P("Let's go!", '', '行きましょう', 'いきましょう', 'ikimashō');

    P('Oh, I see', 'keeping a conversation going', 'そうなん|ですね', 'そうなん|ですね', 'sō nan|desu ne', ['そうなんだ', 'そうなんですか']);
  P('That sounds fun', '', '楽しそう|ですね', 'たのしそう|ですね', 'tanoshisō|desu ne');
  P('That sounds tough', '', '大変|ですね', 'たいへん|ですね', 'taihen|desu ne');
  P("I've never tried it", '', 'やったことが|ありません', 'やったことが|ありません', 'yatta koto ga|arimasen', ['やったことないです']);
  P('I want to try it', '', 'やってみたい|です', 'やってみたい|です', 'yatte mitai|desu');
  P("I'd love to go", '', 'ぜひ|行きたいです', 'ぜひ|いきたいです', 'zehi|ikitai desu', ['是非行きたいです']);

  C('Emergencies');
  P('Help!', '', '助けて', 'たすけて', 'tasukete');
  P('Please call an ambulance', '', '救急車を|呼んで|ください', 'きゅうきゅうしゃを|よんで|ください', 'kyūkyūsha o|yonde|kudasai');
  P('Please call the police', '', '警察を|呼んで|ください', 'けいさつを|よんで|ください', 'keisatsu o|yonde|kudasai');
  P("I don't feel well", '', '気分が|悪いです', 'きぶんが|わるいです', 'kibun ga|warui desu');
  P('I have a headache', '', '頭が|痛いです', 'あたまが|いたいです', 'atama ga|itai desu');
  P('My stomach hurts', '', 'お腹が|痛いです', 'おなかが|いたいです', 'onaka ga|itai desu');
  P('I have an allergy', '', 'アレルギーが|あります', 'アレルギーが|あります', 'arerugī ga|arimasu');
  P('Where is a pharmacy?', '', '薬局は|どこですか', 'やっきょくは|どこですか', 'yakkyoku wa|doko desu ka', ['薬屋はどこですか']);
  P('Is there a hospital nearby?', '', '近くに|病院は|ありますか', 'ちかくに|びょういんは|ありますか', 'chikaku ni|byōin wa|arimasu ka');
  P('I lost my wallet', '', '財布を|なくしました', 'さいふを|なくしました', 'saifu o|nakushimashita', ['財布を無くしました']);
  P('I lost my phone', '', 'スマホを|なくしました', 'スマホを|なくしました', 'sumaho o|nakushimashita', ['スマホを無くしました', '携帯をなくしました']);

  C('About me');
  P('I make travel videos', '', '旅行の|動画を|作っています', 'りょこうの|どうがを|つくっています', 'ryokō no|dōga o|tsukutte imasu', ['旅行の動画を作ってます']);
  P('Is it okay to film here?', '', 'ここで|撮影しても|いいですか', 'ここで|さつえいしても|いいですか', 'koko de|satsuei shitemo|ii desu ka');
  P('May I film you?', 'asking someone', '撮影しても|いいですか', 'さつえいしても|いいですか', 'satsuei shitemo|ii desu ka');
  P('I love trying new things', '', '新しいことに|挑戦するのが|好きです', 'あたらしいことに|ちょうせんするのが|すきです', 'atarashii koto ni|chōsen suru no ga|suki desu');
  P("I'm learning to snowboard", '', 'スノーボードを|練習して|います', 'スノーボードを|れんしゅうして|います', 'sunōbōdo o|renshū shite|imasu', ['スノボを練習しています', 'スノーボードを練習してます']);
  P('I like climbing', '', 'クライミングが|好きです', 'クライミングが|すきです', 'kuraimingu ga|suki desu');
  P('I work out every day', '', '毎日|筋トレして|います', 'まいにち|きんとれして|います', 'mainichi|kintore shite|imasu', ['毎日筋トレしてます']);
  P('Is there a gym nearby?', '', '近くに|ジムは|ありますか', 'ちかくに|ジムは|ありますか', 'chikaku ni|jimu wa|arimasu ka');
  P('I have two cats', '', '猫を|二匹|飼っています', 'ねこを|にひき|かっています', 'neko o|nihiki|katte imasu', ['猫を2匹飼っています', '猫を二匹飼ってます', '猫を2匹飼ってます']);
  P('Do you have any pets?', '', 'ペットを|飼って|いますか', 'ペットを|かって|いますか', 'petto o|katte|imasu ka', ['ペット飼ってますか']);
  P("I'm learning Japanese with an app", '', 'アプリで|日本語を|勉強しています', 'アプリで|にほんごを|べんきょうしています', 'apuri de|nihongo o|benkyō shite imasu');

  // Recognizer output -> comparable string: full-width to ASCII, lowercase,
  // drop punctuation/spaces/long-vowel marks, katakana -> hiragana.
  function normalize(s) {
    return (s || '')
      .normalize('NFKC')
      .toLowerCase()
      .replace(/[\s、。，．,.!?！？「」『』・~〜…ーｰ\-]/g, '')
      .replace(/[ァ-ヶ]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60));
  }

  const DECK_JA = {
    code: 'ja',
    name: 'Japanese',
    speechLang: 'ja-JP',
    romanized: true,
    testPhrase: 'こんにちは',
    commandHelp: {
      repeat: ['もう一回', 'mō ikkai'], giveup: ['わからない', 'wakaranai'],
      skip: ['スキップ', 'sukippu'], stop: ['ストップ', 'sutoppu'],
    },
    phrases,
    normalize,
    // Hands-free commands, matched only when the whole utterance is the command.
    commands: {
      repeat: ['もう一回', 'もういっかい', 'もう1回', 'もう一度', 'もういちど'],
      giveup: ['わからない', '分からない', 'わかんない', 'パス'],
      skip: ['スキップ', '次', 'つぎ'],
      stop: ['ストップ', '一時停止'],
    },
  };
  window.DECK_JA = DECK_JA;
  (window.PHRASE_DECKS = window.PHRASE_DECKS || []).push(DECK_JA);
})();
