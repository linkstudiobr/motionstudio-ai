"""Instala somente os pesos ausentes para UltraTex; arquivos parciais não entram nos loaders."""
from pathlib import Path
import concurrent.futures, requests, time, os, json, threading

MODELS=Path(r'C:\Users\WillianIA\Documents\1. IA Local\ComfyUI_windows_portable\ComfyUI\models')
FILES=[
 ('unet/flux-2-klein-base-9b-Q8_0.gguf','https://huggingface.co/unsloth/FLUX.2-klein-base-9B-GGUF/resolve/main/flux-2-klein-base-9b-Q8_0.gguf'),
 ('text_encoders/qwen_3_8b_fp8mixed.safetensors','https://huggingface.co/Comfy-Org/flux2-klein-9B/resolve/main/split_files/text_encoders/qwen_3_8b_fp8mixed.safetensors'),
 ('vae/flux2-vae.safetensors','https://huggingface.co/Comfy-Org/flux2-klein-9B/resolve/main/split_files/vae/flux2-vae.safetensors'),
 ('loras/ultratex_flux2.safetensors','https://www.modelscope.ai/models/Yibo-Zhang/UltraTex/resolve/master/flux2/lora/dit_lora.safetensors'),
 ('loras/ultratex_flux2_mr.safetensors','https://www.modelscope.ai/models/Yibo-Zhang/UltraTex/resolve/master/flux2_mr/lora/dit_lora.safetensors'),
]

def download(item):
 rel,url=item;dest=MODELS/rel;dest.parent.mkdir(parents=True,exist_ok=True)
 if dest.exists():return f'EXISTS {rel} {dest.stat().st_size}'
 part=dest.with_suffix(dest.suffix+'.part')
 for attempt in range(4):
  try:
   start=part.stat().st_size if part.exists() else 0
   headers={'Range':f'bytes={start}-'} if start else {}
   with requests.get(url,headers=headers,stream=True,timeout=(20,60)) as r:
    r.raise_for_status()
    append=start>0 and r.status_code==206
    if not append:start=0
    n=start;last=time.monotonic()
    with part.open('ab' if append else 'wb') as f:
     for chunk in r.iter_content(4*1024*1024):
      f.write(chunk);n+=len(chunk)
      if time.monotonic()-last>20:print(rel,round(n/1e9,2),'GB',flush=True);last=time.monotonic()
    expected=r.headers.get('Content-Length')
    if expected and n-start!=int(expected):raise RuntimeError('Incomplete download')
   os.replace(part,dest)
   return f'READY {rel} {dest.stat().st_size}'
  except Exception as e:
   print('RETRY',rel,attempt+1,type(e).__name__,str(e)[:100],flush=True)
 raise RuntimeError('Download failed '+rel)

def download_ranges(item):
 rel,url=item;dest=MODELS/rel;dest.parent.mkdir(parents=True,exist_ok=True)
 if dest.exists():return f'EXISTS {rel} {dest.stat().st_size}'
 part=dest.with_suffix(dest.suffix+'.part');progress=dest.with_suffix(dest.suffix+'.ranges.json')
 with requests.get(url+'?probe=1',headers={'Range':'bytes=0-0'},timeout=(20,40)) as r:
  r.raise_for_status();cr=r.headers.get('Content-Range','')
  if r.status_code!=206 or not cr:return download(item)
  total=int(cr.rsplit('/',1)[-1])
 if progress.exists():state=json.loads(progress.read_text())
 else:
  prefix=part.stat().st_size if part.exists() else 0
  state={'total':total,'completed':[[0,prefix-1]] if prefix else []}
  with part.open('ab') as f:f.truncate(total)
  progress.write_text(json.dumps(state))
 prefix=state['completed'][0][1]+1 if state['completed'] and state['completed'][0][0]==0 else 0
 chunk=64*1024*1024
 spans=[(a,min(total-1,a+chunk-1)) for a in range(prefix,total,chunk)]
 done={tuple(s) for s in state['completed']};lock=threading.Lock();last=[time.monotonic()]
 def fetch(span):
  if span in done:return
  a,b=span
  for attempt in range(5):
   try:
    with requests.get(url+f'?range={a}',headers={'Range':f'bytes={a}-{b}'},stream=True,timeout=(20,60)) as r:
     r.raise_for_status()
     if r.status_code!=206 or r.headers.get('Content-Range','')!=f'bytes {a}-{b}/{total}':raise ValueError('Range mismatch')
     n=0
     with part.open('r+b',buffering=0) as f:
      f.seek(a)
      for data in r.iter_content(2*1024*1024):f.write(data);n+=len(data)
     if n!=b-a+1:raise ValueError('Short range')
    with lock:
     done.add(span);state['completed'].append(list(span));progress.write_text(json.dumps(state))
     if time.monotonic()-last[0]>20:
      print(rel,round(sum(y-x+1 for x,y in done)/1e9,2),'/',round(total/1e9,2),'GB',flush=True);last[0]=time.monotonic()
    return
   except Exception as e: print('RETRY RANGE',rel,a,attempt,type(e).__name__,flush=True)
  raise RuntimeError('Failed range '+str(span))
 with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
  for result in pool.map(fetch,spans):pass
 os.replace(part,dest);progress.unlink()
 return f'READY {rel} {total}'

if __name__=='__main__':
 with concurrent.futures.ThreadPoolExecutor(max_workers=2) as pool:
  for f in concurrent.futures.as_completed([pool.submit(download_ranges,x) for x in FILES]):print(f.result(),flush=True)
