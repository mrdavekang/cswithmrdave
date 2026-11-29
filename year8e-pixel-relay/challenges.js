// Each entry is one independently checked challenge. Distinct groups: 15 / 10 / 5.
const pick=(title,en,zh,options,correct,hint)=>({title,en,zh,options,correct,hint,kind:'pick'});
const paint=(title,en,zh,rows,hint,seed)=>({title,en,zh,rows,hint,seed,kind:'paint'});
const typeBits=(title,en,zh,picture,answer,hint)=>({title,en,zh,picture,answer,hint,kind:'bits'});
const special=(kind,title,en,zh,hint)=>({kind,title,en,zh,hint});
const mystery=['00100','01110','10101','00100','00100'];
const tasks=[
pick('Leave a pixel empty','Our code uses 1 for ink. Which digit leaves a square empty?','在本课的编码中，哪个数字表示留空？',['1','0'],1,'Look at the empty square in the key. / 看图例中的空格。'),
paint('Light one square','The message is 1. Tap the square to fill it.','消息是 1。点一下方格，把它填满。',['1'],'Tap again to undo. / 再点一下即可撤销。'),
paint('Keep the gap','Decode 1 0 1. Move right for every digit.','解码 1 0 1。每读一位，向右移一格。',['101'],'The middle square stays empty. / 中间留空。'),
typeBits('Read back a row','Type one bit for each pixel in the picture, from the left.','从左到右，看图输入每个像素对应的数字。',['0110'],'0110','Start with 0: the first square is empty. / 第一格是空的。'),
paint('Two empty seats','Decode this row. The two zeros in the middle each need their own square.','把这一行画出来。中间两个 0 各占一格。',['10011'],'The last two squares touch. / 最后两格相连。'),
pick('Find the row width','A message reads 0 1 1 0 0. How many squares wide is it?','这一行是 0 1 1 0 0。它有多宽？',['2 pixels / 两格','5 pixels / 五格','3 pixels / 三格'],1,'Count bits, not just filled squares. / 数所有位。'),
paint('Turn the corner','Decode two rows. Start the second row on the left again.','画出两行；第二行重新从左边开始。',['110','010'],'Read across, not down. / 先读一行，不要按列读。'),
typeBits('Find row two','Read only the bottom row of this two-row picture.','只输入这幅图下面一行的编码。',['10110','01001'],'01001','Point at the left end of the bottom row first. / 先指向第二行左端。'),
paint('Repair a flipped bit','This row has one wrong pixel. Make the picture match the message.','图中有一格不对。只改错的像素，使它和编码一致。',['10110'],'Compare the rows one column at a time. / 逐列比较。',['10010']),
pick('Predict the wink','Row 2 of the face changes from 01011 to 01010. Which square loses its ink?','第二行从 01011 变为 01010。哪一格会变空？',['Column 2 / 第2列','Column 4 / 第4列','Column 5 / 第5列'],2,'Find the only position with different digits. / 找到唯一不同的位。'),
paint('Mystery sprite: top','Draw rows 1 and 2 of the secret sprite. Read the first row before the next.','画出神秘图案的第 1 和第 2 行。',mystery.slice(0,2),'The top row has one dot in the centre. / 第一行只有中间一格涂色。'),
paint('Mystery sprite: middle','This is row 3. Leave a gap between each pair of filled squares.','这是第 3 行。每两个涂色方格之间空一格。',[mystery[2]],'Five bits, three filled squares. / 共五位，三格涂色。'),
paint('Mystery sprite: base','Decode rows 4 and 5. What line do the filled pixels make?','解码第 4 和第 5 行。涂色格组成了什么线？',mystery.slice(3),'Both rows have the same message. / 两行编码相同。'),
special('recognise','Reveal the secret sprite','Put the five rows together. Which direction does the sprite point?','把五行拼起来。这个图案指向哪里？','Follow the point at the top of the picture. / 看图案的尖端。'),
special('repair','Learning pit stop: fix the arrow','The last row of the arrow has one extra dot. Fix it so the whole picture matches the five lines of code.','箭头的最后一行多了一个点。修好它，让整幅图与编码一致。','Compare the bottom row with 00100. / 对照最后一行 00100。'),
special('design','Draw your own sprite','Draw a secret 5 × 5 sprite: an initial, a face or your own symbol. Use at least one filled square and one empty square.','设计一个秘密图案：字母、表情或符号。至少留一格空白，并填满一格。','A two-dot face is a perfectly good start. / 从两只眼睛开始也可以。'),
special('name','Give it a name','Give your picture a short title in English or Mandarin. Do not use your real name.','给图案起一个简短的英文或中文名字。不要用你的真实姓名。','Try Moon, Tiny Cat, 小猫 or 星星。'),
special('own1','Encode the top row','Your first row is highlighted. Type its five bits without changing your picture.','第一行已标出。输入这五格的编码。','Move one square for each digit. / 每一格写一位。'),
special('own2','Encode rows 2 and 3','Write five bits for each highlighted row. Keep the rows in order.','输入第 2、3 行，每行五位，顺序不变。','Read the upper highlighted row first. / 先读上面的一行。'),
special('own3','Finish your message','Encode rows 4 and 5. You now have enough data to send your sprite.','把第 4、5 行写成编码，现在可以发送整幅图了。','Even an empty row needs five zeros. / 空白的一行也要写五个 0。'),
special('change','Make one small remix','Tap exactly one pixel in this copy of your sprite. Keep the original unchanged.','在副本上只改一个像素，保留原图。','A tap can add or remove ink. / 点一下可以填满或清空。'),
special('where','Locate your edit','Compare the original and remix. Which row and column contain your changed pixel?','比较原图和修改版。改动的是第几行、第几列？','Count from 1: rows go down; columns go across. / 行从上往下数，列从左往右数。'),
special('receive','Exchange secret messages','Give only your five lines of code to a partner. Enter their five lines below, or use the studio partner if you are working alone.','只交换五行编码，不给同伴看原图。输入同伴的编码；独立学习可选示例伙伴。','One line per row, five bits per line. / 每行五位，共五行。'),
special('decodePartner','Rebuild the other sprite','Tap the grid to decode the message you received. Then check your reconstruction.','按照收到的编码点格子，重建同伴的图案，再检查。','Finish one row before moving to the next. / 一次完成一行。'),
special('test','Check your receiver','The receiver accidentally flips one bit of your partner’s message. Find and correct the wrong pixel.','接收方误改了一位。找出错误的像素并修正。','Compare each row with the received message. / 将每一行和收到的编码对照。'),
paint('Mirror a sprite','The source rows are 11000 and 00101. Draw their left-to-right mirror image.','原图两行是 11000 和 00101。画出左右镜像。',['00011','10100'],'Read each source row backwards. / 将每一行倒过来读。'),
paint('Invert the ink','Source row: 0 0 1 1 0. Make its negative: every 0 becomes 1 and every 1 becomes 0.','原编码是 0 0 1 1 0。将所有 0 和 1 互换。',['11001'],'The empty first square becomes filled. / 空白的第一格变为涂色。'),
special('width','Restore the row breaks','The message 10011001 has width 4. Rebuild the picture without any row breaks to guide you.','连续编码 10011001 的宽度为 4。把它还原成图案。','Start a new row after the fourth bit. / 第四位后换行。'),
pick('Count the image data','Each pixel needs one bit in this two-colour code. How many bits describe a 5 × 5 sprite, not counting its size label?','在这种双色编码中，每格需一位。5 × 5 的图像数据一共有多少位？',['10 bits / 位','25 bits / 位','5 bits / 位'],1,'Five rows of five pixels. / 五行，每行五格。'),
special('two','Change exactly two bits','Make a second remix of your original sprite by flipping two different pixels. Can you spot both changed bits in the code?','翻转两个不同的像素，再创作一个版本。你能在编码中找出两处改动吗？','Changing the same pixel twice cancels out. / 同一格改两次会恢复原状。')
];
