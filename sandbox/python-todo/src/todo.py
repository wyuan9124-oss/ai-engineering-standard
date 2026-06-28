class TodoList:
    """In-memory todo list manager (Python)."""

    def __init__(self):
        self._todos = []
        self._next_id = 1

    def add(self, title: str) -> dict:
        """Add a todo with given title. Returns the created todo."""
        if not title or not isinstance(title, str):
            raise ValueError("title must be a non-empty string")
        todo = {"id": self._next_id, "title": title, "done": False}
        self._todos.append(todo)
        self._next_id += 1
        return todo

    def list(self) -> list:
        """Return all todos as a list."""
        return list(self._todos)

    def mark_done(self, todo_id: int) -> bool:
        """Mark a todo as done. Returns True if found."""
        for todo in self._todos:
            if todo["id"] == todo_id:
                todo["done"] = True
                return True
        return False

    def remove(self, todo_id: int) -> bool:
        """Remove a todo by ID. Returns True if found."""
        for i, todo in enumerate(self._todos):
            if todo["id"] == todo_id:
                self._todos.pop(i)
                return True
        return False
