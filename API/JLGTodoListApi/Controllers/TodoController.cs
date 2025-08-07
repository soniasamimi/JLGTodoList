using Microsoft.AspNetCore.Mvc;
using JLGTodoList.Data.Models;
using JLGTodoList.Services.Interfaces;

namespace JLGTodoList.Api.Controllers
{
    [ApiController]
    [Route("api/todo")]
    public class TodoController : ControllerBase
    {
        private readonly ITodoItemService _service;

        public TodoController(ITodoItemService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<TodoItem>>> Get()
        {
            var items = await _service.GetAllAsync();
            return Ok(items);
        }

        [HttpPost]
        public async Task<ActionResult<TodoItem>> Post([FromBody] ToDoCreateRequest request)
        {
            var item = await _service.CreateAsync(request);
            return Ok(item);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            await _service.DeleteAsync(id);
            return Ok(new { message = $"Item {id} deleted." });
        }
    }
}
