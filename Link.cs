using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.Drawing.Drawing2D;
using System.IO;
using System.IO.Ports;
using Microsoft.Win32;
using System.Linq;
using System.Threading;
class PanelLink:IDisposable {
 public SerialPort port;
 public int count;
public int bytes;
static int quality=75,small;
static readonly ImageCodecInfo jpeg=ImageCodecInfo.GetImageEncoders().First(x=>x.MimeType=="image/jpeg");
 public static string Detect(){
 using(var root=Registry.LocalMachine.OpenSubKey(@"SYSTEM\CurrentControlSet\Enum\USB\VID_33C3&PID_F101&MI_00")){
 if(root!=null)foreach(var id in root.GetSubKeyNames())
 using(var key=root.OpenSubKey(id+@"\Device Parameters")){
 string name=key==null?null:key.GetValue("PortName") as string;
 if(name!=null && SerialPort.GetPortNames().Contains(name))return name;
 }}throw new IOException("NKP02 연결을 확인하세요.");}
 public PanelLink(){
 string name=Detect();
 // Verify that a stale registry key has not been assigned to another device.
 using(var q=new System.Management.ManagementObjectSearcher("SELECT DeviceID,PNPDeviceID FROM Win32_SerialPort"))
 using(var rows=q.Get()){
 if(!rows.Cast<System.Management.ManagementObject>().Any(x=>(string)x["DeviceID"]==name && ((string)x["PNPDeviceID"]).StartsWith(@"USB\VID_33C3&PID_F101&MI_00\",StringComparison.OrdinalIgnoreCase)))throw new IOException("USB 장치 확인 실패");}
 port=new SerialPort(name,115200){WriteTimeout=800,DtrEnable=true,RtsEnable=true};
 try{port.Open();}catch{port.Dispose();throw;}
 }
 // Frame format: https://github.com/mike-novotny/sensor-panel
 public static byte[] Encode(Bitmap b,int rotation,bool first){
 using(var copy=(Bitmap)b.Clone())
 using(var stream=new MemoryStream()){
 copy.RotateFlip((RotateFlipType)rotation);
 byte[] h=new byte[60];h[0]=(byte)(first?3:0);h[1]=60;h[5]=6;h[17]=79;h[18]=84;h[19]=6;h[24]=h[33]=27;
 new byte[]{137,179,255,255,0,0,0,0,9,0,0,1,0,3,0,2,3}.CopyTo(h,39);
 int q=quality;
while(true){
 stream.SetLength(0);stream.Position=0;stream.Write(h,0,60);
 using(var options=new EncoderParameters(1)){
 options.Param[0]=new EncoderParameter(System.Drawing.Imaging.Encoder.Quality,(long)q);
 copy.Save(stream,jpeg,options);}
 if(stream.Length<=112000||q<=3)break;
 q=Math.Max(3,Math.Min(q-6,(int)(q*95000L/stream.Length)));
}
quality=q;if(stream.Length<74000){if(++small>=4){quality=Math.Min(75,q+12);small=0;}}else small=0;
 byte[] buf=stream.ToArray(); BitConverter.GetBytes(buf.Length).CopyTo(buf,8);BitConverter.GetBytes(buf.Length-60).CopyTo(buf,56);return buf;}}
 public static byte[] BacklightPacket(int value){
 if(value<0||value>100)throw new ArgumentOutOfRangeException("value");
 return new byte[]{0xAA,0xBB,(byte)value,0xCC,0xDD};
 }
 public bool HasBacklight{get;private set;}
 public int AppliedLevel{get;private set;}
 public bool Identify(){
 HasBacklight=false;AppliedLevel=-1;
 try{
 port.DiscardInBuffer();port.ReadTimeout=500;
 var ask=new byte[]{0xF0,0xA5,0x5A,0x0F};
 port.Write(ask,0,ask.Length);
 byte[] reply=new byte[26];int offset=0;
 var sw=System.Diagnostics.Stopwatch.StartNew();
 while(offset<reply.Length&&sw.ElapsedMilliseconds<650)offset+=port.Read(reply,offset,reply.Length-offset);
 string info=System.Text.Encoding.ASCII.GetString(reply,0,offset);
 HasBacklight=info.StartsWith("VMAXD160462*1920",StringComparison.Ordinal);
 }catch(TimeoutException){}
 return HasBacklight;
 }
 public void Backlight(int level){
 if(!HasBacklight||level==AppliedLevel)return;
 var bytes=BacklightPacket(level);port.Write(bytes,0,bytes.Length);AppliedLevel=level;
 }
 public void Send(Bitmap b,int rotation){
 byte[] buf=Encode(b,rotation,count==0);bytes=buf.Length;port.Write(buf,0,buf.Length);count++;}
 public void Dispose(){port.Dispose();}
 public static Bitmap Clock(System.Globalization.CultureInfo culture=null){
 var b=new Bitmap(1920,462,PixelFormat.Format24bppRgb);
 using(var g=Graphics.FromImage(b))
 using(var fill=new LinearGradientBrush(new Rectangle(0,0,1920,462),Color.FromArgb(12,25,54),Color.FromArgb(15,91,99),20f))
 using(var font=new Font("Segoe UI",152,FontStyle.Bold))
 using(var label=new Font("Segoe UI",38,FontStyle.Bold)){
 g.FillRectangle(fill,0,0,1920,462);var t=DateTime.Now;
 g.TextRenderingHint=System.Drawing.Text.TextRenderingHint.AntiAliasGridFit;
 g.DrawString(t.ToString("HH:mm:ss"),font,Brushes.White,45,58);
 g.DrawString("NKP02   /   LIVE",label,Brushes.Aquamarine,1260,123);
 g.DrawString(t.ToString("yyyy.MM.dd   ddd",culture),label,Brushes.White,1260,218);
 g.FillRectangle(Brushes.Aquamarine,0,435,(int)(1920*(t.Second+t.Millisecond/1000.0)/60),27);
 }return b;}
 public static void Test(int n,int r){
 using(var link=new PanelLink()){
 var sw=System.Diagnostics.Stopwatch.StartNew();
 for(int i=0;i<n;i++){using(var b=Clock())link.Send(b,r);Thread.Sleep(100);}
 Console.WriteLine("{0} frames {1} ms, queued {2}",link.count,sw.ElapsedMilliseconds,link.port.BytesToWrite);}}
}

