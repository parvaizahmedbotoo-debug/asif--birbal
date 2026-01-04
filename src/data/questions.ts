export interface Question {
  id: string;
  text: {
    en: string;
    hi: string;
    bn: string;
  };
  attribute: string;
  weight: number; // Higher weight = more discriminating
}

export const questions: Question[] = [
  // ============== CATEGORY QUESTIONS (High Weight - Most Discriminating) ==============
  {
    id: 'is_real',
    text: {
      en: 'Is your character a real person?',
      hi: 'क्या आपका पात्र एक वास्तविक व्यक्ति है?',
      bn: 'আপনার চরিত্র কি একজন বাস্তব মানুষ?'
    },
    attribute: 'isFictional',
    weight: 10
  },
  {
    id: 'is_male',
    text: {
      en: 'Is your character male?',
      hi: 'क्या आपका पात्र पुरुष है?',
      bn: 'আপনার চরিত্র কি পুরুষ?'
    },
    attribute: 'gender',
    weight: 9
  },
  {
    id: 'is_alive',
    text: {
      en: 'Is your character still alive?',
      hi: 'क्या आपका पात्र अभी भी जीवित है?',
      bn: 'আপনার চরিত্র কি এখনও জীবিত?'
    },
    attribute: 'isAlive',
    weight: 8
  },
  {
    id: 'is_indian',
    text: {
      en: 'Is your character Indian?',
      hi: 'क्या आपका पात्र भारतीय है?',
      bn: 'আপনার চরিত্র কি ভারতীয়?'
    },
    attribute: 'nationality',
    weight: 8
  },

  // ============== PROFESSION QUESTIONS (Medium-High Weight) ==============
  {
    id: 'is_actor',
    text: {
      en: 'Is your character an actor or actress?',
      hi: 'क्या आपका पात्र एक अभिनेता या अभिनेत्री है?',
      bn: 'আপনার চরিত্র কি একজন অভিনেতা বা অভিনেত্রী?'
    },
    attribute: 'isActor',
    weight: 8
  },
  {
    id: 'is_singer',
    text: {
      en: 'Is your character a singer or musician?',
      hi: 'क्या आपका पात्र एक गायक या संगीतकार है?',
      bn: 'আপনার চরিত্র কি একজন গায়ক বা সঙ্গীতজ্ঞ?'
    },
    attribute: 'isSinger',
    weight: 7
  },
  {
    id: 'is_athlete',
    text: {
      en: 'Is your character a sports person?',
      hi: 'क्या आपका पात्र एक खिलाड़ी है?',
      bn: 'আপনার চরিত্র কি একজন ক্রীড়াবিদ?'
    },
    attribute: 'isAthlete',
    weight: 7
  },
  {
    id: 'is_politician',
    text: {
      en: 'Is your character involved in politics?',
      hi: 'क्या आपका पात्र राजनीति में शामिल है?',
      bn: 'আপনার চরিত্র কি রাজনীতিতে জড়িত?'
    },
    attribute: 'isPolitician',
    weight: 6
  },
  {
    id: 'is_cricketer',
    text: {
      en: 'Is your character a cricketer?',
      hi: 'क्या आपका पात्र एक क्रिकेटर है?',
      bn: 'আপনার চরিত্র কি একজন ক্রিকেটার?'
    },
    attribute: 'isCricketer',
    weight: 7
  },
  {
    id: 'is_footballer',
    text: {
      en: 'Is your character a footballer?',
      hi: 'क्या आपका पात्र एक फुटबॉलर है?',
      bn: 'আপনার চরিত্র কি একজন ফুটবলার?'
    },
    attribute: 'isFootballer',
    weight: 5
  },
  {
    id: 'is_badminton',
    text: {
      en: 'Is your character a badminton player?',
      hi: 'क्या आपका पात्र एक बैडमिंटन खिलाड़ी है?',
      bn: 'আপনার চরিত্র কি একজন ব্যাডমিন্টন খেলোয়াড়?'
    },
    attribute: 'isBadmintonPlayer',
    weight: 5
  },

  // ============== FILM INDUSTRY SPECIFIC ==============
  {
    id: 'worked_bollywood',
    text: {
      en: 'Has your character worked in Bollywood?',
      hi: 'क्या आपके पात्र ने बॉलीवुड में काम किया है?',
      bn: 'আপনার চরিত্র কি বলিউডে কাজ করেছে?'
    },
    attribute: 'workedInBollywood',
    weight: 7
  },
  {
    id: 'worked_hollywood',
    text: {
      en: 'Has your character worked in Hollywood?',
      hi: 'क्या आपके पात्र ने हॉलीवुड में काम किया है?',
      bn: 'আপনার চরিত্র কি হলিউডে কাজ করেছে?'
    },
    attribute: 'workedInHollywood',
    weight: 6
  },
  {
    id: 'worked_tollywood',
    text: {
      en: 'Has your character worked in Tollywood (Telugu cinema)?',
      hi: 'क्या आपके पात्र ने टॉलीवुड (तेलुगु सिनेमा) में काम किया है?',
      bn: 'আপনার চরিত্র কি টলিউডে (তেলুগু সিনেমা) কাজ করেছে?'
    },
    attribute: 'workedInTollywood',
    weight: 5
  },
  {
    id: 'worked_kollywood',
    text: {
      en: 'Has your character worked in Kollywood (Tamil cinema)?',
      hi: 'क्या आपके पात्र ने कॉलीवुड (तमिल सिनेमा) में काम किया है?',
      bn: 'আপনার চরিত্র কি কলিউডে (তামিল সিনেমা) কাজ করেছে?'
    },
    attribute: 'workedInKollywood',
    weight: 5
  },
  {
    id: 'known_action',
    text: {
      en: 'Is your character known for action films or roles?',
      hi: 'क्या आपका पात्र एक्शन फिल्मों या भूमिकाओं के लिए जाना जाता है?',
      bn: 'আপনার চরিত্র কি অ্যাকশন ছবি বা ভূমিকার জন্য পরিচিত?'
    },
    attribute: 'isKnownForAction',
    weight: 5
  },
  {
    id: 'known_romance',
    text: {
      en: 'Is your character known for romantic roles?',
      hi: 'क्या आपका पात्र रोमांटिक भूमिकाओं के लिए जाना जाता है?',
      bn: 'আপনার চরিত্র কি রোমান্টিক ভূমিকার জন্য পরিচিত?'
    },
    attribute: 'isKnownForRomance',
    weight: 5
  },
  {
    id: 'known_comedy',
    text: {
      en: 'Is your character known for comedy?',
      hi: 'क्या आपका पात्र कॉमेडी के लिए जाना जाता है?',
      bn: 'আপনার চরিত্র কি কমেডির জন্য পরিচিত?'
    },
    attribute: 'isKnownForComedy',
    weight: 4
  },
  {
    id: 'has_acted_films',
    text: {
      en: 'Has your character acted in films?',
      hi: 'क्या आपके पात्र ने फिल्मों में अभिनय किया है?',
      bn: 'আপনার চরিত্র কি ছবিতে অভিনয় করেছে?'
    },
    attribute: 'hasActedInFilms',
    weight: 6
  },

  // ============== AWARDS AND RECOGNITION ==============
  {
    id: 'won_padma',
    text: {
      en: 'Has your character won a Padma award (Padma Shri/Bhushan/Vibhushan)?',
      hi: 'क्या आपके पात्र ने पद्म पुरस्कार (पद्मश्री/भूषण/विभूषण) जीता है?',
      bn: 'আপনার চরিত্র কি পদ্ম পুরস্কার (পদ্মশ্রী/ভূষণ/বিভূষণ) জিতেছে?'
    },
    attribute: 'hasWonPadma',
    weight: 5
  },
  {
    id: 'won_oscar',
    text: {
      en: 'Has your character won an Oscar or Academy Award?',
      hi: 'क्या आपके पात्र ने ऑस्कर या अकादमी पुरस्कार जीता है?',
      bn: 'আপনার চরিত্র কি অস্কার বা একাডেমি পুরস্কার জিতেছে?'
    },
    attribute: 'hasWonOscar',
    weight: 6
  },
  {
    id: 'won_national_award',
    text: {
      en: 'Has your character won a National Film Award?',
      hi: 'क्या आपके पात्र ने राष्ट्रीय फिल्म पुरस्कार जीता है?',
      bn: 'আপনার চরিত্র কি জাতীয় চলচ্চিত্র পুরস্কার জিতেছে?'
    },
    attribute: 'hasWonNationalAward',
    weight: 5
  },
  {
    id: 'olympic_medalist',
    text: {
      en: 'Has your character won an Olympic medal?',
      hi: 'क्या आपके पात्र ने ओलंपिक पदक जीता है?',
      bn: 'আপনার চরিত্র কি অলিম্পিক পদক জিতেছে?'
    },
    attribute: 'isOlympicMedalist',
    weight: 6
  },
  {
    id: 'won_nobel',
    text: {
      en: 'Has your character won a Nobel Prize?',
      hi: 'क्या आपके पात्र ने नोबेल पुरस्कार जीता है?',
      bn: 'আপনার চরিত্র কি নোবেল পুরস্কার জিতেছে?'
    },
    attribute: 'hasWonNobelPrize',
    weight: 7
  },
  {
    id: 'world_champion',
    text: {
      en: 'Has your character won a World Cup or World Championship?',
      hi: 'क्या आपके पात्र ने विश्व कप या विश्व चैंपियनशिप जीती है?',
      bn: 'আপনার চরিত্র কি বিশ্বকাপ বা বিশ্ব চ্যাম্পিয়নশিপ জিতেছে?'
    },
    attribute: 'isWorldChampion',
    weight: 6
  },

  // ============== ERA AND AGE ==============
  {
    id: 'born_before_1950',
    text: {
      en: 'Was your character born before 1950?',
      hi: 'क्या आपके पात्र का जन्म 1950 से पहले हुआ था?',
      bn: 'আপনার চরিত্র কি ১৯৫০ সালের আগে জন্মেছিলেন?'
    },
    attribute: 'bornBefore1950',
    weight: 6
  },
  {
    id: 'born_after_2000',
    text: {
      en: 'Was your character born after 2000?',
      hi: 'क्या आपके पात्र का जन्म 2000 के बाद हुआ था?',
      bn: 'আপনার চরিত্র কি ২০০০ সালের পরে জন্মেছিলেন?'
    },
    attribute: 'bornAfter2000',
    weight: 5
  },

  // ============== REGIONAL QUESTIONS ==============
  {
    id: 'from_maharashtra',
    text: {
      en: 'Is your character from Maharashtra?',
      hi: 'क्या आपका पात्र महाराष्ट्र से है?',
      bn: 'আপনার চরিত্র কি মহারাষ্ট্র থেকে?'
    },
    attribute: 'isFromMaharashtra',
    weight: 4
  },
  {
    id: 'from_tamilnadu',
    text: {
      en: 'Is your character from Tamil Nadu or works in Tamil cinema?',
      hi: 'क्या आपका पात्र तमिलनाडु से है या तमिल सिनेमा में काम करता है?',
      bn: 'আপনার চরিত্র কি তামিলনাড়ু থেকে বা তামিল সিনেমায় কাজ করে?'
    },
    attribute: 'isFromTamilNadu',
    weight: 4
  },
  {
    id: 'from_westbengal',
    text: {
      en: 'Is your character from West Bengal?',
      hi: 'क्या आपका पात्र पश्चिम बंगाल से है?',
      bn: 'আপনার চরিত্র কি পশ্চিমবঙ্গ থেকে?'
    },
    attribute: 'isFromWestBengal',
    weight: 4
  },
  {
    id: 'from_kerala',
    text: {
      en: 'Is your character from Kerala?',
      hi: 'क्या आपका पात्र केरल से है?',
      bn: 'আপনার চরিত্র কি কেরালা থেকে?'
    },
    attribute: 'isFromKerala',
    weight: 4
  },
  {
    id: 'from_punjab',
    text: {
      en: 'Is your character from Punjab?',
      hi: 'क्या आपका पात्र पंजाब से है?',
      bn: 'আপনার চরিত্র কি পাঞ্জাব থেকে?'
    },
    attribute: 'isFromPunjab',
    weight: 4
  },
  {
    id: 'from_delhi',
    text: {
      en: 'Is your character from Delhi?',
      hi: 'क्या आपका पात्र दिल्ली से है?',
      bn: 'আপনার চরিত্র কি দিল্লি থেকে?'
    },
    attribute: 'isFromDelhi',
    weight: 4
  },
  {
    id: 'from_karnataka',
    text: {
      en: 'Is your character from Karnataka?',
      hi: 'क्या आपका पात्र कर्नाटक से है?',
      bn: 'আপনার চরিত্র কি কর্ণাটক থেকে?'
    },
    attribute: 'isFromKarnataka',
    weight: 4
  },
  {
    id: 'from_andhra',
    text: {
      en: 'Is your character from Andhra Pradesh or Telangana?',
      hi: 'क्या आपका पात्र आंध्र प्रदेश या तेलंगाना से है?',
      bn: 'আপনার চরিত্র কি অন্ধ্রপ্রদেশ বা তেলঙ্গানা থেকে?'
    },
    attribute: 'isFromAndhraPradesh',
    weight: 4
  },

  // ============== CRICKET SPECIFIC ==============
  {
    id: 'played_for_india',
    text: {
      en: 'Has your character played cricket for India?',
      hi: 'क्या आपके पात्र ने भारत के लिए क्रिकेट खेला है?',
      bn: 'আপনার চরিত্র কি ভারতের হয়ে ক্রিকেট খেলেছে?'
    },
    attribute: 'hasPlayedCricketForIndia',
    weight: 5
  },
  {
    id: 'was_captain',
    text: {
      en: 'Is or was your character a team captain?',
      hi: 'क्या आपका पात्र टीम का कप्तान है या था?',
      bn: 'আপনার চরিত্র কি দলের অধিনায়ক ছিলেন বা আছেন?'
    },
    attribute: 'isCaptainOrWasCaptain',
    weight: 5
  },
  {
    id: 'century_test',
    text: {
      en: 'Has your character scored a century in Test cricket?',
      hi: 'क्या आपके पात्र ने टेस्ट क्रिकेट में शतक लगाया है?',
      bn: 'আপনার চরিত্র কি টেস্ট ক্রিকেটে শতক করেছে?'
    },
    attribute: 'hasCenturyInTest',
    weight: 4
  },
  {
    id: 'century_odi',
    text: {
      en: 'Has your character scored a century in ODI cricket?',
      hi: 'क्या आपके पात्र ने वनडे क्रिकेट में शतक लगाया है?',
      bn: 'আপনার চরিত্র কি ওডিআই ক্রিকেটে শতক করেছে?'
    },
    attribute: 'hasCenturyInODI',
    weight: 4
  },

  // ============== MUSIC SPECIFIC ==============
  {
    id: 'composes_music',
    text: {
      en: 'Does your character compose music?',
      hi: 'क्या आपका पात्र संगीत की रचना करता है?',
      bn: 'আপনার চরিত্র কি সঙ্গীত রচনা করে?'
    },
    attribute: 'composesMusic',
    weight: 5
  },
  {
    id: 'playback_singer',
    text: {
      en: 'Is your character a playback singer?',
      hi: 'क्या आपका पात्र एक पार्श्व गायक है?',
      bn: 'আপনার চরিত্র কি একজন প্লেব্যাক গায়ক?'
    },
    attribute: 'isPlayback',
    weight: 5
  },
  {
    id: 'classical_music',
    text: {
      en: 'Is your character known for classical music?',
      hi: 'क्या आपका पात्र शास्त्रीय संगीत के लिए जाना जाता है?',
      bn: 'আপনার চরিত্র কি শাস্ত্রীয় সংগীতের জন্য পরিচিত?'
    },
    attribute: 'isClassical',
    weight: 5
  },
  {
    id: 'plays_instrument',
    text: {
      en: 'Does your character play a musical instrument?',
      hi: 'क्या आपका पात्र कोई वाद्य यंत्र बजाता है?',
      bn: 'আপনার চরিত্র কি কোনো বাদ্যযন্ত্র বাজায়?'
    },
    attribute: 'playsInstrument',
    weight: 4
  },
  {
    id: 'is_band_member',
    text: {
      en: 'Is your character a member of a band or musical group?',
      hi: 'क्या आपका पात्र किसी बैंड या संगीत समूह का सदस्य है?',
      bn: 'আপনার চরিত্র কি কোনো ব্যান্ড বা সংগীত দলের সদস্য?'
    },
    attribute: 'isBandMember',
    weight: 4
  },

  // ============== LEADERS/HISTORICAL ==============
  {
    id: 'freedom_fighter',
    text: {
      en: 'Was your character a freedom fighter?',
      hi: 'क्या आपका पात्र एक स्वतंत्रता सेनानी था?',
      bn: 'আপনার চরিত্র কি একজন স্বাধীনতা সংগ্রামী ছিলেন?'
    },
    attribute: 'isFreedomFighter',
    weight: 6
  },
  {
    id: 'led_independence',
    text: {
      en: 'Did your character lead the independence movement?',
      hi: 'क्या आपके पात्र ने स्वतंत्रता आंदोलन का नेतृत्व किया?',
      bn: 'আপনার চরিত্র কি স্বাধীনতা আন্দোলনের নেতৃত্ব দিয়েছিলেন?'
    },
    attribute: 'ledIndependenceMovement',
    weight: 5
  },
  {
    id: 'was_prime_minister',
    text: {
      en: 'Was your character the Prime Minister of India?',
      hi: 'क्या आपका पात्र भारत के प्रधानमंत्री थे?',
      bn: 'আপনার চরিত্র কি ভারতের প্রধানমন্ত্রী ছিলেন?'
    },
    attribute: 'wasPrimeMinister',
    weight: 6
  },
  {
    id: 'was_president',
    text: {
      en: 'Was your character the President of India?',
      hi: 'क्या आपका पात्र भारत के राष्ट्रपति थे?',
      bn: 'আপনার চরিত্র কি ভারতের রাষ্ট্রপতি ছিলেন?'
    },
    attribute: 'wasPresident',
    weight: 5
  },
  {
    id: 'is_scientist',
    text: {
      en: 'Is your character a scientist?',
      hi: 'क्या आपका पात्र एक वैज्ञानिक है?',
      bn: 'আপনার চরিত্র কি একজন বিজ্ঞানী?'
    },
    attribute: 'isScientist',
    weight: 6
  },
  {
    id: 'is_spiritual',
    text: {
      en: 'Is your character a spiritual or religious leader?',
      hi: 'क्या आपका पात्र एक आध्यात्मिक या धार्मिक नेता है?',
      bn: 'আপনার চরিত্র কি একজন আধ্যাত্মিক বা ধর্মীয় নেতা?'
    },
    attribute: 'isSpiritual',
    weight: 5
  },
  {
    id: 'is_philosopher',
    text: {
      en: 'Is your character a philosopher or thinker?',
      hi: 'क्या आपका पात्र एक दार्शनिक या विचारक है?',
      bn: 'আপনার চরিত্র কি একজন দার্শনিক বা চিন্তাবিদ?'
    },
    attribute: 'isPhilosopher',
    weight: 5
  },
  {
    id: 'is_inventor',
    text: {
      en: 'Is your character an inventor?',
      hi: 'क्या आपका पात्र एक आविष्कारक है?',
      bn: 'আপনার চরিত্র কি একজন উদ্ভাবক?'
    },
    attribute: 'isInventor',
    weight: 5
  },
  {
    id: 'space_connection',
    text: {
      en: 'Does your character have a connection to space or aerospace?',
      hi: 'क्या आपके पात्र का अंतरिक्ष या एयरोस्पेस से कोई संबंध है?',
      bn: 'আপনার চরিত্রের কি মহাকাশ বা এরোস্পেসের সাথে কোনো সম্পর্ক আছে?'
    },
    attribute: 'hasSpaceConnection',
    weight: 5
  },

  // ============== FICTIONAL CHARACTERS ==============
  {
    id: 'is_superhero',
    text: {
      en: 'Is your character a superhero?',
      hi: 'क्या आपका पात्र एक सुपरहीरो है?',
      bn: 'আপনার চরিত্র কি একজন সুপারহিরো?'
    },
    attribute: 'isSuperhero',
    weight: 6
  },
  {
    id: 'is_from_marvel',
    text: {
      en: 'Is your character from Marvel Comics or MCU?',
      hi: 'क्या आपका पात्र मार्वल कॉमिक्स या MCU से है?',
      bn: 'আপনার চরিত্র কি মার্ভেল কমিক্স বা MCU থেকে?'
    },
    attribute: 'isFromMarvel',
    weight: 5
  },
  {
    id: 'is_from_dc',
    text: {
      en: 'Is your character from DC Comics?',
      hi: 'क्या आपका पात्र डीसी कॉमिक्स से है?',
      bn: 'আপনার চরিত্র কি ডিসি কমিক্স থেকে?'
    },
    attribute: 'isFromDC',
    weight: 5
  },
  {
    id: 'is_villain',
    text: {
      en: 'Is your character a villain or antagonist?',
      hi: 'क्या आपका पात्र एक खलनायक है?',
      bn: 'আপনার চরিত্র কি একজন ভিলেন বা প্রতিপক্ষ?'
    },
    attribute: 'isVillain',
    weight: 5
  },
  {
    id: 'is_animated',
    text: {
      en: 'Is your character from an animated movie or show?',
      hi: 'क्या आपका पात्र किसी एनिमेटेड फिल्म या शो से है?',
      bn: 'আপনার চরিত্র কি কোনো অ্যানিমেটেড মুভি বা শো থেকে?'
    },
    attribute: 'isAnimated',
    weight: 5
  },

  // ============== PRODUCTION/BEHIND THE SCENES ==============
  {
    id: 'is_director',
    text: {
      en: 'Is your character a film director?',
      hi: 'क्या आपका पात्र एक फिल्म निर्देशक है?',
      bn: 'আপনার চরিত্র কি একজন চলচ্চিত্র পরিচালক?'
    },
    attribute: 'isDirector',
    weight: 5
  },
  {
    id: 'is_producer',
    text: {
      en: 'Is your character a film producer?',
      hi: 'क्या आपका पात्र एक फिल्म निर्माता है?',
      bn: 'আপনার চরিত্র কি একজন চলচ্চিত্র প্রযোজক?'
    },
    attribute: 'isProducer',
    weight: 4
  },
  {
    id: 'is_writer',
    text: {
      en: 'Is your character a writer or author?',
      hi: 'क्या आपका पात्र एक लेखक है?',
      bn: 'আপনার চরিত্র কি একজন লেখক?'
    },
    attribute: 'isWriter',
    weight: 5
  },

  // ============== ADDITIONAL DISCRIMINATION QUESTIONS ==============
  {
    id: 'known_internationally',
    text: {
      en: 'Is your character known internationally outside their home country?',
      hi: 'क्या आपका पात्र अपने देश के बाहर अंतरराष्ट्रीय स्तर पर जाना जाता है?',
      bn: 'আপনার চরিত্র কি তাদের নিজের দেশের বাইরে আন্তর্জাতিকভাবে পরিচিত?'
    },
    attribute: 'workedInHollywood',
    weight: 4
  },
  {
    id: 'has_own_production',
    text: {
      en: 'Does your character own a production company?',
      hi: 'क्या आपके पात्र की अपनी प्रोडक्शन कंपनी है?',
      bn: 'আপনার চরিত্রের কি নিজস্ব প্রোডাকশন কোম্পানি আছে?'
    },
    attribute: 'isProducer',
    weight: 3
  },
  {
    id: 'beauty_pageant',
    text: {
      en: 'Has your character won a beauty pageant?',
      hi: 'क्या आपके पात्र ने कोई सौंदर्य प्रतियोगिता जीती है?',
      bn: 'আপনার চরিত্র কি কোনো সৌন্দর্য প্রতিযোগিতা জিতেছে?'
    },
    attribute: 'isActor',
    weight: 3
  },
  {
    id: 'tv_host',
    text: {
      en: 'Has your character hosted a TV show?',
      hi: 'क्या आपके पात्र ने कोई टीवी शो होस्ट किया है?',
      bn: 'আপনার চরিত্র কি কোনো টিভি শো হোস্ট করেছে?'
    },
    attribute: 'isActor',
    weight: 3
  },
  {
    id: 'brand_ambassador',
    text: {
      en: 'Is your character a brand ambassador for major products?',
      hi: 'क्या आपका पात्र बड़े उत्पादों का ब्रांड एंबेसडर है?',
      bn: 'আপনার চরিত্র কি বড় পণ্যের ব্র্যান্ড অ্যাম্বাসেডর?'
    },
    attribute: 'isActor',
    weight: 2
  },
  {
    id: 'social_media_famous',
    text: {
      en: 'Is your character very active or famous on social media?',
      hi: 'क्या आपका पात्र सोशल मीडिया पर बहुत सक्रिय या प्रसिद्ध है?',
      bn: 'আপনার চরিত্র কি সোশ্যাল মিডিয়াতে খুব সক্রিয় বা বিখ্যাত?'
    },
    attribute: 'isAlive',
    weight: 2
  },
  {
    id: 'controversial',
    text: {
      en: 'Is your character known for being controversial?',
      hi: 'क्या आपका पात्र विवादास्पद होने के लिए जाना जाता है?',
      bn: 'আপনার চরিত্র কি বিতর্কিত হওয়ার জন্য পরিচিত?'
    },
    attribute: 'isPolitician',
    weight: 2
  },
  {
    id: 'philanthropist',
    text: {
      en: 'Is your character known for philanthropy or charity work?',
      hi: 'क्या आपका पात्र परोपकार या दान कार्य के लिए जाना जाता है?',
      bn: 'আপনার চরিত্র কি জনহিতকর বা দাতব্য কাজের জন্য পরিচিত?'
    },
    attribute: 'isSpiritual',
    weight: 2
  },
  {
    id: 'married_celebrity',
    text: {
      en: 'Is your character married to another celebrity?',
      hi: 'क्या आपका पात्र किसी अन्य सेलिब्रिटी से शादीशुदा है?',
      bn: 'আপনার চরিত্র কি অন্য কোনো সেলিব্রিটির সাথে বিবাহিত?'
    },
    attribute: 'isActor',
    weight: 2
  },
  {
    id: 'dance_skills',
    text: {
      en: 'Is your character famous for dancing skills?',
      hi: 'क्या आपका पात्र नृत्य कौशल के लिए प्रसिद्ध है?',
      bn: 'আপনার চরিত্র কি নাচের দক্ষতার জন্য বিখ্যাত?'
    },
    attribute: 'isActor',
    weight: 3
  },
  {
    id: 'martial_arts',
    text: {
      en: 'Does your character know martial arts or action stunts?',
      hi: 'क्या आपका पात्र मार्शल आर्ट्स या एक्शन स्टंट जानता है?',
      bn: 'আপনার চরিত্র কি মার্শাল আর্ট বা অ্যাকশন স্টান্ট জানে?'
    },
    attribute: 'isKnownForAction',
    weight: 3
  },
  {
    id: 'voice_actor',
    text: {
      en: 'Has your character done voice acting for animated films?',
      hi: 'क्या आपके पात्र ने एनिमेटेड फिल्मों के लिए वॉयस एक्टिंग की है?',
      bn: 'আপনার চরিত্র কি অ্যানিমেটেড ছবির জন্য ভয়েস অ্যাক্টিং করেছে?'
    },
    attribute: 'isActor',
    weight: 3
  },
  {
    id: 'sports_icon',
    text: {
      en: 'Is your character considered a sports icon or legend?',
      hi: 'क्या आपका पात्र एक खेल आइकन या लीजेंड माना जाता है?',
      bn: 'আপনার চরিত্র কি একজন ক্রীড়া আইকন বা কিংবদন্তি হিসাবে বিবেচিত?'
    },
    attribute: 'isAthlete',
    weight: 4
  },
  {
    id: 'coach_mentor',
    text: {
      en: 'Is your character a coach or mentor?',
      hi: 'क्या आपका पात्र एक कोच या मेंटर है?',
      bn: 'আপনার চরিত্র কি একজন কোচ বা মেন্টর?'
    },
    attribute: 'isAthlete',
    weight: 3
  },
  {
    id: 'cricket_ipl',
    text: {
      en: 'Has your character played in the IPL?',
      hi: 'क्या आपके पात्र ने IPL में खेला है?',
      bn: 'আপনার চরিত্র কি আইপিএলে খেলেছে?'
    },
    attribute: 'isCricketer',
    weight: 4
  },
  {
    id: 'tennis_player',
    text: {
      en: 'Is your character a tennis player?',
      hi: 'क्या आपका पात्र एक टेनिस खिलाड़ी है?',
      bn: 'আপনার চরিত্র কি একজন টেনিস খেলোয়াড়?'
    },
    attribute: 'isAthlete',
    weight: 4
  },
  {
    id: 'boxer_wrestler',
    text: {
      en: 'Is your character a boxer or wrestler?',
      hi: 'क्या आपका पात्र एक मुक्केबाज या पहलवान है?',
      bn: 'আপনার চরিত্র কি একজন বক্সার বা রেসলার?'
    },
    attribute: 'isAthlete',
    weight: 4
  },
  {
    id: 'chess_player',
    text: {
      en: 'Is your character a chess player?',
      hi: 'क्या आपका पात्र एक शतरंज खिलाड़ी है?',
      bn: 'আপনার চরিত্র কি একজন দাবা খেলোয়াড়?'
    },
    attribute: 'isAthlete',
    weight: 4
  },
  {
    id: 'historic_figure',
    text: {
      en: 'Is your character a historical figure from before Indian independence?',
      hi: 'क्या आपका पात्र भारतीय स्वतंत्रता से पहले की एक ऐतिहासिक हस्ती है?',
      bn: 'আপনার চরিত্র কি ভারতীয় স্বাধীনতার আগে থেকে একজন ঐতিহাসিক ব্যক্তিত্ব?'
    },
    attribute: 'bornBefore1950',
    weight: 5
  },
  {
    id: 'bharat_ratna',
    text: {
      en: 'Has your character received the Bharat Ratna?',
      hi: 'क्या आपके पात्र को भारत रत्न मिला है?',
      bn: 'আপনার চরিত্র কি ভারতরত্ন পেয়েছে?'
    },
    attribute: 'hasWonPadma',
    weight: 5
  },
  {
    id: 'arjuna_award',
    text: {
      en: 'Has your character won the Arjuna Award?',
      hi: 'क्या आपके पात्र ने अर्जुन पुरस्कार जीता है?',
      bn: 'আপনার চরিত্র কি অর্জুন পুরস্কার জিতেছে?'
    },
    attribute: 'isAthlete',
    weight: 4
  },
  {
    id: 'grammy_winner',
    text: {
      en: 'Has your character won a Grammy Award?',
      hi: 'क्या आपके पात्र ने ग्रैमी अवार्ड जीता है?',
      bn: 'আপনার চরিত্র কি গ্র্যামি অ্যাওয়ার্ড জিতেছে?'
    },
    attribute: 'composesMusic',
    weight: 5
  },
  {
    id: 'rap_hip_hop',
    text: {
      en: 'Is your character a rapper or hip-hop artist?',
      hi: 'क्या आपका पात्र एक रैपर या हिप-हॉप आर्टिस्ट है?',
      bn: 'আপনার চরিত্র কি একজন র‍্যাপার বা হিপ-হপ আর্টিস্ট?'
    },
    attribute: 'isSinger',
    weight: 4
  },
  {
    id: 'has_biopic',
    text: {
      en: 'Has a biopic been made about your character?',
      hi: 'क्या आपके पात्र पर कोई बायोपिक बनी है?',
      bn: 'আপনার চরিত্রের উপর কি কোনো বায়োপিক তৈরি হয়েছে?'
    },
    attribute: 'hasWonPadma',
    weight: 3
  },
  {
    id: 'youth_icon',
    text: {
      en: 'Is your character considered a youth icon?',
      hi: 'क्या आपका पात्र एक युवा आइकन माना जाता है?',
      bn: 'আপনার চরিত্র কি একজন তরুণ আইকন হিসাবে বিবেচিত?'
    },
    attribute: 'bornAfter2000',
    weight: 3
  },
  {
    id: 'web_series',
    text: {
      en: 'Has your character appeared in web series or OTT platforms?',
      hi: 'क्या आपका पात्र वेब सीरीज या OTT प्लेटफॉर्म में दिखाई दिया है?',
      bn: 'আপনার চরিত্র কি ওয়েব সিরিজ বা OTT প্ল্যাটফর্মে উপস্থিত হয়েছে?'
    },
    attribute: 'isActor',
    weight: 3
  }
];
