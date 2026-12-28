using Microsoft.Diagnostics.Tracing;
using Microsoft.Diagnostics.Tracing.Session;
using System;
using System.IO;
using System.IO.Pipes;
using System.Threading;
using System.Threading.Tasks;
using System.Collections.Generic;
using System.Linq;

// Read only DirectX presentation timing. No frame contents or window titles.
class FpsBridge {
 class Chain{
 public int pid,count;public double last,total;public int intervals;
 public void Present(double t){
 if(last>0&&t>last&&t-last<1500){total+=t-last;intervals++;}
 last=t;count++;}
 }
 static int Main(string[] args){
 Guid token;if(args.Length!=1||!Guid.TryParseExact(args[0],"N",out token))return 1;
 string name="NKP02_"+token.ToString("N");
 try{
 using(var pipe=new NamedPipeClientStream(".",name,PipeDirection.Out,PipeOptions.None,System.Security.Principal.TokenImpersonationLevel.Anonymous)){
 pipe.Connect(5000);
 using(var w=new StreamWriter(pipe){AutoFlush=true})Run(w,name);}
 return 0;}catch{return 2;}}
 static void Run(StreamWriter w,string name){
 using(var session=new TraceEventSession(name)){
 session.StopOnDispose=true;
 var source=session.Source;
 var chains=new Dictionary<Tuple<int,ulong>,Chain>();
 var dxgi=new Guid("ca11c036-0102-4a2d-a6ad-f03cfed5d3c9");
 var d3d9=new Guid("783aca0a-790e-4d7f-8451-aa850511c6b9");
 source.AllEvents+=e=>{
 int id=(int)e.ID;
 bool dx=e.ProviderGuid==dxgi;
 if(!(dx&&(id==42||id==55))&&!(e.ProviderGuid==d3d9&&id==1))return;
 var data=e.EventData();int n=e.PointerSize;
 if(data.Length<n+4||e.ProcessID<=0)return;
 if(dx&&(BitConverter.ToUInt32(data,n)&1)!=0)return;
 ulong addr=n==8?BitConverter.ToUInt64(data,0):BitConverter.ToUInt32(data,0);
 var key=Tuple.Create(e.ProcessID,addr);
 lock(chains){Chain c;if(!chains.TryGetValue(key,out c))chains[key]=c=new Chain{pid=e.ProcessID};
 c.Present(e.TimeStampRelativeMSec);}
 };
 session.EnableProvider(dxgi,TraceEventLevel.Verbose,2);
 session.EnableProvider(d3d9,TraceEventLevel.Verbose,2);
 Task reader=Task.Run(()=>source.Process());
 try{
 while(!reader.Wait(800)){
 string line;
 lock(chains){
 line=string.Join(",",chains.Values.Where(c=>c.intervals>0&&c.total>0).GroupBy(c=>c.pid).Select(g=>g.OrderByDescending(c=>c.count).First()).Select(c=>c.pid+":"+Math.Round(1000*c.intervals/c.total)));
 foreach(var key in chains.Where(k=>k.Value.count==0).Select(k=>k.Key).ToArray())chains.Remove(key);
 foreach(var c in chains.Values){c.count=c.intervals=0;c.total=0;}
 }
 w.WriteLine("ok|"+line);
 }
 }finally{session.Stop();reader.Wait(1500);}
 }}
}
