using Microsoft.EntityFrameworkCore;

public class database : DbContext
{
    public database(DbContextOptions<database> options) : base(options)
    {
    }


    public DbSet<Person> people { get; set; }

    public DbSet<Transaction> transactions { get; set; }
}