using backend.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BowlerController : ControllerBase
{
    private readonly BowlingLeagueContext _context;

    public BowlerController(BowlingLeagueContext context)
    {
        _context = context;
    }

    public record BowlerDto(
        string? FirstName,
        string? MiddleInitial,
        string? LastName,
        string? TeamName,
        string? Address,
        string? City,
        string? State,
        string? Zip,
        string? PhoneNumber
    );

    [HttpGet]
    public async Task<ActionResult<IEnumerable<BowlerDto>>> GetBowlers()
    {
        var bowlers = await _context.Bowlers
            .Include(b => b.Team)
            .Where(b => b.Team != null &&
                        (b.Team.TeamName == "Marlins" || b.Team.TeamName == "Sharks"))
            .Select(b => new BowlerDto(
                FirstName: b.BowlerFirstName,
                MiddleInitial: b.BowlerMiddleInit,
                LastName: b.BowlerLastName,
                TeamName: b.Team != null ? b.Team.TeamName : null,
                Address: b.BowlerAddress,
                City: b.BowlerCity,
                State: b.BowlerState,
                Zip: b.BowlerZip,
                PhoneNumber: b.BowlerPhoneNumber
            ))
            .ToListAsync();

        return Ok(bowlers);
    }
}

