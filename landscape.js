// Compressed scenic distances. The playable path and collision coordinates stay local.
const field6=[{"lat":37.534,"lon":127.317,"name":"양평 두물머리","values":[[204,198,280,260,203,258,288,365,453,465,402,320,277,207,126,85,60,60,20,20,20,20,40,66,134,200,170,171,180,173,180,232,280],[204,164,178,159,161,179,254,264,331,358,338,299,218,168,106,64,41,40,20,20,20,23,99,106,180,159,169,139,147,119,125,190,235],[265,248,205,180,103,117,155,162,215,253,250,248,168,141,83,57,38,20,20,20,20,23,40,65,97,103,129,97,120,87,87,119,180],[345,344,246,200,159,104,83,84,140,171,220,186,144,87,57,40,20,20,20,20,21,62,81,90,111,149,90,91,120,67,115,199,241],[443,388,312,266,231,183,151,117,79,122,145,122,114,65,40,20,20,20,20,20,22,60,91,86,125,100,68,91,114,67,95,176,197],[498,428,335,273,253,260,214,164,121,59,53,53,53,37,20,20,20,20,20,20,40,49,83,104,106,53,47,40,53,49,82,114,136],[464,381,322,211,171,173,242,261,202,150,122,78,40,20,20,20,20,20,20,20,22,60,80,86,57,40,40,44,60,60,60,69,80],[400,361,282,190,129,110,156,220,207,162,115,90,74,40,20,20,20,20,20,20,40,50,78,44,34,50,64,85,72,97,98,82,70],[324,273,213,172,130,80,84,145,136,161,145,110,60,41,22,20,20,20,20,21,48,60,76,23,40,73,72,76,105,140,166,136,102],[376,366,346,240,153,110,61,87,111,87,111,96,66,20,20,20,20,20,20,21,42,67,56,26,45,61,76,96,108,162,209,197,123],[487,444,348,260,219,157,91,65,40,45,52,53,34,20,20,20,20,20,20,40,40,25,20,26,56,100,77,91,132,173,269,237,179],[552,428,322,224,180,177,119,100,59,56,29,24,20,20,20,20,20,20,20,21,24,20,20,26,67,136,136,116,168,209,283,245,253],[482,428,322,200,142,145,119,81,92,72,59,30,20,20,20,20,20,20,20,20,20,20,37,46,98,123,123,169,188,176,188,163,255],[374,422,301,200,139,103,116,75,81,60,60,30,20,20,20,20,20,20,20,20,20,43,84,85,93,69,110,131,148,134,106,136,234],[312,380,262,180,100,80,100,75,66,72,51,20,20,20,20,20,20,20,20,20,22,40,64,80,73,56,79,90,99,66,60,136,220],[216,333,242,142,99,60,82,80,61,81,52,39,20,20,20,20,20,20,20,20,20,20,24,20,32,20,20,20,20,20,51,112,173],[150,231,241,160,116,57,44,92,60,54,49,29,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,54],[45,88,189,155,75,55,40,65,74,46,40,20,20,20,20,20,20,20,20,20,20,20,24,21,20,20,20,31,37,20,20,20,20],[0,0,27,95,59,32,35,71,60,35,26,30,20,20,20,20,20,20,20,20,41,48,49,26,40,20,43,57,64,55,52,26,21],[20,1,0,20,20,20,30,65,76,57,27,20,20,20,20,20,20,20,20,40,69,77,46,31,48,48,68,119,63,121,108,64,40],[49,69,30,20,20,20,31,43,77,52,26,20,20,33,20,20,20,20,39,70,131,126,76,40,60,89,134,138,86,169,151,91,68],[161,133,92,20,20,20,20,37,40,48,40,30,20,20,20,20,20,30,41,81,153,156,96,46,84,139,200,164,100,196,151,93,112],[268,207,133,84,20,20,20,20,20,48,40,20,20,20,20,20,20,58,72,121,203,187,96,74,119,209,262,163,127,219,171,120,172],[313,261,174,126,51,20,20,20,46,60,40,40,20,20,20,20,20,39,80,107,184,207,96,106,180,270,244,183,160,231,191,140,180],[252,155,91,45,29,20,20,21,31,34,20,20,20,20,20,20,20,59,99,141,197,200,119,130,209,317,253,182,192,253,202,191,200],[174,89,75,109,74,20,20,20,20,20,20,20,20,20,20,20,37,43,83,157,185,237,164,202,290,368,287,228,236,280,225,233,219],[112,113,173,160,95,20,20,20,20,20,20,20,20,20,20,20,20,58,99,104,144,141,124,211,314,295,274,250,272,318,283,332,243],[199,217,257,200,117,20,20,20,20,20,20,20,20,20,20,20,20,58,61,61,99,102,183,250,301,224,201,170,224,261,310,363,283],[299,263,239,180,117,20,20,20,20,20,20,20,20,20,40,21,24,20,41,81,143,188,239,239,212,171,149,120,184,246,315,348,243],[236,200,159,154,92,20,20,20,20,20,20,20,20,33,60,55,82,22,40,78,136,159,150,116,98,82,91,149,179,227,325,344,281],[156,182,165,104,42,20,20,20,20,20,20,20,32,74,81,73,103,64,64,40,45,60,64,107,113,144,138,122,160,210,291,297,223],[84,110,130,115,73,20,20,20,20,20,20,20,34,78,104,60,112,148,141,41,104,149,109,201,205,207,221,165,208,200,251,276,206],[109,69,47,40,20,20,20,20,20,20,20,30,54,86,101,85,105,172,134,41,154,169,215,252,293,286,290,206,279,266,288,286,212]]},{"lat":37.744,"lon":127.352,"name":"가평 아침고요수목원","values":[[460,396,372,364,304,298,318,358,419,475,415,338,338,349,338,318,320,278,278,242,180,183,157,166,226,273,231,282,289,284,186,108,113],[520,428,420,365,320,340,360,422,520,500,449,400,412,400,409,307,266,224,237,202,160,181,137,144,220,233,180,210,263,327,211,124,97],[530,480,415,404,422,423,461,508,599,558,518,459,390,368,316,246,204,184,179,178,120,177,157,124,184,231,140,170,262,304,189,102,119],[558,500,483,491,527,547,566,643,614,535,451,390,332,300,261,225,201,181,180,142,120,117,138,100,139,143,129,137,220,204,130,64,155],[572,550,574,640,689,710,666,633,550,491,415,380,370,355,350,289,229,221,187,160,120,101,120,80,80,80,80,105,187,142,126,76,137],[551,669,749,797,801,736,660,598,509,467,427,469,504,437,355,292,287,249,183,154,107,100,98,81,87,87,107,117,113,113,110,71,117],[582,724,754,767,747,742,680,590,520,500,482,532,483,396,358,368,362,255,183,149,108,120,108,100,100,123,157,164,97,80,108,62,89],[536,602,687,680,662,708,661,610,588,530,523,523,456,420,430,450,365,269,200,162,120,139,130,100,116,157,209,245,190,120,70,62,77],[448,493,601,602,598,659,700,671,609,576,589,532,527,472,512,480,360,249,203,142,132,152,177,100,137,215,272,320,237,142,80,64,77],[404,419,499,566,532,625,646,680,649,603,630,589,541,543,542,421,328,244,183,161,180,213,177,116,148,214,309,257,181,109,80,80,77],[353,377,419,475,449,510,565,607,673,670,690,631,615,617,545,412,326,241,252,196,215,259,200,124,126,194,257,210,192,148,131,96,60],[303,342,363,367,450,570,577,618,664,723,736,706,663,544,470,387,326,280,246,205,240,201,141,120,158,184,209,267,245,191,233,164,171],[262,282,332,393,492,614,638,659,717,784,838,767,625,521,449,406,344,284,241,183,202,160,138,164,204,245,267,328,323,225,313,226,256],[229,252,367,455,480,596,699,720,762,836,715,640,612,550,509,415,312,260,223,182,160,140,180,224,285,300,340,390,357,273,349,308,320],[210,252,346,415,497,574,595,717,794,753,628,533,516,478,406,346,266,226,185,160,162,203,220,285,382,383,442,461,358,342,390,407,367],[180,229,311,341,393,438,476,563,634,621,617,524,415,375,326,278,243,251,199,182,220,303,283,284,363,454,545,513,412,438,458,512,448],[160,192,234,310,348,397,464,542,550,514,586,472,413,346,289,266,221,187,205,249,230,277,365,345,354,427,526,577,493,523,550,571,511],[160,192,240,258,313,403,506,568,527,397,467,443,369,310,280,254,208,256,249,324,307,262,386,413,448,491,532,577,576,523,501,436,396],[140,172,214,275,320,364,364,425,454,366,337,355,383,358,344,302,224,311,336,358,340,283,386,504,540,515,444,454,492,403,366,338,332],[151,172,204,275,320,292,270,282,298,290,273,297,363,410,325,277,254,316,395,429,350,321,404,506,515,479,372,356,406,351,293,288,261],[129,129,181,227,237,237,220,189,209,217,225,318,363,442,380,342,274,338,428,491,391,392,436,496,405,386,336,257,322,299,232,209,211],[169,136,141,202,156,147,147,147,161,204,249,327,409,509,442,352,313,386,470,534,413,456,525,479,374,326,261,207,214,187,202,163,146],[143,148,127,169,123,120,135,176,195,204,289,381,460,557,446,396,355,410,514,576,475,551,556,505,414,336,274,207,163,131,140,197,158],[149,120,103,104,116,173,216,255,254,223,273,368,512,557,525,473,413,456,537,620,572,582,548,552,467,393,310,274,236,167,106,120,197],[101,108,88,151,174,180,279,261,204,186,248,315,411,472,467,463,504,551,613,676,620,516,422,410,450,435,409,367,285,205,150,104,122],[80,100,94,121,121,138,181,160,143,204,271,339,388,431,369,366,509,630,660,621,639,535,417,332,307,333,330,361,297,227,179,143,99],[80,80,113,119,100,99,100,102,180,205,291,426,450,379,288,344,462,590,562,518,558,516,416,336,250,218,238,299,247,253,267,241,182],[100,89,80,100,120,82,80,144,218,250,313,348,335,276,239,314,450,558,495,419,460,475,374,296,235,175,148,216,185,230,243,221,140],[122,100,86,81,80,80,104,176,182,243,294,279,232,196,211,305,428,520,425,352,391,452,401,360,290,206,125,116,113,134,202,184,109],[155,118,186,165,100,80,74,126,160,190,264,247,188,140,211,289,408,504,368,276,294,422,447,397,308,224,191,136,109,73,109,178,77],[149,132,214,171,105,73,67,134,181,231,253,186,133,150,228,305,444,489,359,243,232,333,349,424,327,267,239,217,196,121,69,113,35],[169,161,220,165,118,70,71,92,162,211,208,133,108,159,211,300,433,462,352,243,171,261,275,349,342,371,332,280,217,161,78,44,20],[180,204,274,204,171,104,60,70,132,156,119,103,108,199,240,229,306,413,346,251,180,159,201,239,281,382,341,234,164,116,82,29,20]]},{"lat":37.289,"lon":127.014,"name":"수원 화성 장안문","values":[[162,154,100,102,120,141,100,100,130,101,151,215,229,220,180,143,120,121,162,185,218,160,227,314,335,310,249,222,262,206,164,140,160],[120,120,115,86,140,120,111,81,100,131,180,200,200,200,180,160,120,122,160,140,165,145,213,300,291,290,249,188,201,226,169,140,122],[100,96,80,86,93,100,111,80,100,152,160,200,180,157,178,181,120,120,140,120,125,166,247,292,240,290,269,220,167,180,200,164,143],[139,118,100,75,60,79,79,70,91,100,154,179,124,140,157,218,161,100,119,120,144,165,219,239,209,259,239,239,208,167,141,125,121],[105,120,127,114,83,60,60,70,80,99,113,123,99,122,120,160,180,103,100,120,133,145,200,187,200,227,199,209,238,206,181,163,158],[119,100,111,79,89,60,60,68,80,80,100,80,100,116,102,135,160,135,100,100,117,124,167,188,207,156,158,150,176,162,153,136,164],[97,83,80,60,60,60,60,60,75,60,60,80,80,80,80,95,115,100,125,100,100,104,122,178,149,120,129,112,135,135,105,122,185],[92,64,78,60,40,56,60,60,60,60,60,60,71,77,81,80,80,101,113,120,83,85,127,152,113,107,120,93,100,100,93,136,191],[79,60,60,56,40,60,60,50,60,60,60,60,60,60,67,60,60,80,88,100,94,80,101,155,119,100,100,83,80,80,80,108,157],[77,60,60,52,40,40,49,40,40,60,60,60,60,77,80,61,60,80,82,123,120,100,84,137,111,80,86,88,60,60,95,145,163],[60,60,60,53,47,40,60,45,40,60,60,40,56,60,60,60,60,61,81,105,133,112,80,120,100,85,69,70,60,74,108,148,130],[60,51,57,48,48,40,40,40,40,60,48,40,40,41,60,60,60,60,61,81,95,80,80,120,108,94,75,72,60,74,115,108,88],[40,40,60,40,40,40,40,40,51,48,40,40,56,60,60,60,60,80,80,80,77,80,80,120,100,80,80,60,60,60,80,87,66],[40,40,46,58,40,40,40,57,57,40,40,40,56,60,60,60,60,60,65,60,60,60,80,120,100,80,60,60,60,46,60,61,80],[60,40,40,43,53,40,40,40,51,40,60,40,40,45,60,60,60,60,60,60,60,61,80,100,100,108,80,60,60,60,40,40,65],[60,40,40,40,40,40,40,40,40,40,40,40,40,40,58,60,60,60,60,60,77,80,80,80,101,102,88,80,78,60,57,57,40],[40,40,40,40,40,40,40,40,40,40,41,40,40,40,40,42,60,60,60,60,76,60,62,60,81,80,92,88,68,60,60,62,60],[40,40,40,40,40,40,40,40,40,40,60,60,60,43,40,59,41,41,60,60,76,60,60,60,60,70,80,92,87,60,55,44,57],[40,40,45,46,53,40,40,30,40,40,60,75,85,60,60,60,40,40,60,60,60,60,60,60,60,60,80,80,80,66,60,60,40],[24,24,26,60,53,61,41,40,40,40,40,73,78,59,78,82,40,40,40,60,60,47,60,48,60,60,60,59,60,80,84,82,43],[20,23,40,58,60,78,51,28,31,40,40,40,40,40,78,120,60,40,40,58,40,60,51,48,60,60,49,41,60,57,60,99,60],[20,27,40,40,57,52,38,20,20,40,40,40,40,40,78,120,80,40,40,46,44,60,60,60,58,40,40,40,40,40,60,93,66],[22,40,40,40,40,40,25,20,20,20,34,60,40,40,59,79,80,40,40,40,49,40,42,60,60,45,40,40,40,40,60,60,75],[20,24,40,40,40,40,20,20,20,20,20,40,40,40,58,60,53,40,40,40,40,40,40,60,60,43,40,28,40,40,40,40,40],[20,20,40,40,40,40,24,20,20,20,20,40,40,40,40,40,40,40,40,40,40,40,40,40,60,60,40,40,35,40,40,40,40],[20,20,22,26,40,40,40,20,20,20,20,35,33,40,40,40,40,40,40,40,40,40,40,40,40,50,40,40,40,40,38,40,28],[20,20,30,40,40,40,20,20,20,20,20,20,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,20,38,40],[20,20,20,20,40,40,31,20,20,20,20,20,27,40,40,40,20,40,40,40,40,40,40,45,40,40,40,40,40,20,20,20,23],[20,20,20,20,27,40,20,20,20,20,20,20,20,37,40,20,20,40,39,34,40,40,40,40,40,40,40,20,20,20,20,27,26],[20,20,20,20,20,40,20,20,20,20,20,20,20,20,20,20,20,40,20,22,40,40,40,44,40,40,40,20,20,20,31,20,32],[20,20,20,20,20,28,31,20,20,20,20,20,20,20,20,20,40,39,20,20,40,40,40,40,40,40,20,20,20,20,20,36,38],[20,20,20,20,20,20,29,20,20,20,20,20,20,20,20,20,40,23,20,23,40,40,40,40,40,23,20,20,20,20,20,23,40],[20,20,20,20,20,20,30,20,20,20,20,20,20,20,20,20,22,20,20,40,40,22,22,40,40,20,20,20,20,38,20,38,40]]}]
const photos6=[{"name":"20221019 양수리 두물머리(Dumulmeori, Yangsu-ri) 01.jpg","author":"S h y numis","license":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:20221019_양수리_두물머리(Dumulmeori,_Yangsu-ri)_01.jpg","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","place":"양평 두물머리","file":"field-0.jpg"},{"name":"The Garden of Morning Calm.JPG","author":"날개 at Korean Wikipedia","license":"CC BY-SA 3.0","url":"https://commons.wikimedia.org/wiki/File:The_Garden_of_Morning_Calm.JPG","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/","place":"가평 아침고요수목원","file":"field-1.jpg"},{"name":"2009-01-24 - Janganmun from Bukseo Jeokdae.JPG","author":"Jpbarrass","license":"Public domain","url":"https://commons.wikimedia.org/wiki/File:2009-01-24_-_Janganmun_from_Bukseo_Jeokdae.JPG","licenseUrl":"https://commons.wikimedia.org/wiki/File:2009-01-24_-_Janganmun_from_Bukseo_Jeokdae.JPG#Licensing","place":"수원 화성 장안문","file":"field-2.jpg"}]
const capital6=false
const L6=(ko,en,ja,zh)=>[ko,en,ja,zh][capital6?li:0]
const cover6=n=>photos6[n]?.file||('scenery-'+n+'.webp')
function terrain6(id,isDusk){
 const rows=field6[id].values,h=rows.flat(),base=Math.min(...h),span=Math.max(...h)-base
 const tint=night?[0x16283b,0x253651,0x4b5268]:isDusk?[0x513f4e,0x906e6c,0xc69680]:[0x30594c,0x588080,0x93afb2]
 const at=(u,v)=>{
   const x=Math.min(31.999,Math.max(0,16+u)),z=Math.min(31.999,Math.max(0,16+v)),i=x|0,j=z|0
   const a=rows[j],b=rows[j+1],s=x-i,t=z-j
   return (a[i]*(1-s)+a[i+1]*s)*(1-t)+(b[i]*(1-s)+b[i+1]*s)*t
 }
 const N=gl?120:76,M=gl?22:14
 const land=grid3(N,M,(j,k)=>{
   const a=j*2*Math.PI/N,s=Math.sin(a),c=-Math.cos(a),f=k/M,r=1+f*14.7
   const u=s*r,v=c*r,e=at(u,v),dist=54+f*94
   const rise=(e-base)*Math.min(.081,42/Math.max(1,span))
   const high=rise+(e>1?2.4:0)
   const shade=Math.max(.58,Math.min(1.23,.90+(at(u+.55,v)-at(u-.55,v)+at(u,v+.55)-at(u,v-.55))*.0019))
   return [s*dist,-1.5+Math.min(1,f*7)*high,25+c*dist,tint[Math.min(2,Math.floor(f*3))],shade]
 },true)
 land.name='DEM · '+field6[id].name
 land.userData.terrain6=id
}
let inspecting6=false,running6=false,last6=''
function escape6(t){return String(t).replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]))}
function fieldPanel6(course,playing=false){
 if(inspecting6||running6)return
 const el=document.createElement('dialog'),q=s=>el.querySelector(s),close=()=>el.close()
 el.className='field6'
 el.setAttribute('aria-label','Korea Walks · Field notes')
 inspecting6=true
 const route6=capital6?Math.floor(course/3):course
 const photo=photos6[course]||photos6.find((p,j)=>p&&capital6&&Math.floor(j/3)===route6)
 const terrain=field6[course]
 const link=(src,txt)=>'<a target="_blank" rel="noopener noreferrer" href="'+escape6(src)+'">'+escape6(txt)+'</a>'
 const credit=photo?'<img alt="'+escape6(photo.place)+'" src="./'+photo.file+'"><div class="source6">'+link(photo.url,photo.name)+' · '+escape6(photo.author)+' · '+link(photo.licenseUrl,photo.license)+' · Wikimedia Commons</div>':''
 el.innerHTML='<div class="heading6"><div><small>KOREA WALKS  /  FIELD NOTES</small><h2>'+escape6(photo?.place||terrain.name)+'</h2></div><button id="close6" aria-label="'+L6('닫기','Close','閉じる','关闭')+'">×</button></div>'+credit+
 '<div class="data6"><b>'+L6('지형','Relief','地形','地形')+' · '+escape6(terrain.name)+'</b><span>'+terrain.lat.toFixed(3)+'° N　'+terrain.lon.toFixed(3)+'° E</span></div>'+
 '<div id="relief6"></div><p>'+L6('주변 8 km를 250 m 간격으로 근사한 입체 지형입니다. 높이와 거리는 게임에 맞춰 조절했습니다.','8 km of relief at 250 m intervals. Heights and distances are scaled for play.','周辺8 kmを250 m間隔で近似。高さと距離はゲーム用に調整しています。','周边 8 公里按 250 米间隔采样，高度和距离已调整。')+'</p>'+
 '<div class="source6">Jonathan de Ferranti · '+link('https://viewfinderpanoramas.org/dem3.html','Viewfinder Panoramas')+' / '+link('https://github.com/jaanga/terrain-de3-96-127','Jaanga')+' · '+link('./credits.txt',L6('전체 출처','Credits','出典','来源'))+'</div>'+
 (!playing?'<button id="run6">'+L6('이 기기에서 성능 측정 · 10초','Run 10 s test','端末テスト · 10秒','设备测试 · 10 秒')+'</button><p id="stats6">'+escape6((lastKey7===testKey7(course)&&last6)||L6('게임 기록은 바뀌지 않으며 결과는 전송하지 않습니다.','Results stay on this screen. Game progress is unchanged.','結果は送信されません。','结果不会上传。'))+'</p>':'')
 el.onclose=()=>{inspecting6=false;el.remove();dirty=true}
 document.body.appendChild(el)
 q('#close6').onclick=close
 if(!playing)q('#run6').onclick=()=>{close();requestAnimationFrame(()=>bench6(course))}
 el.showModal()
 const rows=terrain.values,high=Math.max(...rows.flat()),low=Math.min(...rows.flat())
 const coord=(x,y)=>[160+(x-y)*4.76,12+(x+y)*1.22+40-(rows[y][x]-low)*40/Math.max(150,high-low)]
 let svg='<svg viewBox="0 0 320 136" role="img" aria-label="8 km terrain">'
 for(let y=0;y<32;y+=2)for(let x=0;x<32;x+=2){
   const v=rows[y][x],l=Math.min(73,Math.max(25,38+(v-low)*26/Math.max(100,high-low)+(v-rows[y+2][x])*.06))
   const color='hsl('+(v<2?193:158)+' 36% '+l+'%)'
   svg+='<path fill="'+color+'" stroke="'+color+'" stroke-width=".65" d="M'+coord(x,y)+'L'+coord(x+2,y)+' '+coord(x+2,y+2)+' '+coord(x,y+2)+'Z"/>'
 }
 const [cx,cy]=coord(16,16)
 q('#relief6').innerHTML=svg+'<path stroke="#e6ff98" stroke-width="1.7" d="M'+cx+' '+cy+'v-25"/><circle fill="#e6ff98" cx="'+cx+'" cy="'+(cy-25)+'" r="4"/></svg>'
}
// Only the interval between actual animation callbacks is reported as FPS.
// A WebGL render call submits commands, it does not time GPU completion.
let lastKey7='',serial7=0
function testKey7(course){return [course,budget.mode,innerWidth,innerHeight].join('/')}
function analyse7(samples){
 const p=(data,q)=>data.slice().sort((a,b)=>a-b)[Math.ceil(data.length*q)-1]
 const elapsed=[],cost=[],outside=[]
 for(let i=1;i<samples.length;i++){
   const a=samples[i-1],b=samples[i],dt=b.begin-a.begin
   if(dt<=0)continue
   elapsed.push(dt);cost.push(a.draw);outside.push(Math.max(0,dt-a.draw))
 }
 if(elapsed.length<2)return null
 const total=elapsed.reduce((a,b)=>a+b,0)
 return {count:elapsed.length,fps:1000*elapsed.length/total,p95:p(elapsed,.95),draw:p(cost,.5),gap:p(outside,.5),
  sparse:elapsed.length<24||outside.filter((d,i)=>d>240&&d>cost[i]*3).length>=Math.max(2,elapsed.length*.1)}
}
function format7(r,course,size){
 if(!r)return L6('측정할 프레임이 부족합니다.','Not enough frames.','フレーム不足','帧数不足')
 const line1=field6[course].name+' · '+(gl?'WebGL 2':'CPU')+' · '+size
 const line2=r.fps.toFixed(1)+' FPS   ·   P95 '+r.p95.toFixed(1)+' ms   ·   '+r.count+L6('구간',' intervals','区間','段')
 const line3=L6('중앙값  처리 ','Median  CPU ','中央値  処理 ','中位数  处理 ')+r.draw.toFixed(1)+' ms  ·  '+L6('그 외 ','Other ','その他 ','其他 ')+r.gap.toFixed(1)+' ms'
 return [line1,line2,line3,r.sparse?L6('측정 간격이 불안정합니다. 화면을 켜 둔 채 다시 측정하세요.','Irregular timing. Keep the tab active and retest.','測定が不安定です。画面を開いたまま再測定してください。','间隔不稳定，请保持页面开启并重试。'):''].filter(Boolean).join('\n')
}
function bench6(course){
 if(running6)return
 running6=true
 const key=testKey7(course),ticket=++serial7
 const panel=document.createElement('div'),samples=[]
 const oldView=capital6?first:firstView
 const oldRoute=capital6?route:i
 panel.className='meter6'
 panel.innerHTML='<span>3D · 10 s</span><button aria-label="Stop">×</button>'
 document.body.appendChild(panel)
 if(capital6){clean();makeScene(course);sky.style.background='linear-gradient('+colors[route][0]+','+colors[route][1]+' 62%)';document.body.className='play'}
 else scene(course)
 mode='profile';ui.style.display='none';cv.style.visibility='visible'
 if(budget.rescale){budget.rescale=false;resize()}
 const size=cv.width+' × '+cv.height
 let started=null,seconds=-1
 const stopHidden=()=>{if(document.hidden)finish(true)}
 const finish=cancel=>{
   if(!running6||ticket!==serial7)return
   running6=false;ui.style.display='';panel.remove()
   document.removeEventListener?.('visibilitychange',stopHidden)
   budget.last=budget.slow=budget.fast=budget.cost=0
   if(capital6){first=oldView;home(oldRoute)}else{firstView=oldView;menu(oldRoute)}
   if(cancel)return
   const r=analyse7(samples)
   lastKey7=key;last6=format7(r,course,size)
   if(r&&!r.sparse&&budget.mode===0&&budget.tier>0&&r.fps<(gl?28:23)&&(gl||r.draw>=24)){
     budget.tier--;budget.cool=100;resize()
     last6+='\n'+L6('다음 산책의 해상도를 낮췄습니다.','Resolution reduced for your walk.','解像度を下げました。','已降低分辨率。')
   }
   fieldPanel6(course)
   document.getElementById('stats6')?.scrollIntoView?.({block:'nearest'})
 }
 document.addEventListener?.('visibilitychange',stopHidden)
 panel.querySelector('button').onclick=()=>finish(true)
 function measureFrame(t){
   if(!running6||ticket!==serial7)return
   if(document.hidden||testKey7(course)!==key){finish(true);return}
   started??=t
   const s=(t-started)*.001
   if(s>=10){finish(false);return}
   const next=Math.ceil(10-s)
   if(seconds!==next){seconds=next;panel.querySelector('span').textContent=(gl?'WebGL 2':'CPU')+' · '+next+' s'}
   const begin=performance.now()
   if(capital6){first=s>=5;elapsed=s;step=s*6;walking=true;pz=end+span*(1-s*.087);px=0;camera();draw()}
   else{firstView=s>=5;walkPhase=s*6;stepRate=1;render(s,false,false,0,55-s*3.76,true)}
   if(s>=1)samples.push({begin,draw:performance.now()-begin})
   requestAnimationFrame(measureFrame)
 }
 requestAnimationFrame(measureFrame)
}


