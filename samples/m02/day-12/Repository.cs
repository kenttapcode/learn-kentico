public interface IRepo { int Count(); }
public sealed class SeedRepo : IRepo { public int Count() => 3; }
public sealed class EmptyRepo : IRepo { public int Count() => 0; }
