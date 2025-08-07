using JLGTodoList.Data.Models;

namespace JLGTodoList.Services.Interfaces;

public interface ITodoItemService
{
    Task<IEnumerable<TodoItem>> GetAllAsync();
    Task<int> CreateAsync(ToDoCreateRequest request);
    Task DeleteAsync(int id);
}

public class ToDoCreateRequest
{
    public required string Title { get; set; }
    public DateTime? DueDate { get; set; }
    public bool Done { get; set; }
}