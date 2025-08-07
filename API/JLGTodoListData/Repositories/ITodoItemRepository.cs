using JLGTodoList.Data.Models;

namespace JLGTodoList.Data.Repositories;

public interface ITodoItemRepository
{
    Task<IEnumerable<TodoItem>> GetAllAsync();
    Task<int> CreateAsync(TodoItem item);
    Task<bool> DeleteAsync(int id);
}
