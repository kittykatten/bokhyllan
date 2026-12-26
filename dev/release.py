# Builds prod index.html from beta/index.html: removes the beta labels and points paths at the root.
import re, sys
import os
root = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = root + "/beta/index.html"; dst = root + "/index.html"
s = open(src).read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (a, c); s = s.replace(a, b)
rep('href="../icons/icon-192.png"', 'href="icons/icon-192.png"', 2)
rep('<title>Bokhyllan beta</title>', '<title>Bokhyllan</title>')
s, k = re.subn(r'</a> <span class="small" style="[^"]*">BETA</span></h1>', '</a></h1>', s); assert k == 1
rep('fetch("../data/meta.json"', 'fetch("data/meta.json"')
s, k = re.subn(r'const APP_VERSION = "(v[\d.]+) beta \((b\d+)\)";', r'const APP_VERSION = "\1 (\2)";', s); assert k == 1
open(dst, "w").write(s)
print(re.search(r'APP_VERSION = "[^"]*"', s).group(0))
