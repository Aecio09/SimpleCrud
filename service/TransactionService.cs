using Microsoft.EntityFrameworkCore;

public class TransactionService
{
    private readonly database _context;

    public TransactionService(database context)
    {
        _context = context;
    }

    public async Task<Transaction> CreateTransactionAsync(Transaction transaction)
    {
        var person = await _context.people.FindAsync(transaction.PersonId);
        if (person == null)
            throw new KeyNotFoundException("Pessoa não encontrada.");

        // Regra de negócio: menores de 18 anos só podem cadastrar despesas
        if (person.Age < 18 && transaction.Type == TransactionType.Revenue)
            throw new InvalidOperationException("Menores não podem registrar transacoes de receita.");

        _context.transactions.Add(transaction);
        await _context.SaveChangesAsync();
        return transaction;
    }

    public async Task<Transaction> UpdateTransactionAsync(Transaction transaction)
    {
        var person = await _context.people.FindAsync(transaction.PersonId);
        if (person == null)
            throw new KeyNotFoundException("Pessoa não encontrada.");

        if (person.Age < 18 && transaction.Type == TransactionType.Revenue)
            throw new InvalidOperationException("Menores não podem registrar transacoes de receita.");

        _context.transactions.Update(transaction);
        await _context.SaveChangesAsync();
        return transaction;
    }

    public async Task<List<Transaction>> GetAllTransactionsAsync()
    {
        return await _context.transactions.Include(t => t.Person).ToListAsync();
    }

    public async Task<bool> DeleteTransactionAsync(int id)
    {
        var transaction = await _context.transactions.Include(t => t.Person).FirstOrDefaultAsync(t => t.Id == id);
        if (transaction == null)
        {
            throw new KeyNotFoundException("Transacao nao encontrada.");
        }
        
        _context.transactions.Remove(transaction);
        await _context.SaveChangesAsync();
        return true;
    }
}