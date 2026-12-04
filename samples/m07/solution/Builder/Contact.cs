using System.ComponentModel.DataAnnotations;

namespace Corporate.Builder;

public static class ContactTopics
{
    public static IReadOnlyList<string> Options { get; } = ["General", "Careers", "Content"];
}

public sealed class ContactInput
{
    [Required(ErrorMessage = "Nhập email.")]
    [EmailAddress(ErrorMessage = "Email chưa hợp lệ.")]
    [StringLength(254)]
    public string? Email { get; set; }

    [Required(ErrorMessage = "Chọn chủ đề.")]
    [StringLength(20)]
    public string? Topic { get; set; }

    [Required(ErrorMessage = "Nhập nội dung.")]
    [StringLength(500, MinimumLength = 5)]
    public string? Message { get; set; }
}

public sealed record ContactSubmission(int Id, string Email, string Topic, string Message);

public sealed class FixtureInbox
{
    private readonly List<ContactSubmission> messages = new();
    private readonly object gate = new();

    public int Count
    {
        get { lock (gate) return messages.Count; }
    }

    #region store-submission
    public int Add(ContactInput input)
    {
        Validator.ValidateObject(input, new ValidationContext(input), validateAllProperties: true);
        if (!ContactTopics.Options.Contains(input.Topic!))
            throw new ValidationException("Unknown contact topic.");

        lock (gate)
        {
            var receipt = messages.Count + 1;
            messages.Add(new ContactSubmission(receipt, input.Email!, input.Topic!, input.Message!.Trim()));
            return receipt;
        }
    }
    #endregion
}
