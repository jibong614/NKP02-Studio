using System;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.Diagnostics;
using System.IO;
using System.Windows.Forms;
using System.Threading.Tasks;
using System.Linq;

class Picker:Form{
 public Rectangle Selected;
 Point anchor; int w,h; bool down;
 bool tall,ratio;public Picker(int width,int height,bool locked,bool portrait){tall=portrait;ratio=locked;
 w=width;h=height;FormBorderStyle=FormBorderStyle.None;StartPosition=FormStartPosition.Manual;Bounds=SystemInformation.VirtualScreen;
 TopMost=true;DoubleBuffered=true;BackColor=Color.FromArgb(9,15,27);Opacity=.55;Cursor=Cursors.Cross;Font=new Font("Malgun Gothic",13,FontStyle.Bold);
 Shown+=(s,e)=>MoveBox(PointToClient(Cursor.Position));
 MouseMove+=(s,e)=>MoveBox(e.Location);
 MouseDown+=(s,e)=>{if(e.Button==MouseButtons.Right){Close();return;}anchor=e.Location;down=true;MoveBox(e.Location);};
 MouseUp+=(s,e)=>{if(down){MoveBox(e.Location);Confirm();down=false;}};
 KeyDown+=(s,e)=>{if(e.KeyCode==Keys.Escape)Close();if(e.KeyCode==Keys.Enter)Confirm();};
 }
 void MoveBox(Point p){
 if(w>0){
 var screen=Screen.FromPoint(PointToScreen(p)).Bounds;
 int x=Math.Max(screen.Left,Math.Min(screen.Right-w,p.X+Left-w/2)),y=Math.Max(screen.Top,Math.Min(screen.Bottom-h,p.Y+Top-h/2));
 Selected=new Rectangle(x-Left,y-Top,w,h);
 }else if(down&&ratio){
 var screen=Screen.FromPoint(PointToScreen(anchor)).Bounds;screen.Offset(-Left,-Top);
 Selected=Locked(anchor,p,screen,tall);
 }else if(down)Selected=new Rectangle(Math.Min(anchor.X,p.X),Math.Min(anchor.Y,p.Y),Math.Abs(p.X-anchor.X),Math.Abs(p.Y-anchor.Y));
 Invalidate();}
 public static Rectangle Locked(Point a,Point p,Rectangle bounds,bool portrait=false){
 if(portrait){
 var swap=Locked(new Point(a.Y,a.X),new Point(p.Y,p.X),new Rectangle(bounds.Y,bounds.X,bounds.Height,bounds.Width),false);
 return new Rectangle(swap.Y,swap.X,swap.Height,swap.Width);}
 double aspect=1920.0/462.0;
 int dx=p.X-a.X,dy=p.Y-a.Y;
 int maxW=dx<0?a.X-bounds.Left:bounds.Right-a.X;
 int maxH=dy<0?a.Y-bounds.Top:bounds.Bottom-a.Y;
 double wanted=Math.Max(Math.Abs(dx),Math.Abs(dy)*aspect);
 int width=(int)Math.Round(Math.Min(wanted,Math.Min(maxW,maxH*aspect)));
 int height=(int)Math.Round(width/aspect);
 return new Rectangle(dx<0?a.X-width:a.X,dy<0?a.Y-height:a.Y,width,height);
 }
 void Confirm(){
 if(Selected.Width<16||Selected.Height<16)return;
 var r=RectangleToScreen(Selected);
 if(!Screen.AllScreens.Any(m=>m.Bounds.Contains(r))){System.Media.SystemSounds.Beep.Play();return;}
 Selected=r;DialogResult=DialogResult.OK;}
 protected override void OnPaint(PaintEventArgs e){
 var g=e.Graphics;g.FillRectangle(Brushes.DarkCyan,Selected);using(var p=new Pen(Color.Aquamarine,4))g.DrawRectangle(p,Selected);
 Point pos=PointToClient(Cursor.Position);
 var mode=ratio?(tall?"462:1920":"1920:462")+StudioLanguage.Text(" 고정"," locked"," 固定"," 固定"):
     w==0?StudioLanguage.Text("자유 드래그","Free drag","自由選択","自由拖动"):StudioLanguage.Text("클릭으로 선택","Click to select","クリックで選択","点击选择");
 var line=mode+"    "+Selected.Width+" × "+Selected.Height+"     Esc "+StudioLanguage.Text("취소","Cancel","キャンセル","取消");
 var screen=Screen.FromPoint(Cursor.Position).Bounds;var left=screen.Left-Left+20;var top=screen.Top-Top+18;
 g.FillRectangle(Brushes.Black,left,top,410,50);g.DrawString(line,Font,Brushes.White,left+12,top+10);
 }}
