using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Runtime.InteropServices;

[ComImport,Guid("77AA99A0-1BD6-484F-8BC7-2C654C9A9B6F"),InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
interface IStudioAudioManager
{
    void GetAudioSessionControl(ref Guid id,uint flags,out IntPtr control);
    void GetSimpleAudioVolume(ref Guid id,uint flags,out IntPtr volume);
    void GetSessionEnumerator(out IStudioAudioSessions sessions);
}
[ComImport,Guid("E2F5BB11-0570-40CA-ACDD-3AA01277DEE8"),InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
interface IStudioAudioSessions
{
    void GetCount(out int count);
    void GetSession(int index,out IStudioAudioControl session);
}
[ComImport,Guid("BFB7FF88-7239-4FC9-8FA2-07C950BE9C6D"),InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
interface IStudioAudioControl
{
    void GetState(out int state);
    void GetDisplayName([MarshalAs(UnmanagedType.LPWStr)]out string name);
    void SetDisplayName(IntPtr value,IntPtr context);
    void GetIconPath(out IntPtr value);
    void SetIconPath(IntPtr value,IntPtr context);
    void GetGroupingParam(out Guid value);
    void SetGroupingParam(ref Guid value,IntPtr context);
    void RegisterAudioSessionNotification(IntPtr value);
    void UnregisterAudioSessionNotification(IntPtr value);
    void GetSessionIdentifier(out IntPtr value);
    void GetSessionInstanceIdentifier(out IntPtr value);
    void GetProcessId(out uint pid);
}
[ComImport,Guid("87CE5498-68D6-44E5-9215-6DA47EF883D8"),InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
interface IStudioVolume
{
    void SetMasterVolume(float level,IntPtr context);
    void GetMasterVolume(out float level);
    void SetMute([MarshalAs(UnmanagedType.Bool)]bool muted,IntPtr context);
    void GetMute([MarshalAs(UnmanagedType.Bool)]out bool muted);
}

partial class App
{
    static void ReleaseAudio(object value)
    {
        if(value!=null&&Marshal.IsComObject(value))Marshal.ReleaseComObject(value);
    }

    // Enumerate the current default output on each request, so switching devices is safe.
    void Mixer(int pid=-1,int percent=-1,int mute=-1)
    {
        IAudioDevices devices=null;
        IEndpoint endpoint=null;
        object manager=null;
        IStudioAudioSessions sessions=null;
        var rows=new Dictionary<uint,string>();
        try{
            devices=(IAudioDevices)new AudioDevices();
            devices.GetDefaultAudioEndpoint(0,1,out endpoint);
            var iid=typeof(IStudioAudioManager).GUID;
            endpoint.Activate(ref iid,23,IntPtr.Zero,out manager);
            ((IStudioAudioManager)manager).GetSessionEnumerator(out sessions);
            int count;
            sessions.GetCount(out count);
            for(int i=0;i<count;i++){
                IStudioAudioControl control=null;
                try{
                    sessions.GetSession(i,out control);
                    int state;
                    uint id;
                    control.GetState(out state);
                    control.GetProcessId(out id);
                    if(state==2||id==0)continue;
                    var volume=(IStudioVolume)control;
                    if(id==pid){
                        if(percent>=0)volume.SetMasterVolume(Math.Min(100,percent)/100f,IntPtr.Zero);
                        if(mute==0||mute==1)volume.SetMute(mute==1,IntPtr.Zero);
                    }
                    if(rows.ContainsKey(id))continue;
                    string name;
                    using(var process=Process.GetProcessById((int)id))name=process.ProcessName;
                    float level;bool muted;
                    volume.GetMasterVolume(out level);
                    volume.GetMute(out muted);
                    rows[id]=id+","+Uri.EscapeDataString(name)+","+Math.Round(100*level)+","+(muted?1:0);
                }catch(COMException){}catch(ArgumentException){}catch(InvalidOperationException){}
                finally{ReleaseAudio(control);}
            }
            Post("mixer|"+String.Join("|",rows.Values));
        }catch(Exception ex){Post("mixerError|"+ex.Message);}
        finally{
            ReleaseAudio(sessions);ReleaseAudio(manager);ReleaseAudio(endpoint);ReleaseAudio(devices);
        }
    }

    async void MusicAction(string action)
    {
        try{
            if(!await music.Control(action))Alert("현재 플레이어에서 이 명령을 사용할 수 없습니다.");
            ReadSong();
        }catch(Exception){Alert("Windows 미디어 세션을 확인하세요.");}
    }
}
