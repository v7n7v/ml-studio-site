var Le=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var tt=Le((nt,$)=>{var Pe=Object.defineProperty,a=(e,t)=>Pe(e,"name",{value:t,configurable:!0}),q=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof require<"u"?require:t)[r]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),De=(()=>{for(var e=new Uint8Array(128),t=0;t<64;t++)e[t<26?t+65:t<52?t+71:t<62?t-4:t*4-205]=t;return r=>{for(var n=r.length,i=new Uint8Array((n-(r[n-1]=="=")-(r[n-2]=="="))*3/4|0),o=0,s=0;o<n;){var l=e[r.charCodeAt(o++)],c=e[r.charCodeAt(o++)],u=e[r.charCodeAt(o++)],d=e[r.charCodeAt(o++)];i[s++]=l<<2|c>>4,i[s++]=c<<4|u>>2,i[s++]=u<<6|d}return i}})();function K(e){return!isNaN(parseFloat(e))&&isFinite(e)}a(K,"_isNumber");function g(e){return e.charAt(0).toUpperCase()+e.substring(1)}a(g,"_capitalize");function D(e){return function(){return this[e]}}a(D,"_getter");var k=["isConstructor","isEval","isNative","isToplevel"],x=["columnNumber","lineNumber"],S=["fileName","functionName","source"],Ce=["args"],Ue=["evalOrigin"],L=k.concat(x,S,Ce,Ue);function f(e){if(e)for(var t=0;t<L.length;t++)e[L[t]]!==void 0&&this["set"+g(L[t])](e[L[t]])}a(f,"StackFrame");f.prototype={getArgs:a(function(){return this.args},"getArgs"),setArgs:a(function(e){if(Object.prototype.toString.call(e)!=="[object Array]")throw new TypeError("Args must be an Array");this.args=e},"setArgs"),getEvalOrigin:a(function(){return this.evalOrigin},"getEvalOrigin"),setEvalOrigin:a(function(e){if(e instanceof f)this.evalOrigin=e;else if(e instanceof Object)this.evalOrigin=new f(e);else throw new TypeError("Eval Origin must be an Object or StackFrame")},"setEvalOrigin"),toString:a(function(){var e=this.getFileName()||"",t=this.getLineNumber()||"",r=this.getColumnNumber()||"",n=this.getFunctionName()||"";return this.getIsEval()?e?"[eval] ("+e+":"+t+":"+r+")":"[eval]:"+t+":"+r:n?n+" ("+e+":"+t+":"+r+")":e+":"+t+":"+r},"toString")};f.fromString=a(function(e){var t=e.indexOf("("),r=e.lastIndexOf(")"),n=e.substring(0,t),i=e.substring(t+1,r).split(","),o=e.substring(r+1);if(o.indexOf("@")===0)var s=/@(.+?)(?::(\d+))?(?::(\d+))?$/.exec(o,""),l=s[1],c=s[2],u=s[3];return new f({functionName:n,args:i||void 0,fileName:l,lineNumber:c||void 0,columnNumber:u||void 0})},"StackFrame$$fromString");for(b=0;b<k.length;b++)f.prototype["get"+g(k[b])]=D(k[b]),f.prototype["set"+g(k[b])]=(function(e){return function(t){this[e]=!!t}})(k[b]);var b;for(v=0;v<x.length;v++)f.prototype["get"+g(x[v])]=D(x[v]),f.prototype["set"+g(x[v])]=(function(e){return function(t){if(!K(t))throw new TypeError(e+" must be a Number");this[e]=Number(t)}})(x[v]);var v;for(E=0;E<S.length;E++)f.prototype["get"+g(S[E])]=D(S[E]),f.prototype["set"+g(S[E])]=(function(e){return function(t){this[e]=String(t)}})(S[E]);var E,C=f;function Q(){var e=/^\s*at .*(\S+:\d+|\(native\))/m,t=/^(eval@)?(\[native code])?$/;return{parse:a(function(r){if(r.stack&&r.stack.match(e))return this.parseV8OrIE(r);if(r.stack)return this.parseFFOrSafari(r);throw new Error("Cannot parse given Error object")},"ErrorStackParser$$parse"),extractLocation:a(function(r){if(r.indexOf(":")===-1)return[r];var n=/(.+?)(?::(\d+))?(?::(\d+))?$/,i=n.exec(r.replace(/[()]/g,""));return[i[1],i[2]||void 0,i[3]||void 0]},"ErrorStackParser$$extractLocation"),parseV8OrIE:a(function(r){var n=r.stack.split(`
`).filter(function(i){return!!i.match(e)},this);return n.map(function(i){i.indexOf("(eval ")>-1&&(i=i.replace(/eval code/g,"eval").replace(/(\(eval at [^()]*)|(,.*$)/g,""));var o=i.replace(/^\s+/,"").replace(/\(eval code/g,"(").replace(/^.*?\s+/,""),s=o.match(/ (\(.+\)$)/);o=s?o.replace(s[0],""):o;var l=this.extractLocation(s?s[1]:o),c=s&&o||void 0,u=["eval","<anonymous>"].indexOf(l[0])>-1?void 0:l[0];return new C({functionName:c,fileName:u,lineNumber:l[1],columnNumber:l[2],source:i})},this)},"ErrorStackParser$$parseV8OrIE"),parseFFOrSafari:a(function(r){var n=r.stack.split(`
`).filter(function(i){return!i.match(t)},this);return n.map(function(i){if(i.indexOf(" > eval")>-1&&(i=i.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g,":$1")),i.indexOf("@")===-1&&i.indexOf(":")===-1)return new C({functionName:i});var o=/((.*".+"[^@]*)?[^@]*)(?:@)/,s=i.match(o),l=s&&s[1]?s[1]:void 0,c=this.extractLocation(i.replace(o,""));return new C({functionName:l,fileName:c[0],lineNumber:c[1],columnNumber:c[2],source:i})},this)},"ErrorStackParser$$parseFFOrSafari")}}a(Q,"ErrorStackParser");var Be=new Q,Me=Be;function X(){if(typeof API<"u"&&API!==globalThis.API)return API.runtimeEnv;let e=typeof Bun<"u",t=typeof Deno<"u",r=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string"&&!process.browser,n=typeof navigator=="object"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Chrome")===-1&&navigator.userAgent.indexOf("Safari")>-1,i=typeof read=="function"&&typeof load=="function",o=typeof navigator=="object"&&navigator.userAgent?.includes("Cloudflare-Workers");return Y({IN_BUN:e,IN_DENO:t,IN_NODE:r,IN_SAFARI:n,IN_SHELL:i,IN_WORKERD:o})}a(X,"getGlobalRuntimeEnv");var m=X();function Y(e){let t=e.IN_NODE&&typeof $<"u"&&$.exports&&typeof q=="function"&&typeof __dirname=="string",r=e.IN_NODE&&!t,n=!e.IN_NODE&&!e.IN_DENO&&!e.IN_BUN,i=n&&typeof window<"u"&&typeof window.document<"u"&&typeof document.createElement=="function"&&"sessionStorage"in window&&typeof globalThis.importScripts!="function",o=n&&typeof globalThis.WorkerGlobalScope<"u"&&typeof globalThis.self<"u"&&globalThis.self instanceof globalThis.WorkerGlobalScope;if(o&&Z())throw new Error("Classic web workers are not supported");let s={...e,IN_BROWSER:n,IN_BROWSER_MAIN_THREAD:i,IN_BROWSER_WEB_WORKER:o,IN_NODE_COMMONJS:t,IN_NODE_ESM:r};if(!(s.IN_BROWSER_MAIN_THREAD||s.IN_BROWSER_WEB_WORKER||s.IN_NODE||s.IN_SHELL||s.IN_WORKERD))throw new Error(`Cannot determine runtime environment: ${JSON.stringify(s)}`);return s}a(Y,"calculateDerivedFlags");function Z(){try{return globalThis.importScripts("data:text/javascript,"),!0}catch{return!1}}a(Z,"isClassicWorker");var ee,U,z,H;async function J(){if(!m.IN_NODE||(ee=(await import("./__vite-browser-external-9wXp6ZBx.js")).default,z=await import("./__vite-browser-external-9wXp6ZBx.js"),H=await import("./__vite-browser-external-9wXp6ZBx.js"),(await import("./__vite-browser-external-9wXp6ZBx.js")).default,U=await import("./__vite-browser-external-9wXp6ZBx.js"),V=U.sep,typeof q<"u"))return;let e=z,t=await import("./__vite-browser-external-9wXp6ZBx.js"),r=await import("./__vite-browser-external-9wXp6ZBx.js"),n=await import("./__vite-browser-external-9wXp6ZBx.js"),i={fs:e,crypto:t,ws:r,child_process:n};globalThis.require=function(o){return i[o]}}a(J,"initNodeModules");function te(e,t){return U.resolve(t||".",e)}a(te,"node_resolvePath");function re(e,t){return t===void 0&&(t=location),new URL(e,t).toString()}a(re,"browser_resolvePath");var R;m.IN_NODE?R=te:m.IN_SHELL?R=a(e=>e,"resolvePath"):R=re;var V;m.IN_NODE||(V="/");function ne(e,t){return e.startsWith("file://")&&(e=e.slice(7)),e.includes("://")?{response:fetch(e)}:{binary:H.readFile(e).then(r=>new Uint8Array(r.buffer,r.byteOffset,r.byteLength))}}a(ne,"node_getBinaryResponse");function ie(e,t){if(e.startsWith("file://")&&(e=e.slice(7)),e.includes("://"))throw new Error("Shell cannot fetch urls");return{binary:Promise.resolve(new Uint8Array(readbuffer(e)))}}a(ie,"shell_getBinaryResponse");function oe(e,t){let r=new URL(e,location);return{response:fetch(r,t?{integrity:t}:{})}}a(oe,"browser_getBinaryResponse");var F;m.IN_NODE?F=ne:m.IN_SHELL?F=ie:F=oe;async function se(e,t){let{response:r,binary:n}=F(e,t);if(n)return n;let i=await r;if(!i.ok)throw new Error(`Failed to load '${e}': request failed.`);return new Uint8Array(await i.arrayBuffer())}a(se,"loadBinaryFile");var B;m.IN_NODE?B=ae:B=a(async e=>await import(e),"loadScript");async function ae(e){return e.startsWith("file://")&&(e=e.slice(7)),e.includes("://")?await import(e):await import(ee.pathToFileURL(e).href)}a(ae,"nodeLoadScript");async function le(e){if(m.IN_NODE){await J();let t=await H.readFile(e,{encoding:"utf8"});return JSON.parse(t)}else if(m.IN_SHELL){let t=read(e);return JSON.parse(t)}else return await(await fetch(e)).json()}a(le,"loadLockFile");async function ce(){if(m.IN_NODE_COMMONJS)return __dirname;let e;try{throw new Error}catch(n){e=n}let t=Me.parse(e)[0].fileName;if(m.IN_NODE&&!t.startsWith("file://")&&(t=`file://${t}`),m.IN_NODE_ESM){let n=await import("./__vite-browser-external-9wXp6ZBx.js");return(await import("./__vite-browser-external-9wXp6ZBx.js")).fileURLToPath(n.dirname(t))}let r=t.lastIndexOf(V);if(r===-1)throw new Error("Could not extract indexURL path from pyodide module location. Please pass the indexURL explicitly to loadPyodide.");return t.slice(0,r)}a(ce,"calculateDirname");function ue(e){return e.substring(0,e.lastIndexOf("/")+1)||globalThis.location?.toString()||"."}a(ue,"calculateInstallBaseUrl");function de(e){let t=e.FS,r=e.FS.filesystems.MEMFS,n=e.PATH,i={DIR_MODE:16895,FILE_MODE:33279,mount:a(function(o){if(!o.opts.fileSystemHandle)throw new Error("opts.fileSystemHandle is required");return r.mount.apply(null,arguments)},"mount"),syncfs:a(async(o,s,l)=>{try{let c=i.getLocalSet(o),u=await i.getRemoteSet(o),d=s?u:c,_=s?c:u;await i.reconcile(o,d,_),l(null)}catch(c){l(c)}},"syncfs"),getLocalSet:a(o=>{let s=Object.create(null);function l(d){return d!=="."&&d!==".."}a(l,"isRealDir");function c(d){return _=>n.join2(d,_)}a(c,"toAbsolute");let u=t.readdir(o.mountpoint).filter(l).map(c(o.mountpoint));for(;u.length;){let d=u.pop(),_=t.stat(d);t.isDir(_.mode)&&u.push.apply(u,t.readdir(d).filter(l).map(c(d))),s[d]={timestamp:_.mtime,mode:_.mode}}return{type:"local",entries:s}},"getLocalSet"),getRemoteSet:a(async o=>{let s=Object.create(null),l=await je(o.opts.fileSystemHandle);for(let[c,u]of l)c!=="."&&(s[n.join2(o.mountpoint,c)]={timestamp:u.kind==="file"?new Date((await u.getFile()).lastModified):new Date,mode:u.kind==="file"?i.FILE_MODE:i.DIR_MODE});return{type:"remote",entries:s,handles:l}},"getRemoteSet"),loadLocalEntry:a(o=>{let s=t.lookupPath(o,{}).node,l=t.stat(o);if(t.isDir(l.mode))return{timestamp:l.mtime,mode:l.mode};if(t.isFile(l.mode))return s.contents=r.getFileDataAsTypedArray(s),{timestamp:l.mtime,mode:l.mode,contents:s.contents};throw new Error("node type not supported")},"loadLocalEntry"),storeLocalEntry:a((o,s)=>{if(t.isDir(s.mode))t.mkdirTree(o,s.mode);else if(t.isFile(s.mode))t.writeFile(o,s.contents,{canOwn:!0});else throw new Error("node type not supported");t.chmod(o,s.mode),t.utime(o,s.timestamp,s.timestamp)},"storeLocalEntry"),removeLocalEntry:a(o=>{var s=t.stat(o);t.isDir(s.mode)?t.rmdir(o):t.isFile(s.mode)&&t.unlink(o)},"removeLocalEntry"),loadRemoteEntry:a(async o=>{if(o.kind==="file"){let s=await o.getFile();return{contents:new Uint8Array(await s.arrayBuffer()),mode:i.FILE_MODE,timestamp:new Date(s.lastModified)}}else{if(o.kind==="directory")return{mode:i.DIR_MODE,timestamp:new Date};throw new Error("unknown kind: "+o.kind)}},"loadRemoteEntry"),storeRemoteEntry:a(async(o,s,l)=>{let c=o.get(n.dirname(s)),u=t.isFile(l.mode)?await c.getFileHandle(n.basename(s),{create:!0}):await c.getDirectoryHandle(n.basename(s),{create:!0});if(u.kind==="file"){let d=await u.createWritable();await d.write(l.contents),await d.close()}o.set(s,u)},"storeRemoteEntry"),removeRemoteEntry:a(async(o,s)=>{await o.get(n.dirname(s)).removeEntry(n.basename(s)),o.delete(s)},"removeRemoteEntry"),reconcile:a(async(o,s,l)=>{let c=0,u=[];Object.keys(s.entries).forEach(function(p){let w=s.entries[p],N=l.entries[p];(!N||t.isFile(w.mode)&&w.timestamp.getTime()>N.timestamp.getTime())&&(u.push(p),c++)}),u.sort();let d=[];if(Object.keys(l.entries).forEach(function(p){s.entries[p]||(d.push(p),c++)}),d.sort().reverse(),!c)return;let _=s.type==="remote"?s.handles:l.handles;for(let p of u){let w=n.normalize(p.replace(o.mountpoint,"/")).substring(1);if(l.type==="local"){let N=_.get(w),Te=await i.loadRemoteEntry(N);i.storeLocalEntry(p,Te)}else{let N=i.loadLocalEntry(p);await i.storeRemoteEntry(_,w,N)}}for(let p of d)if(l.type==="local")i.removeLocalEntry(p);else{let w=n.normalize(p.replace(o.mountpoint,"/")).substring(1);await i.removeRemoteEntry(_,w)}},"reconcile")};e.FS.filesystems.NATIVEFS_ASYNC=i}a(de,"initializeNativeFS");var je=a(async e=>{let t=[];async function r(i){for await(let o of i.values())t.push(o),o.kind==="directory"&&await r(o)}a(r,"collect"),await r(e);let n=new Map;n.set(".",e);for(let i of t){let o=(await e.resolve(i)).join("/");n.set(o,i)}return n},"getFsHandles"),We=De("AGFzbQEAAAABDANfAGAAAW9gAW8BfwMDAgECBygCE0pzdl9HZXRFcnJvcl9pbXBvcnQAAA5Kc3ZFcnJvcl9DaGVjawABChMCBwD7AQD7GwsJACAA+xr7FAAL"),$e=(async function(){if(!(globalThis.navigator&&(/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&typeof navigator.maxTouchPoints<"u"&&navigator.maxTouchPoints>1)))try{let e=await WebAssembly.compile(We);return await WebAssembly.instantiate(e)}catch(e){if(e instanceof WebAssembly.CompileError)return;throw e}})();async function pe(){let e=await $e;if(e)return e.exports;let t=Symbol("error marker");return{Jsv_GetError_import:a(()=>t,"Jsv_GetError_import"),JsvError_Check:a(r=>r===t,"JsvError_Check")}}a(pe,"getJsvErrorImport");function fe(e){let t={config:e,runtimeEnv:m},r={noImageDecoding:!0,noAudioDecoding:!0,noWasmDecoding:!1,preRun:we(e),print:e.stdout,printErr:e.stderr,onExit(n){r.exitCode=n},thisProgram:e._sysExecutable,arguments:e.args,API:t,locateFile:a(n=>e.indexURL+n,"locateFile"),instantiateWasm:be(e.indexURL)};return r}a(fe,"createSettings");function me(e){return function(t){let r="/";try{t.FS.mkdirTree(e)}catch(n){console.error(`Error occurred while making a home directory '${e}':`),console.error(n),console.error(`Using '${r}' for a home directory instead`),e=r}t.FS.chdir(e)}}a(me,"createHomeDirectory");function _e(e){return function(t){Object.assign(t.ENV,e)}}a(_e,"setEnvironment");function ye(e){return e?[async t=>{t.addRunDependency("fsInitHook");try{await e(t.FS,{sitePackages:t.API.sitePackages})}finally{t.removeRunDependency("fsInitHook")}}]:[]}a(ye,"callFsInitHook");function he(e){let t=e.HEAPU32[e._Py_Version>>>2],r=t>>>24&255,n=t>>>16&255,i=t>>>8&255;return[r,n,i]}a(he,"computeVersionTuple");function ge(e){let t=se(e);return async r=>{r.API.pyVersionTuple=he(r);let[n,i]=r.API.pyVersionTuple;r.FS.mkdirTree("/lib"),r.API.sitePackages=`/lib/python${n}.${i}/site-packages`,r.FS.mkdirTree(r.API.sitePackages),r.FS.mkdirTree(`/lib/python${n}.${i}/lib-dynload`),r.addRunDependency("install-stdlib");try{let o=await t;r.FS.writeFile(`/lib/python${n}${i}.zip`,o)}catch(o){console.error("Error occurred while installing the standard library:"),console.error(o)}finally{r.removeRunDependency("install-stdlib")}}}a(ge,"installStdlib");function we(e){let t;return e.stdLibURL!=null?t=e.stdLibURL:t=e.indexURL+"python_stdlib.zip",[ge(t),me(e.env.HOME),_e(e.env),de,...ye(e.fsInit)]}a(we,"getFileSystemInitializationFuncs");function be(e){if(typeof WasmOffsetConverter<"u")return;let{binary:t,response:r}=F(e+"pyodide.asm.wasm"),n=pe();return function(i,o){return(async function(){let{Jsv_GetError_import:s,JsvError_Check:l}=await n;i.env.Jsv_GetError_import=s,i.env.JsvError_Check=l;try{let c;r?c=await WebAssembly.instantiateStreaming(r,i):c=await WebAssembly.instantiate(await t,i);let{instance:u,module:d}=c;o(u,d)}catch(c){console.warn("wasm instantiation failed!"),console.warn(c)}})(),{}}}a(be,"getInstantiateWasmFunc");var He="314.0.5";function O(e){return e===void 0||e.endsWith("/")?e:e+"/"}a(O,"withTrailingSlash");var M=He;async function ve(e={}){if(await J(),e.lockFileContents&&e.lockFileURL)throw new Error("Can't pass both lockFileContents and lockFileURL");let t=e.indexURL||await ce();if(t=O(R(t)),e.packageBaseUrl=O(e.packageBaseUrl),e.cdnUrl=O(e.packageBaseUrl??`https://cdn.jsdelivr.net/pyodide/v${M}/full/`),!e.lockFileContents){let i=e.lockFileURL??t+"pyodide-lock.json";e.lockFileContents=le(i),e.packageBaseUrl??=ue(i)}e.indexURL=t,e.packageCacheDir&&(e.packageCacheDir=O(R(e.packageCacheDir)));let r={jsglobals:globalThis,stdin:globalThis.prompt?()=>globalThis.prompt():void 0,args:[],env:{},packages:[],packageCacheDir:e.packageBaseUrl,enableRunUntilComplete:!0,checkAPIVersion:!0,BUILD_ID:"8dcb53e7cac88a6445453450b083bbf53c201ccfc9476a9241bf29c218aef342"},n=Object.assign(r,e);return n.env.HOME??="/home/pyodide",n.env.PYTHONINSPECT??="1",n}a(ve,"initializeConfiguration");function Ee(e){let t=fe(e),r=t.API;return r.lockFilePromise=Promise.resolve(e.lockFileContents),t}a(Ee,"createEmscriptenSettings");async function Ne(e){if(e.createPyodideModule)return e.createPyodideModule;let t=`${e.indexURL}pyodide.asm.mjs`;return(await B(t)).default}a(Ne,"loadWasmScript");async function ke(e,t){if(!e._loadSnapshot)return;let r=await e._loadSnapshot,n=ArrayBuffer.isView(r)?r:new Uint8Array(r);return t.noInitialRun=!0,t.INITIAL_MEMORY=n.length,n}a(ke,"prepareSnapshot");async function xe(e,t){let r=await e(t);if(t.exitCode!==void 0)throw new r.ExitStatus(t.exitCode);return r}a(xe,"instantiatePyodideModule");function Se(e,t){let r=e.API;if(t.pyproxyToStringRepr&&r.setPyProxyToStringMethod(!0),t.convertNullToNone&&r.setCompatNullToNone(!0),t.toJsLiteralMap&&r.setCompatToJsLiteralMap(!0),r.version!==M&&t.checkAPIVersion)throw new Error(`Pyodide version does not match: '${M}' <==> '${r.version}'. If you updated the Pyodide version, make sure you also updated the 'indexURL' parameter passed to loadPyodide.`);e.locateFile=n=>{throw n.endsWith(".so")?new Error(`Failed to find dynamic library "${n}"`):new Error(`Unexpected call to locateFile("${n}")`)}}a(Se,"configureAPI");function Ie(e,t,r){let n=e.API,i;return t&&(i=n.restoreSnapshot(t)),n.finalizeBootstrap(i,r._snapshotDeserializer)}a(Ie,"bootstrapPyodide");async function Oe(e,t){let r=e._api;return r.sys.path.insert(0,""),r._pyodide.set_excepthook(),await r.packageIndexReady,r.initializeStreams(t.stdin,t.stdout,t.stderr),e}a(Oe,"finalizeSetup");async function Ae(e={}){let t=await ve(e),r=Ee(t),n=await Ne(t),i=await ke(t,r),o=await xe(n,r);Se(o,t);let s=Ie(o,i,t);return await Oe(s,t)}a(Ae,"loadPyodide");const Je={sklearn:"scikit-learn"};function Ve(e){return e.map(t=>Je[t]??t)}const ze=String.raw`"""ML Studio run/grade kernel.

Executed once at boot inside Pyodide's main globals. Learner code never runs
in these globals: every _mls_run / _mls_grade call execs into a fresh
namespace (CONTRACTS section 4), so no state leaks between runs or grades.
"""
import contextlib
import inspect
import io
import json
import linecache
import sys
import traceback

import _mls_bridge  # JS module; the host registers it before executing this file

_RUNNER_FILE = "_mls_runner.py"  # must match the filename= this source is compiled with
_CODE_FILE = "<code>"
_TESTS_FILE = "<tests>"
_STDOUT_CAP = 500  # chars per test, CONTRACTS section 4

# Learner code shares the interpreter with this kernel, so everything the
# kernel needs to report results honestly is bound privately at boot — a
# learner patching json.dumps could otherwise forge the entire GradeResult
# envelope (attacker-proven, 18 Aug 2026).
_dumps = json.dumps
_builtins = __import__("builtins")
_BUILTINS_SNAPSHOT = dict(vars(_builtins))
_isgenfunc = inspect.isgeneratorfunction
_iscorofunc = inspect.iscoroutinefunction
_isgen = inspect.isgenerator
_iscoro = inspect.iscoroutine


def _restore_builtins():
    """Undo learner mutation of builtins (e.g. builtins.abs = lambda x: 0,
    which made every assert-with-tolerance vacuously pass AND poisoned later
    grades). Called before every run/grade and between learner code and its
    tests. Residual, accepted under feedback-not-proof: mutation of
    third-party modules (numpy internals etc.) persists for the session."""
    d = vars(_builtins)
    for k, v in _BUILTINS_SNAPSHOT.items():
        if d.get(k) is not v:
            d[k] = v
    for k in [k for k in d if k not in _BUILTINS_SNAPSHOT]:
        del d[k]


def _register_source(src, filename):
    # mtime None => linecache.checkcache leaves the entry alone. Registering
    # exec'd sources makes tracebacks show source lines and lets
    # inspect.getsource work for test functions.
    linecache.cache[filename] = (len(src), None, src.splitlines(keepends=True), filename)


def _strip_kernel_frames(tb):
    # Kernel frames appear at the head (the exec call) and mid-chain when an
    # exception starts inside an injected helper like show_plot; learners
    # should only ever see their own frames. tb_next is writable (3.7+), so
    # the chain is relinked in place.
    while tb is not None and tb.tb_frame.f_code.co_filename == _RUNNER_FILE:
        tb = tb.tb_next
    cur = tb
    while cur is not None:
        nxt = cur.tb_next
        while nxt is not None and nxt.tb_frame.f_code.co_filename == _RUNNER_FILE:
            nxt = nxt.tb_next
        if cur.tb_next is not nxt:
            cur.tb_next = nxt
        cur = nxt
    return tb


def _format_user_error(exc):
    # Formatting calls the exception's own __str__, which learner code
    # controls and may itself raise — degrade to the type name rather than
    # letting the kernel throw (CONTRACTS section 4: never throws for
    # user-code errors).
    try:
        return "".join(
            traceback.format_exception(exc.with_traceback(_strip_kernel_frames(exc.__traceback__)))
        ).rstrip()
    except BaseException:
        return "<unprintable " + type(exc).__name__ + ": its own __str__/__repr__ raised>"


def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool)


def _plotify(v):
    # numpy arrays/scalars are the natural payload on numpy pages; normalize
    # them only when numpy is already imported -- never import it ourselves
    # (per-page package budgets, plan section 2).
    np = sys.modules.get("numpy")
    if np is not None:
        if isinstance(v, np.ndarray):
            return v.tolist()
        if isinstance(v, np.generic):
            return v.item()
    if isinstance(v, dict):
        return {k: _plotify(x) for k, x in v.items()}
    if isinstance(v, (list, tuple)):
        return [_plotify(x) for x in v]
    return v


def _points_ok(pts):
    return isinstance(pts, list) and all(
        isinstance(p, list) and len(p) == 2 and _is_num(p[0]) and _is_num(p[1])
        for p in pts
    )


def _spec_error(d):
    """Minimal shape validation for the CONTRACTS section 4 plot spec."""
    if not isinstance(d, dict):
        return "spec must be a dict, got " + type(d).__name__
    if d.get("kind") != "xy":
        return "spec['kind'] must be 'xy'"
    if d.get("points") is not None and not _points_ok(d["points"]):
        return "spec['points'] must be a list of [x, y] number pairs"
    lines = d.get("lines")
    if lines is not None:
        if not isinstance(lines, list):
            return "spec['lines'] must be a list"
        for ln in lines:
            if not isinstance(ln, dict):
                return "each entry in spec['lines'] must be a dict"
            if "points" in ln:
                if not _points_ok(ln["points"]):
                    return "line['points'] must be a list of [x, y] number pairs"
            elif not (_is_num(ln.get("m")) and _is_num(ln.get("b"))):
                return "each line needs numeric 'm' and 'b', or a 'points' list"
    return None


def show_plot(d):
    """Injected into every run/grade namespace; forwards an xy plot spec to JS."""
    d = _plotify(d)
    err = _spec_error(d)
    if err is not None:
        raise ValueError("show_plot: " + err)
    # from None: the json-internal cause would re-introduce kernel frames
    # into the learner-facing traceback that _strip_kernel_frames removes.
    try:
        payload = _dumps(d, allow_nan=False)
    except ValueError:
        raise ValueError(
            "show_plot: spec contains NaN or Infinity, which the plot cannot render"
        ) from None
    except TypeError as e:
        raise TypeError("show_plot: spec is not JSON-serializable: " + str(e)) from None
    _mls_bridge.post_plot(payload)


class _Tee(io.TextIOBase):
    """Captures the whole stream exactly AND forwards complete lines to the host.

    Full capture is authoritative (RunResult.stdout); the forwarded lines are
    the live-stream side channel. A trailing unterminated write (print with
    end="") is flushed to the stream at finish() and is always in the capture.
    """

    def __init__(self):
        self._all = io.StringIO()
        self._line = ""

    def writable(self):
        return True

    def write(self, s):
        s = str(s)
        self._all.write(s)
        self._line += s
        while "\n" in self._line:
            head, _sep, self._line = self._line.partition("\n")
            _mls_bridge.stream_line(head)
        return len(s)

    def finish(self):
        if self._line:
            _mls_bridge.stream_line(self._line)
            self._line = ""
        return self._all.getvalue()


def _fresh_ns():
    return {"__name__": "__main__", "show_plot": show_plot}


def _mls_run(code):
    _restore_builtins()
    ns = _fresh_ns()
    _register_source(code, _CODE_FILE)
    tee = _Tee()
    ok = True
    error = None
    try:
        # stderr merges into the same capture: RunResult has one stdout
        # channel, and interleaved warnings belong with the output they
        # interrupted, terminal-style. Tracebacks do NOT go through here --
        # they are formatted into the error field below.
        with contextlib.redirect_stdout(tee), contextlib.redirect_stderr(tee):
            exec(compile(code, _CODE_FILE, "exec"), ns)
    except BaseException as exc:  # includes KeyboardInterrupt from the interrupt buffer
        ok = False
        error = _format_user_error(exc)
    return _dumps({"ok": ok, "stdout": tee.finish(), "error": error})


def _entry(name, status, message=None, output=None):
    e = {"name": name, "status": status}
    if message:
        e["message"] = message
    if output:
        e["output"] = output[:_STDOUT_CAP]
    return e


def _mls_grade(learner_code, tests_source):
    _restore_builtins()
    ns = _fresh_ns()
    _register_source(learner_code, _CODE_FILE)
    _register_source(tests_source, _TESTS_FILE)

    sink = io.StringIO()
    try:
        with contextlib.redirect_stdout(sink), contextlib.redirect_stderr(sink):
            exec(compile(learner_code, _CODE_FILE, "exec"), ns)
    except BaseException as exc:
        # GradeResult has no top-level message field, so the traceback rides
        # in one synthetic entry named "code" (no test outcomes exist yet).
        return _dumps({
            "status": "error",
            "tests": [_entry("code", "error", _format_user_error(exc), sink.getvalue())],
        })

    # Learner code ran; undo any builtins mutation BEFORE the tests execute,
    # so an assert in a test always means what its author wrote.
    _restore_builtins()

    before = dict(ns)
    try:
        with contextlib.redirect_stdout(sink), contextlib.redirect_stderr(sink):
            exec(compile(tests_source, _TESTS_FILE, "exec"), ns)
    except BaseException as exc:
        return _dumps({
            "status": "error",
            "tests": [_entry("tests", "error", _format_user_error(exc))],
        })

    # Only callables the tests source itself defined count as tests -- a
    # learner defining test_something must not add to (or shadow) the roster.
    found = [
        (name, obj)
        for name, obj in ns.items()
        if name.startswith("test_") and callable(obj) and before.get(name) is not obj
    ]
    if not found:
        return _dumps({
            "status": "error",
            "tests": [_entry("tests", "error", "tests source defines no test_* functions")],
        })

    tests = []
    for name, fn in found:
        entry = {"name": name, "status": "pass"}
        try:
            entry["testCode"] = inspect.getsource(fn)
        except (OSError, TypeError):
            pass  # optional field; normally present via the linecache registration above
        # A test whose body never executes must never report pass: classes,
        # generator functions and coroutine functions all "call" successfully
        # without running their assertions (attacker-proven, 18 Aug 2026).
        if isinstance(fn, type) or _isgenfunc(fn) or _iscorofunc(fn):
            entry["status"] = "error"
            entry["message"] = (
                name + " is not a plain function — a class, generator or async "
                "def is never actually executed as a test"
            )
            tests.append(entry)
            continue
        out = io.StringIO()
        try:
            with contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
                ret = fn()
            if _isgen(ret) or _iscoro(ret):
                entry["status"] = "error"
                entry["message"] = name + " returned a generator/coroutine; its body never ran"
        except AssertionError as exc:
            entry["status"] = "fail"
            try:
                entry["message"] = str(exc) or "AssertionError"
            except BaseException:
                entry["message"] = "AssertionError (unprintable message)"
        except BaseException as exc:
            entry["status"] = "error"
            entry["message"] = _format_user_error(exc)
        captured = out.getvalue()
        if captured:
            entry["output"] = captured[:_STDOUT_CAP]
        tests.append(entry)

    # Top-level "error" is reserved for "no test outcomes exist" (the three
    # returns above); a test that raised is that test's error and the grade
    # as a whole is a fail -- the Exercism results.json convention CONTRACTS
    # section 3 adopts.
    status = "pass" if all(t["status"] == "pass" for t in tests) else "fail"
    return _dumps({"status": status, "tests": tests})
`,Ge="https://cdn.jsdelivr.net/pyodide/v314.0.5/full/",Re=self;function y(e){Re.postMessage(e)}function P(e){return e instanceof Error?e.message:String(e)}let h=null,I=[],j=0,A,W=0;const qe=30,Ke=200,Qe=100;function Fe(e){if(h===null||I.length===0)return;const t=performance.now();!e&&I.length<Ke&&t-j<qe||(y({type:"stdout",id:h,lines:I}),I=[],j=t)}function Xe(e){h!==null&&(I.push(e),Fe(!1))}function Ye(e){const t=JSON.parse(e);if(A=t,h===null)return;const r=performance.now();r-W>=Qe&&(y({type:"plot",id:h,spec:t}),W=r)}async function Ze(e){const t=performance.now(),r=await Ae({indexURL:Ge,packages:Ve(e.packages)});let n=null;e.interruptBuffer&&(n=new Uint8Array(e.interruptBuffer),r.setInterruptBuffer(n)),r.registerJsModule("_mls_bridge",{stream_line:Xe,post_plot:Ye}),r.runPython(ze,{filename:"_mls_runner.py"});const i=r.globals.get("_mls_run"),o=r.globals.get("_mls_grade");return y({type:"ready",bootMs:Math.round(performance.now()-t)}),{py:r,runPy:i,gradePy:o,interruptView:n}}async function et(e){let t;try{if(!T)throw new Error("no boot message received before op");t=await T}catch(n){const i="runtime boot failed: "+P(n);e.type==="run"?y({type:"run-result",id:e.id,result:{ok:!1,stdout:"",error:i,durationMs:0}}):y({type:"grade-result",id:e.id,result:{status:"error",tests:[{name:"runtime",status:"error",message:i}]}});return}if(t.interruptView&&(t.interruptView[0]=0),e.type==="run"){h=e.id,I=[],j=performance.now(),A=void 0,W=0;try{await t.py.loadPackagesFromImports(e.code)}catch{}let n;const i=performance.now();let o;try{const l=t.runPy(e.code);o=performance.now()-i,n=JSON.parse(l)}catch(l){o=performance.now()-i,n={ok:!1,stdout:"",error:"internal runner failure: "+P(l)}}Fe(!0);const s={ok:n.ok,stdout:n.stdout,durationMs:o};n.error!==null&&(s.error=n.error),A!==void 0&&(s.plot=A),h=null,y({type:"run-result",id:e.id,result:s});return}h=null,A=void 0;try{await t.py.loadPackagesFromImports(e.learnerCode+`
`+e.testsSource)}catch{}let r;try{r=JSON.parse(t.gradePy(e.learnerCode,e.testsSource))}catch(n){r={status:"error",tests:[{name:"runtime",status:"error",message:"internal runner failure: "+P(n)}]}}y({type:"grade-result",id:e.id,result:r})}let T,G=Promise.resolve();Re.onmessage=e=>{const t=e.data;if(t.type==="boot"){T||(T=Ze(t),T.catch(r=>y({type:"boot-error",error:P(r)})));return}G=G.then(()=>et(t))}});export default tt();
