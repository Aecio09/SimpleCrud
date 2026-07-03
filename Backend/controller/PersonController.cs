using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

[ApiController]
[Route("api/[controller]")]
public class PersonController : ControllerBase
{
    private readonly PersonService _personService;

    public PersonController(PersonService personService)
    {
        _personService = personService;
    }

    [HttpPost]
    public async Task<IActionResult> CreatePerson(Person person)
    {
        var createdPerson = await _personService.CreatePersonAsync(person);
        return Ok(createdPerson);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdatePerson(int id, Person person)
    {
        person.Id = id;
        var updatedPerson = await _personService.UpdatePersonAsync(person);
        return Ok(updatedPerson);
    }

    [HttpGet]
    public async Task<IActionResult> GetAllPeople()
    {
        var people = await _personService.GetAllPeopleAsync();
        return Ok(people);
    }

    [HttpGet("totals")]
    public async Task<IActionResult> GetPersonTotals()
    {
        var totals = await _personService.GetPersonTotalsAsync();
        return Ok(totals);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeletePerson(int id)
    {
        var result = await _personService.DeletePersonAsync(id);
        if (!result)
        {
            return NotFound();
        }
        return Ok();
    }
}