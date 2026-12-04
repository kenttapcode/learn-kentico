using CorporateMvc.Data;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CorporateMvc.Controllers;

#region editor-role
[Authorize(Roles = "Editor")]
[Route("editor/articles")]
public sealed class EditorController(EditorStore store) : Controller
{
    [HttpGet("new")]
    public IActionResult Create() => View(new NewArticle());

    [HttpPost("new")]
    public async Task<IActionResult> Create(NewArticle input, CancellationToken token)
    {
        if (!ModelState.IsValid) return View(input);
        if (await store.CreateAsync(input.Id, input.Title!, input.CategoryId, token))
            return RedirectToAction(nameof(Edit), new { id = input.Id });

        ModelState.AddModelError("", "ID đã có hoặc category chưa tồn tại.");
        return View(input);
    }

    [HttpGet("{id:int:min(1)}/edit", Name = "editor-edit")]
    public async Task<IActionResult> Edit([FromRoute] int id, CancellationToken token)
    {
        var article = await store.FindAsync(id, token);
        return article is null ? NotFound() : View(new EditTitle { Title = article.Title });
    }

    [HttpPost("{id:int:min(1)}/edit")]
    public async Task<IActionResult> Edit([FromRoute] int id, EditTitle input, CancellationToken token)
    {
        if (!ModelState.IsValid) return View(input);
        if (!await store.RenameAsync(id, input.Title!, token)) return NotFound();
        return RedirectToAction(nameof(Edit), new { id });
    }

    [HttpPost("{id:int:min(1)}/delete")]
    public async Task<IActionResult> Delete([FromRoute] int id, CancellationToken token)
    {
        return await store.DeleteAsync(id, token) ? RedirectToAction(nameof(Create)) : NotFound();
    }
}
#endregion
