-- Emotion Categories
INSERT INTO emotion_category (name, name_ko, description) VALUES
('JOY', '기쁨', '행복하고 즐거운 감정'),
('SADNESS', '슬픔', '우울하고 슬픈 감정'),
('ANGER', '분노', '화가 나고 짜증나는 감정'),
('ANXIETY', '불안', '걱정되고 불안한 감정'),
('CALM', '평온', '차분하고 편안한 감정'),
('EXCITEMENT', '설렘', '기대되고 두근거리는 감정')
ON CONFLICT DO NOTHING;

-- Survey Questions (7 questions)
INSERT INTO survey_question (question_text, question_type, order_index, options) VALUES
('오늘 하루를 색으로 표현한다면 어떤 색인가요?', 'SINGLE_CHOICE', 1, '["밝은 노랑 - 활기차고 긍정적", "차분한 파랑 - 평온하고 고요한", "붉은 빨강 - 열정적이거나 화가 나는", "어두운 회색 - 우울하거나 지친", "따뜻한 주황 - 설레고 기대되는", "초록 - 편안하고 안정적인"]'),
('지금 이 순간, 에너지 레벨은 어느 정도인가요?', 'SCALE', 2, '{"min": 1, "max": 10, "minLabel": "매우 낮음", "maxLabel": "매우 높음"}'),
('최근 가장 많이 느끼는 감정은 무엇인가요?', 'SINGLE_CHOICE', 3, '["기쁨/행복", "슬픔/우울", "분노/짜증", "불안/걱정", "평온/안정", "설렘/기대"]'),
('스트레스를 받을 때 주로 어떻게 하나요?', 'SINGLE_CHOICE', 4, '["혼자 조용히 있는다", "음악을 듣는다", "운동을 한다", "누군가와 이야기한다", "영상이나 콘텐츠를 본다", "잠을 잔다"]'),
('현재 마음의 편안함 정도를 표시해주세요.', 'SCALE', 5, '{"min": 1, "max": 10, "minLabel": "매우 불편함", "maxLabel": "매우 편안함"}'),
('지금 가장 원하는 것은 무엇인가요?', 'SINGLE_CHOICE', 6, '["위로와 공감", "동기부여와 에너지", "마음의 안정", "재미와 즐거움", "영감과 자극", "그냥 쉬고 싶다"]'),
('오늘의 기분을 자유롭게 표현해주세요.', 'FREE_TEXT', 7, null)
ON CONFLICT DO NOTHING;

