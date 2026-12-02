# Kit Rescue: the game's editable Python rules
# Lanes are numbered 0 (left), 1 (middle) and 2 (right).
POINTS_PER_CATCH = 1
TURNS_PER_DROP = 2
TARGET_CATCHES = 4

GEAR = [
    ("Football", 0),
    ("Bottle", 2),
    ("PE bib", 1),
    ("Cap", 0),
    ("Shuttlecock", 2),
]


def move_basket(lane, move):
    if move == "left" and lane > 0:
        return lane - 1
    if move == "right" and lane < 2:
        return lane + 1
    return lane


def points_for(basket_lane, item_lane):
    if basket_lane == item_lane:
        return POINTS_PER_CATCH
    return 0


# The rules above are the part to edit first. This part runs the game.
LANE_NAMES = ("left", "middle", "right")


def new_game():
    if len(GEAR) == 0:
        raise ValueError("Add at least one item to GEAR.")
    if type(TURNS_PER_DROP) != int or TURNS_PER_DROP < 1:
        raise ValueError("TURNS_PER_DROP must be a positive whole number.")
    if type(TARGET_CATCHES) != int or not 1 <= TARGET_CATCHES <= len(GEAR):
        raise ValueError("TARGET_CATCHES must be from 1 to the number of items.")
    for name, lane in GEAR:
        if type(lane) != int or not 0 <= lane <= 2:
            raise ValueError("Each item needs lane 0, 1 or 2.")
    name, lane = GEAR[0]
    return {
        "basket": 1, "round": 0, "moves_left": TURNS_PER_DROP,
        "caught": 0, "score": 0, "finished": False, "between": False,
        "won": False, "previous": "", "item": name, "item_lane": lane,
        "total": len(GEAR), "goal": TARGET_CATCHES, "turns": TURNS_PER_DROP,
        "feedback": name + " is dropping in the " + LANE_NAMES[lane] + " lane.",
    }


def take_turn(state, move):
    if state["finished"]:
        return state
    if state["between"]:
        if move != "next":
            return state
        updated = dict(state)
        updated["round"] += 1
        name, lane = GEAR[updated["round"]]
        updated["item"], updated["item_lane"] = name, lane
        updated["moves_left"] = updated["turns"]
        updated["between"] = False
        updated["previous"] = ""
        updated["feedback"] = name + " is dropping in the " + LANE_NAMES[lane] + " lane."
        return updated
    if move not in ("left", "stay", "right"):
        return state

    updated = dict(state)
    basket = move_basket(state["basket"], move)
    if type(basket) != int or not 0 <= basket <= 2 or abs(basket - state["basket"]) > 1:
        raise ValueError("move_basket must return a lane from 0 to 2, at most one lane away.")
    updated["basket"] = basket
    updated["previous"] = ""
    updated["moves_left"] -= 1
    if updated["moves_left"] > 0:
        updated["feedback"] = "Basket: " + LANE_NAMES[basket] + ". Moves left: " + str(updated["moves_left"]) + "."
        return updated

    target = state["item_lane"]
    points = points_for(basket, target)
    if type(points) != int:
        raise ValueError("points_for must return a whole number.")
    updated["score"] += points
    if basket == target:
        updated["caught"] += 1
        updated["previous"] = "caught"
        updated["feedback"] = "Caught: " + state["item"] + " in the " + LANE_NAMES[target] + " lane!"
    else:
        updated["previous"] = "missed"
        updated["feedback"] = "Missed: " + state["item"] + " landed in the " + LANE_NAMES[target] + " lane."
    if updated["round"] == updated["total"] - 1:
        updated["finished"] = True
        updated["won"] = updated["caught"] >= updated["goal"]
    else:
        updated["between"] = True
    return updated


# This last part lets the same Python game run in IDLE or a terminal.
def play_console():
    print("KIT RESCUE")
    game = new_game()
    print("Catch", game["goal"], "of", game["total"], "items. Each move drops the item one step.")
    print("Move the basket left or right, or stay. You start in the middle. Type quit to leave.")
    while not game["finished"]:
        if game["between"]:
            print(game["feedback"], "Caught:", game["caught"], "| Score:", game["score"])
            command = input("Press Enter for the next item (or type quit): ").strip().lower()
            if command == "quit":
                return
            if command in ("", "next"):
                game = take_turn(game, "next")
        else:
            print("Item", game["round"] + 1, "of", game["total"], "|", game["item"],
                  "in", LANE_NAMES[game["item_lane"]], "| Basket:", LANE_NAMES[game["basket"]],
                  "| Moves left:", game["moves_left"])
            command = input("Left, stay or right? ").strip().lower()
            if command == "quit":
                return
            if command in ("left", "stay", "right"):
                game = take_turn(game, command)
            else:
                print("Type left, stay or right. You haven't used a move.")
    print(game["feedback"])
    print("Game complete. Caught:", game["caught"], "of", game["total"], "| Score:", game["score"])
    if game["won"]:
        print("Target reached!")
    else:
        print("Try again. The basket stays in its lane between items.")


if __name__ == "__main__":
    play_console()
