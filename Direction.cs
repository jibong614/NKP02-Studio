using System;
using System.Drawing;
using System.Windows.Forms;
using System.Runtime.InteropServices;
using System.Drawing.Drawing2D;
static class Direction {
 [StructLayout(LayoutKind.Explicit,Size=220)]
 struct Mode {
 [FieldOffset(68)]public ushort size;
 [FieldOffset(72)]public int fields;
 [FieldOffset(84)]public int orientation;
 [FieldOffset(172)]public int width;
 [FieldOffset(176)]public int height;
 }
 [DllImport("user32.dll",CharSet=CharSet.Unicode)]
 static extern bool EnumDisplaySettings(string name,int index,ref Mode mode);
 [DllImport("user32.dll",CharSet=CharSet.Unicode)]
 static extern int ChangeDisplaySettingsEx(string name,ref Mode mode,IntPtr hwnd,int flags,IntPtr param);

 [StructLayout(LayoutKind.Sequential,CharSet=CharSet.Unicode)]
 struct Device {
 public int size;
 [MarshalAs(UnmanagedType.ByValTStr,SizeConst=32)]public string name;
 [MarshalAs(UnmanagedType.ByValTStr,SizeConst=128)]public string label;
 public int flags;
 [MarshalAs(UnmanagedType.ByValTStr,SizeConst=128)]public string id;
 [MarshalAs(UnmanagedType.ByValTStr,SizeConst=128)]public string key;
 }
 [DllImport("user32.dll",CharSet=CharSet.Unicode)]
 static extern bool EnumDisplayDevices(string name,int index,ref Device device,int flags);
 static string VirtualTarget(){
 string found=null;
 Device d=new Device{size=Marshal.SizeOf(typeof(Device))},child=d;
 for(int i=0;EnumDisplayDevices(null,i,ref d,0);i++){
 if((d.flags&12)!=0)continue;
 for(int j=0;EnumDisplayDevices(d.name,j,ref child,0);j++){
 if(!child.id.StartsWith(@"MONITOR\MTT1337\",StringComparison.OrdinalIgnoreCase))continue;
 if(found!=null)return null;
 found=d.name;
 }}
 return found;
 }
 [DllImport("user32.dll")]
 static extern int SetDisplayConfig(uint paths,IntPtr pathInfo,uint modes,IntPtr modeInfo,uint flags);
 static bool Project(bool enable){
 return SetDisplayConfig(0,IntPtr.Zero,0,IntPtr.Zero,0x80u|(enable?4u:1u))==0;
 }

 public static bool SetExtended(bool enable){
 try{
 string name=VirtualTarget();
 if(name==null)return false;
 Mode current=new Mode{size=220};
 bool attached=EnumDisplaySettings(name,-1,ref current)&&current.width>0;
 if(attached==enable)return true;
 // Projection applies to the whole desktop. Only allow the physical + MTT pair.
 int total=0,virtualCount=0;
 using(var query=new System.Management.ManagementObjectSearcher("SELECT DeviceID FROM Win32_PnPEntity WHERE PNPClass='Monitor' AND Present=True"))
 using(var devices=query.Get()){
 foreach(System.Management.ManagementObject item in devices){
 using(item){
 total++;
 if(Convert.ToString(item["DeviceID"]).StartsWith(@"DISPLAY\MTT1337\",StringComparison.OrdinalIgnoreCase))virtualCount++;
 }
 }}
 if(total!=2||virtualCount!=1||Screen.PrimaryScreen==null||Screen.PrimaryScreen.DeviceName==name)return false;
 foreach(var screen in Screen.AllScreens)if(!screen.Primary&&screen.DeviceName!=name)return false;
 return Project(enable);
 }catch(Exception){return false;}
 }
 public static bool Supported(int w,int h){return Math.Max(w,h)==1920&&(Math.Min(w,h)==462||Math.Min(w,h)==480);}
 public static int Current(string name){
 Mode m=new Mode{size=220};return EnumDisplaySettings(name,-1,ref m)?m.orientation:0;}
 public static void Apply(Screen s,int angle,bool testOnly=false){
 Mode m=new Mode{size=220};
 if(s==null||s.Primary||!EnumDisplaySettings(s.DeviceName,-1,ref m)||!Supported(m.width,m.height)||angle<0||angle>3)
 throw new Exception("NKP02 확장 화면을 확인하세요.");
 if((angle%2)!=(m.orientation%2)){int w=m.width;m.width=m.height;m.height=w;}
 m.orientation=angle;m.fields=0x80|0x80000|0x100000;
 int code=ChangeDisplaySettingsEx(s.DeviceName,ref m,IntPtr.Zero,2,IntPtr.Zero);
 if(code==0&&!testOnly)code=ChangeDisplaySettingsEx(s.DeviceName,ref m,IntPtr.Zero,0,IntPtr.Zero);
 if(code!=0)throw new Exception("Windows에서 방향 변경을 거부했습니다 ("+code+"). 디스플레이 설정을 확인하세요.");}
 public static Bitmap Clock(){
 var b=new Bitmap(462,1920);var t=DateTime.Now;
 using(var g=Graphics.FromImage(b))
 using(var fill=new LinearGradientBrush(new Rectangle(0,0,462,1920),Color.FromArgb(12,25,54),Color.FromArgb(15,91,99),90f))
 using(var big=new Font("Segoe UI",172,FontStyle.Bold))
 using(var small=new Font("Segoe UI",32,FontStyle.Bold))
 using(var center=new StringFormat{Alignment=StringAlignment.Center}){
 g.FillRectangle(fill,0,0,462,1920);g.TextRenderingHint=System.Drawing.Text.TextRenderingHint.AntiAliasGridFit;
 g.DrawString("NKP02",small,Brushes.Aquamarine,231,135,center);
 g.DrawString(t.ToString("HH"),big,Brushes.White,231,380,center);
 g.DrawString(t.ToString("mm"),big,Brushes.White,231,730,center);
 g.DrawString(t.ToString("ss"),big,Brushes.Aquamarine,231,1080,center);
 g.DrawString(t.ToString("yyyy.MM.dd"),small,Brushes.White,231,1620,center);
 g.FillRectangle(Brushes.Aquamarine,0,1894,(int)(462*(t.Second+t.Millisecond/1000.0)/60),26);}
 return b;}
}