import * as T from 'three'
// One compressed package. Decode once, then keep the colour tiles shared across routes.
// Index 0..15 = paving, deck, path, grass, granite, basalt, masonry, timber,
// tile, stucco, glazing, water, ripstop, canvas, leather and moss.
const surfaceTiles=[], textureCache=new Map()
const budget={mode:0,tier:1,last:0,cost:0,slow:0,fast:0,cool:0}
const mobileView=()=>Math.min(innerWidth,innerHeight)<780
const surfaceBudgetKey='plomus.quality.v1'
try{const n=Number(localStorage.getItem(surfaceBudgetKey));if(n===1||n===2){budget.mode=n;budget.tier=n===1?0:2}}catch{}
function resolutionRatio(gpu,w,h){
 const cap=(gpu?[355000,810000,1730000]:[125000,217000,465000])[budget.tier]
 return Math.min(gpu?Math.min(devicePixelRatio,[1,1.5,2][budget.tier]):1,Math.sqrt(cap/(w*h)))
}
// Resolution steps have separate downgrade and recovery windows to avoid oscillation.
function sampleBudget(now,ms){
 const dt=now-budget.last;budget.last=now
 if(running6||budget.mode||dt<=0||document.hidden)return
 if(dt>260&&ms<42){budget.slow=budget.fast=0;return}
 if(budget.cool>0){budget.cool--;return}
 budget.cost=budget.cost*.84+ms*.16
 const high=budget.cost>(gl?20:26)||(dt<260&&dt>(gl?43:74)&&(gl||ms>18)),low=budget.cost<(gl?12:15)&&dt<(gl?29:64)
 budget.slow=high?budget.slow+1:Math.max(0,budget.slow-1)
 budget.fast=low?budget.fast+1:0
 if((budget.slow>=7&&budget.tier>0)||(budget.fast>100&&budget.tier<2)){
  budget.tier+=budget.slow>=7?-1:1;budget.cool=55;budget.fast=budget.slow=0;budget.rescale=true
 }
}
function drawWithBudget(world,camera,drawScene){
 if(budget.rescale){budget.rescale=false;resize()}
 const start=typeof performance==='undefined'?0:performance.now()
 prepareSurfaces(world,camera)
 drawScene()
 if(start)sampleBudget(start,performance.now()-start)
}
function qualityControl(button,languageIndex=0){
 if(!button)return
 const words=[['화질','자동','절전','높음'],['Quality','Auto','Eco','High'],['画質','自動','省電力','高'],['画质','自动','节能','高']][languageIndex]
 const paint=()=>{button.textContent=words[0]+' · '+words[1+budget.mode];button.setAttribute?.('aria-label',button.textContent)}
 button.onclick=()=>{
  budget.mode=(budget.mode+1)%3;budget.tier=[1,0,2][budget.mode]
  budget.rescale=false;budget.cost=budget.fast=budget.slow=budget.last=budget.cool=0
  try{localStorage.setItem(surfaceBudgetKey,String(budget.mode))}catch{}
  resize();dirty=true;paint()
 }
 paint()
}
function buildSurface(k,src){
 const values=new Uint8Array(65536),levels=[]
 let mean=0
 for(let i=0,p=0;i<65536;i++,p+=4){const v=(src[p]*3+src[p+1]*4+src[p+2])>>3;mean+=v;values[i]=v}
 mean/=65536
 const amp=[.96,.83,.84,.84,.99,.9,.97,.97,1,.84,.78,.87,1,.89,.86,.84][k]
 for(let i=0;i<65536;i++)values[i]=Math.max(46,Math.min(238,135+(values[i]-mean)*amp*147/Math.max(80,mean)))
 levels.push(values)
 for(let n=256;n>16;n/=2){
  const last=levels.at(-1),next=new Uint8Array(n*n/4)
  for(let i=0;i<next.length;i++){
   const j=(Math.floor(i/(n/2))*n+i%(n/2))*2
   next[i]=(last[j]+last[j+1]+last[j+n]+last[j+n+1])>>2
  }
  levels.push(next)
 }
 return {src,mean,levels}
}
function readSurfaces(){
 if(typeof Image==='undefined')return
 const image=new Image()
 image.onload=()=>{
  const c=document.createElement('canvas');c.width=c.height=256
  const q=c.getContext('2d',{willReadFrequently:true}),w=image.naturalWidth/4,h=image.naturalHeight/4
  for(let k=0;k<16;k++){
   q.drawImage(image,(k%4)*w+4,(k>>2)*h+4,w-8,h-8,0,0,256,256)
   surfaceTiles[k]=buildSurface(k,q.getImageData(0,0,256,256).data)
  }
  dirty=true
 }
 image.src='./surfaces.webp'
}
function stampMaterial(m,index){
 m.userData.sample=index
 if(index<0||!gl||!surfaceTiles[index]||m.userData.bound)return m
 let tex=textureCache.get(index)
 if(!tex){
  const {src,levels}=surfaceTiles[index],out=new Uint8Array(src.length)
  for(let k=0;k<65536;k++){
   const p=k*4,mean=(src[p]+src[p+1]+src[p+2])/3
   for(let j=0;j<3;j++)out[p+j]=Math.max(22,Math.min(255,182+(levels[0][k]-135)*1.11+(src[p+j]-mean)*(index>=12?.17:.46)))
   out[p+3]=255
  }
  tex=new T.DataTexture(out,256,256,T.RGBAFormat)
  tex.flipY=true;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.colorSpace=T.SRGBColorSpace
  tex.userData.shared=true;tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter
  tex.anisotropy=Math.min(gl.capabilities.getMaxAnisotropy(),mobileView()?2:4);tex.needsUpdate=true;textureCache.set(index,tex)
 }
 m.map=tex;m.userData.bound=true;m.color.multiplyScalar(1.93)
 m.roughness=[.78,.66,.93,.93,.84,.83,.82,.65,.58,.94,.23,.21,.6,.82,.58,.95][index]
 if(m.isMeshStandardMaterial){
  m.metalness=index===10?.27:index===11?.16:0
  if(index!==10){m.bumpMap=tex;m.bumpScale=[.024,.014,.032,.018,.088,.095,.033,.012,.04,.013,0,.08,.004,.002,.003,.022][index]}
  if(index===10||index===11){m.emissive.set(index===10?0x192329:0x0d2831);m.emissiveIntensity=.45}
 }
 m.needsUpdate=true
 return m
}
function planarUV(geometry,kind,scale){
 const p=geometry.attributes.position,n=geometry.attributes.normal,uv=[]
 for(let j=0;j<p.count;j++){
  const x=p.getX(j),y=p.getY(j),z=p.getZ(j),wall=kind===4||kind===5||kind===8
  if(wall)uv.push((x+z*.63)*scale,(y-z*.21)*scale)
  else uv.push((x+.08*y)*scale,z*scale*(kind===11?1.8:1))
 }
 geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
}
function surfaceKind(geo,c,x,y,z,w,h,d,lit){
 if(lit||!geo.attributes.uv)return -1
 const width=Math.max(Math.abs(w),Math.abs(d))
 if(geo.type==='CylinderGeometry')return w>.083&&h>.88?7:-1
 if(geo.type!=='BoxGeometry')return -1
 if(width>1.15&&h>.036&&h<.19&&width<12&&y<.18)return 0
 if(width>1.7&&h>2.8&&h>width*1.16&&h>6.6)return 10
 if(width>3&&h>1.9&&h<7&&c>0xbb946a)return 9
 if(width>2.4&&h>.28&&h<2.8&&c>0x787467)return 6
 if(width>.78&&h>.09&&c>0x543020&&c<0xb98557)return 7
 if(h>1&&width>.7)return 9
 return -1
}
// Draw foliage in one instanced batch per atlas tile, not one call per tuft.
function groupCrowns(world){
 const classes=new Map()
 for(let s of world.children)if(s.isSprite&&s.material.map?.isDataTexture){
  if(!classes.has(s.material))classes.set(s.material,[])
  classes.get(s.material).push(s)
 }
 const batches=[]
 for(const [m,items] of classes){
  if(items.length<3)continue
  const mat=new T.MeshBasicMaterial({map:m.map,transparent:m.transparent,alphaTest:m.alphaTest,depthWrite:m.depthWrite,blending:m.blending,side:T.DoubleSide})
  const mesh=new T.InstancedMesh(new T.PlaneGeometry(1,1),mat,items.length)
  for(const item of items)world.remove(item)
  world.add(mesh);batches.push({mesh,items});m.dispose()
 }
 world.userData.crownGroups=batches
}
const forestMatrix=new T.Matrix4(),forestView=new T.Matrix4(),forestFrustum=new T.Frustum(),forestSphere=new T.Sphere()
function prepareSurfaces(world,camera){
 if(!gl)return
 if(!world.userData.crownGroups)groupCrowns(world)
 if(surfaceTiles.length===16&&!world.userData.pbrReady){
  world.traverse(o=>{let m=o.material;if(m?.userData?.sample>=0)stampMaterial(m,m.userData.sample)})
  world.userData.pbrReady=true
 }
 if(world.userData.crownGroups.length){
  camera.updateMatrixWorld()
  forestFrustum.setFromProjectionMatrix(forestView.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
  for(let {items,mesh} of world.userData.crownGroups){
   let n=0
   for(let s of items){
    forestSphere.center.copy(s.position);forestSphere.radius=Math.max(s.scale.x,s.scale.y)*.74
    if(!forestFrustum.intersectsSphere(forestSphere))continue
    if(!budget.tier&&s.position.distanceToSquared(camera.position)>2600&&n%2===1&&s.id%2)continue
    mesh.setMatrixAt(n++,forestMatrix.compose(s.position,camera.quaternion,s.scale))
   }
   mesh.count=n;mesh.frustumCulled=false;mesh.instanceMatrix.needsUpdate=true
  }
 }
}
// Only fuse rigid trim attached to the same joint. Leave swappable fabrics
// and the articulated rig independent.
function mergeAccessories(node){
 const parts=node.children.filter(o=>o.isMesh&&o.material.userData.sample===-1&&!o.material.transparent)
 if(parts.length>1){
  const v=[],n=[],c=[],i=[]
  for(let o of parts){
   const g=o.geometry,p=g.attributes.position,nn=g.attributes.normal,offset=v.length/3,col=o.material.color
   o.updateMatrix()
   const a=new T.Vector3()
   for(let j=0;j<p.count;j++){
    a.fromBufferAttribute(p,j).applyMatrix4(o.matrix);v.push(a.x,a.y,a.z)
    a.fromBufferAttribute(nn,j).transformDirection(o.matrix);n.push(a.x,a.y,a.z)
    c.push(col.r,col.g,col.b)
   }
   for(let j=0;j<(g.index?.count||p.count);j++)i.push(offset+(g.index?g.index.getX(j):j))
   node.remove(o);g.dispose()
  }
  const geo=new T.BufferGeometry()
  for(let [key,arr] of [['position',v],['normal',n],['color',c]])geo.setAttribute(key,new T.Float32BufferAttribute(arr,3))
  geo.setIndex(i)
  const trim=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,roughness:.67}))
  trim.receiveShadow=true;node.add(trim)
 }
 for(let q of node.children)if(q.isGroup)mergeAccessories(q)
}


