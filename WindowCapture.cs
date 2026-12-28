using System;
using System.Collections.Generic;
using System.Drawing;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;
using System.Runtime.InteropServices.WindowsRuntime;
using System.Text;
using System.Threading.Tasks;
using Windows.Graphics;
using Windows.Graphics.Capture;
using Windows.Graphics.DirectX;
using Windows.Graphics.DirectX.Direct3D11;
using Windows.Graphics.Imaging;
using Windows.Storage.Streams;

sealed class WindowCapture : IDisposable
{
    [ComImport, Guid("3628E81B-3CAC-4C60-B7F4-23CE0E0C3356"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
    interface ItemInterop
    {
        IntPtr CreateForWindow(IntPtr window, ref Guid iid);
    }

    [DllImport("d3d11.dll")]
    static extern int D3D11CreateDevice(IntPtr adapter, int type, IntPtr software, uint flags,
        IntPtr levels, uint count, uint sdk, out IntPtr device, out uint feature, out IntPtr context);
    [DllImport("d3d11.dll")]
    static extern int CreateDirect3D11DeviceFromDXGIDevice(IntPtr dxgi, out IntPtr result);
    delegate bool WindowCallback(IntPtr window,IntPtr param);
    [DllImport("user32.dll")]
    static extern bool EnumWindows(WindowCallback callback,IntPtr param);
    [DllImport("user32.dll")]
    static extern bool IsWindowVisible(IntPtr window);
    [DllImport("user32.dll")]
    static extern bool IsIconic(IntPtr window);
    [DllImport("user32.dll")]
    static extern bool IsWindow(IntPtr window);
    [DllImport("user32.dll")]
    static extern uint GetWindowThreadProcessId(IntPtr window, out int pid);
    [DllImport("user32.dll", CharSet=CharSet.Unicode)]
    static extern int GetWindowText(IntPtr window, StringBuilder text, int length);
    [DllImport("dwmapi.dll")]
    static extern int DwmGetWindowAttribute(IntPtr window, int attribute, out int value, int size);

    static string Title(IntPtr handle)
    {
        int pid, cloaked;
        GetWindowThreadProcessId(handle, out pid);
        if (pid == System.Diagnostics.Process.GetCurrentProcess().Id || !IsWindowVisible(handle) ||
            (DwmGetWindowAttribute(handle,14,out cloaked,4)==0 && cloaked!=0)) return null;
        var title=new StringBuilder(512);
        if(GetWindowText(handle,title,title.Capacity)==0)return null;
        return title.ToString().Replace('|',' ').Replace('\n',' ').Replace('\r',' ').Trim();
    }

    public static string List()
    {
        var choices=new List<string>();
        EnumWindows((handle,p)=>{
            var title=Title(handle);
            if(!String.IsNullOrEmpty(title))
                choices.Add(handle.ToInt64()+"|"+Uri.EscapeDataString(title));
            return true;
        },IntPtr.Zero);
        return "windows|"+String.Join("|",choices);
    }

    static IDirect3DDevice CreateDevice()
    {
        IntPtr native=IntPtr.Zero,context=IntPtr.Zero,dxgi=IntPtr.Zero,device=IntPtr.Zero;
        uint feature;
        try{
            Marshal.ThrowExceptionForHR(D3D11CreateDevice(IntPtr.Zero,1,IntPtr.Zero,0x20,
                IntPtr.Zero,0,7,out native,out feature,out context));
            var iid=new Guid("54EC77FA-1377-44E6-8C32-88FD5F44C84C");
            Marshal.ThrowExceptionForHR(Marshal.QueryInterface(native,ref iid,out dxgi));
            Marshal.ThrowExceptionForHR(CreateDirect3D11DeviceFromDXGIDevice(dxgi,out device));
            return (IDirect3DDevice)Marshal.GetObjectForIUnknown(device);
        }finally{
            if(device!=IntPtr.Zero)Marshal.Release(device);
            if(dxgi!=IntPtr.Zero)Marshal.Release(dxgi);
            if(context!=IntPtr.Zero)Marshal.Release(context);
            if(native!=IntPtr.Zero)Marshal.Release(native);
        }
    }

    readonly IntPtr handle;
    readonly string title;
    GraphicsCaptureItem item;
    IDirect3DDevice device;
    GraphicsCaptureSession session;
    Direct3D11CaptureFramePool pool;
    SizeInt32 current;
    volatile bool closed;
    public bool Closed {get{return closed||!IsWindow(handle);}}
    public bool Minimized {get{return IsIconic(handle);}}
    public string Name {get{return title;}}
    public WindowCapture(IntPtr window,bool cursor)
    {
        handle=window;
        title=Title(window);
        if(String.IsNullOrEmpty(title))throw new InvalidOperationException("선택한 창이 닫혔습니다.");
        if(!GraphicsCaptureSession.IsSupported())throw new InvalidOperationException("Windows 창 캡처를 사용할 수 없습니다.");
        try{
            var interop=(ItemInterop)WindowsRuntimeMarshal.GetActivationFactory(typeof(GraphicsCaptureItem));
            var iid=new Guid("79C3F95B-31F7-4EC2-A464-632EF5D30760");
            IntPtr pointer=interop.CreateForWindow(window,ref iid);
            try{item=(GraphicsCaptureItem)Marshal.GetObjectForIUnknown(pointer);}
            finally{Marshal.Release(pointer);}
            device=CreateDevice();
            current=item.Size;
            pool=Direct3D11CaptureFramePool.CreateFreeThreaded(device,DirectXPixelFormat.B8G8R8A8UIntNormalized,2,current);
            session=pool.CreateCaptureSession(item);
            session.IsCursorCaptureEnabled=cursor;
            session.StartCapture();
        }catch{Dispose();throw;}
    }

    public void SetCursor(bool show){if(session!=null&&!closed)session.IsCursorCaptureEnabled=show;}

    public async Task<Bitmap> Read()
    {
        if(closed||Minimized)return null;
        using(var frame=pool.TryGetNextFrame()){
            if(frame==null)return null;
            var size=frame.ContentSize;
            if(size.Width<=0||size.Height<=0)return null;
            if(size.Width!=current.Width||size.Height!=current.Height){
                current=size;
                pool.Recreate(device,DirectXPixelFormat.B8G8R8A8UIntNormalized,2,current);
                return null;
            }
            var operation=SoftwareBitmap.CreateCopyFromSurfaceAsync(frame.Surface);
            while(operation.Status==Windows.Foundation.AsyncStatus.Started)await Task.Delay(2);
            using(var copy=operation.GetResults()){
                if(closed)return null;
                var buffer=new Windows.Storage.Streams.Buffer((uint)(size.Width*size.Height*4));
                copy.CopyToBuffer(buffer);
                byte[] bytes=new byte[buffer.Length];
                using(var reader=DataReader.FromBuffer(buffer))reader.ReadBytes(bytes);
                var bitmap=new Bitmap(size.Width,size.Height,PixelFormat.Format32bppRgb);
                var map=bitmap.LockBits(new Rectangle(0,0,size.Width,size.Height),ImageLockMode.WriteOnly,bitmap.PixelFormat);
                try{Marshal.Copy(bytes,0,map.Scan0,bytes.Length);}
                finally{bitmap.UnlockBits(map);}
                return bitmap;
            }
        }
    }

    public void Dispose()
    {
        closed=true;
        if(session!=null)session.Dispose();
        if(pool!=null)pool.Dispose();
        if(device!=null)device.Dispose();
    }
}
