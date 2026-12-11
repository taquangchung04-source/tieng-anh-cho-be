export type GradeLevel = 1 | 2 | 3 | 4 | 5;

export type QuestionType = 'listen-image' | 'image-word' | 'fill-blank' | 'sentence-build';

export interface QuestionOption {
  id: string;
  label: string;
  emoji?: string;
  sublabel?: string;
}

export interface Question {
  id: string;
  type: QuestionType;
  skill: 'listening' | 'vocabulary' | 'grammar' | 'reading';
  promptVi: string;
  audioText: string;
  visualEmoji?: string;
  sentenceWithBlank?: string;
  options?: QuestionOption[];
  correctOptionId?: string;
  // For sentence-build
  wordBank?: string[];
  correctSentence?: string;
  hintVi: string;
  explanationVi: string;
}

export interface Lesson {
  id: string;
  dayNumber: number;
  title: string;
  topic: string;
  unitTag: string;
  isGift?: boolean;
  rewardCoins: number;
  questions: Question[];
}

export interface Region {
  id: string;
  grade: GradeLevel;
  order: number;
  name: string;
  subtitle: string;
  themeColor: string;
  badgeEmoji: string;
  lessons: Lesson[];
}

export interface StickerItem {
  id: string;
  name: string;
  emoji: string;
  regionName: string;
  price: number;
  englishWord: string;
}

export interface MascotOutfit {
  id: string;
  name: string;
  emoji: string;
  price: number;
  description: string;
}

export interface ExamItem {
  id: string;
  category: 'sgk' | 'cambridge';
  title: string;
  subtitle: string;
  gradeRange: string;
  durationMin: number;
  questionCount: number;
  badge: string;
  questions: Question[];
}

export const GRADE_INFO: Record<
  GradeLevel,
  { label: string; subtitle: string; cambridgeTarget: string; color: string }
> = {
  1: {
    label: 'Lớp 1',
    subtitle: 'SGK Global Success 1 · Làm quen âm & từ vựng',
    cambridgeTarget: 'Pre-Starters',
    color: '#10b981',
  },
  2: {
    label: 'Lớp 2',
    subtitle: 'SGK Global Success 2 · Phonics & Giao tiếp cơ bản',
    cambridgeTarget: 'Pre-Starters',
    color: '#0ea5e9',
  },
  3: {
    label: 'Lớp 3',
    subtitle: 'SGK Global Success 3 · Mẫu câu & Hội thoại',
    cambridgeTarget: 'Cambridge Starters',
    color: '#f59e0b',
  },
  4: {
    label: 'Lớp 4',
    subtitle: 'SGK Global Success 4 · Ngữ pháp & Đọc hiểu',
    cambridgeTarget: 'Cambridge Movers',
    color: '#ec4899',
  },
  5: {
    label: 'Lớp 5',
    subtitle: 'SGK Global Success 5 · Giao tiếp & Luyện thi',
    cambridgeTarget: 'Cambridge Flyers',
    color: '#8b5cf6',
  },
};