-- Seed Content: QUOTES
INSERT INTO content (content_type, title, body, source_url, thumbnail_url, target_emotions, tags, created_at) VALUES
('QUOTE', '행복의 비밀', '행복은 완벽한 순간을 기다리는 것이 아니라, 불완전한 순간을 완벽하게 만드는 것이다.', null, null, 'JOY,CALM', '행복,긍정,마음', CURRENT_TIMESTAMP),
('QUOTE', '눈물의 의미', '눈물은 약함이 아니라, 너무 오래 강했던 증거다.', null, null, 'SADNESS', '위로,슬픔,공감', CURRENT_TIMESTAMP),
('QUOTE', '분노와 성장', '분노를 느끼는 것은 자연스러운 일이다. 중요한 것은 그 분노를 어떻게 다루느냐이다.', null, null, 'ANGER', '분노,성장,조절', CURRENT_TIMESTAMP),
('QUOTE', '불안에게', '불안은 미래에 대한 상상일 뿐, 현실이 아니다. 지금 이 순간에 집중하라.', null, null, 'ANXIETY', '불안,마음챙김,현재', CURRENT_TIMESTAMP),
('QUOTE', '고요한 힘', '고요함 속에서 가장 큰 힘이 자란다.', null, null, 'CALM', '평온,고요,내면', CURRENT_TIMESTAMP),
('QUOTE', '새로운 시작', '모든 위대한 일은 작은 설렘에서 시작된다.', null, null, 'EXCITEMENT', '설렘,시작,도전', CURRENT_TIMESTAMP),
('QUOTE', '오늘도 괜찮아', '잘하지 않아도 괜찮아. 오늘 하루를 살아낸 것만으로도 충분히 대단해.', null, null, 'SADNESS,ANXIETY', '위로,격려,자존감', CURRENT_TIMESTAMP),
('QUOTE', '감사의 힘', '감사할 수 있는 것을 찾으면, 행복은 자연스럽게 따라온다.', null, null, 'JOY,CALM', '감사,행복,긍정', CURRENT_TIMESTAMP),
('QUOTE', '용기란', '용기란 두려움이 없는 것이 아니라, 두려움보다 중요한 것이 있다고 판단하는 것이다.', null, null, 'ANXIETY,EXCITEMENT', '용기,도전,두려움', CURRENT_TIMESTAMP),
('QUOTE', '쉼의 가치', '쉬는 것도 일의 일부다. 멈춤은 포기가 아니라 재충전이다.', null, null, 'CALM,SADNESS', '쉼,휴식,재충전', CURRENT_TIMESTAMP),
('QUOTE', '별이 빛나는 밤', '가장 어두운 밤에 별이 가장 밝게 빛난다.', null, null, 'SADNESS,ANXIETY', '희망,위로,빛', CURRENT_TIMESTAMP),
('QUOTE', '작은 행복', '큰 행복을 찾지 마라. 작은 행복을 모으면 그것이 큰 행복이 된다.', null, null, 'JOY', '행복,일상,소소함', CURRENT_TIMESTAMP),
('QUOTE', '감정의 파도', '감정은 파도와 같다. 영원히 머물지 않는다. 그저 흘려보내라.', null, null, 'ANGER,ANXIETY', '감정,수용,흘러감', CURRENT_TIMESTAMP),
('QUOTE', '나만의 속도', '남과 비교하지 마라. 꽃은 저마다 피는 시기가 다르다.', null, null, 'ANXIETY,SADNESS', '비교,자존감,속도', CURRENT_TIMESTAMP),
('QUOTE', '웃음의 힘', '웃음은 최고의 치료제다. 오늘 한 번 크게 웃어보자.', null, null, 'JOY,EXCITEMENT', '웃음,치유,긍정', CURRENT_TIMESTAMP),
('QUOTE', '내면의 평화', '바깥 세상이 시끄러울수록, 내면의 고요함이 더 중요해진다.', null, null, 'CALM,ANXIETY', '평화,명상,내면', CURRENT_TIMESTAMP),
('QUOTE', '열정의 불꽃', '열정은 타오르는 불꽃과 같다. 꺼지지 않게 끊임없이 연료를 넣어라.', null, null, 'EXCITEMENT', '열정,동기부여,에너지', CURRENT_TIMESTAMP),
('QUOTE', '상처와 성장', '상처 받은 곳에서 더 강하게 자라난다.', null, null, 'SADNESS,ANGER', '성장,회복,강함', CURRENT_TIMESTAMP),
('QUOTE', '마음의 날씨', '마음에도 날씨가 있다. 비가 온 뒤에 무지개가 뜨듯, 힘든 시간 뒤에 좋은 날이 온다.', null, null, 'SADNESS,JOY', '희망,날씨,감정', CURRENT_TIMESTAMP),
('QUOTE', '지금 이 순간', '과거에 얽매이지 말고, 미래를 걱정하지 말고, 지금 이 순간을 살아라.', null, null, 'ANXIETY,CALM', '현재,마음챙김,집중', CURRENT_TIMESTAMP)
ON CONFLICT DO NOTHING;

-- Seed Content: VIDEOS (YouTube links - placeholder URLs)
INSERT INTO content (content_type, title, body, source_url, thumbnail_url, target_emotions, tags, created_at) VALUES
('VIDEO', '마음이 편안해지는 자연 소리', '숲속 새소리와 시냇물 소리로 마음의 안정을 찾아보세요.', 'https://www.youtube.com/watch?v=nature_sounds_1', null, 'CALM,ANXIETY', '자연,ASMR,힐링', CURRENT_TIMESTAMP),
('VIDEO', '동기부여 영상 - 포기하지 마세요', '힘든 시간을 이겨내는 사람들의 이야기', 'https://www.youtube.com/watch?v=motivation_1', null, 'SADNESS,ANGER', '동기부여,극복,희망', CURRENT_TIMESTAMP),
('VIDEO', '기분 좋아지는 강아지 영상 모음', '귀여운 강아지들이 당신의 하루를 밝혀줄 거예요.', 'https://www.youtube.com/watch?v=puppy_compilation', null, 'JOY,EXCITEMENT', '강아지,귀여움,힐링', CURRENT_TIMESTAMP),
('VIDEO', '5분 명상 - 불안 해소', '짧은 명상으로 불안한 마음을 달래보세요.', 'https://www.youtube.com/watch?v=meditation_5min', null, 'ANXIETY,CALM', '명상,마음챙김,호흡', CURRENT_TIMESTAMP),
('VIDEO', '감성 피아노 음악 1시간', '잔잔한 피아노 선율로 마음을 달래보세요.', 'https://www.youtube.com/watch?v=piano_1hour', null, 'SADNESS,CALM', '피아노,음악,감성', CURRENT_TIMESTAMP),
('VIDEO', '에너지 넘치는 운동 플레이리스트', '신나는 음악과 함께 스트레스를 날려버리세요.', 'https://www.youtube.com/watch?v=workout_playlist', null, 'ANGER,EXCITEMENT', '운동,음악,에너지', CURRENT_TIMESTAMP),
('VIDEO', '따뜻한 위로가 되는 단편 애니메이션', '마음이 따뜻해지는 짧은 애니메이션을 감상하세요.', 'https://www.youtube.com/watch?v=animation_warm', null, 'SADNESS,JOY', '애니메이션,위로,감동', CURRENT_TIMESTAMP),
('VIDEO', '세계 여행 브이로그 - 아이슬란드', '광활한 자연 속에서 영감을 받아보세요.', 'https://www.youtube.com/watch?v=iceland_vlog', null, 'EXCITEMENT,CALM', '여행,자연,아이슬란드', CURRENT_TIMESTAMP),
('VIDEO', '재미있는 실패 모음 영상', '웃음으로 스트레스를 날려버리세요.', 'https://www.youtube.com/watch?v=funny_fails', null, 'JOY,ANGER', '유머,웃음,스트레스해소', CURRENT_TIMESTAMP),
('VIDEO', '잠이 오는 비 소리 ASMR', '빗소리를 들으며 편안하게 잠들어보세요.', 'https://www.youtube.com/watch?v=rain_asmr', null, 'CALM,ANXIETY', 'ASMR,비소리,수면', CURRENT_TIMESTAMP)
ON CONFLICT DO NOTHING;

