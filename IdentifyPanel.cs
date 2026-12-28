using System;
using System.Text;
using System.Threading;
class IdentifyPanel{
 static void Main(){
 using(var link=new PanelLink()){
 var p=link.port;p.ReadTimeout=600;p.DiscardInBuffer();
 p.Write(new byte[]{0xF0,0xA5,0x5A,0x0F},0,4);
 Thread.Sleep(700);int n=p.BytesToRead;
 Console.WriteLine("Response length = "+n);
 if(n>=16){var reply=new byte[16];int size=p.Read(reply,0,16);
 Console.WriteLine("Model and resolution = "+Encoding.ASCII.GetString(reply,0,size));}
 }
 }
}