export const REGIONS_BY_GRADE: Record<GradeLevel, Region[]> = {
  1: [
    {
      id: 'g1-r1',
      grade: 1,
      order: 1,
      name: 'Vùng 1 · Khu Rừng Chào Hỏi',
      subtitle: 'Unit 1–2: Chữ cái B, C & Đồ vật quanh bé',
      themeColor: '#10b981',
      badgeEmoji: '🌲',
      lessons: [
        {
          id: 'g1-d1',
          dayNumber: 1,
          title: 'Ngày 1: Xin chào & Quả bóng',
          topic: 'Unit 1: In the school playground',
          unitTag: 'Unit 1',
          rewardCoins: 30,
          questions: [
            {
              id: 'g1-d1-q1',
              type: 'listen-image',
              skill: 'listening',
              promptVi: 'Nghe và chọn đúng đồ vật nhé!',
              audioText: 'Ball',
              options: [
                { id: 'a', label: 'Ball', emoji: '⚽', sublabel: 'Quả bóng' },
                { id: 'b', label: 'Book', emoji: '📘', sublabel: 'Quyển sách' },
                { id: 'c', label: 'Bike', emoji: '🚲', sublabel: 'Xe đạp' },
                { id: 'd', label: 'Bag', emoji: '🎒', sublabel: 'Cặp sách' },
              ],
              correctOptionId: 'a',
              hintVi: 'Lắng nghe âm đầu /b/ — thứ bé hay đá trên sân cỏ đó!',
              explanationVi: '"Ball" có nghĩa là quả bóng (⚽).',
            },
            {
              id: 'g1-d1-q2',
              type: 'image-word',
              skill: 'vocabulary',
              promptVi: 'Đây là gì bằng tiếng Anh?',
              audioText: 'Book',
              visualEmoji: '📘',
              options: [
                { id: 'a', label: 'Bike' },
                { id: 'b', label: 'Book' },
                { id: 'c', label: 'Ball' },
                { id: 'd', label: 'Cat' },
              ],
              correctOptionId: 'b',
              hintVi: 'Bé mở ra để đọc bài mỗi ngày, bắt đầu bằng chữ B.',
              explanationVi: '"Book" là quyển sách (📘).',
            },
            {
              id: 'g1-d1-q3',
              type: 'listen-image',
              skill: 'listening',
              promptVi: 'Bé nghe thấy từ nào?',
              audioText: 'Bike',
              options: [
                { id: 'a', label: 'Car', emoji: '🚗', sublabel: 'Ô tô' },
                { id: 'b', label: 'Bike', emoji: '🚲', sublabel: 'Xe đạp' },
                { id: 'c', label: 'Cup', emoji: '🥤', sublabel: 'Cái cốc' },
                { id: 'd', label: 'Cake', emoji: '🎂', sublabel: 'Bánh kem' },
              ],
              correctOptionId: 'b',
              hintVi: 'Phương tiện có 2 bánh để bé đạp đi chơi!',
              explanationVi: '"Bike" là xe đạp (🚲).',
            },
            {
              id: 'g1-d1-q4',
              type: 'fill-blank',
              skill: 'grammar',
              promptVi: 'Chọn câu chào bạn khi mới gặp:',
              audioText: 'Hi, I am Bill.',
              visualEmoji: '👋',
              sentenceWithBlank: '___, I am Bill!',
              options: [
                { id: 'a', label: 'Hi' },
                { id: 'b', label: 'Bye' },
                { id: 'c', label: 'Ball' },
                { id: 'd', label: 'Book' },
              ],
              correctOptionId: 'a',
              hintVi: 'Khi gặp bạn mới, mình nói "Xin chào" là Hi hoặc Hello.',
              explanationVi: '"Hi, I am Bill!" nghĩa là "Chào bạn, mình là Bill!".',
            },
          ],
        },
        {
          id: 'g1-d2',
          dayNumber: 2,
          title: 'Ngày 2: Bữa tiệc âm /k/',
          topic: 'Unit 2: In the dining room',
          unitTag: 'Unit 2',
          rewardCoins: 30,
          questions: [
            {
              id: 'g1-d2-q1',
              type: 'listen-image',
              skill: 'listening',
              promptVi: 'Nghe và chọn đúng hình nhé!',
              audioText: 'Cake',
              options: [
                { id: 'a', label: 'Cat', emoji: '🐱', sublabel: 'Con mèo' },
                { id: 'b', label: 'Cake', emoji: '🎂', sublabel: 'Bánh kem' },
                { id: 'c', label: 'Car', emoji: '🚗', sublabel: 'Ô tô' },
                { id: 'd', label: 'Cup', emoji: '☕', sublabel: 'Cái cốc' },
              ],
              correctOptionId: 'b',
              hintVi: 'Món ăn ngọt bé thường thổi nến ngày sinh nhật!',
              explanationVi: '"Cake" là bánh ngọt / bánh kem (🎂).',
            },
            {
              id: 'g1-d2-q2',
              type: 'image-word',
              skill: 'vocabulary',
              promptVi: 'Chú thú cưng này tiếng Anh là gì?',
              audioText: 'Cat',
              visualEmoji: '🐱',
              options: [
                { id: 'a', label: 'Cup' },
                { id: 'b', label: 'Car' },
                { id: 'c', label: 'Cat' },
                { id: 'd', label: 'Dog' },
              ],
              correctOptionId: 'c',
              hintVi: 'Chú mèo kêu "Meow", bắt đầu bằng chữ C.',
              explanationVi: '"Cat" là con mèo (🐱).',
            },
            {
              id: 'g1-d2-q3',
              type: 'sentence-build',
              skill: 'grammar',
              promptVi: 'Ghép thành câu: "Mình có một chiếc ô tô"',
              audioText: 'I have a car',
              visualEmoji: '🚗',
              wordBank: ['car', 'I', 'a', 'have'],
              correctSentence: 'I have a car',
              hintVi: 'Bắt đầu bằng "I" (mình), tiếp theo là "have" (có).',
              explanationVi: '"I have a car." nghĩa là "Mình có một chiếc ô tô."',
            },
          ],
        },
        {
          id: 'g1-d3',
          dayNumber: 3,
          title: 'Ngày 3: Quà tặng ôn tập Vùng 1',
          topic: 'Review Unit 1–2',
          unitTag: 'Ôn tập',
          isGift: true,
          rewardCoins: 50,
          questions: [
            {
              id: 'g1-d3-q1',
              type: 'listen-image',
              skill: 'listening',
              promptVi: 'Nghe thật kỹ và chọn đúng hình!',
              audioText: 'Cup',
              options: [
                { id: 'a', label: 'Cup', emoji: '🥤', sublabel: 'Cái cốc' },
                { id: 'b', label: 'Ball', emoji: '⚽', sublabel: 'Quả bóng' },
                { id: 'c', label: 'Cat', emoji: '🐱', sublabel: 'Con mèo' },
                { id: 'd', label: 'Bike', emoji: '🚲', sublabel: 'Xe đạp' },
              ],
              correctOptionId: 'a',
              hintVi: 'Vật dùng để uống nước mỗi ngày.',
              explanationVi: '"Cup" là cái cốc / cái tách (🥤).',
            },
            {
              id: 'g1-d3-q2',
              type: 'sentence-build',
              skill: 'grammar',
              promptVi: 'Ghép thành câu: "Mình có một quyển sách"',
              audioText: 'I have a book',
              visualEmoji: '📘',
              wordBank: ['book', 'a', 'have', 'I'],
              correctSentence: 'I have a book',
              hintVi: 'Thứ tự: I → have → a → book.',
              explanationVi: '"I have a book." = Mình có một quyển sách.',
            },
          ],
        },
      ],
    },
    {
      id: 'g1-r2',
      grade: 1,
      order: 2,
      name: 'Vùng 2 · Đảo Muông Thú',
      subtitle: 'Unit 3–4: Quả táo, Con vịt & Cửa hàng phố',
      themeColor: '#0ea5e9',
      badgeEmoji: '🏝️',
      lessons: [
        {
          id: 'g1-d4',
          dayNumber: 4,
          title: 'Ngày 4: Quả táo & Con vịt',
          topic: 'Unit 3–4: Apple, Bag, Duck, Dog',
          unitTag: 'Unit 3',
          rewardCoins: 35,
          questions: [
            {
              id: 'g1-d4-q1',
              type: 'listen-image',
              skill: 'listening',
              promptVi: 'Bé nghe thấy từ gì nào?',
              audioText: 'Apple',
              options: [
                { id: 'a', label: 'Apple', emoji: '🍎', sublabel: 'Quả táo' },
                { id: 'b', label: 'Duck', emoji: '🦆', sublabel: 'Con vịt' },
                { id: 'c', label: 'Dog', emoji: '🐶', sublabel: 'Con chó' },
                { id: 'd', label: 'Hat', emoji: '👒', sublabel: 'Cái mũ' },
              ],
              correctOptionId: 'a',
              hintVi: 'Một loại quả màu đỏ, giòn và ngọt!',
              explanationVi: '"Apple" là quả táo (🍎).',
            },
            {
              id: 'g1-d4-q2',
              type: 'image-word',
              skill: 'vocabulary',
              promptVi: 'Chú vịt tiếng Anh là gì?',
              audioText: 'Duck',
              visualEmoji: '🦆',
              options: [
                { id: 'a', label: 'Dog' },
                { id: 'b', label: 'Duck' },
                { id: 'c', label: 'Desk' },
                { id: 'd', label: 'Door' },
              ],
              correctOptionId: 'b',
              hintVi: 'Bắt đầu bằng chữ D, biết bơi dưới ao!',
              explanationVi: '"Duck" là con vịt (🦆).',
            },
          ],
        },
      ],
    },
  ],

  2: [
    {
      id: 'g2-r1',
      grade: 2,
      order: 1,
      name: 'Vùng 1 · Bữa Tiệc Sinh Nhật',
      subtitle: 'Unit 1–2: Món ăn & Sân sau nhà bé',
      themeColor: '#0ea5e9',
      badgeEmoji: '🎉',
      lessons: [
        {
          id: 'g2-d1',
          dayNumber: 1,
          title: 'Ngày 1: Pizza, Popcorn & Pasta',
          topic: 'Unit 1: At my birthday party',
          unitTag: 'Unit 1',
          rewardCoins: 35,
          questions: [
            {
              id: 'g2-d1-q1',
              type: 'listen-image',
              skill: 'listening',
              promptVi: 'Nghe và chọn món ăn đúng nhé!',
              audioText: 'Popcorn',
              options: [
                { id: 'a', label: 'Pizza', emoji: '🍕', sublabel: 'Bánh pizza' },
                { id: 'b', label: 'Popcorn', emoji: '🍿', sublabel: 'Bỏng ngô' },
                { id: 'c', label: 'Pasta', emoji: '🍝', sublabel: 'Mì Ý' },
                { id: 'd', label: 'Cake', emoji: '🎂', sublabel: 'Bánh kem' },
              ],
              correctOptionId: 'b',
              hintVi: 'Món ăn giòn tan bé hay ăn khi xem phim!',
              explanationVi: '"Popcorn" là bỏng ngô (🍿).',
            },
            {
              id: 'g2-d1-q2',
              type: 'sentence-build',
              skill: 'grammar',
              promptVi: 'Ghép thành câu: "Bánh pizza rất ngon"',
              audioText: 'The pizza is yummy',
              visualEmoji: '🍕',
              wordBank: ['yummy', 'The', 'is', 'pizza'],
              correctSentence: 'The pizza is yummy',
              hintVi: 'Bắt đầu bằng "The pizza", sau đó đến "is yummy".',
              explanationVi: '"The pizza is yummy." = Bánh pizza thật ngon!',
            },
            {
              id: 'g2-d1-q3',
              type: 'fill-blank',
              skill: 'vocabulary',
              promptVi: 'Điền từ còn thiếu để nói "Mình thích mì Ý":',
              audioText: 'I like pasta',
              visualEmoji: '🍝',
              sentenceWithBlank: 'I ___ pasta.',
              options: [
                { id: 'a', label: 'like' },
                { id: 'b', label: 'fly' },
                { id: 'c', label: 'ride' },
                { id: 'd', label: 'swim' },
              ],
              correctOptionId: 'a',
              hintVi: 'Động từ có nghĩa là "thích".',
              explanationVi: '"I like pasta." = Mình thích mì Ý.',
            },
          ],
        },
      ],
    },
  ],

  3: [
    {
      id: 'g3-r1',
      grade: 3,
      order: 1,
      name: 'Vùng 1 · Ngôi Trường Mới',
      subtitle: 'Unit 1–3: Chào hỏi, Tên tuổi & Bạn bè',
      themeColor: '#f59e0b',
      badgeEmoji: '🏫',
      lessons: [
        {
          id: 'g3-d1',
          dayNumber: 1,
          title: 'Ngày 1: Làm quen bạn mới',
          topic: 'Unit 1: Hello & How are you?',
          unitTag: 'Unit 1',
          rewardCoins: 40,
          questions: [
            {
              id: 'g3-d1-q1',
              type: 'fill-blank',
              skill: 'grammar',
              promptVi: 'Chọn câu trả lời phù hợp khi bạn hỏi: "How are you?"',
              audioText: 'Fine, thank you.',
              visualEmoji: '😊',
              sentenceWithBlank: '___, thank you.',
              options: [
                { id: 'a', label: 'Fine' },
                { id: 'b', label: 'Eight' },
                { id: 'c', label: 'Book' },
                { id: 'd', label: 'Blue' },
              ],
              correctOptionId: 'a',
              hintVi: 'Khi khỏe, mình trả lời "Fine, thank you" (Mình khỏe, cảm ơn).',
              explanationVi: '"Fine, thank you." là cách đáp lại lịch sự khi được hỏi thăm sức khỏe.',
            },
            {
              id: 'g3-d1-q2',
              type: 'sentence-build',
              skill: 'grammar',
              promptVi: 'Ghép thành câu hỏi tên: "Tên bạn là gì?"',
              audioText: 'What is your name?',
              visualEmoji: '🗣️',
              wordBank: ['name?', 'your', 'What', 'is'],
              correctSentence: 'What is your name?',
              hintVi: 'Từ để hỏi "What" luôn đứng đầu câu.',
              explanationVi: '"What is your name?" = Tên bạn là gì?',
            },
            {
              id: 'g3-d1-q3',
              type: 'listen-image',
              skill: 'listening',
              promptVi: 'Nghe tuổi của bạn nhỏ và chọn số đúng!',
              audioText: 'I am eight years old.',
              options: [
                { id: 'a', label: '6 tuổi', emoji: '6️⃣' },
                { id: 'b', label: '7 tuổi', emoji: '7️⃣' },
                { id: 'c', label: '8 tuổi', emoji: '8️⃣' },
                { id: 'd', label: '9 tuổi', emoji: '9️⃣' },
              ],
              correctOptionId: 'c',
              hintVi: 'Nghe kỹ từ "eight" nhé!',
              explanationVi: '"I am eight years old." nghĩa là "Mình 8 tuổi."',
            },
          ],
        },
      ],
    },
  ],

  4: [
    {
      id: 'g4-r1',
      grade: 4,
      order: 1,
      name: 'Vùng 1 · Vòng Quanh Thế Giới',
      subtitle: 'Unit 1–2: Quốc gia, Thời gian & Thói quen',
      themeColor: '#ec4899',
      badgeEmoji: '🌍',
      lessons: [
        {
          id: 'g4-d1',
          dayNumber: 1,
          title: 'Ngày 1: Bạn đến từ đâu?',
          topic: 'Unit 1: My friends (Countries)',
          unitTag: 'Unit 1',
          rewardCoins: 45,
          questions: [
            {
              id: 'g4-d1-q1',
              type: 'fill-blank',
              skill: 'grammar',
              promptVi: 'Hoàn thành câu hỏi quê quán:',
              audioText: 'Where are you from?',
              visualEmoji: '🗺️',
              sentenceWithBlank: '___ are you from?',
              options: [
                { id: 'a', label: 'Where' },
                { id: 'b', label: 'When' },
                { id: 'c', label: 'Who' },
                { id: 'd', label: 'What' },
              ],
              correctOptionId: 'a',
              hintVi: 'Từ để hỏi địa điểm / nơi chốn là "Where".',
              explanationVi: '"Where are you from?" = Bạn đến từ đâu?',
            },
            {
              id: 'g4-d1-q2',
              type: 'listen-image',
              skill: 'listening',
              promptVi: 'Nghe và chọn quốc gia của bạn Minh:',
              audioText: 'I am from Vietnam.',
              options: [
                { id: 'a', label: 'Vietnam', emoji: '🇻🇳' },
                { id: 'b', label: 'Japan', emoji: '🇯🇵' },
                { id: 'c', label: 'Australia', emoji: '🇦🇺' },
                { id: 'd', label: 'Britain', emoji: '🇬🇧' },
              ],
              correctOptionId: 'a',
              hintVi: 'Đất nước thân yêu của chúng ta!',
              explanationVi: '"I am from Vietnam." = Mình đến từ Việt Nam.',
            },
            {
              id: 'g4-d1-q3',
              type: 'sentence-build',
              skill: 'grammar',
              promptVi: 'Ghép câu: "Mình thức dậy lúc 6 giờ"',
              audioText: 'I get up at six',
              visualEmoji: '⏰',
              wordBank: ['six', 'get', 'I', 'at', 'up'],
              correctSentence: 'I get up at six',
              hintVi: 'Cụm từ "thức dậy" là "get up".',
              explanationVi: '"I get up at six." = Mình thức dậy lúc 6 giờ.',
            },
          ],
        },
      ],
    },
  ],

  5: [
    {
      id: 'g5-r1',
      grade: 5,
      order: 1,
      name: 'Vùng 1 · Chuyến Du Hành Tương Lai',
      subtitle: 'Unit 1–3: Giới thiệu bản thân, Ngôi nhà & Bạn ngoại quốc',
      themeColor: '#8b5cf6',
      badgeEmoji: '🚀',
      lessons: [
        {
          id: 'g5-d1',
          dayNumber: 1,
          title: 'Ngày 1: Sở thích & Ước mơ',
          topic: 'Unit 1: All about me!',
          unitTag: 'Unit 1',
          rewardCoins: 50,
          questions: [
            {
              id: 'g5-d1-q1',
              type: 'fill-blank',
              skill: 'grammar',
              promptVi: 'Hoàn thành câu hỏi về món ăn yêu thích:',
              audioText: 'What is your favourite food?',
              visualEmoji: '🍜',
              sentenceWithBlank: 'What is your ___ food?',
              options: [
                { id: 'a', label: 'favourite' },
                { id: 'b', label: 'live' },
                { id: 'c', label: 'class' },
                { id: 'd', label: 'dolphin' },
              ],
              correctOptionId: 'a',
              hintVi: 'Tính từ có nghĩa là "yêu thích nhất".',
              explanationVi: '"What is your favourite food?" = Món ăn yêu thích của bạn là gì?',
            },
            {
              id: 'g5-d1-q2',
              type: 'sentence-build',
              skill: 'grammar',
              promptVi: 'Ghép câu: "Mình sống ở một ngôi nhà lớn"',
              audioText: 'I live in a big house',
              visualEmoji: '🏡',
              wordBank: ['house', 'in', 'big', 'I', 'a', 'live'],
              correctSentence: 'I live in a big house',
              hintVi: 'Cấu trúc: I live in + a + tính từ + danh từ.',
              explanationVi: '"I live in a big house." = Mình sống trong một ngôi nhà lớn.',
            },
            {
              id: 'g5-d1-q3',
              type: 'listen-image',
              skill: 'listening',
              promptVi: 'Nghe con vật yêu thích và chọn đúng nhé!',
              audioText: 'My favourite animal is a dolphin.',
              options: [
                { id: 'a', label: 'Dolphin', emoji: '🐬', sublabel: 'Cá heo' },
                { id: 'b', label: 'Tiger', emoji: '🐯', sublabel: 'Con hổ' },
                { id: 'c', label: 'Panda', emoji: '🐼', sublabel: 'Gấu trúc' },
                { id: 'd', label: 'Elephant', emoji: '🐘', sublabel: 'Con voi' },
              ],
              correctOptionId: 'a',
              hintVi: 'Loài vật thông minh sống dưới đại dương!',
              explanationVi: '"Dolphin" là cá heo (🐬).',
            },
          ],
        },
      ],
    },
  ],
};

