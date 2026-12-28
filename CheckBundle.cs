using System;
using System.Reflection;
using System.IO;
using System.Linq;
class CheckBundle{
 static void Main(){
 var a=Assembly.LoadFile(Path.GetFullPath(@"dist\NKP02-Studio-Setup.exe"));
 var bundle=a.GetType("Setup").GetMethod("Bundle",BindingFlags.NonPublic|BindingFlags.Static);
 foreach(var name in new[]{"tools","app"}){
 string dir=Path.Combine("check",name);
 bundle.Invoke(null,new object[]{dir,name+"/"});
 foreach(var f in Directory.GetFiles("package\\"+name,"*",SearchOption.AllDirectories)){
 if(!File.ReadAllBytes(f).SequenceEqual(File.ReadAllBytes("check"+f.Substring(7))))throw new Exception(f);
 Console.WriteLine(Path.GetFileName(f)+" OK");}}}}
