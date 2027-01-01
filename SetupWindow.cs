using System;
using System.Diagnostics;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Windows.Forms;
using System.Threading.Tasks;
using System.IO;

sealed class SetupWindow : Form {
    readonly Action<Action<int,string>> install;
    readonly Button go=new Button(), close=new Button(), minimize=new Button();
    readonly float scale;
    bool busy;
    int percent;
    string status="Studio 설치 중";
    public int Result=1;

    public SetupWindow(Action<Action<int,string>> run) {
        install=run;
        Text="NKP02 Studio "+StudioVersion.Label;
        Icon=Icon.ExtractAssociatedIcon(Application.ExecutablePath);
        using(var g=Graphics.FromHwnd(IntPtr.Zero)) scale=Math.Min(g.DpiX/96f,Math.Min(Screen.PrimaryScreen.WorkingArea.Width/760f,Screen.PrimaryScreen.WorkingArea.Height/480f));
        AutoScaleMode=AutoScaleMode.None;
        ClientSize=new Size(S(760),S(480));
        StartPosition=FormStartPosition.CenterScreen;
        FormBorderStyle=FormBorderStyle.None;
        DoubleBuffered=true;
        BackColor=Color.FromArgb(8,15,29);
        Add(go,"Studio 시작",243,361,274,55,Color.FromArgb(44,106,245));
        Add(close,"×",707,12,40,36,Color.Transparent);
        Add(minimize,"−",664,12,40,36,Color.Transparent);
        close.Click+=(s,e)=>Close();
        minimize.Click+=(s,e)=>WindowState=FormWindowState.Minimized;
        go.Visible=false;
        go.Click+=(s,e)=>{
            if(Result!=0)BeginInstall();
            else try {
                Process.Start(new ProcessStartInfo(Path.Combine(Integration.Home,"Studio.exe")){WorkingDirectory=Integration.Home});
                Close();
            } catch(Exception ex){MessageBox.Show(this,ex.Message,Text);}
        };
        var clock=new Timer{Interval=1000};
        clock.Tick+=(s,e)=>Invalidate(new Rectangle(S(165),S(225),S(231),S(62)));
        clock.Start();
        Disposed+=(s,e)=>clock.Dispose();
        Shown+=(s,e)=>BeginInstall();
        FormClosing+=(s,e)=>{if(busy&&e.CloseReason==CloseReason.UserClosing)e.Cancel=true;};
        var anchor=Point.Empty;
        MouseDown+=(s,e)=>{anchor=e.Location;};
        MouseMove+=(s,e)=>{if(e.Button==MouseButtons.Left)Location=new Point(Left+e.X-anchor.X,Top+e.Y-anchor.Y);};
    }
    int S(int n){return (int)Math.Round(scale*n);}
    void Add(Button b,string text,int x,int y,int w,int h,Color color){
        b.Bounds=new Rectangle(S(x),S(y),S(w),S(h));
        b.Text=text;
        b.Cursor=Cursors.Hand;
        b.Font=new Font("Malgun Gothic",S(17),FontStyle.Bold,GraphicsUnit.Pixel);
        b.FlatStyle=FlatStyle.Flat;
        b.FlatAppearance.BorderSize=0;
        b.FlatAppearance.MouseOverBackColor=Color.FromArgb(37,86,165);
        b.BackColor=color;
        b.ForeColor=Color.White;
        Controls.Add(b);
        if(b==go)using(var p=new GraphicsPath()){
            int d=S(24);
            p.AddArc(0,0,d,d,180,90);p.AddArc(b.Width-d,0,d,d,270,90);
            p.AddArc(b.Width-d,b.Height-d,d,d,0,90);p.AddArc(0,b.Height-d,d,d,90,90);
            p.CloseFigure();b.Region=new Region(p);
        }
    }
    async void BeginInstall(){
        if(busy)return;
        busy=true;close.Enabled=false;go.Visible=false;percent=0;
        status="Studio 설치 중";Invalidate();
        try{
            await Task.Run(()=>install((value,label)=>Invoke(new Action(delegate{
                percent=value;status=label;Invalidate();
            }))));
            Result=0;percent=100;go.Text="Studio 시작";
        }catch(Exception ex){
            status="설치를 완료하지 못했습니다";
            go.Text="다시 시도";
            MessageBox.Show(this,ex.Message,Text,MessageBoxButtons.OK,MessageBoxIcon.Warning);
        }finally{
            busy=false;go.Visible=true;close.Enabled=true;AcceptButton=go;Invalidate();
        }
    }
    static void LabelAt(Graphics g,string text,int size,int x,int y,int w,bool center=true,bool bold=true){
        using(var font=new Font("Malgun Gothic",size,bold?FontStyle.Bold:FontStyle.Regular,GraphicsUnit.Pixel))
        using(var format=new StringFormat{Alignment=center?StringAlignment.Center:StringAlignment.Near})
            g.DrawString(text,font,Brushes.White,new RectangleF(x,y,w,size*2),format);
    }
    static void Ridge(Graphics g,int color,int bottom,params Point[] points){
        using(var p=new GraphicsPath())
        using(var b=new SolidBrush(Color.FromArgb(unchecked((int)0xff000000)|color))){
            p.AddCurve(points);
            p.AddLine(points[points.Length-1].X,bottom,points[0].X,bottom);
            p.CloseFigure();g.FillPath(b,p);
        }
    }
    protected override void OnPaint(PaintEventArgs e){
        base.OnPaint(e);
        var g=e.Graphics;
        g.ScaleTransform(scale,scale);
        g.SmoothingMode=SmoothingMode.AntiAlias;
        g.TextRenderingHint=System.Drawing.Text.TextRenderingHint.AntiAliasGridFit;
        using(var sky=new LinearGradientBrush(new Rectangle(0,0,760,300),Color.FromArgb(11,25,54),Color.FromArgb(92,170,208),90f))
            g.FillRectangle(sky,0,0,760,300);
        var random=new Random(22);
        for(int i=0;i<108;i++)g.FillEllipse(Brushes.LightSteelBlue,random.Next(760),random.Next(190),i%2+1,i%2+1);
        using(var halo=new GraphicsPath()){
            halo.AddEllipse(480,62,264,264);
            using(var glow=new PathGradientBrush(halo){CenterColor=Color.FromArgb(185,255,224,186),SurroundColors=new[]{Color.Transparent}})g.FillPath(glow,halo);
        }
        using(var baseFill=new SolidBrush(BackColor))g.FillRectangle(baseFill,0,300,760,180);
        g.FillEllipse(Brushes.BlanchedAlmond,581,163,62,62);
        Ridge(g,0x467a9d,301,new Point(0,159),new Point(140,178),new Point(328,242),new Point(555,210),new Point(635,218),new Point(760,157));
        Ridge(g,0x24587c,301,new Point(0,195),new Point(65,191),new Point(240,240),new Point(580,238),new Point(760,183));
        Ridge(g,0x163752,301,new Point(0,207),new Point(162,250),new Point(524,265),new Point(760,221));
        Ridge(g,0x080f1d,310,new Point(0,250),new Point(320,300),new Point(540,291),new Point(760,244));
        if(Icon!=null)g.DrawIcon(Icon,new Rectangle(24,18,29,29));
        LabelAt(g,"NKP02 Studio",16,61,20,240,false);
        LabelAt(g,"NKP02 Studio",45,0,79,760);
        LabelAt(g,busy?"잠시만 기다려 주세요":Result==0?"설치가 완료되었습니다":status,17,0,147,760,true,false);
        g.FillRectangle(Brushes.Black,142,208,476,124);
        g.DrawRectangle(Pens.SlateGray,142,208,476,124);
        using(var panel=new LinearGradientBrush(new Rectangle(149,215,462,110),Color.FromArgb(18,37,66),Color.FromArgb(39,92,115),20f))
            g.FillRectangle(panel,149,215,462,110);
        Ridge(g,0x84bdba,325,new Point(149,306),new Point(239,300),new Point(348,261),new Point(490,278),new Point(611,255));
        Ridge(g,0x508d92,325,new Point(149,291),new Point(240,282),new Point(442,303),new Point(611,279));
        Ridge(g,0x235462,325,new Point(149,311),new Point(300,298),new Point(486,317),new Point(611,295));
        Ridge(g,0x103045,325,new Point(149,322),new Point(265,312),new Point(390,322),new Point(520,310),new Point(611,315));
        LabelAt(g,DateTime.Now.ToString("M월 d일 dddd",new System.Globalization.CultureInfo("ko-KR")),10,174,235,180,false);
        LabelAt(g,DateTime.Now.ToString("HH:mm:ss"),36,170,245,215,false);
        LabelAt(g,"CPU TEMP",10,432,243,80,false);LabelAt(g,"GPU TEMP",10,520,243,80,false);
        LabelAt(g,"52°C",22,431,257,80,false);LabelAt(g,"46°C",22,519,257,80,false);
        if(busy){
            LabelAt(g,status,15,194,367,304,false);
            LabelAt(g,percent+"%",15,519,367,65);
            g.FillRectangle(Brushes.DarkSlateGray,195,405,370,8);
            using(var bar=new LinearGradientBrush(new Rectangle(195,405,370,8),Color.DodgerBlue,Color.Turquoise,0f))
                g.FillRectangle(bar,195,405,370*percent/100,8);
        }
        LabelAt(g,"Windows 10 / 11    ·    x64",12,24,445,260,false,false);
        LabelAt(g,StudioVersion.Label,12,650,445,110,true,false);
    }
}