export interface SpeedVocabWord {
  word: string;
  vi: string;
  emoji: string;
  minGrade: GradeLevel;
}

export const SPEED_VOCAB_BANK: SpeedVocabWord[] = [
  { word: 'Apple', vi: 'Quả táo', emoji: '🍎', minGrade: 1 },
  { word: 'Ball', vi: 'Quả bóng', emoji: '⚽', minGrade: 1 },
  { word: 'Cat', vi: 'Con mèo', emoji: '🐱', minGrade: 1 },
  { word: 'Dog', vi: 'Con chó', emoji: '🐶', minGrade: 1 },
  { word: 'Book', vi: 'Quyển sách', emoji: '📘', minGrade: 1 },
  { word: 'Bike', vi: 'Xe đạp', emoji: '🚲', minGrade: 1 },
  { word: 'Cake', vi: 'Bánh kem', emoji: '🎂', minGrade: 1 },
  { word: 'Duck', vi: 'Con vịt', emoji: '🦆', minGrade: 1 },
  { word: 'Pizza', vi: 'Bánh pizza', emoji: '🍕', minGrade: 2 },
  { word: 'Popcorn', vi: 'Bỏng ngô', emoji: '🍿', minGrade: 2 },
  { word: 'Sun', vi: 'Mặt trời', emoji: '☀️', minGrade: 1 },
  { word: 'Star', vi: 'Ngôi sao', emoji: '⭐', minGrade: 1 },
  { word: 'Dolphin', vi: 'Cá heo', emoji: '🐬', minGrade: 3 },
  { word: 'Rocket', vi: 'Tên lửa', emoji: '🚀', minGrade: 3 },
  { word: 'School', vi: 'Trường học', emoji: '🏫', minGrade: 3 },
  { word: 'Clock', vi: 'Đồng hồ', emoji: '⏰', minGrade: 3 },
];