-- Seed Content: PHOTOS (Unsplash placeholder URLs)
INSERT INTO content (content_type, title, body, source_url, thumbnail_url, target_emotions, tags, created_at) VALUES
('PHOTO', '황금빛 일출', '새로운 하루의 시작을 알리는 따뜻한 일출 풍경', 'https://unsplash.com/photos/sunrise_golden', 'https://images.unsplash.com/photo-sunrise', 'JOY,EXCITEMENT', '일출,자연,시작', CURRENT_TIMESTAMP),
('PHOTO', '고요한 호수', '잔잔한 호수 위에 비친 하늘의 풍경', 'https://unsplash.com/photos/calm_lake', 'https://images.unsplash.com/photo-lake', 'CALM', '호수,평온,자연', CURRENT_TIMESTAMP),
('PHOTO', '비 오는 창가', '빗방울이 맺힌 창문 너머의 도시 풍경', 'https://unsplash.com/photos/rainy_window', 'https://images.unsplash.com/photo-rain', 'SADNESS,CALM', '비,감성,도시', CURRENT_TIMESTAMP),
('PHOTO', '별이 가득한 밤하늘', '끝없이 펼쳐진 은하수와 별들', 'https://unsplash.com/photos/starry_night', 'https://images.unsplash.com/photo-stars', 'CALM,EXCITEMENT', '별,밤하늘,우주', CURRENT_TIMESTAMP),
('PHOTO', '활짝 핀 벚꽃', '봄바람에 흩날리는 분홍빛 벚꽃', 'https://unsplash.com/photos/cherry_blossom', 'https://images.unsplash.com/photo-cherry', 'JOY,EXCITEMENT', '벚꽃,봄,꽃', CURRENT_TIMESTAMP),
('PHOTO', '눈 덮인 산', '하얀 눈으로 뒤덮인 장엄한 산맥', 'https://unsplash.com/photos/snowy_mountain', 'https://images.unsplash.com/photo-mountain', 'CALM,ANXIETY', '산,눈,자연', CURRENT_TIMESTAMP),
('PHOTO', '따뜻한 커피 한 잔', '김이 모락모락 나는 따뜻한 커피', 'https://unsplash.com/photos/warm_coffee', 'https://images.unsplash.com/photo-coffee', 'CALM,JOY', '커피,따뜻함,일상', CURRENT_TIMESTAMP),
('PHOTO', '해질녘 바다', '노을이 물드는 바다 위의 실루엣', 'https://unsplash.com/photos/sunset_ocean', 'https://images.unsplash.com/photo-sunset', 'SADNESS,CALM', '바다,노을,감성', CURRENT_TIMESTAMP),
('PHOTO', '숲속 오솔길', '나무들 사이로 빛이 스며드는 숲길', 'https://unsplash.com/photos/forest_path', 'https://images.unsplash.com/photo-forest', 'CALM,JOY', '숲,산책,힐링', CURRENT_TIMESTAMP),
('PHOTO', '무지개', '비가 온 뒤 하늘에 걸린 선명한 무지개', 'https://unsplash.com/photos/rainbow', 'https://images.unsplash.com/photo-rainbow', 'JOY,SADNESS', '무지개,희망,자연', CURRENT_TIMESTAMP)
ON CONFLICT DO NOTHING;
