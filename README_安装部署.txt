Lehater V4.2 PWA
================
原 V4.2 功能完整保留，专为手机及桌面安装使用；不调用 AI 接口或第三方服务。

一、部署（已有个人网站）
1. 将本文件夹中的全部文件和 icons 文件夹一起上传到网站的独立目录，例如 /lehater/。
2. 保持 index.html、manifest.webmanifest、sw.js、icons 的相对路径不变。
3. 网站需要 HTTPS。将该目录配置为静态文件目录，目录首页为 index.html。
4. 确保 /lehater/sw.js 返回 JavaScript，而不是首页 HTML 或登录页面；
   manifest.webmanifest 应返回 application/manifest+json 或 application/json。
5. 用手机浏览器访问 https://你的域名/lehater/ （末尾的斜杠建议保留）。
   示例地址并非已发布链接，需要换成你自己的真实网站地址。

二、手机安装
Android：Chrome 打开上述 HTTPS 网页，点顶部「安装应用」，
或浏览器菜单中的「安装应用／添加到主屏幕」。
iPhone：Safari 打开上述网页，点击分享，然后选择「添加到主屏幕」。
首次打开时保持联网，待「离线资源已就绪」提示后再断网验证重启。
PWA 的缓存可能被浏览器或系统清理，需要时联网重新加载。

三、本机测试（Windows PowerShell）
进入包含 index.html 的文件夹，执行：
    python -m http.server 8080
在同一台电脑打开 http://localhost:8080/
这个地址只用于本机测试；手机通过局域网 HTTP IP 访问通常不能安装 PWA。
直接双击 index.html 仍可生成发言，但不会安装服务工作线程，不能作为 PWA 安装。

四、数据
自定义话术保存在浏览器本地存储。不同域名、设备和文件协议的存储互不相通，
升级前建议先在旧离线 HTML 中导出 JSON，然后在安装版中导入。
官方文件为虚构娱乐公文；PNG/PDF 仍在本地生成，移动端可按浏览器提示保存或分享。

五、升级
部署新版时覆盖整个目录，并更新 sw.js 中 CACHE 版本编号。
请保留用户自定义 JSON 的备份。