export const STICKERS_CATALOG: StickerItem[] = [
  { id: 'st-fox', name: 'Cú Thám Hiểm', emoji: '🦉', regionName: 'Vùng 1', price: 20, englishWord: 'Owl' },
  { id: 'st-ball', name: 'Bóng Vàng', emoji: '⚽', regionName: 'Vùng 1', price: 20, englishWord: 'Ball' },
  { id: 'st-cat', name: 'Mèo Mướp', emoji: '🐱', regionName: 'Vùng 1', price: 20, englishWord: 'Cat' },
  { id: 'st-apple', name: 'Táo Đỏ', emoji: '🍎', regionName: 'Vùng 2', price: 25, englishWord: 'Apple' },
  { id: 'st-duck', name: 'Vịt Vàng', emoji: '🦆', regionName: 'Vùng 2', price: 25, englishWord: 'Duck' },
  { id: 'st-dolphin', name: 'Cá Heo Xanh', emoji: '🐬', regionName: 'Vùng 2', price: 30, englishWord: 'Dolphin' },
  { id: 'st-rocket', name: 'Tên Lửa', emoji: '🚀', regionName: 'Vùng 3', price: 40, englishWord: 'Rocket' },
  { id: 'st-crown', name: 'Vương Miện', emoji: '👑', regionName: 'Vùng 3', price: 50, englishWord: 'Crown' },
];

