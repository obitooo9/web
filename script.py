def run(self):
    print(f"Chào mừng đến với {self.name}! Gõ 'tạm biệt' để thoát.")
    while True:
        try:
            user_input = input("Bạn: ")
        except EOFError:
            # Không có stdin (chạy offline / tự động) -> thoát graceful
            print()
            break
        if not user_input:
            continue
        text = self.perceive(user_input)
        if text in ("tạm biệt", "bye", "exit"):
            self.act("Tạm biệt!")
            break
        response = self.think(text)
        self.act(response)
