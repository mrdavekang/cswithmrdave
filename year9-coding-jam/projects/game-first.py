"""Who goes first? First version, one round. Run with Python 3."""

from random import choice

names = {"r": "rock", "p": "paper", "s": "scissors"}
beats = {"r": "s", "p": "r", "s": "p"}

print("Who goes first? 谁先开始？")
player = input("Rock 石头 (r), paper 布 (p) or scissors 剪刀 (s)? ").strip().lower()
while player not in names:
    player = input("Type r, p or s. 请输入 r、p 或 s。").strip().lower()

partner = choice(list(names))
print("You chose", names[player], "and your partner got", names[partner] + ".")
if player == partner:
    print("Draw! Nobody goes first yet. 平局！暂时没人先开始。")
elif beats[player] == partner:
    print("You win! You go first. 你赢了，你先开始！")
else:
    print("Your partner wins and goes first. 同伴赢了，先开始！")
