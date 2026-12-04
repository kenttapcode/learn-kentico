using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CorporateMvc.Controllers;

[Route("account")]
public sealed class AccountController(IConfiguration config) : Controller
{
    [HttpGet("login")]
    public IActionResult Login() => View(new LoginInput());

    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginInput input)
    {
        if (!ModelState.IsValid) return View(input);
        string? role = input.Username switch { "editor" => "Editor", "reader" => "Reader", _ => null };
        var configured = role is null ? null : config[$"LabAccounts:{role}Password"];
        if (string.IsNullOrWhiteSpace(configured) || !SamePassword(input.Password!, configured))
        {
            ModelState.AddModelError("", "Thông tin đăng nhập không hợp lệ.");
            return View(input);
        }

        var claims = new[] { new Claim(ClaimTypes.Name, input.Username!), new Claim(ClaimTypes.Role, role!) };
        var identity = new ClaimsIdentity(claims, CookieAuthenticationDefaults.AuthenticationScheme);
        await HttpContext.SignInAsync(new ClaimsPrincipal(identity));
        return RedirectToAction(nameof(Index));
    }

    [Authorize]
    [HttpGet("")]
    public IActionResult Index()
    {
        const string key = "AccountVisits";
        var visits = (HttpContext.Session.GetInt32(key) ?? 0) + 1;
        HttpContext.Session.SetInt32(key, visits);
        return View(visits);
    }

    [Authorize]
    [HttpPost("logout")]
    public async Task<IActionResult> Logout()
    {
        HttpContext.Session.Clear();
        await HttpContext.SignOutAsync();
        return RedirectToAction("Index", "Home");
    }

    [HttpGet("denied")]
    public IActionResult Denied() => StatusCode(403, "Tài khoản thiếu quyền truy cập.");

    private static bool SamePassword(string input, string expected) =>
        CryptographicOperations.FixedTimeEquals(SHA256.HashData(Encoding.UTF8.GetBytes(input)),
            SHA256.HashData(Encoding.UTF8.GetBytes(expected)));
}
