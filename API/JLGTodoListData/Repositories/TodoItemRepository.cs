using JLGTodoList.Data.Models;

namespace JLGTodoList.Data.Repositories;

public class TodoItemRepository : ITodoItemRepository
{
    private readonly List<TodoItem> _todos = new();
    private int _nextId = 1;

    public Task<IEnumerable<TodoItem>> GetAllAsync()
    {
        return Task.FromResult<IEnumerable<TodoItem>>(_todos);
    }

    public Task<int> CreateAsync(TodoItem item)
    {
        item.Id = _nextId++;
        _todos.Add(item);
        return Task.FromResult(item.Id);
    }

    public Task<bool> DeleteAsync(int id)
    {
        var removed = _todos.RemoveAll(t => t.Id == id);
        return Task.FromResult(removed > 0);
    }
}
