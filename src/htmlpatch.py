
a='zj={Space:"dodge",KeyE:"interact",KeyQ:"lockOn",Escape:"pause"}'
assert out.count(a)==1
out=out.replace(a,'zj={Space:"dodge",KeyE:"interact",KeyQ:"lockOn",Escape:"pause",KeyV:"jump",KeyC:"kick",KeyH:"heal"}')
k=out.find('class="tbtn tbtn-lock"'); k=out.find('</button>',k)+9
btn=('\n        <button class="tbtn tbtn-jump" data-act="jump" aria-label="Pulo"><svg viewBox="0 0 24 24"><path d="M12 20V5M6 11l6-6 6 6"/></svg></button>'
 '\n        <button class="tbtn tbtn-kick" data-act="kick" aria-label="Chute"><svg viewBox="0 0 24 24"><path d="M4 20l7-7M11 13l3-9 2 4 4 1-9 4z"/></svg></button>'
 '\n        <button class="tbtn tbtn-heal" data-act="heal" aria-label="Frasco"><svg viewBox="0 0 24 24"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/></svg></button>')
out=out[:k]+btn+out[k:]
css='.tbtn-jump{--sz: calc(var(--b) * .95);right:calc(var(--b) * 3.05);bottom:calc(var(--b) * .1)}.tbtn-kick{--sz: calc(var(--b) * .85);right:calc(var(--b) * .15);bottom:calc(var(--b) * 2.7)}.tbtn-heal{--sz: calc(var(--b) * .78);right:calc(var(--b) * 3.1);bottom:calc(var(--b) * 1.3)}'
m='#toast{position:fixed;z-index:95;'
assert out.count(m)==1
out=out.replace(m,css+m)
