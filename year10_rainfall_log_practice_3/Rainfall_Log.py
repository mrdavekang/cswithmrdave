# Rainfall Log - Year 10 Computer Science
# Each item is one day's rainfall, in millimetres.
rainfall = [8, 0, 12, 5]
choice = ""

print("Rainfall Log")

while choice != "0":
    print("1  Display all readings")
    print("2  Look up one reading")
    print("0  Exit")
    choice = input("Menu choice: ")

    if choice == "1":
        print("Number of readings:", len(rainfall))
        for index in range(len(rainfall)):
            print("Index:", index, "Rainfall (mm):", rainfall[index])

    elif choice == "2":
        index = int(input("Reading index (whole number): "))
        if index >= 0 and index < len(rainfall):
            print("Rainfall (mm):", rainfall[index])
        else:
            print("No reading at that index.")

    elif choice != "0":
        print("Choose 1, 2 or 0.")

print("Finished.")