export const MASCOT_OUTFITS: MascotOutfit[] = [
  { id: 'safari-hat', name: 'Mũ Thám Hiểm', emoji: '🤠', price: 0, description: 'Trang bị mặc định của Cú Thám Hiểm' },
  { id: 'glasses', name: 'Kính Học Giả', emoji: '🤓', price: 40, description: 'Tăng phong thái siêu sao tiếng Anh' },
  { id: 'crown', name: 'Vương Miện Vàng', emoji: '👑', price: 80, description: 'Dành cho nhà vô địch Starters' },
  { id: 'astronaut', name: 'Mũ Phi Hành Gia', emoji: '🧑‍🚀', price: 120, description: 'Sẵn sàng chinh phục Lớp 5!' },
];

export const EXAMS_CATALOG: ExamItem[] = [
  {
    id: 'exam-sgk-hk1',
    category: 'sgk',
    title: 'Đề thi Giữa kì 1 (SGK Global Success)',
    subtitle: 'Tổng hợp Nghe, Từ vựng & Mẫu câu trọng tâm',
    gradeRange: 'Lớp 1–5',
    durationMin: 15,
    questionCount: 4,
    badge: 'SGK',
    questions: REGIONS_BY_GRADE[1][0].lessons[0].questions,
  },
  {
    id: 'exam-cambridge-starters',
    category: 'cambridge',
    title: 'Cambridge Pre-A1 Starters (Luyện nhanh)',
    subtitle: 'Listening + Reading & Writing theo chuẩn Cambridge',
    gradeRange: 'Lớp 2–3',
    durationMin: 15,
    questionCount: 3,
    badge: 'Starters',
    questions: REGIONS_BY_GRADE[3][0].lessons[0].questions,
  },
  {
    id: 'exam-cambridge-movers',
    category: 'cambridge',
    title: 'Cambridge A1 Movers (Luyện nhanh)',
    subtitle: 'Giao tiếp quốc tế, thời gian & đọc hiểu ngắn',
    gradeRange: 'Lớp 4',
    durationMin: 20,
    questionCount: 3,
    badge: 'Movers',
    questions: REGIONS_BY_GRADE[4][0].lessons[0].questions,
  },
  {
    id: 'exam-cambridge-flyers',
    category: 'cambridge',
    title: 'Cambridge A2 Flyers (Luyện nhanh)',
    subtitle: 'Sắp xếp câu nâng cao & từ vựng mở rộng',
    gradeRange: 'Lớp 5',
    durationMin: 20,
    questionCount: 3,
    badge: 'Flyers',
    questions: REGIONS_BY_GRADE[5][0].lessons[0].questions,
  },
];
