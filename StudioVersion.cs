using System.Reflection;

[assembly: AssemblyProduct("NKP02 Studio")]
[assembly: AssemblyVersion(StudioVersion.Number + ".0")]
[assembly: AssemblyFileVersion(StudioVersion.Number + ".0")]
[assembly: AssemblyInformationalVersion(StudioVersion.Number)]

internal static class StudioVersion
{
    public const string Number = "1.0.25";
    public const string Label = "v" + Number;
}
