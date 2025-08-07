using JLGTodoList.Data.Models;
using JLGTodoList.Data.Repositories;
using JLGTodoList.Services.Interfaces;

namespace JLGTodoList.Services.Services;

public class TodoItemService : ITodoItemService
{
    private readonly ITodoItemRepository _repository;

    public TodoItemService(ITodoItemRepository repository)
    {
        _repository = repository;
    }

    public async Task<IEnumerable<TodoItem>> GetAllAsync()
    {
        return await _repository.GetAllAsync();
    }

    public async Task<int> CreateAsync(ToDoCreateRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Title))
        {
            throw new ArgumentException("Title cannot be empty.");
        }

        var item = new TodoItem
        {
            Title = request.Title,
            DueDate = request.DueDate,
            Done = request.Done
        };

        return await _repository.CreateAsync(item);
    }

    public async Task DeleteAsync(int id)
    {
        var deleted = await _repository.DeleteAsync(id);
        if (!deleted)
            throw new KeyNotFoundException($"Todo item with ID {id} not found.");
    }
}
