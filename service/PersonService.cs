using Microsoft.EntityFrameworkCore;

public class PersonTotals
{
    public int PersonId { get; set; }
    public string Name { get; set; } = string.Empty;
    public int Age { get; set; }
    public decimal TotalRevenue { get; set; }
    public decimal TotalExpense { get; set; }
    public decimal Balance => TotalRevenue - TotalExpense;
}

public class OverallTotals
{
    public decimal TotalRevenue { get; set; }
    public decimal TotalExpense { get; set; }
    public decimal Balance => TotalRevenue - TotalExpense;
}

public class PersonTotalsResponse
{
    public List<PersonTotals> People { get; set; } = [];
    public OverallTotals Overall { get; set; } = new();
}

public class PersonService
{
    private readonly database _context;

    public PersonService(database context)
    {
        _context = context;
    }

    public async Task<Person> CreatePersonAsync(Person person)
    {
        _context.people.Add(person);
        await _context.SaveChangesAsync();
        return person;
    }

    public async Task<Person> UpdatePersonAsync(Person person)
    {
    var existingPerson = await _context.people.FindAsync(person.Id);

    if (existingPerson == null)
        throw new KeyNotFoundException("Pessoa não encontrada.");

    existingPerson.Name = person.Name;
    existingPerson.Age = person.Age;

    await _context.SaveChangesAsync();

    return existingPerson;
    }

    public async Task<List<Person>> GetAllPeopleAsync()
    {
        return await _context.people.Include(p => p.Transactions).ToListAsync();
    }

    //Agrega receitas/despesas por pessoa e retorna os totais individuais + totais gerais
    public async Task<PersonTotalsResponse> GetPersonTotalsAsync()
    {
        var people = await _context.people
            .Include(p => p.Transactions)
            .ToListAsync();

        var personTotals = people.Select(p => new PersonTotals
        {
            PersonId = p.Id,
            Name = p.Name,
            Age = p.Age,
            TotalRevenue = p.Transactions
                .Where(t => t.Type == TransactionType.Revenue)
                .Sum(t => t.Value),
            TotalExpense = p.Transactions
                .Where(t => t.Type == TransactionType.Expense)
                .Sum(t => t.Value),
        }).ToList();

        return new PersonTotalsResponse
        {
            People = personTotals,
            Overall = new OverallTotals
            {
                TotalRevenue = personTotals.Sum(p => p.TotalRevenue),
                TotalExpense = personTotals.Sum(p => p.TotalExpense),
            }
        };
    }

    public async Task<bool> DeletePersonAsync(int id)
    {
        var person = await _context.people.FindAsync(id);
        if (person == null)
        {
            return false;
        }

        _context.people.Remove(person);
        await _context.SaveChangesAsync();
        return true;
    }
}