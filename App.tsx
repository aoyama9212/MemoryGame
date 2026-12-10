import { useState, useRef, useEffect } from 'react';
import Sound from 'react-native-sound';

import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  Pressable,
  ImageBackground,
  Image,
  View,
} from 'react-native';

// 進撃の巨人のキャラクター8人
const characters = [
  {
    name: 'エレン',
    image: require('./assets/images/eren.png'),
  },
  {
    name: 'ミカサ',
    image: require('./assets/images/mikasa.png'),
  },
  {
    name: 'アルミン',
    image: require('./assets/images/armin.png'),
  },
  {
    name: 'リヴァイ',
    image: require('./assets/images/levi.png'),
  },
  {
    name: 'ハンジ',
    image: require('./assets/images/hanji.png'),
  },
  {
    name: 'ジャン',
    image: require('./assets/images/jean.png'),
  },
  {
    name: 'サシャ',
    image: require('./assets/images/sasha.png'),
  },
  {
    name: 'コニー',
    image: require('./assets/images/connie.png'),
  },
];

console.log('------------------------');
console.log(characters);
console.log('------------------------');

// 8人を2枚ずつにして16枚にする
/*
const cards = [
  'エレン',
  'ミカサ',
  'アルミン',
  'リヴァイ',

  'エレン',
  'ミカサ',
  'アルミン',
  'リヴァイ',
];

//PHPの場合
$newArray = [];

for($i = 0; $i < 3; $i++){
  foreach ($characters as $val) {
      $newArray[] = $val;
  }
}
*/

// React Native（JavaScript）の場合
const cards = [
  ...characters,
  ...characters,
];

console.log(cards);

