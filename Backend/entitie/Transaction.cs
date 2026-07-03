

using System.ComponentModel.DataAnnotations;

public class Transaction
{
    [Key]
    public int Id { get; set; }

    [Required]
    public string Description { get; set; }

    public decimal Value { get; set; }

    public TransactionType Type { get; set; }

    public int PersonId { get; set; }
    public Person Person { get; set; } = null!;
}

public enum TransactionType
{
    Revenue,
    Expense
}