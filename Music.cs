using System;
using System.Threading.Tasks;
using Windows.Media.Control;
using Windows.Storage.Streams;
class Music {
 static async Task<T> Wait<T>(Windows.Foundation.IAsyncOperation<T> op){
 for(int i=0;i<80 && op.Status==Windows.Foundation.AsyncStatus.Started;i++)await Task.Delay(35);
 return op.GetResults();}
 GlobalSystemMediaTransportControlsSessionManager manager;
 string cached="",cover="";
 public async Task<bool> Control(string action){
 if(manager==null)manager=await Wait(GlobalSystemMediaTransportControlsSessionManager.RequestAsync());
 var session=manager.GetCurrentSession();
 if(session==null)return false;
 switch(action){
 case "prev":return await Wait(session.TrySkipPreviousAsync());
 case "next":return await Wait(session.TrySkipNextAsync());
 case "toggle":return await Wait(session.TryTogglePlayPauseAsync());
 default:return false;
 }}
 public async Task<string> Read(){
 if(manager==null)manager=await Wait(GlobalSystemMediaTransportControlsSessionManager.RequestAsync());
 var s=manager.GetCurrentSession();
 if(s==null)return "music|||";
 var m=await Wait(s.TryGetMediaPropertiesAsync());
 string now=(m.Title??"").Replace("|"," ")+"|"+(m.Artist??"").Replace("|"," ");
 if(now!=cached){
 cover="";cached=now;
 try{if(m.Thumbnail!=null)using(var stream=await Wait(m.Thumbnail.OpenReadAsync())){
 if(stream.Size>0&&stream.Size<3000000)using(var reader=new DataReader(stream)){
 uint count=await Wait(reader.LoadAsync((uint)stream.Size));var bytes=new byte[count];reader.ReadBytes(bytes);
 cover="data:image/jpeg;base64,"+Convert.ToBase64String(bytes);}
 }}catch{}}
 return "music|"+now+"|"+cover;
 }
}