function App() {

  // 現在表示している画面
  // setCurrentScreen(最初からある関数)
  /*
      setCurrentScreen → 現在表示する画面を切り替えるための関数

      currentScreen ← 現在の切り替えた画面
  */

  const [currentScreen, setCurrentScreen] = useState('title');


 // ゲーム画面だけBGMを再生する
  useEffect(() => {

    console.log('現在の画面:', currentScreen);

    if (currentScreen !== 'game') {
      return; //game画面と違ったら。useEffectの外へすぐ抜ける(useEffectの処理をここで終了)
    }

    // iPhoneのマナーモードでも再生
    Sound.setCategory('Playback');

    // BGMを読み込む
    const bgm = new Sound(
      'battle-bgm.mp3',
      Sound.MAIN_BUNDLE, //Sound.MAIN_BUNDLE：iOSアプリに組み込まれたファイルから読み込む指定。

      (error) => { //error確認関数の定義

        if (error) { //error にエラー情報が入っていたら
          console.log('BGM読み込みエラー:', error);
          return;　//errorがあったら。error確認関数の外へすぐ抜ける
        }

        // 音量40%
        bgm.setVolume(0.4);

        // 無限ループ再生
        bgm.setNumberOfLoops(-1); //無限ループ
        bgm.play(); //再生
      },
    );

    //ゲーム画面を離れるときにも実行される
    // ゲーム画面を離れたら停止
    return () => {
      bgm.stop(() => {
        bgm.release();
      });
    };
    // ボタンクリック onPress={() => setCurrentScreen('ここの値')}
  }, [currentScreen]); //currentScreen の値の変化を検知

//------------------------------------------------------------------------

  // 表になっているカードの番号
  /*
    useState	Reactの状態管理機能
    <number[]>	数字の配列として扱う型指定
    []	初期値。空の配列
  */
  const [openedCards, setOpenedCards] = useState<number[]>([]);


  // 正解して固定されたカードの番号
  const [matchedCards, setMatchedCards] = useState<number[]>([]);

  // 2枚の判定中かどうか
  const isChecking = useRef(false);

  // 残りペア数
  const remainingPairs = 8 - matchedCards.length / 2;

  // カードをめくる処理
  const handleCardPress = (index: number) => {




    // 2枚の判定中なら何もしない----------------------------------------------
    if (isChecking.current) {
      return;
    }
    //--------------------------------------------------------------------

    // 正解して固定されたカードなら何もしない
    if (matchedCards.includes(index)) {
      return;
    }


//------------------------------------------------------------------------

    // すでに表になっているカードなら何もしない
    if (openedCards.includes(index)) {

      console.log(openedCards.includes(index));

      return;

    }else{

      console.log(openedCards.includes(index));

    }


    console.log('ここ→' + openedCards.length);
//------------------------------------------------------------------------

    // 1枚目をめくる
    if (openedCards.length === 0) {
      setOpenedCards([index]);
      return;
    }

//------------------------------------------------------------------------

    // 2枚目をめくる
    if (openedCards.length === 1) {

      const firstIndex = openedCards[0]; //1枚目にめくったカード番号を取得



      console.log('1枚目にめくったカード番号' + firstIndex + 'だよ');


      // 判定中にする
      // カードの確認中にする（カードをめくれないようにロック）
      isChecking.current = true;

      // 2枚とも表にする
      // 例：1枚目と2枚目のカード番号を [5, 8] に更新する。
      setOpenedCards([firstIndex, index]);


      console.log('2枚目にめくったカード番号' + index + 'だよ');

      // 正解の場合
      {/* --------------------------------------------------------
        ① cards[firstIndex]
        1枚目のカード情報を取り出している。
        ② cards[firstIndex].name
        そのカードのキャラクター名を取り出している。
        ③ cards[index].name
        今タップした2枚目のカードのキャラクター名を取り出している。
        ④ ===
        2つの名前が同じか比較している。
       --------------------------------------------------------*/}
      if (cards[firstIndex].name === cards[index].name) {
        // 名前を取り出して一致の処理
        {/* --------------------------------------------------------
        ① ...matchedCards
        今まで正解したカード番号を全部コピーする。
        ② firstIndex
        今回正解した1枚目の番号を追加する。
        ③ index
        今回正解した2枚目の番号を追加する。
        --------------------------------------------------------*/}
        const newMatchedCards = [
          ...matchedCards,
          firstIndex,
          index,
        ];

        // 正解カードを記録
        setMatchedCards(newMatchedCards);

        console.log('揃ったカード数:', newMatchedCards.length);

        {/*--------------------------------------------------------*/}




        // 1秒後に正解カードを裏返す・判定を終了する
        setTimeout(() => {

          setOpenedCards([]); //2枚めくって入れた値を空に

          // 判定終了
          //trueの間は連続してカードをめくれないようにしてる
          isChecking.current = false; //false 再びカードをめくれるようにしてる

          // 全カードが揃ったらクリア画面へ
          // カードの数と正解カードの数が一致したらtrue
          if (newMatchedCards.length === cards.length) {
            setCurrentScreen('clear');
          }

        }, 1000);

      } else {
        // ↓↓↓↓　firstIndexとindex 1枚目と2枚目のカードが不一致だったら ↓↓↓↓　

        // 不正解なら1秒後に裏返す
        setTimeout(() => {

          setOpenedCards([]); // 2枚入れたのを空へ

          // 判定終了
          isChecking.current = false; // カード選択のロックを解除して、再び選択できるようにする

        }, 1000);
      }
    }
  };

  // ゲームをリセットする処理
  const resetGame = () => {

    setOpenedCards([]); // 選択中のカード番号（最大2枚）を空にする

    setMatchedCards([]); // 正解したカード番号を空にする

    isChecking.current = false; // カード選択のロックを解除する

  };

  return (
    <ImageBackground
      source={require('./assets/images/background.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.container}>

 {/* ------------------------------------------------------------------
 {currentScreen === 'title' ? (
          <Text style={styles.header}>
            a
          </Text>
) : currentScreen === 'game' ? (
          <Text style={styles.main}>
            b
          </Text>
) : (
          <Text style={styles.footer}>
            c
          </Text>
)}
------------------------------------------------------------------ */}

        <StatusBar barStyle="light-content" />

        {currentScreen === 'title' ? (
//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
          // タイトル画面
          <>
            <View style={styles.titleArea}>
              <Image
                source={require('./assets/images/title.png')}
                style={styles.titleImage}
                resizeMode="contain"
              />
            </View>

            <Pressable
              style={({ pressed }) => [
                styles.startButton,
                pressed && styles.startButtonPressed,
              ]}
              onPress={() => setCurrentScreen('game')}
            >
              <Image
                source={require('./assets/images/start-button.png')}
                style={styles.startButtonImage}
                resizeMode="contain"
              />
            </Pressable>
          </>
//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
        ) : currentScreen === 'game' ? (

          // ゲーム画面
          <>
            <Text style={styles.gameTitle}>
              神経衰弱
            </Text>

            <Text style={styles.pairCount}>
              残り {remainingPairs} ペア
            </Text>

            <View style={styles.cardGrid}>

              {/* --------------------------------------------------------
                cards配列の中身を1つずつ取り出して、カードを作る
                character：現在のキャラクター情報
                index：配列の番号（0から始まる）

                PHPのforeach ($cards as $index => $character) {
              --------------------------------------------------------*/}
              {cards.map((character, index) => {

                // 表になっているカードか確認
                const isOpened = openedCards.includes(index);

                // 正解して固定されたカードか確認
                const isMatched = matchedCards.includes(index);

                return (
                  <Pressable
                    key={index}
                    style={[
                      styles.card,

                      // 表になったカード
                      isOpened && styles.cardOpened,

                      // 正解して固定されたカード
                      isMatched && styles.cardMatched,
                    ]}
                    // index連番を引数として与える
                    onPress={() => handleCardPress(index)}
                  >
                  {isOpened || isMatched ? (
                    <Image
                      source={character.image}
                      style={styles.characterImage}
                      resizeMode="contain"
                    />
                  ) : (
                    <Text style={styles.cardText}>
                      ?
                    </Text>
                  )}
                  </Pressable>
                );
              })}
              {/* ここまで map foreach -----------------------------------------------*/}
            </View>

            <Pressable
              style={styles.backButton}
              onPress={() => {
                resetGame();
                setCurrentScreen('title');
              }}
            >
              <Text style={styles.backButtonText}>
                タイトルへ戻る
              </Text>
            </Pressable>
          </>
//-----------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------
        ) : (

          // クリア画面
          <View style={styles.clearArea}>

            <Text style={styles.clearTitle}>
              🎉 GAME CLEAR！
            </Text>

            <Text style={styles.clearMessage}>
              おめでとうございます！
            </Text>

            <Text style={styles.clearMessage}>
              16枚すべて揃いました！
            </Text>

            <Pressable
              style={styles.backButton}
              onPress={() => {
                resetGame();
                setCurrentScreen('game');
              }}
            >
              <Text style={styles.backButtonText}>
                もう一度遊ぶ
              </Text>
            </Pressable>

            <Pressable
              style={styles.backButton}
              onPress={() => {
                resetGame();
                setCurrentScreen('title');
              }}
            >
              <Text style={styles.backButtonText}>
                タイトルへ戻る
              </Text>
            </Pressable>

          </View>
        )}

      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
//------------------------------------------
header: {
  borderColor: '#E8758E',
  borderWidth: 1,
},
main: {
  borderColor: '#ff0',
  borderWidth: 1,
},
footer: {
  borderColor: 'blue',
  borderWidth: 1,
},
//------------------------------------------

// キャラクター画像
characterImage: {
  width: '100%',
  height: '100%',
},
  // クリア画面
  clearArea: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },

  clearTitle: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 30,
    textShadowColor: '#333333',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },

  clearMessage: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 15,
  },

  // 正解して固定されたカード
  cardMatched: {
    backgroundColor: '#F8B8C4',
    borderColor: '#E8758E',
    opacity: 0.8,
  },

  background: {
    flex: 1,
  },

  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },

  // タイトル画面
  titleArea: {
    width: '100%',
    alignItems: 'center',
    marginTop: 50,
  },

  titleImage: {
    width: '100%',
    height: 180,
  },

  startButton: {
    width: '85%',
    alignItems: 'center',
    marginTop: 'auto',
    marginBottom: 80,
  },

  startButtonImage: {
    width: '100%',
    height: 90,
  },

  startButtonPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.97 }],
  },

  // ゲーム画面
  gameTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 20,
    textShadowColor: '#333333',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },

  pairCount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 10,
    marginBottom: 20,
  },

  // 4×4カード配置
  cardGrid: {
    width: '94%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },

  // カード本体
  card: {
    width: '22%',
    aspectRatio: 0.72,
    backgroundColor: '#F2D6B3',
    borderWidth: 3,
    borderColor: '#8B6245',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    margin: '1%',
  },

  // 表になったカード
  cardOpened: {
    backgroundColor: '#FFFFFF',
    borderColor: '#D46A6A',
  },

  cardText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#8B6245',
  },

  backButton: {
    backgroundColor: '#8B6245',
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 20,
    marginTop: 25,
  },

  backButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default App;