using System;
using System.Threading;
class TestPanel{
 static void Main(){
 foreach(int n in new[]{0,20,60,100})if(BitConverter.ToString(PanelLink.BacklightPacket(n))!="AA-BB-"+n.ToString("X2")+"-CC-DD")throw new Exception("packet");
 using(var link=new PanelLink())
 using(var frame=PanelLink.Clock()){
 if(!link.Identify())throw new Exception("Panel mismatch");
 try{
 link.Send(frame,1);
 foreach(int v in new[]{100,20,60,0,100}){
 link.Backlight(v);Console.WriteLine(DateTime.Now.ToString("HH:mm:ss")+" "+v+" percent");
 for(int i=0;i<(v==0?6:5);i++){Thread.Sleep(500);if(v!=0)link.Send(frame,1);}
 }}finally{link.Backlight(100);Thread.Sleep(200);}
 }
 }
}
