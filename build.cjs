const fs=require('fs')
let js=require('esbuild').buildSync({entryPoints:['game.js'],bundle:true,minify:true,write:false}).outputFiles[0].text
fs.writeFileSync('index.html',fs.readFileSync('page.html','utf8')+'<script>\n/*'+fs.readFileSync('node_modules/three/LICENSE','utf8')+'*/\n'+js.replaceAll('</script','<\\/script')+'</script>')

