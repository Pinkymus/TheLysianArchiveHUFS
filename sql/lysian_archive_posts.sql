USE lysian_archive;
SET NAMES utf8mb4;
SET time_zone = '+00:00';

CREATE TABLE posts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    parent_id INT DEFAULT NULL,
    title VARCHAR(255) DEFAULT NULL,
    content TEXT NOT NULL,
    img TEXT DEFAULT NULL,
    likes INT UNSIGNED NOT NULL DEFAULT 0,
    created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (parent_id) REFERENCES posts(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

START TRANSACTION;

-- Preserve existing users and passwords. New seed authors cannot log in
-- until a real password hash is assigned to them.

INSERT INTO users (username, display_name, password_hash)
SELECT 'Ale123', 'Ale123', '!disabled-seed-account'
WHERE NOT EXISTS (SELECT 1 FROM users WHERE username = 'Ale123');

INSERT INTO users (username, display_name, password_hash)
SELECT 'BookWyrm42', 'BookWyrm42', '!disabled-seed-account'
WHERE NOT EXISTS (SELECT 1 FROM users WHERE username = 'BookWyrm42');

INSERT INTO users (username, display_name, password_hash)
SELECT 'CuriousCrow', 'CuriousCrow', '!disabled-seed-account'
WHERE NOT EXISTS (SELECT 1 FROM users WHERE username = 'CuriousCrow');

INSERT INTO users (username, display_name, password_hash)
SELECT 'Hannah', 'Hannah', '!disabled-seed-account'
WHERE NOT EXISTS (SELECT 1 FROM users WHERE username = 'Hannah');

INSERT INTO users (username, display_name, password_hash)
SELECT 'LeoApologist', 'LeoApologist', '!disabled-seed-account'
WHERE NOT EXISTS (SELECT 1 FROM users WHERE username = 'LeoApologist');

INSERT INTO users (username, display_name, password_hash)
SELECT 'Lynette', 'Lynette', '!disabled-seed-account'
WHERE NOT EXISTS (SELECT 1 FROM users WHERE username = 'Lynette');

INSERT INTO users (username, display_name, password_hash)
SELECT 'Pinkymus', 'Pinkymus', '!disabled-seed-account'
WHERE NOT EXISTS (SELECT 1 FROM users WHERE username = 'Pinkymus');

INSERT INTO users (username, display_name, password_hash)
SELECT 'RoyalRomance', 'RoyalRomance', '!disabled-seed-account'
WHERE NOT EXISTS (SELECT 1 FROM users WHERE username = 'RoyalRomance');

INSERT INTO users (username, display_name, password_hash)
SELECT 'SleepyDragon', 'SleepyDragon', '!disabled-seed-account'
WHERE NOT EXISTS (SELECT 1 FROM users WHERE username = 'SleepyDragon');

INSERT INTO users (username, display_name, password_hash)
SELECT 'SpearAndStarlight', 'SpearAndStarlight', '!disabled-seed-account'
WHERE NOT EXISTS (SELECT 1 FROM users WHERE username = 'SpearAndStarlight');

INSERT INTO users (username, display_name, password_hash)
SELECT 'StarryReader', 'StarryReader', '!disabled-seed-account'
WHERE NOT EXISTS (SELECT 1 FROM users WHERE username = 'StarryReader');

INSERT INTO users (username, display_name, password_hash)
SELECT 'WanderingQuill', 'WanderingQuill', '!disabled-seed-account'
WHERE NOT EXISTS (SELECT 1 FROM users WHERE username = 'WanderingQuill');

INSERT INTO users (username, display_name, password_hash)
SELECT 'meikaseeka', 'meikaseeka', '!disabled-seed-account'
WHERE NOT EXISTS (SELECT 1 FROM users WHERE username = 'meikaseeka');

-- Original post IDs are zero-based; database IDs are one-based.
-- Paragraphs are separated by blank lines. All dates are UTC.

INSERT INTO posts (id, user_id, title, content, img, likes, created_at)
VALUES (1, (SELECT id FROM users WHERE username = 'Hannah'), 'Chapter 45 discussion!', 'Thank you for the amazing chapter! Seems like it''s finally happening! Kat has been sold. Now I only wonder if she will go to Leo directly or (more likely in my opinion) go to a different Noble first and later be gifted to him. Can''t wait to find out!', NULL, 12, '2025-04-23 18:25:43.511');

INSERT INTO posts (id, user_id, title, content, img, likes, created_at)
VALUES (2, (SELECT id FROM users WHERE username = 'BookWyrm42'), 'Am I the only one who doesn''t trust Leopold?', 'Okay, I know Leo is supposed to be one of the main characters, but am I seriously the only one getting major red flags from this guy?? 😂 Like sure, he has helped Kat a few times, but he also seems to treat everything like some elaborate game. And the fact that he can literally read people''s minds makes it so much worse!

I honestly can''t tell if he actually cares about Katharina or if he''s just fascinated by the fact that he can''t understand her thoughts. Either way, I''m really curious where their relationship is going. What do you guys think?', NULL, 27, '2025-04-25 14:12:00.000');

INSERT INTO posts (id, user_id, title, content, img, likes, created_at)
VALUES (3, (SELECT id FROM users WHERE username = 'CuriousCrow'), 'Something doesn''t add up about Kat''s aura...', 'So I''ve been thinking about this since the mountain chapters. We know that Kat has barely any aura of her own, but she keeps managing to do things that shouldn''t really be possible for someone at her level.

Remember when Leo cleared the path through the mountains? What if Kat isn''t actually weak, but just doesn''t understand how to use her abilities yet? Or maybe being from Earth has something to do with it?

I might be completely overthinking this lol, but I feel like the author is setting something up here.', NULL, 34, '2025-04-27 09:45:00.000');

INSERT INTO posts (id, user_id, title, content, img, likes, created_at)
VALUES (4, (SELECT id FROM users WHERE username = 'Hannah'), 'I drew Leopold!! 💕', 'I have been drawing this man WAY too much lately, but I can''t help it 😭 His expressions are just so fun to draw!

Anyway, here''s my latest Leopold fanart! I wanted to try making him look a little more intimidating this time. I feel like he always has that expression where you can''t quite tell what he''s thinking.

Hope you like it!!', 'https://document-cdn-next.unvale.io/characters/1fe06e84-99d3-4990-89cf-045969324909/206dc66f-c8fa-4f29-99a7-88f0b44a2626.webp', 43, '2025-05-02 16:42:00.000');

INSERT INTO posts (id, user_id, title, content, img, likes, created_at)
VALUES (5, (SELECT id FROM users WHERE username = 'WanderingQuill'), 'Does anyone else really want to visit Lysies?', 'Okay, ignoring the slavery, political scheming and general danger for a moment...

I would LOVE to walk around the city of Lysies. The descriptions of the buildings, the palace, and the whole aura-based society make me wish we could actually visit.

What would you guys do first if you somehow ended up in Auropia? Personally, I''d find a market and spend the entire day looking at aura stones. Preferably without accidentally offending a noble.', NULL, 31, '2025-05-05 12:35:00.000');

INSERT INTO posts (id, user_id, title, content, img, likes, created_at)
VALUES (6, (SELECT id FROM users WHERE username = 'Lynette'), 'A little Katharina fanart 🌸', 'Hi everyone!! I''ve been reading for a while but this is my first time posting here.

I drew Katharina! I really wanted to capture her softer side because I feel like we don''t get to see her genuinely relax very often.

I''m still experimenting with my art style, so I hope it turned out okay. Please be nice 🥺', '/images/fanart/Lynette-fanart-Katharina.webp', 38, '2025-05-09 19:10:00.000');

INSERT INTO posts (id, user_id, title, content, img, likes, created_at)
VALUES (7, (SELECT id FROM users WHERE username = 'SpearAndStarlight'), 'Unpopular opinion: Deliah deserves more appreciation', 'Everyone is always talking about Katharina and Leopold, but can we PLEASE appreciate Deliah for a second?

I love that she has her own ambitions and doesn''t just exist to support the main characters. She has such an interesting perspective on everything happening around her.

Also, a woman with a spear? Immediate favourite. I don''t make the rules.

Who is your favourite character outside the main two?', NULL, 26, '2025-05-12 15:18:00.000');

INSERT INTO posts (id, user_id, title, content, img, likes, created_at)
VALUES (8, (SELECT id FROM users WHERE username = 'meikaseeka'), 'I finally finished my Katharina sketches!', 'After putting this off for approximately forever, I finally finished these sketches of Katharina!

I was mostly playing around with different expressions and trying to figure out how I wanted to draw her. Her hair was definitely the hardest part.

I might try drawing some of the other girls next. Any requests?', 'https://document-cdn-next.unvale.io/characters/f0a5eaca-7d60-4250-a022-2d68bfb6cd9e/cec377a1-7f11-42af-b63c-b386bc35bf08.webp', 35, '2025-05-16 20:27:00.000');

INSERT INTO posts (id, user_id, title, content, img, likes, created_at)
VALUES (9, (SELECT id FROM users WHERE username = 'SleepyDragon'), 'What would your aura ability be?', 'Fun question because I have absolutely no motivation to do anything productive today.

If you lived in the world of Kat & Leo and could develop ONE aura ability, what would you want it to be?

It doesn''t have to be something we''ve seen in the story. Just something that makes sense with the aura system.

I''d personally want to control temperature. Imagine never being too hot or cold again. Forget fighting, I just want to be comfortable.', NULL, 29, '2025-05-19 11:52:00.000');

INSERT INTO posts (id, user_id, title, content, img, likes, created_at)
VALUES (10, (SELECT id FROM users WHERE username = 'StarryReader'), 'Hot take: Leopold owning Katharina is NOT romantic. Why are we celebrating this??', 'Okay, I KNOW I''m probably going to get absolutely destroyed for this, but I need to say it.

Why is everyone acting like Katharina ending up with Leopold is some kind of happy ending? HE LITERALLY OWNS HER. I don''t care how charming he is or how many times he''s helped her. She has absolutely no power in that relationship.

And before someone says ''but he''s better than the other nobles'' — THAT IS SUCH A LOW BAR.

I love this story, genuinely. But sometimes I read the comments and wonder if we''re even reading the same book. Am I missing something??', NULL, 87, '2025-05-22 19:34:00.000');

-- Comments are posts with a parent_id and no title.

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'Pinkymus'), 1, 'It won''t be long now! I can''t wait to hear if you like the way I handle the ending (and also be a little scared that you won''t like it... 😅)', 5, '2025-04-23 19:27:43.511');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'Ale123'), 1, 'Oh, is it almost over?', 2, '2025-04-24 10:05:43.511');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'Pinkymus'), 1, 'Yes, book 1 is coming to a close soon, however the story itself is nowhere near over! I''m not entirely sure how long the whole story could become, but there will be a second book. I am looking to go back and implement the feedback I have gotten on this book before continuing though :D So there will be a little break, but don''t worry, I will post all the info along with the final chapter of book 1.', 7, '2025-04-28 17:12:43.511');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'StarryReader'), 2, 'THANK YOU!! Everyone seems to love him but I would be absolutely terrified of that man. The power imbalance is insane.', 9, '2025-04-25 15:34:12.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'LeoApologist'), 2, 'Look I''m not saying he''s a good person, I''m just saying he''s an INTERESTING person 👀', 15, '2025-04-25 17:18:45.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'Pinkymus'), 2, 'I love reading all your theories! :D Without spoiling anything, I will say that I never intended for Leopold to be an entirely good or bad person. He has his own motivations, and whether those align with Katharina''s is another question entirely. Really excited for you guys to see what happens next!', 11, '2025-04-26 10:42:21.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'Ale123'), 3, 'I thought the same thing!! Especially with how she approaches aura almost like a science experiment. Maybe everyone else is just too stuck in their traditional way of thinking?', 8, '2025-04-27 11:23:18.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'SleepyDragon'), 3, 'My theory is that she can somehow borrow aura from other people. Would explain a LOT actually.', 13, '2025-04-27 14:56:32.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'CuriousCrow'), 3, 'WAIT that actually makes so much sense. Imagine if she figures out how to use Leopold''s aura against him 😂', 6, '2025-04-27 15:12:07.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'Pinkymus'), 3, 'Ohhh I love seeing you guys trying to figure out the aura system! Some very interesting theories in here 👀 I obviously can''t confirm or deny anything, but I can say that Kat''s unusual approach to aura is definitely intentional. Keep theorizing! :D', 10, '2025-04-28 09:37:54.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'LeoApologist'), 4, 'THIS IS EVERYTHING. Your honour, I can fix him.', 14, '2025-05-02 17:13:00.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'StarryReader'), 4, 'The expression is PERFECT. He looks like he''s already planned my downfall and is just waiting for me to figure it out.', 11, '2025-05-02 18:25:00.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'Pinkymus'), 4, 'HANNAH!! 😭 I absolutely love this! You''ve captured his personality so well. Thank you for drawing him again!! ❤️', 18, '2025-05-03 08:16:00.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'CuriousCrow'), 5, 'I''d immediately try to figure out if I could use aura. Which would probably end very badly.', 12, '2025-05-05 13:02:00.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'BookWyrm42'), 5, 'I''d be on the first ship to Kalaria. The islands sound amazing, and I feel like I''d have a better chance of surviving there 😂', 16, '2025-05-05 14:47:00.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'Ale123'), 5, 'I just want to see someone use a rune stone in everyday life. Imagine having magical household appliances!', 9, '2025-05-06 09:22:00.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'Hannah'), 6, 'ARE YOU KIDDING THIS IS SO CUTE!!! I love the way you drew her hair!', 12, '2025-05-09 19:48:00.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'SleepyDragon'), 6, 'She looks so happy here 😭 Someone please give Kat a peaceful afternoon.', 15, '2025-05-09 21:02:00.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'Pinkymus'), 6, 'Welcome!! And thank you so much for sharing your art! ❤️ It''s always wonderful to see how different readers imagine the characters.', 14, '2025-05-10 10:30:00.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'StarryReader'), 7, 'DELIAH SUPREMACY. Seriously though, I love her dynamic with Katharina.', 10, '2025-05-12 16:04:00.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'Hannah'), 7, 'I''m personally very attached to Alfred but Deliah is definitely up there!', 7, '2025-05-12 18:42:00.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'CuriousCrow'), 7, 'Honestly? Lian. I feel like there''s so much more going on behind that perfect smile.', 13, '2025-05-13 07:35:00.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'Hannah'), 8, 'PLEASE DRAW LIAN!! I would love to see her in your style!', 9, '2025-05-16 21:13:00.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'BookWyrm42'), 8, 'These expressions are so good! I''d love to see Sabuh next.', 7, '2025-05-17 08:40:00.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'meikaseeka'), 8, 'Ooh both are good suggestions!! Maybe I''ll do a little character sheet with all the girls 👀', 11, '2025-05-17 12:16:00.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'Ale123'), 9, 'Teleportation. I refuse to spend another minute on public transport.', 15, '2025-05-19 12:08:00.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'CuriousCrow'), 9, 'Being able to detect lies would be incredibly useful. Although in Lysies that might also get me killed.', 12, '2025-05-19 13:26:00.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'LeoApologist'), 9, 'Mind reading. For completely normal and not at all suspicious reasons.', 19, '2025-05-19 15:41:00.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'StarryReader'), 9, 'I would like to point out that you have already seen what happens when someone with questionable morals gets that ability 😂', 17, '2025-05-19 16:03:00.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'LeoApologist'), 10, 'Counterargument: he''s hot.', 46, '2025-05-22 19:38:00.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'StarryReader'), 10, 'I AM BEGGING YOU TO HAVE HIGHER STANDARDS 😭', 38, '2025-05-22 19:41:00.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'BookWyrm42'), 10, 'THANK YOU. Finally someone said it. I love Leopold as a CHARACTER, but the way people talk about him like he''s some misunderstood sweetheart is genuinely baffling.', 31, '2025-05-22 20:02:00.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'Hannah'), 10, 'I feel slightly attacked as someone who has drawn him approximately 500 times 😂 But seriously, I think there''s a difference between liking a fictional character and approving of their actions.', 52, '2025-05-22 20:17:00.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'CuriousCrow'), 10, 'I actually think that''s the entire point of their dynamic? Katharina can''t trust him, but she also can''t really afford NOT to. It''s uncomfortable because it''s supposed to be uncomfortable.', 42, '2025-05-22 20:43:00.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'RoyalRomance'), 10, 'Sorry but I disagree. He''s repeatedly shown that he cares about what happens to her. He could have treated her so much worse, and he hasn''t. People are acting like he''s personally responsible for inventing slavery.', 18, '2025-05-22 21:06:00.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'StarryReader'), 10, 'HE DOESN''T HAVE TO INVENT SLAVERY TO BENEFIT FROM IT. That''s literally my point.', 49, '2025-05-22 21:11:00.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'RoyalRomance'), 10, 'Okay but what exactly do you expect him to do? Free her immediately and let her get captured by someone worse? He''s operating within the society he was born into.', 16, '2025-05-22 21:24:00.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'Ale123'), 10, 'I think both of you have a point. Keeping her close might genuinely be the safest option available right now, but that doesn''t make the situation good or fair.', 35, '2025-05-22 21:37:00.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'SpearAndStarlight'), 10, 'Can we also discuss how people keep assuming Katharina will fall in love with him? She''s been trying to SURVIVE this entire time. A man being interested in her doesn''t automatically make it a romance.', 41, '2025-05-22 22:03:00.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'LeoApologist'), 10, 'I would like to clarify that my original argument was not intended to be examined this closely.', 63, '2025-05-22 22:15:00.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'SleepyDragon'), 10, 'I''m just sitting here eating popcorn watching everyone fight over a man who would probably find this entire argument hilarious.', 58, '2025-05-22 22:49:00.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'Hannah'), 10, 'The worst part is that Leo would absolutely read all our thoughts and then deliberately say whatever would make the argument worse.', 47, '2025-05-23 07:21:00.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'WanderingQuill'), 10, 'I don''t even ship them romantically. I just think they''re fascinating together. Two people who approach the world completely differently, neither of whom fully understands the other. That''s what keeps me reading.', 29, '2025-05-23 08:46:00.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'RoyalRomance'), 10, 'I feel like people are deliberately interpreting everything he does in the worst possible way. He has shown genuine curiosity and concern for her, and I don''t think that''s meaningless just because of his position.', 13, '2025-05-23 10:18:00.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'BookWyrm42'), 10, 'Curiosity is not the same thing as compassion. You can be fascinated by someone and still treat them terribly.', 37, '2025-05-23 10:42:00.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'Pinkymus'), 10, 'Well, this certainly became a discussion! 😅 I love seeing everyone engage with the characters so passionately. I don''t want to settle the debate, because I think it''s interesting that readers interpret Leopold''s actions so differently. All I''ll say is that you don''t have to agree with a character''s decisions to enjoy their story. And please remember to be kind to each other! ❤️', 74, '2025-05-23 14:05:00.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'LeoApologist'), 10, 'THE AUTHOR HAS ENTERED THE CHAT. EVERYONE ACT NORMAL.', 81, '2025-05-23 14:11:00.000');

INSERT INTO posts (user_id, parent_id, content, likes, created_at)
VALUES ((SELECT id FROM users WHERE username = 'StarryReader'), 10, 'For the record, I absolutely love how complicated Leopold is. That''s WHY I made this post. I just want Kat to get some actual choices for once 😭 Anyway, thanks for all the responses. Even the ones I strongly disagree with. Except the ''he''s hot'' argument. I''m still processing that one.', 56, '2025-05-23 17:32:00.000');

COMMIT;

-- Verify: expected 10 posts and 48 comments.
SELECT COUNT(*) AS posts FROM posts WHERE parent_id IS NULL;
SELECT COUNT(*) AS comments FROM posts WHERE parent_id IS NOT NULL;
