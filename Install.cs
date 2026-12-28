using System;
using System.IO;
using System.Runtime.InteropServices;
using System.ComponentModel;
using System.Security.Cryptography;
using System.Text;
using System.Management;
class Install {
[StructLayout(LayoutKind.Sequential)]struct Device{public int size;public Guid guid;public uint dev;public IntPtr reserved;}
[DllImport("setupapi.dll",SetLastError=true)]static extern IntPtr SetupDiCreateDeviceInfoList(ref Guid g,IntPtr hwnd);
[DllImport("setupapi.dll",CharSet=CharSet.Unicode,SetLastError=true)]static extern bool SetupDiCreateDeviceInfo(IntPtr h,string name,ref Guid g,string description,IntPtr hwnd,int flags,ref Device d);
[DllImport("setupapi.dll",CharSet=CharSet.Unicode,SetLastError=true)]static extern bool SetupDiSetDeviceRegistryProperty(IntPtr h,ref Device d,int key,byte[] bytes,int len);
[DllImport("setupapi.dll",SetLastError=true)]static extern bool SetupDiCallClassInstaller(int fn,IntPtr h,ref Device d);
[DllImport("setupapi.dll")]static extern bool SetupDiDestroyDeviceInfoList(IntPtr h);
[DllImport("newdev.dll",CharSet=CharSet.Unicode,SetLastError=true)]static extern bool UpdateDriverForPlugAndPlayDevices(IntPtr wnd,string id,string inf,int flags,out bool reboot);
static void Check(bool ok){if(!ok)throw new Win32Exception(Marshal.GetLastWin32Error());}
static string dir=@"C:\VirtualDisplayDriver";
static void Copy(string path,string hash){
 byte[] b=File.ReadAllBytes(Path.Combine(AppDomain.CurrentDomain.BaseDirectory,path));
 if(BitConverter.ToString(SHA256.Create().ComputeHash(b)).Replace("-","")!=hash)throw new Exception("Hash mismatch");
 using(var fs=new FileStream(Path.Combine(dir,Path.GetFileName(path)),FileMode.CreateNew))fs.Write(b,0,b.Length);
}
static int Main(){
 try{
 using(var q=new ManagementObjectSearcher("SELECT Name FROM Win32_PnPEntity WHERE Name='Virtual Display Driver'"))
 if(q.Get().Count>0||Directory.Exists(dir))return 10;
 Directory.CreateDirectory(dir);
 Copy(@"driver\MttVDD.cat","EE3501E3120210E16CF198B57CAC55B23F4AD41A58F597199D99C47D6A5F5AC8");
 Copy(@"driver\MttVDD.dll","B0E39E6EA01171F1DCA7B047D09100400F40883CE6A4FE1B37EB80AC095D7828");
 Copy(@"driver\MttVDD.inf","2CB2BBF71A3174BC37E5E12BE245EB8B767B6B3AAC0AB2B36DA55CCC61F943B9");
 Copy("vdd_settings.xml","3551A484D342456FA9689D6280C1D70463568D6DDC9A8F1A5FAF8FE3DA12AE3A");
 Guid g=new Guid("4D36E968-E325-11CE-BFC1-08002BE10318");Device d=new Device();d.size=Marshal.SizeOf(d);
 IntPtr h=SetupDiCreateDeviceInfoList(ref g,IntPtr.Zero);Check(h!=new IntPtr(-1));
 try{
 Check(SetupDiCreateDeviceInfo(h,"Display",ref g,null,IntPtr.Zero,1,ref d));
 const string id=@"Root\MttVDD";byte[] data=Encoding.Unicode.GetBytes(id+"\0\0");
 Check(SetupDiSetDeviceRegistryProperty(h,ref d,1,data,data.Length));
 Check(SetupDiCallClassInstaller(0x19,h,ref d));
 bool reboot;
 if(!UpdateDriverForPlugAndPlayDevices(IntPtr.Zero,id,Path.Combine(dir,"MttVDD.inf"),0,out reboot)){
 int err=Marshal.GetLastWin32Error();SetupDiCallClassInstaller(5,h,ref d);throw new Win32Exception(err);}
 return reboot?3010:0;
 }finally{SetupDiDestroyDeviceInfoList(h);}
 }catch(Exception e){Console.Error.WriteLine(e);return e is Win32Exception?((Win32Exception)e).NativeErrorCode:1;}
}}