class Decoder:IDisposable{
 Process p;public volatile bool ended,closed;public string error; Bitmap frame;object gate=new object();public volatile bool paused;
 public int Frames,Rate,Offset;public int Seconds{get{return Offset+Frames/Rate;}} public Decoder(string path,int fps,int start=0){Rate=fps;Offset=start;
 string exe=Path.GetFullPath(Path.Combine(Application.StartupPath,@"ffmpeg.exe"));
 p=Process.Start(new ProcessStartInfo(exe,"-nostdin -v error -re -protocol_whitelist file -ss "+start+" -i \""+path+"\" -an -vf \"fps="+fps+",scale='min(1920,iw)':'min(1440,ih)':force_original_aspect_ratio=decrease\" -c:v bmp -f image2pipe pipe:1"){UseShellExecute=false,CreateNoWindow=true,RedirectStandardOutput=true});
 Task.Run((Action)Loop);}
 void Loop(){
 try{using(var reader=new BinaryReader(p.StandardOutput.BaseStream)){
 bool any=false;
 while(!closed){
 while(paused&&any&&!closed)System.Threading.Thread.Sleep(40);
 byte[] head=reader.ReadBytes(6);if(head.Length!=6){if(!any)error="재생할 수 없는 파일입니다.";break;}
 int len=BitConverter.ToInt32(head,2);if(len<54||len>24000000)throw new IOException();
 byte[] data=new byte[len];head.CopyTo(data,0);
 int off=6;while(off<len){int n=reader.Read(data,off,len-off);if(n==0)throw new EndOfStreamException();off+=n;}
 using(var ms=new MemoryStream(data))using(var b=new Bitmap(ms))lock(gate){if(closed)return;if(frame!=null)frame.Dispose();frame=new Bitmap(b);Frames++;any=true;}
 }}}
 catch(Exception ex){if(!closed)error=ex.Message;}finally{ended=true;}}
 public Bitmap Read(){lock(gate)return frame==null?null:(Bitmap)frame.Clone();}
 public void Dispose(){closed=true;try{if(!p.HasExited)p.Kill();}catch{}p.Dispose();lock(gate){if(frame!=null)frame.Dispose();frame=null;}}
}
class Framing{
 public static Bitmap Fit(Bitmap raw,int mode,int x,int y,int zoom,bool tall=false){
 return Fit(raw,mode,x,y,zoom,tall,new Rectangle(0,0,tall?462:1920,tall?1920:462));}
 public static Bitmap Fit(Bitmap raw,int mode,int x,int y,int zoom,bool tall,Rectangle bounds){
 int W=bounds.Width,H=bounds.Height;
 var b=new Bitmap(tall?462:1920,tall?1920:462,PixelFormat.Format24bppRgb);
 double a=(double)W/raw.Width,c=(double)H/raw.Height;
 double k=(mode==0?Math.Min(a,c):mode==1?Math.Max(a,c):a)*zoom/100d;
 float w=(float)(raw.Width*k),h=(float)(raw.Height*k);
 using(var g=Graphics.FromImage(b)){g.Clear(Color.Black);g.SetClip(bounds);g.InterpolationMode=InterpolationMode.Bilinear;
 g.DrawImage(raw,(W-w)*x/100f,(H-h)*y/100f,w,h);}return b;}
}






