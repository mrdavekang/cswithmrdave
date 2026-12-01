"""Who goes first? Run this file in Python 3 with a partner."""

from random import choice

names = {"r": "rock", "p": "paper", "s": "scissors"}
beats = {"r": "s", "p": "r", "s": "p"}

print("Who goes first? 谁先开始？")
print("You choose a move. The computer plays for your partner.")
print("你选一招，电脑代表同伴出招。")

while True:
    player = input("Rock 石头 (r), paper 布 (p) or scissors 剪刀 (s)? ").strip().lower()
    if player not in names:
        print("Type r, p or s. 请输入 r、p 或 s。")
        continue

    partner = choice(list(names))
    print("You chose", names[player], "and your partner got", names[partner] + ".")
    if player == partner:
        print("Draw! 平局！")
        answer = input("Press Enter to play the tie again, or q to stop. 按回车重赛，或输入 q 结束。")
        if answer.strip().lower() == "q":
            break
    elif beats[player] == partner:
        print("You win! You go first. 你赢了，你先开始！")
        break
    else:
        print("Your partner wins and goes first. 同伴赢了，先开始！")
        break
