using Moq;
using JLGTodoList.Data.Repositories;
using JLGTodoList.Data.Models;
using JLGTodoList.Services.Services;
using JLGTodoList.Services.Interfaces;

namespace JLGTodoList.Tests
{
    public class TodoItemServiceTests
    {
        private readonly Mock<ITodoItemRepository> _mockRepository;
        private readonly TodoItemService _service;

        public TodoItemServiceTests()
        {
            _mockRepository = new Mock<ITodoItemRepository>();
            _service = new TodoItemService(_mockRepository.Object);
        }

        [Fact]
        public async Task GetAllAsync_ShouldReturnItems()
        {
            // Arrange
            var mockData = new List<TodoItem>
            {
                new TodoItem { Id = 1 , Title = "Task 1" , DueDate = DateTime.Now , Done = false },
                new TodoItem { Id = 2 , Title = "Task 2" , DueDate = DateTime.Now , Done = false }
            };
            _mockRepository
                .Setup(repo => repo.GetAllAsync())
                .ReturnsAsync(mockData);

            // Act
            var result = await _service.GetAllAsync();

            // Assert
            Assert.NotNull(result);
            Assert.Equal(2, result.Count());
        }

        [Fact]
        public async Task CreateAsync_WithValidRequest_ShouldReturnNewItemId()
        {
            // Arrange
            var request = new ToDoCreateRequest
            {
                Title = "New Task",
                DueDate = DateTime.Now,
                Done = false
            };

            int expectedId = 1;

            _mockRepository
                .Setup(repo => repo.CreateAsync(It.IsAny<TodoItem>()))
                .ReturnsAsync(expectedId);

            // Act
            var result = await _service.CreateAsync(request);

            // Assert
            Assert.Equal(expectedId, result);
        }

        [Fact]
        public async Task AddAsync_WithEmptyTitle_ShouldThrowArgumentException()
        {
            // Arrange
            // Arrange
            var request = new ToDoCreateRequest
            {
                Title = "",
                DueDate = DateTime.Now,
                Done = false
            };

            // Act and Assert
            await Assert.ThrowsAsync<ArgumentException>(() => _service.CreateAsync(request));
        }

        [Fact]
        public async Task DeleteAsync_ItemExists_ShouldSucceed()
        {
            // Arrange
            int id = 1;
            _mockRepository
                .Setup(repo => repo.DeleteAsync(id))
                .ReturnsAsync(true);

            // Act
            var exception = await Record.ExceptionAsync(() => _service.DeleteAsync(id));

            // Assert
            Assert.Null(exception);
        }

        [Fact]
        public async Task DeleteAsync_ItemDoesNotExist_ShouldThrowKeyNotFoundException()
        {
            // Arrange
            int id = 999;
            _mockRepository
                .Setup(repo => repo.DeleteAsync(id))
                .ReturnsAsync(false);

            // Act and Assert
            await Assert.ThrowsAsync<KeyNotFoundException>(() => _service.DeleteAsync(id));
        }
    }
}