const cv=document.querySelector('canvas'),v=(...x)=>new T.Vector3(...x),cam=new T.PerspectiveCamera(51,1,.1,250)
let gl,ctx,sc,night,dusk,player,coins,legs,arms,clock=0,seed,spin=[],base,acc,grad
const pi=Math.PI,R=()=>((seed=seed*16807%2147483647)/2147483647),pick=a=>a[Math.floor(R()*a.length)]
try{if(cv.getContext('webgl2',{alpha:true,antialias:!(mobileView()&&typeof devicePixelRatio!=="undefined"&&devicePixelRatio>=2),preserveDrawingBuffer:true}))gl=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:!(mobileView()&&typeof devicePixelRatio!=="undefined"&&devicePixelRatio>=2),preserveDrawingBuffer:true})}catch{}
if(!gl)ctx=cv.getContext('2d')
function resize(){
 const w=innerWidth,h=innerHeight;cam.aspect=w/h
 let k=resolutionRatio(!!gl,w,h)
 cv.width=Math.round(w*k);cv.height=Math.round(h*k)
 if(gl)gl.setSize(cv.width,cv.height,false)
}
resize();window.addEventListener('resize',resize)
const boxGeo=new T.BoxGeometry(),round=new T.IcosahedronGeometry(1,gl?1:0),oct=new T.OctahedronGeometry(1),tubes=new Map(),mats=new Map()
const navy=0x17364a,red=0xdf573c,teal=0x157c77,cream=0xffe7b1,gold=0xffbd36,white=0xfaf2dc,stone=0xbcb3a7
function group(parent=sc){let g=new T.Group;parent.add(g);return g}
let batches
function mesh(geo,c,x,y,z,w,h,d,group,lit,rx=0,ry=0,rz=0){
 let o=new T.Object3D;o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.set(rx,ry,rz);o.updateMatrix()
 if(!group){
 const sample=surfaceKind(geo,c,x,y,z,w,h,d,lit),key=geo.uuid+!!lit+sample
 if(!batches.has(key))batches.set(key,{geo,lit,sample,arr:[]})
 batches.get(key).arr.push([o.matrix,c]);return
 }
 let key=c+':'+!!lit
 if(!mats.has(key))mats.set(key,lit?new T.MeshBasicMaterial({color:c}):new T.MeshLambertMaterial({color:c,flatShading:true}))
 let q=new T.Mesh(geo,mats.get(key));q.applyMatrix4(o.matrix);group.add(q);return q
}
const box=(c,x,y,z,w,h,d,g,l,rx,ry,rz)=>mesh(boxGeo,c,x,y,z,w,h,d,g,l,rx,ry,rz),
ball=(c,x,y,z,r,h=r,d=r,g,l)=>mesh(round,c,x,y,z,r,h,d,g,l)
function cyl(c,x,y,z,r,h,k=1,n=12,g,l,rz=0){
 const id=k+':'+n
 if(!tubes.has(id))tubes.set(id,new T.CylinderGeometry(k,1,1,n))
 return mesh(tubes.get(id),c,x,y,z,r,h,r,g,l,0,0,rz)
}
function line(c,a,b,r,lit=false){const dx=b[0]-a[0],dy=b[1]-a[1];box(c,(a[0]+b[0])/2,(a[1]+b[1])/2,a[2],Math.hypot(dx,dy)+.04,r,r,null,lit,0,0,Math.atan2(dy,dx))}
function house(x,y,z,s=1,open=false){village(x,y,z,s,open)}
function tree(x,z,k,bloom=false){fir(x,0,z,k*4.4,bloom&&D.slug==='jeonbuk')}
function skyline(z,h){highRises(z,h)}
function landmark(p,name){
 let type=p.model
 if(type==='gate'||type==='fort'){
 for(let i=-8;i<=8;i++){let h=Math.abs(i)<2?4.7:2.4;box(stone,i*2.6,h/2,0,2.58,h,5);box(cream,i*2.6,h+.35,0,1.9,.7,5)}
 for(let j=-1;j<=1;j++){box(navy,j*3,1.2,2.57,2.07,2.5,.1);ball(navy,j*3,2.47,2.56,1.1,1,.09)}
 house(0,4.6,0,1.14,true);if(type==='gate')house(0,9.1,0,.82,true)
 }else if(type==='temple'||type==='pavilion'||type==='hanok'){
 house(0,.16,0,type==='hanok'?1:1.44,type==='pavilion',type==='pavilion'?0x336291:navy)
 for(let f of [-1,1]){tree(f*10,-3,1.9,true);if(type!=='pavilion')house(11.5*f,0,-1,.87);if(type==='hanok')house(f*7,0,7,.66)}
 }else if(type==='bridge'||type==='arch'){
 let arch=type==='arch',c=name==='전남'?0xff8250:0xffe38a
 skyline(-23,.74)
 box(0x495477,0,3,0,68,.86,3);box(c,0,3.46,1.5,68,.16,.1,null,true)
 for(let i=-4;i<=4;i++)box(0x8299ac,i*8,1,0,.9,4,1)
 for(let f of [-1,1])if(!arch){box(0xc4dfeb,f*10,7.4,0,.66,15,.85);box(c,f*10,7.5,.5,.18,15,.2,null,true)}
 for(let j=-30;j<30;j++){
 let y=t=>arch?3.6+Math.max(0,1-(t/14)**2)*7:Math.abs(t)>10?Math.max(3.6,14.6-(Math.abs(t)-10)*.67):5+.096*t*t
 line(arch?(name==='세종'?0xfbd171:0xf988ad):c,[j,y(j),.5],[j+1,y(j+1),.5],arch?.51:.15,true)
 if(y(j)>3.6)box(0xfcc785,j,(y(j)+3.5)/2,.5,.055,y(j)-3.5,.07,null,true)
 }
 }else if(type==='lighthouse'){
 for(let i=0;i<13;i++)ball(0x425261,(R()-.5)*16,-.53,(R()-.5)*6,1.9,1.52,1.89)
 cyl(white,0,5,0,2.18,10,.64);cyl(red,0,10.1,0,2.05,.65);cyl(0xffed82,0,11.35,0,1.22,2,1,12,null,true);cyl(red,0,13,0,2,1.52,0)
 for(let f of [-1,1])box(navy,1.12*f,11.41,.27,.19,2,.18)
 for(let y=2;y<=8;y+=2.6)box(navy,0,y,2.22-.075*y,.51,1,.18)
 box(white,-4,1,0,4,2.36,3);box(red,-4,2.4,0,4.7,.34,3.8)
 }else if(type==='observatory'||type==='pagoda'){
 if(type==='observatory'){for(let i=0;i<26;i++){let r=1.6+2*(1-i/25)**2;cyl(0xc7ac82,0,i*.42,0,r,.404,.99,14)}box(navy,0,5.3,2.1,1.16,1.38,.1);box(stone,0,11,0,4.51,.56,4.51)}
 else{let n=name==="전북"?6:5
 for(let i=0;i<n;i++){let w=6-i*.77,y=i*2.13;box(0xd1bda4,0,y+.89,0,w,1.78,w);box(0xb29a85,0,y+1.92,0,w+2.22,.42,w+2.22);box(stone,0,y+2.22,0,w+1,.34,w+1)}
 cyl(stone,0,2.13*n+.92,0,.6,1.61,.32)}
 for(let j of [-1,1])tree(j*9,-2,1.48,true)
 }else if(type==='museum'||type==='skyline'){
 skyline(-20,1)
 if(type==='museum'){box(0xbcd6d9,0,3.23,0,23,6.5,8);box(0x457291,0,2.96,4.22,18,4.74,.3);box(white,0,6.8,0,26,.7,12)
 for(let k=-6;k<=6;k++)box(cream,1.52*k,3,4.48,.22,6,.14)
 if(name==='대전')ball(0x8ac8c9,0,6.5,0,5.15,5.2,5.15)}
 else{for(let i=-1;i<=1;i++){let h=i===0?18:12;box(0x3b7e9c,i*6,h/2,0,4,h,5);for(let y=0;y<h;y++)box(0xeef3d5,i*6,y,2.54,4,.18,.12)}}
 }else if(type==='windmill'){
 for(let f of [-1,0,1]){
 let x=f*13;cyl(white,x,5,0,.55,10,.55);let g=group();g.position.set(x,10,.6)
 for(let j=0;j<3;j++){let a=j*2*pi/3;box(white,-Math.sin(a)*3,Math.cos(a)*3,0,.6,6,.22,g,false,0,0,a)}
 spin.push(g)}
 }else if(type==='field'){
 for(let j=0;j<12;j++)for(let k=-6;k<=6;k++)ball(j%2?0x80b53c:0x569244,k*3.8,1+j*.75-k*.25,6-j*2.6,3.4,1.4,1.46)
 }else if(type==='lake'||type==='reeds'||type==='bamboo'||type==='flowers'){
 if(type==='lake'){house(0,0,-5,1.14,true);for(let j of [-1,1])tree(j*9,-4,1.95)}
 if(type==='flowers')for(let j=-6;j<=6;j++)cyl(j%2?0xffd465:0xe7ffed,j*1.6,1.24,0,1.16,2.44,1,6)
 if(type==='reeds')for(let j=0;j<9;j++)ball(0xa5953f,(R()-.5)*40,.06,(R()-.5)*18,4,.52,2.1)
 if(type==='bamboo')house(0,0,-4,1.26,true)
 for(let j=0;j<175;j++){
 let s=j%2?1:-1,x=s*(4+R()*14),z=R()*42-5,h=type==='bamboo'?8+R()*7:type==='reeds'?1.3+R()*1.8:.85+R()
 if(type==='lake'){if(j<11)tree(x,z,1.13);continue}
 cyl(type==='reeds'?0xa9763d:0x568241,x,h/2,z,type==='bamboo'?.18:.048,h,1,5)
 if(type==='bamboo')for(let a of [-1,1])ball(0x60a456,x+a*.56,h-.8,z,1.2,.5,.6)
 else ball(type==='reeds'?0xffcb76:pick([0xff9381,0xffd42e,0xeb7fba,0xc482da]),x,h,z,type==='reeds'?.21:.49,type==='reeds'?.59:.46,.28)
 }
 }else if(type==='crater'){
 cyl(0x79593d,0,5,0,16,11,.76,21);cyl(0x84aa49,0,10.67,0,12.4,1.09,.89,21)
 for(let j=0;j<17;j++)ball(0x709a40,Math.cos(j*.37)*10.7,11,Math.sin(j*.37)*10.7,2.64,R()*3+1,2.5)
 }else if(type==='rock'||type==='falls'||type==='cliffs'){
 const n=type==='falls'?16:name==='충북'?3:name==='충남'?2:14
 for(let i=0;i<n;i++){
 let x=(i-(n-1)/2)*(n===2?7:n===3?5:2.1),h=type==='falls'?13:name==='충북'?i===1?9:5:5+R()*9
 cyl(pick([0x76685e,0xa7917b,0x847d75]),x,h*.47,0,1.6+R()*1.7,h*1.1,.4+R()*.55,6)
 if(name==='충북'&&i===1)house(x,h+1,0,.34,true)
 }
 if(type==='falls')for(let i=-5;i<=5;i++){box(i%2?0x90e1ef:0xe7fdff,i*.46,6.48,3.48,.48,13,.51,null,true);ball(white,i*.53,.55,3.91,1.36,.81,1.48)}
 }else if(type==='ship'){box(0xcc513b,0,1,0,15,2,5);box(cream,2,3,0,8,3,4);box(navy,1,7,0,.28,13,.25);for(let j=0;j<10;j++)box(cream,-j*.65,9-j*.65,0,.7,5,.12)}
 else throw Error(type)
}
