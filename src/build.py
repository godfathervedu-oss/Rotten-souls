import sys,re
base=open('/tmp/base.html',encoding='utf-8').read()
lines=base.split('\n'); g=lines[593]
i=g.find('function _M('); j=g.find('</script>')
assert i>0 and j>0
code=open('/tmp/game.js',encoding='utf-8').read()
assert '</script>' not in code
lines[593]=g[:i]+code+'\n'+g[j:]
out='\n'.join(lines)
# HTML/CSS patches (touch buttons etc.)
try:
    exec(open('/tmp/htmlpatch.py').read())
except FileNotFoundError: pass
open('/tmp/t/index.html','w',encoding='utf-8').write(out)
if len(sys.argv)>1 and sys.argv[1]=='final': open('/mnt/user-data/outputs/rotten-souls.html','w',encoding='utf-8').write(out)
print('built',len(out))
