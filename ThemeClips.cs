using System;
using System.IO;
using System.Text;
using System.Diagnostics;
using System.Threading;
using System.Threading.Tasks;
using System.Windows.Forms;
using System.Text.RegularExpressions;
using Microsoft.Web.WebView2.Core;

// Managed, silent copies only. Never expose user-selected paths to the WebView.
partial class App {
 const long ClipLimit=96L*1024*1024;
 const string ClipUrl="https://clips.studio.local/theme-clips/";
 const string ClipHeader="NKP02CLIP1";
 CancellationTokenSource clipJob;
 string ClipDir {get{return Path.Combine(root,"profile","ThemeClips");}}
 static bool ClipId(string id){return id!=null&&Regex.IsMatch(id,@"\A[a-f0-9]{32}\z");}
 string ClipPath(string id){
  if(!ClipId(id))throw new InvalidDataException();
  return Path.Combine(ClipDir,id+".mp4");
 }
 void BindClips(CoreWebView2 c){
  c.AddWebResourceRequestedFilter(ClipUrl+"*",CoreWebView2WebResourceContext.All);
  c.WebResourceRequested+=(s,e)=>{
   var uri=e.Request.Uri;
   if(!uri.StartsWith(ClipUrl,StringComparison.Ordinal))return;
   var id=uri.Substring(ClipUrl.Length);
   if(ClipId(id))try{
    var file=new FileStream(ClipPath(id),FileMode.Open,FileAccess.Read,FileShare.Read|FileShare.Delete);
    e.Response=env.CreateWebResourceResponse(file,200,"OK","Access-Control-Allow-Origin: https://studio.local\r\nContent-Type: video/mp4\r\nCache-Control: no-store\r\nX-Content-Type-Options: nosniff");
    return;
   }catch(IOException){}
   e.Response=env.CreateWebResourceResponse(null,404,"Not Found","");
  };
 }
 static void ConvertClip(string exe,string source,string output,CancellationToken cancel){
  for(int pass=0;pass<2;pass++){
   cancel.ThrowIfCancellationRequested();
   int size=pass==0?1920:1080;
   string scale="scale='min("+size+",iw)':'min("+size+",ih)':force_original_aspect_ratio=decrease:force_divisible_by=2,setsar=1";
   string args="-nostdin -v error -y -protocol_whitelist file -format_whitelist gif,mov,matroska,webm,avi,mpeg,mpegts,asf -i \""+source+
    "\" -map 0:V:0 -map_metadata -1 -an -sn -dn -vf \""+scale+"\" -fps_mode cfr -r 12 -c:v libx264 -threads 3 -preset veryfast -crf "+
    (pass==0?"24":"30")+" -pix_fmt yuv420p -fs "+(ClipLimit+1048576)+" \""+output+"\"";
   using(var p=Process.Start(new ProcessStartInfo(exe,args){UseShellExecute=false,CreateNoWindow=true})){
    using(cancel.Register(()=>{try{if(!p.HasExited)p.Kill();}catch(InvalidOperationException){}})){
     p.WaitForExit();
     cancel.ThrowIfCancellationRequested();
     if(p.ExitCode!=0)throw new InvalidDataException("ffmpeg "+p.ExitCode);
    }
   }
   long length=new FileInfo(output).Length;
   if(length>0&&length<=ClipLimit)return;
  }
  throw new IOException("clip.limit");
 }
 async Task ChooseClip(){
  if(clipJob!=null)return;
  string id=Guid.NewGuid().ToString("N"),path=ClipPath(id);
  using(var job=new CancellationTokenSource()){
   clipJob=job;
   try{
    using(var d=new OpenFileDialog{Filter="GIF / Video|*.gif;*.mp4;*.m4v;*.mov;*.webm;*.mkv;*.avi;*.wmv;*.ts;*.mpg;*.mpeg"}){
     if(d.ShowDialog(this)!=DialogResult.OK){Post("clip|cancel");return;}
     Directory.CreateDirectory(ClipDir);
     string file=d.FileName;
     Post("clip|busy");
     await Task.Run(()=>ConvertClip(Path.Combine(root,"ffmpeg.exe"),file,path,job.Token));
     job.Token.ThrowIfCancellationRequested();
     Post("clip|ready|"+id+"|"+new FileInfo(path).Length);
    }
   }catch(Exception ex){
    try{File.Delete(path);}catch(IOException){}
    if(!job.IsCancellationRequested)StudioLog.Error("clip.convert",ex);
    Post("clip|"+(job.IsCancellationRequested?"cancel":ex.Message=="clip.limit"?"limit":"error"));
   }finally{clipJob=null;}
  }
 }
 // Ordinary themes remain JSON. A video theme adds a length-prefixed UTF-8
 // description and one MP4 payload, never an external path or file name.
 void WriteClipTheme(string output,string json,string id){
  using(var clip=File.OpenRead(ClipPath(id)))
  using(var writer=new BinaryWriter(File.Create(output))){
   writer.Write(Encoding.ASCII.GetBytes(ClipHeader));
   var bytes=Encoding.UTF8.GetBytes(json);
   writer.Write(bytes.Length);writer.Write(bytes);
   clip.CopyTo(writer.BaseStream);
  }
 }
 void ReadThemeFile(string path){
  using(var reader=new BinaryReader(File.OpenRead(path))){
   if(Encoding.ASCII.GetString(reader.ReadBytes(ClipHeader.Length))!=ClipHeader){
    if(reader.BaseStream.Length>3000000)throw new InvalidDataException("Theme JSON > 3 MB");
    Post("import|"+File.ReadAllText(path));return;
   }
   int size=reader.ReadInt32();
   long length=reader.BaseStream.Length-reader.BaseStream.Position-size;
   if(size<2||size>3000000||length<12||length>ClipLimit)throw new InvalidDataException();
   string json=Encoding.UTF8.GetString(reader.ReadBytes(size));
   var head=reader.ReadBytes(8);
   if(Encoding.ASCII.GetString(head,4,4)!="ftyp")throw new InvalidDataException();
   Directory.CreateDirectory(ClipDir);
   string id=Guid.NewGuid().ToString("N");
   using(var dest=File.Create(ClipPath(id))){
    dest.Write(head,0,head.Length);reader.BaseStream.CopyTo(dest);
   }
   Post("clipImport|"+id+"|"+json);
  }
 }
}
