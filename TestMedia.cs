using System;
class TestMedia{
 static void Main(){
 try{var data=new Music().Read().GetAwaiter().GetResult().Split('|');Console.WriteLine("Media session API OK. Fields="+data.Length+" title="+(data[1].Length>0)+" art="+(data[3].Length>0));}catch(Exception e){Console.WriteLine(e.GetType()+" "+e.Message);}
 try{var devices=(IAudioDevices)new AudioDevices();IEndpoint dev;devices.GetDefaultAudioEndpoint(0,1,out dev);
 var iid=typeof(IMeter).GUID;object obj;dev.Activate(ref iid,23,IntPtr.Zero,out obj);float p;((IMeter)obj).GetPeakValue(out p);Console.WriteLine("Default audio meter OK: "+(p>=0&&p<=1));}catch(Exception e){Console.WriteLine(e.GetType()+" "+e.Message);}
 }
}
partial class App{void Post(string str){}}
