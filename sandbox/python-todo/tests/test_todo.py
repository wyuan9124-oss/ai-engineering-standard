import pytest
from src.todo import TodoList

@pytest.fixture
def tl():
    return TodoList()

class TestTodoList:
    def test_add_returns_dict_with_id_title_done(self, tl):
        """AC-001: Add returns dict with id, title, done=False."""
        todo = tl.add("Buy milk")
        assert isinstance(todo, dict)
        assert "id" in todo
        assert todo["title"] == "Buy milk"
        assert todo["done"] is False

    def test_list_returns_all_added(self, tl):
        """AC-002: List returns all todos."""
        tl.add("A")
        tl.add("B")
        assert len(tl.list()) == 2

    def test_mark_done_sets_done(self, tl):
        """AC-003: Mark done by ID sets done=True."""
        todo = tl.add("Task")
        assert tl.mark_done(todo["id"]) is True
        assert tl.list()[0]["done"] is True

    def test_remove_removes_todo(self, tl):
        """AC-004: Remove by ID removes and returns True."""
        todo = tl.add("Task")
        assert tl.remove(todo["id"]) is True
        assert len(tl.list()) == 0

    def test_mark_done_nonexistent(self, tl):
        """AC-005: Mark done on non-existent ID returns False."""
        assert tl.mark_done(999) is False

    def test_remove_nonexistent(self, tl):
        """AC-006: Remove non-existent ID returns False."""
        assert tl.remove(999) is False

    def test_empty_title_raises(self, tl):
        """Validation: Empty title raises ValueError."""
        with pytest.raises(ValueError):
            tl.add("")
