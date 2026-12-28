using System;
using System.Runtime.InteropServices;
using System.Windows.Forms;
[ComImport,Guid("BCDE0395-E52F-467C-8E3D-C4579291692E")]class AudioDevices{}
[ComImport,Guid("A95664D2-9614-4F35-A746-DE8DB63617E6"),InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
interface IAudioDevices{void Enum(int a,int b,out IntPtr c);void GetDefaultAudioEndpoint(int flow,int role,out IEndpoint dev);}
[ComImport,Guid("D666063F-1587-4E43-81F1-B948E807363F"),InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
interface IEndpoint{void Activate(ref Guid id,int context,IntPtr param,[MarshalAs(UnmanagedType.IUnknown)]out object result);}
[ComImport,Guid("C02216F6-8C67-4B5B-9D00-D008E73E0064"),InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
interface IMeter{void GetPeakValue(out float peak);}
partial class App{
 Timer meterTimer;IMeter meter;DateTime refresh;
 void Audio(bool on){
 if(meterTimer==null){meterTimer=new Timer{Interval=100};meterTimer.Tick+=(s,e)=>MeterSample();}
 meterTimer.Enabled=on;if(!on){meter=null;refresh=DateTime.MinValue;}
 }
 void MeterSample(){
 try{
 if(DateTime.UtcNow>=refresh){
 refresh=DateTime.UtcNow.AddSeconds(8);
 var devices=(IAudioDevices)new AudioDevices();IEndpoint dev;devices.GetDefaultAudioEndpoint(0,1,out dev);
 var iid=typeof(IMeter).GUID;object obj;dev.Activate(ref iid,23,IntPtr.Zero,out obj);
 meter=(IMeter)obj;Marshal.ReleaseComObject(dev);Marshal.ReleaseComObject(devices);}
 if(meter!=null){float peak;meter.GetPeakValue(out peak);Post("peak|"+Math.Sqrt(peak).ToString("0.000",System.Globalization.CultureInfo.InvariantCulture));}
 }catch{meter=null;}}
}
