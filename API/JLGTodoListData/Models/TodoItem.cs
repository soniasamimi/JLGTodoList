namespace JLGTodoList.Data.Models
{
    public class TodoItem
    {
        public int Id { get; set; }
        public required string Title { get; set; }
        public DateTime? DueDate { get; set; }
        public bool Done { get; set; }
    }
}
