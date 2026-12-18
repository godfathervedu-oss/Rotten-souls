import re,shutil,subprocess
shutil.copy('/tmp/game.orig.js','/tmp/game.js')
subprocess.check_call(['python3','/tmp/p1.py'])
s=open('/tmp/game.js',encoding='utf-8').read()
a="    startDodge() {\n        this.chain = 0, this.state = \"dodge\","
assert s.count(a)==1
s=s.replace(a,"    startDodge() {\n        this.drinkT = 0, this.chain = 0, this.state = \"dodge\",")
names=['rnd','hdist','MU','modUI','Fx','CL','Foe','Dir','FT','DLG','ORG2','ORG4','_dm','mxf','inst','pbox','pcyl','brazier','ruinColumn','noise2','smooth','buildParkour','buildForest']
def ren(t):
    for n in names:
        t=re.sub(r'(?<![\w$.])'+re.escape(n)+r'(?![\w$])','RS_'+n.lstrip('_'),t)
    return t
parts=[ren(open(f'/tmp/mod{x}.js',encoding='utf-8').read()) for x in 'ABCD']
# patches to modD content
d=parts[3]
d=d.replace('J.phase === "exploring" || J.stage > 1 ? ui.setFlasks(D.flasks, D.maxFlasks) : 0,','g.enabled && (J.started = !0), J.started && ui.setFlasks(D.flasks, D.maxFlasks),')
d=d.replace("ui.setFlasks(D.flasks, D.maxFlasks), ui.hideFlasks(), {\n        player: D,","ui.hideFlasks(), run(stage1), {\n        player: D,")
assert 'run(stage1), {' in d and 'J.started = !0' in d
parts[3]=d
a_=parts[0].replace("""        setFlasks(n, max) {
            flask.style.display = "block", flask.innerHTML = `FRASCOS <b>${n}</b> / ${max} &nbsp;·&nbsp; [H]`
        },""","""        setFlasks(n, max) {
            const k = n + "/" + max;
            k === this._fk && flask.style.display === "block" || (this._fk = k, flask.style.display = "block", flask.innerHTML = `FRASCOS <b>${n}</b> / ${max} &nbsp;·&nbsp; [H]`)
        },""")
assert a_!=parts[0]; parts[0]=a_
i=s.find('async function Iq(Q) {'); j=s.find('async function gq(Q, A) {')
assert 0<i<j
s=s[:i]+'\n'.join(parts)+'\n'+s[j:]
open('/tmp/game.js','w',encoding='utf-8').write(s)
print('assembled',len(s))
