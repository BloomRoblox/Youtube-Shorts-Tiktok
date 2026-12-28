import sys,base64,subprocess,time,threading,http.server,functools
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q);threading.Thread(target=srv.serve_forever,daemon=True).start()
import os; EP=sys.argv[1]; mode=sys.argv[2]; sys.argv=sys.argv[1:]; OUT=os.environ.get('OUT',f'ep/{EP}/st'); os.makedirs(OUT,exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    g=b.new_page(); g.on('console',lambda m:print('LOG',m.text[:300]) if m.type=='error' else None); g.on('pageerror',lambda e:print('ERR',e))
    g.goto(f'http://127.0.0.1:{srv.server_port}/index.html?ep={EP}'); g.wait_for_function('window.ready'); dur=g.evaluate('ready')
    json=__import__('json'); json.dump(g.evaluate('SH'),open(f'ep/{EP}/shots.json','w'))
    fr=lambda t:base64.b64decode(g.evaluate('t=>frame(t)',t).split(',')[1])
    if mode=='still':
        t0=time.time()
        for t in map(float,sys.argv[2:]): open(f'{OUT}/{t:05.2f}.jpg','wb').write(fr(t))
        print('sec/frame',(time.time()-t0)/len(sys.argv[2:]))
    else:
        a,z,o=int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
        ff=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-crf','18','-preset','veryfast','-threads','1','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',f'ep/{EP}/tmp_'+o],stdin=subprocess.PIPE)
        for n in range(a,z): ff.stdin.write(fr(n/30)); n%50==0 and print(n,flush=True)
        ff.stdin.close()
        if ff.wait()==0: import os; os.rename(f'ep/{EP}/tmp_'+o,f'ep/{EP}/'+o); print('done',o)
    b.close()
