using System;
using System.Drawing;
using System.Windows.Forms;

sealed class RemovalOptions : Form {
    readonly CheckBox pawn,display;
    internal int Selection {
        get {return (pawn.Checked?SharedDrivers.Pawn:0)|(display.Checked?SharedDrivers.Display:0);}
    }

    internal RemovalOptions(int available) {
        Text="NKP02 Studio 제거";
        Icon=Icon.ExtractAssociatedIcon(Application.ExecutablePath);
        StartPosition=FormStartPosition.CenterScreen;
        FormBorderStyle=FormBorderStyle.FixedDialog;
        MinimizeBox=MaximizeBox=false;
        AutoScaleMode=AutoScaleMode.Dpi;
        AutoScaleDimensions=new SizeF(96,96);
        ClientSize=new Size(552,403);
        Font=new Font("Malgun Gothic",14,FontStyle.Regular,GraphicsUnit.Pixel);
        BackColor=Color.FromArgb(12,22,39);
        ForeColor=Color.White;
        var secondary=Color.FromArgb(185,203,225);
        Line("NKP02 Studio를 제거할까요?",24,24,Color.White);
        Line("실행 중인 Studio를 먼저 종료한 뒤 프로그램과 바로가기,",75,14,secondary);
        Line("로그인 시작 등록, 측정 작업, 내장 재생기를 제거합니다.",98,14,secondary);
        Line("함께 제거할 드라이버",148,16,Color.White);
        pawn=Option("PawnIO   ·   온도 및 팬 센서",184,(available&SharedDrivers.Pawn)!=0);
        display=Option("가상 디스플레이   ·   확장 모니터",222,(available&SharedDrivers.Display)!=0);
        Line("다른 앱에서도 사용할 수 있습니다. 필요한 항목은 체크하지 마세요.",270,14,Color.FromArgb(255,205,137));
        Line("개인 설정은 유지됩니다. 제거 중 Windows 관리자 승인이 필요할 수 있습니다.",295,13,secondary);
        var cancel=ActionButton("취소",275,Color.FromArgb(40,57,80),DialogResult.Cancel);
        ActionButton("제거",405,Color.FromArgb(189,49,67),DialogResult.OK);
        CancelButton=cancel;
        ActiveControl=cancel;
    }
    void Line(string text,int y,int size,Color color){
        Controls.Add(new Label{Text=text,Bounds=new Rectangle(27,y,501,size+14),ForeColor=color,
            Font=new Font(Font.FontFamily,size,size>14?FontStyle.Bold:FontStyle.Regular,GraphicsUnit.Pixel)});
    }
    CheckBox Option(string label,int y,bool enabled) {
        var option=new CheckBox{Text="  "+label+(enabled?"":"   (일치하는 설치본 없음)"),
            Bounds=new Rectangle(31,y,498,34),Checked=false,Enabled=enabled,AutoSize=false};
        Controls.Add(option);
        return option;
    }
    Button ActionButton(string label,int x,Color color,DialogResult result){
        var b=new Button{Text=label,DialogResult=result,Bounds=new Rectangle(x,338,120,42),
            BackColor=color,ForeColor=Color.White,FlatStyle=FlatStyle.Flat,Cursor=Cursors.Hand};
        b.FlatAppearance.BorderSize=0;
        Controls.Add(b);
        return b;
    }
}
