using System;
using System.Diagnostics;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.IO;
using System.IO.Pipes;
using System.Linq;
using System.Collections.Generic;
using System.Runtime.InteropServices;
using System.Threading.Tasks;
using System.Windows.Forms;
class Hud:IDisposable{
 [DllImport("kernel32.dll")]static extern bool GetSystemTimes(out ulong idle,out ulong kernel,out ulong user);
 [DllImport("kernel32.dll")]static extern bool GlobalMemoryStatusEx(ref Memory m);
 [StructLayout(LayoutKind.Sequential)]struct Memory{public uint size,load;public ulong total,free,p1,p2,p3,p4,p5;}
 [DllImport("user32.dll")]static extern IntPtr GetForegroundWindow();
 [DllImport("user32.dll")]static extern uint GetWindowThreadProcessId(IntPtr h,out int pid);
  [StructLayout(LayoutKind.Sequential,CharSet=CharSet.Unicode)]
 struct Entry{public uint size,cnt,pid;public IntPtr heap;public uint mod,threads,parent;public int priority;public uint flags;[MarshalAs(UnmanagedType.ByValTStr,SizeConst=260)]public string exe;}
 [DllImport("kernel32.dll")]static extern IntPtr CreateToolhelp32Snapshot(uint flags,uint pid);
 [DllImport("kernel32.dll",CharSet=CharSet.Unicode)]static extern bool Process32First(IntPtr h,ref Entry e);
 [DllImport("kernel32.dll",CharSet=CharSet.Unicode)]static extern bool Process32Next(IntPtr h,ref Entry e);
 [DllImport("kernel32.dll")]static extern bool CloseHandle(IntPtr h);
 static void IncludeRenderChildren(Dictionary<int,int> map){
 if(map.Count==0)return;
 var h=CreateToolhelp32Snapshot(2,0);if(h==new IntPtr(-1))return;
 var all=new Dictionary<int,Entry>();
 try{var e=new Entry{size=(uint)Marshal.SizeOf(typeof(Entry))};
 if(Process32First(h,ref e))do{all[(int)e.pid]=e;}while(Process32Next(h,ref e));}
 finally{CloseHandle(h);}
 foreach(var pair in map.ToArray()){
 Entry child,parent;if(!all.TryGetValue(pair.Key,out child))continue;
 for(int i=0;i<5;i++){
 if(!all.TryGetValue((int)child.parent,out parent)||!string.Equals(child.exe,parent.exe,StringComparison.OrdinalIgnoreCase))break;
 if(!map.ContainsKey((int)parent.pid))map[(int)parent.pid]=pair.Value;
 child=parent;}
 }}
 readonly Action<string> post;
 readonly int self=Process.GetCurrentProcess().Id;
 NamedPipeServerStream pipe;int generation;
 readonly Stopwatch clock=Stopwatch.StartNew();
 long next,received,updated;
 int target,previous,pinned,position,size=1,opacity=76;
 int customX=5000,customY=5000;
 public void MoveTo(int x,int y){
     position=4;
     customX=Math.Max(0,Math.Min(10000,x));
     customY=Math.Max(0,Math.Min(10000,y));
 }
 readonly Sensors sensors=new Sensors();bool gpu=true,cTemp=true,gTemp=true,fpsRequested;HashSet<string> selected=new HashSet<string>();bool enabled=true,cpu=true,ram=true,fps=true,title=true;
 ulong oldIdle,oldBusy;string cpuValue="—",ramValue="—",name="앱 선택",fpsValue="—",state="측정 꺼짐";
 string pinnedName="";
 Dictionary<int,int> rates=new Dictionary<int,int>();
 Bitmap strip;
 public Hud(Action<string> callback){post=callback;Sample();}
 public void Configure(string[] a){
 enabled=a[1]=="1";cpu=a[2]=="1";ram=a[3]=="1";fps=a[4]=="1";title=a[5]=="1";
 position=int.Parse(a[6]);size=int.Parse(a[7]);opacity=int.Parse(a[8]);
 if(position==4&&a.Length>=17)MoveTo(int.Parse(a[15]),int.Parse(a[16]));
 gpu=a[10]=="1";cTemp=a[11]=="1";gTemp=a[12]=="1";int pin=int.Parse(a[9]);
 if(pin!=pinned){pinned=pin;pinnedName=pin==0?"":pin<0&&a.Length>13?a[13]:Name(pin);target=-1;}
 next=0;if(strip!=null){strip.Dispose();strip=null;}
  selected=new HashSet<string>((a.Length>14?a[14]:"").Split(',').Where(k=>k.Length>0).Take(24));
 Demand(extraDemand,needFPS);}
 bool extraDemand,needFPS;
 public void Demand(bool need,bool measure){
 extraDemand=need;needFPS=measure;next=0;
 bool wantFps=enabled&&fps||measure;
 if(wantFps!=fpsRequested){fpsRequested=wantFps;if(wantFps)Start();else Stop();}
 sensors.Enable(enabled||extraDemand);
 }
 static string Name(int id){try{using(var p=Process.GetProcessById(id))return p.ProcessName;}catch{return "";}}
 public void ListApps(){
 var items=new List<string>();
 foreach(var p in Process.GetProcesses())using(p)try{
 if(p.Id!=self&&(p.MainWindowHandle!=IntPtr.Zero||rates.ContainsKey(p.Id)||p.Id==pinned))
 items.Add(p.ProcessName.Replace("|","").Replace(";","")+":"+p.Id);}catch{}
 post("apps|"+string.Join(";",items.OrderBy(t=>t)));}
 void Status(string text){state=text;post("meter|"+(pipe!=null?"1":"0")+"|"+state);}
 public void Stop(){generation++;if(pipe!=null){pipe.Dispose();pipe=null;}rates.Clear();received=0;fpsValue="—";next=0;Status("측정 꺼짐");}
 public async void Start(){
 if(pipe!=null||!fpsRequested)return;
 int id=++generation;
 try{
 string token=Sensors.Token("FPS");
 var channel=pipe=new NamedPipeServerStream("NKP02_"+token,PipeDirection.In,1,PipeTransmissionMode.Byte,PipeOptions.Asynchronous);
 Status("측정 연결 중");
 {
 var connect=channel.WaitForConnectionAsync();
 for(int attempt=0;attempt<3&&!connect.IsCompleted&&id==generation;attempt++){
 using(var worker=Sensors.TaskRun("FPS")){await Task.WhenAny(connect,Task.Delay(2400));}
 }
 if(id!=generation)return;
 if(!connect.IsCompleted)throw new IOException("FPS 작업 연결 시간 초과");
 await connect;
 using(var reader=new StreamReader(channel)){
 while(id==generation){
 string line=await reader.ReadLineAsync();if(id!=generation)return;
 if(line=="waiting"){Status("프레임 대기 중");continue;}
 if(line==null||!line.StartsWith("ok|"))throw new IOException("FPS 측정이 종료되었습니다.");
 var sample=new Dictionary<int,int>();
 foreach(var item in line.Substring(3).Split(',')){
 var pair=item.Split(':');int pid,v;if(pair.Length==2&&int.TryParse(pair[0],out pid)&&int.TryParse(pair[1],out v))sample[pid]=v;}
 IncludeRenderChildren(sample);rates=sample;received=clock.ElapsedMilliseconds;Status("측정 중");
 }}}}
 catch(Exception e){if(id==generation){Stop();Status(e is System.ComponentModel.Win32Exception?"측정 작업 확인 필요":e.Message);}}}
 void Sample(){
 ulong idle,k,u;if(GetSystemTimes(out idle,out k,out u)){
 ulong total=k+u;if(oldBusy!=0&&total>oldBusy)cpuValue=Math.Max(0,Math.Min(100,100-(idle-oldIdle)*100d/(total-oldBusy))).ToString("0")+"%";
 oldIdle=idle;oldBusy=total;}
 var m=new Memory{size=(uint)Marshal.SizeOf(typeof(Memory))};
 if(GlobalMemoryStatusEx(ref m))ramValue=m.load+"%";
 int id;GetWindowThreadProcessId(GetForegroundWindow(),out id);
 if(id>0&&id!=self&&id!=previous){string candidate=Name(id);if(candidate!="explorer"&&candidate!="ShellExperienceHost"&&candidate!="StartMenuExperienceHost"&&candidate!="SearchHost"&&candidate!="TextInputHost")previous=id;}
  if(pinned!=0&&pinnedName!=""&&(pinned<0||Name(pinned)!=pinnedName)){
 pinned=-1;
 foreach(var found in Process.GetProcessesByName(pinnedName))using(found){if(pinned<0||found.MainWindowHandle!=IntPtr.Zero)pinned=found.Id;}}
 id=pinned!=0?pinned:previous;
 string current=id>0?Name(id):"";
 if(pinned!=0&&current!=pinnedName)current="";
 if(target!=id||current==""){fpsValue="—";updated=0;}target=id;
 name=current==""?(pinned==0?"앱 선택":"종료됨"):current;
 int v;
 if(current!=""&&received>0&&clock.ElapsedMilliseconds-received<1800&&rates.TryGetValue(id,out v)){
 fpsValue=v.ToString();updated=received;}
 else if(clock.ElapsedMilliseconds-updated>1600)fpsValue="—";
 sensors.Read(enabled||extraDemand,enabled||extraDemand);sensors.extra["RAM GB"]=((m.total-m.free)/1073741824d).ToString("0.0")+" GB";post("extra|"+string.Join(";",sensors.extra.Select(pair=>pair.Key+"="+pair.Value)));post("metrics|"+cpuValue+"|"+ramValue+"|"+fpsValue+"|"+name.Replace("|","")+"|"+id+"|"+sensors.gpu+"|"+sensors.cpuTemp+"|"+sensors.gpuTemp);
 }
 public Rectangle Draw(Bitmap frame,bool hide=false,Size? available=null){
 if(hide){if((enabled||extraDemand)&&clock.ElapsedMilliseconds>=next){Sample();next=clock.ElapsedMilliseconds+500;}return Rectangle.Empty;}
 if(!enabled||!(cpu||ram||fps||title||gpu||cTemp||gTemp||selected.Count>0)){if(extraDemand&&clock.ElapsedMilliseconds>=next){Sample();next=clock.ElapsedMilliseconds+500;}return Rectangle.Empty;}
 bool tall=frame.Width<frame.Height;
 Size space=available??frame.Size;
 if(clock.ElapsedMilliseconds>=next||strip==null||lastTall!=tall||lastSpace!=space){
 Sample();next=clock.ElapsedMilliseconds+500;
 if(strip!=null)strip.Dispose();strip=Build(tall,space);lastTall=tall;lastSpace=space;}
 // Store offsets relative to the space available after the strip has been sized.
 int travelX=Math.Max(0,space.Width-strip.Width);
 int travelY=Math.Max(0,space.Height-strip.Height);
 int x=position==4?(travelX*customX+5000)/10000:position%2==0?16:travelX-16;
 int y=position==4?(travelY*customY+5000)/10000:position<2?16:travelY-16;
 using(var g=Graphics.FromImage(frame))g.DrawImageUnscaled(strip,x,y);
 return new Rectangle(x,y,strip.Width,strip.Height);
 }
 bool lastTall;
 Size lastSpace;
 Bitmap Build(bool tall,Size space){
 float scale=size==0?.8f:size==2?1.25f:1f;
 var list=new List<string[]>();
  if(cpu)list.Add(new[]{"CPU",cpuValue});
 if(cTemp)list.Add(new[]{"CPU",sensors.cpuTemp,"temp"});
 if(gpu)list.Add(new[]{"GPU",sensors.gpu});
 if(gTemp)list.Add(new[]{"GPU",sensors.gpuTemp,"temp"});
 if(ram)list.Add(new[]{"RAM",ramValue});if(fps)list.Add(new[]{"FPS",fpsValue});
 foreach(var key in selected){
 string value;
 if(sensors.extra.TryGetValue(key,out value))list.Add(new[]{key,value});
 else list.Add(new[]{key,"—"});}
 int cols=tall?1:Math.Min(Math.Max(1,list.Count),Math.Min(6,Math.Max(1,(space.Width-32)/230)));
 int rows=(list.Count+cols-1)/cols;
 scale=Math.Min(scale,Math.Min((space.Width-40f)/(cols*(tall?320:268)),(space.Height-40f)/(rows*63+55)));
 int row=(int)(63*scale),col=(int)((tall?320:268)*scale),pad=(int)(14*scale);
 int width=col*cols;
 int top=title?(int)(43*scale):0;
 int height=top+rows*row+10;
 var b=new Bitmap(width,height);
 using(var g=Graphics.FromImage(b))
 using(var bg=new SolidBrush(Color.FromArgb(Math.Max(0,Math.Min(255,opacity*255/100)),8,14,23)))
 using(var accent=new SolidBrush(Color.FromArgb(148,255,196)))
 using(var heat=new SolidBrush(Color.FromArgb(255,200,125)))
 using(var f=new Font("Segoe UI",21*scale,FontStyle.Bold,GraphicsUnit.Pixel))
 using(var num=new Font("Segoe UI",32*scale,FontStyle.Bold,GraphicsUnit.Pixel))
 using(var small=new Font("Segoe UI",24*scale,FontStyle.Bold,GraphicsUnit.Pixel))
 using(var fmt=new StringFormat{LineAlignment=StringAlignment.Center,Trimming=StringTrimming.EllipsisCharacter,FormatFlags=StringFormatFlags.NoWrap})
 using(var path=new GraphicsPath()){
 g.SmoothingMode=SmoothingMode.AntiAlias;g.TextRenderingHint=System.Drawing.Text.TextRenderingHint.AntiAliasGridFit;
 int r=Math.Min(24,Math.Min(width,height)/2);path.AddArc(0,0,r,r,180,90);path.AddArc(width-r,0,r,r,270,90);path.AddArc(width-r,height-r,r,r,0,90);path.AddArc(0,height-r,r,r,90,90);path.CloseFigure();g.FillPath(bg,path);
 if(title)g.DrawString(name,f,Brushes.White,new RectangleF(pad,5,width-2*pad,top),fmt);
 for(int i=0;i<list.Count;i++){
 int x=i%cols*col,y=top+5+i/cols*row,w=col;
 fmt.Alignment=StringAlignment.Near;g.DrawString(list[i][0],f,list[i].Length==3||list[i][1].Contains("°")?heat:accent,new RectangleF(x+pad,y,w,row),fmt);
 fmt.Alignment=StringAlignment.Far;g.DrawString(list[i][1],list[i][1].Length>6?small:num,Brushes.White,new RectangleF(x+pad,y,w-2*pad,row),fmt);
 }}
 return b;}
 public void Dispose(){sensors.Dispose();Stop();if(strip!=null)strip.Dispose();}
}





