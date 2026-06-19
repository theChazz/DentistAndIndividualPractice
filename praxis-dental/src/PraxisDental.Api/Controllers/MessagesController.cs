using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using PraxisDental.Api.Dtos;
using PraxisDental.Api.Services;

namespace PraxisDental.Api.Controllers;

/// <summary>
/// WhatsApp inbox for the front desk. Threads are held in a process-wide <see cref="MessageStore"/>
/// (no entity exists, and the Data project is owned by the data-engineer). Replies are a simulated send:
/// the comms-engineer plugs the real WhatsApp Business send behind <c>POST /reply</c> later.
/// </summary>
[ApiController]
[Authorize(Policy = "area:messages")]
[Route("api/v1/messages")]
public class MessagesController : ControllerBase
{
    private readonly MessageStore _store;
    public MessagesController(MessageStore store) => _store = store;

    /// <summary>List inbox threads (most-recent activity first).</summary>
    [HttpGet]
    public ActionResult<IEnumerable<ThreadSummaryDto>> List() => Ok(_store.ListThreads());

    /// <summary>Quick-reply templates for the composer. Declared before the {id} route so it isn't shadowed.</summary>
    [HttpGet("templates")]
    public ActionResult<IEnumerable<MessageTemplateDto>> Templates() => Ok(MessageStore.Templates());

    /// <summary>Open a single thread (clears its unread flag) and return the full message list.</summary>
    [HttpGet("{id:guid}")]
    public ActionResult<ThreadDetailDto> Get(Guid id)
    {
        var thread = _store.GetThread(id);
        return thread is null ? NotFound() : Ok(thread);
    }

    /// <summary>Append a practice reply (simulated send) and return the updated thread.</summary>
    [HttpPost("{id:guid}/reply")]
    public ActionResult<ThreadDetailDto> Reply(Guid id, ReplyRequest req)
    {
        if (string.IsNullOrWhiteSpace(req.Body))
            return BadRequest(new { message = "Reply body is required." });
        var thread = _store.Reply(id, req.Body.Trim());
        return thread is null ? NotFound() : Ok(thread);
    }
}
