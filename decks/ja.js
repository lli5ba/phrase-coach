// Japanese deck for Phrase Coach.
// P(english, note, japanese, kana, romaji, [other accepted written forms])
// "|" splits a phrase into chunks: the first chunk is the spoken hint.
// Keep the same number of "|" in japanese, kana and romaji.
(function () {
  const phrases = [];
  const ids = new Set();
  let cat = '';
  const C = (c) => { cat = c; };
  const P = (en, note, ja, kana, romaji, alts = []) => {
    let id = kana.replace(/\|/g, '');
    while (ids.has(id)) id += '+';
    ids.add(id);
    phrases.push({ id, cat, en, note, ja, kana, romaji, alts });
  };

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

  C('Food & drink');
  P('Two people', 'telling a restaurant how many', '二人|です', 'ふたり|です', 'futari|desu', ['2人です']);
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
  P('No ice, please', '', '氷なしで|お願いします', 'こおりなしで|おねがいします', 'kōri nashi de|onegai shimasu');
  P('How long is the wait?', '', 'どのくらい|待ちますか', 'どのくらい|まちますか', 'dono kurai|machimasu ka', ['どれくらい待ちますか']);
  P('To go, please', 'takeout', '持ち帰りで', 'もちかえりで', 'mochikaeri de', ['テイクアウトで', '持ち帰りでお願いします']);
  P('For here', 'eating in', '店内で', 'てんないで', 'tennai de', ['店内でお願いします']);
  P('The check, please', '', 'お会計を|お願いします', 'おかいけいを|おねがいします', 'o-kaikei o|onegai shimasu', ['お会計お願いします']);

  C('Shopping');
  P('How much is this?', '', 'これは|いくらですか', 'これは|いくらですか', 'kore wa|ikura desu ka', ['これいくらですか']);
  P("I'm just looking", '', '見ているだけ|です', 'みているだけ|です', 'mite iru dake|desu', ['見てるだけです']);
  P("I'll take this one", '', 'これに|します', 'これに|します', 'kore ni|shimasu');
  P('Can I try this on?', '', '試着しても|いいですか', 'しちゃくしても|いいですか', 'shichaku shitemo|ii desu ka');
  P('Do you have a bigger size?', '', 'もっと|大きいサイズは|ありますか', 'もっと|おおきいサイズは|ありますか', 'motto|ōkii saizu wa|arimasu ka');
  P('Do you have other colors?', '', '他の色は|ありますか', 'ほかのいろは|ありますか', 'hoka no iro wa|arimasu ka', ['ほかの色はありますか']);
  P('Can I pay by card?', '', 'カードで|払えますか', 'カードで|はらえますか', 'kādo de|haraemasu ka', ['カード使えますか', 'カードは使えますか']);
  P('Is it cash only?', '', '現金だけ|ですか', 'げんきんだけ|ですか', 'genkin dake|desu ka', ['現金のみですか']);
  P("I don't need a bag", '', '袋は|いりません', 'ふくろは|いりません', 'fukuro wa|irimasen', ['袋はいらないです', '袋は大丈夫です']);
  P('Can I buy this tax-free?', '', '免税|できますか', 'めんぜい|できますか', 'menzei|dekimasu ka');
  P('A receipt, please', '', 'レシートを|お願いします', 'レシートを|おねがいします', 'reshīto o|onegai shimasu', ['レシートお願いします', 'レシートください']);
  P('Could you gift-wrap it?', '', 'プレゼント用に|包んで|もらえますか', 'プレゼントように|つつんで|もらえますか', 'purezento-yō ni|tsutsunde|moraemasu ka');

  C('Hotel');
  P('I have a reservation', '', '予約して|います', 'よやくして|います', 'yoyaku shite|imasu', ['予約してます']);
  P('Check-in, please', '', 'チェックインを|お願いします', 'チェックインを|おねがいします', 'chekkuin o|onegai shimasu', ['チェックインお願いします']);
  P('Check-out, please', '', 'チェックアウトを|お願いします', 'チェックアウトを|おねがいします', 'chekkuauto o|onegai shimasu', ['チェックアウトお願いします']);
  P('Can you keep my luggage?', '', '荷物を|預かって|もらえますか', 'にもつを|あずかって|もらえますか', 'nimotsu o|azukatte|moraemasu ka', ['荷物を預かってもらえませんか']);
  P("What's the Wi-Fi password?", '', 'Wi-Fiの|パスワードは|何ですか', 'ワイファイの|パスワードは|なんですか', 'waifai no|pasuwādo wa|nan desu ka');
  P('What time is breakfast?', '', '朝ごはんは|何時ですか', 'あさごはんは|なんじですか', 'asagohan wa|nanji desu ka', ['朝食は何時ですか']);
  P("The air conditioner isn't working", '', 'エアコンが|動きません', 'エアコンが|うごきません', 'eakon ga|ugokimasen', ['エアコンがつきません']);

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

  // Recognizer output -> comparable string: full-width to ASCII, lowercase,
  // drop punctuation/spaces/long-vowel marks, katakana -> hiragana.
  function normalize(s) {
    return (s || '')
      .normalize('NFKC')
      .toLowerCase()
      .replace(/[\s、。，．,.!?！？「」『』・~〜…ーｰ\-]/g, '')
      .replace(/[ァ-ヶ]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60));
  }

  window.DECK_JA = {
    code: 'ja',
    name: 'Japanese',
    speechLang: 'ja-JP',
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
})();
