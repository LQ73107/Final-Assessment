(function(){
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
$$(".guide .gcard").forEach(function(card){card.addEventListener("click",function(e){
 if(window.matchMedia("(hover: none)").matches&&!card.classList.contains("is-flipped")){e.preventDefault();card.classList.add("is-flipped")}
})});
var baseChoices=$$(".base-select"),baseImage=$("#basePreviewImage"),baseTitle=$("#basePreviewTitle"),basePreviewLink=$("#basePreviewLink");
if(baseChoices.length&&baseImage&&baseTitle){baseChoices.forEach(function(button){
 button.addEventListener("click",function(){
  baseChoices.forEach(function(choice){var active=choice===button;choice.classList.toggle("is-active",active);choice.setAttribute("aria-pressed",active?"true":"false")});
  var name=button.textContent.trim();
  baseImage.onerror=function(){baseImage.onerror=null;baseImage.src=button.dataset.placeholder};
  baseImage.alt=name;baseTitle.textContent=name;baseImage.src=button.dataset.image;
  if(basePreviewLink)basePreviewLink.href=button.dataset.site?"base-detail.html?site="+encodeURIComponent(button.dataset.site):"bases.html";
 })
})}
var baseDetail=$("#baseDetail");
if(baseDetail){
 var launchBases={
  jiuquan:{name:"酒泉卫星发射中心",location:"内蒙古自治区阿拉善盟额济纳旗",image:"images/发射中心/酒泉.jpg",video:"images/视频/酒泉.mp4",intro:"酒泉卫星发射中心创建于1958年，是中国最早建设、规模较大的航天发射场之一，位于内蒙古自治区阿拉善盟额济纳旗，又被称为“东风航天城”。基地地处戈壁深处，地域辽阔、天气晴朗，适合开展发射、回收和试验任务。自建成以来，这里先后承担了战略运载、卫星、探月和载人航天等多类任务。1970年，东方红一号卫星从酒泉升空，标志着中国开始独立进入太空；此后，神舟系列载人飞船、我国首颗月球车相关任务和多颗遥感卫星也从这里启程。完整的发射塔、测发系统、火箭运输线、着陆保障设施与航天员出征场地，共同构成了中国载人航天的重要起点。",launches:[
   ["1970","东方红一号","中国第一颗人造地球卫星从酒泉发射升空,中国航天由此迈出重要一步。"],
   ["2003","神舟五号","杨利伟执行中国首次载人航天飞行任务。"],
   ["2008","神舟七号","乘组完成中国航天员首次空间出舱活动。"]
  ]},
  taiyuan:{name:"太原卫星发射中心",location:"山西省忻州市岢岚县",image:"images/发射中心/太原.jpg",video:"images/视频/太原.mp4",intro:"太原卫星发射中心始建于1967年，位于山西省忻州市岢岚县，周边群山环绕、人口密度较低，是中国重要的太阳同步轨道和极地轨道卫星发射场。这里的发射方向和轨道条件特别适合气象、资源、海洋、环境监测以及高分辨率遥感卫星，风云系列、资源系列、海洋系列和多颗高分辨率卫星都曾从这里升空，因此常被称为“卫星摇篮”。经过多次技术升级，太原基地已形成相对完善的卫星总装、测试、转运、垂直或水平发射、测控联调和任务保障体系。基地承担的任务大多位于地球极区附近，使卫星能够多次飞越全球，实现对地球表面和大气的周期观测。",launches:[
   ["1988","风云一号A星","我国首颗极轨气象卫星从太原发射。"],
   ["1999","资源一号01星","中巴地球资源卫星任务,用于地球观测与资源调查。"],
   ["代表任务","气象与遥感卫星","风云、资源及遥感等系列卫星中,有多颗由太原发射。"]
  ]},
  xichang:{name:"西昌卫星发射中心",location:"四川省凉山彝族自治州",image:"images/发射中心/西昌.jpg",video:"images/视频/西昌.mp4",intro:"西昌卫星发射中心位于四川省凉山彝族自治州，地处高原盆地，纬度相对较低，适合发射通信、导航和探月等需要进入高轨道的航天器。基地始建于二十世纪七十年代，1984年成功发射我国第一颗地球同步轨道试验通信卫星东方红二号，实现了通信卫星由低轨到同步轨道的跨越。此后，这里成为北斗卫星导航系统、通信卫星、广播卫星以及月球探测器的重要发射场。西昌基地拥有适应大质量卫星和多次发射任务的设施，并与国内航天测控网协同保障。嫦娥二号、嫦娥三号以及北斗多颗卫星都曾从这里启程，使西昌成为连接地球同步轨道、卫星导航系统和深空探测的重要门户。",launches:[
   ["1984","东方红二号试验通信卫星","我国首颗地球静止轨道通信卫星从西昌发射。"],
   ["2010","嫦娥二号","中国探月工程二期的先导星,从西昌启程。"],
   ["多次任务","北斗导航卫星","多颗北斗导航卫星由西昌发射,逐步构建全球卫星导航系统。"]
  ]},
  wenchang:{name:"文昌航天发射场",location:"海南省文昌市",image:"images/发射中心/文昌.jpg",video:"images/视频/文昌.mp4",intro:"文昌航天发射场位于海南省文昌市，地处低纬度沿海地区，是中国新一代大型运载火箭的主要发射场。低纬度可以借助地球自转获得更大的初始速度，临海位置则便于火箭大型部件从海上运输，也为一级火箭和助推器的安全回收与坠落区提供了条件。这里不仅可满足重型运载火箭垂直总装测试，还配备了航天器装配、火箭转运、发射指挥与安全保障设施，是中国航天工程体系中的现代化发射设施。文昌承担过长征五号、长征七号首飞，以及天问一号、嫦娥五号、嫦娥六号、空间站实验舱等代表性任务。随着长征五号系列、长征七号系列和后续新型火箭的使用，文昌基地已经成为载荷重量大、任务轨道复杂、深空探测和空间站建设的重要出发地。",launches:[
   ["2016","长征七号首飞任务","文昌航天发射场首次执行发射任务。"],
   ["2020","嫦娥五号","完成我国首次地外天体采样返回任务。"],
   ["2020","天问一号","我国首次火星探测任务从文昌发射。"],
   ["2022","问天实验舱","中国空间站实验舱段从文昌启程。"],
   ["2024","嫦娥六号","实施人类首次月球背面采样返回任务。"]
  ]},
  beijing:{name:"北京航天飞行控制中心",location:"北京市",image:"images/发射中心/北京.jpg",video:"images/视频/北京.mp4",introHeading:"飞行控制中心简介",videoHeading:"飞行控制任务视频",taskHeading:"代表性飞行控制任务",intro:"北京航天飞行控制中心是中国载人航天、卫星导航和深空探测任务的重要指挥控制中枢，负责航天器飞行过程中的实时监视、轨道设计、姿态控制、测控数据处理与任务决策等工作。每一次发射后，中心必须持续接收来自地面站、测控船和遥感测量系统的数据，并在极短时间内判断航天器是否正常运行。飞控人员需要分析速度、姿态、轨道、姿控、通信和电源等多个系统，必要时制定并向航天器发送控制指令。北京中心参与了神舟飞船、天宫与天和核心舱、北斗卫星以及嫦娥、天问等任务；在交会对接、对月制动、火星入轨和星际飞行等关键阶段，飞控团队的精确计算和协同指挥尤为重要。这里既是航天任务的“大脑”，也是多系统、多单位、多地测控资源统一调度的指挥平台。",launches:[
   ["1999","神舟一号","参与飞船飞行状态监视与任务控制,为后续载人航天任务积累经验。"],
   ["2011","天宫一号与神舟八号","参与我国首次空间交会对接任务的测控与飞行控制。"],
   ["空间站阶段","天和核心舱及空间站任务","参与中国空间站建造和在轨运行阶段的任务控制。"],
   ["深空探测","嫦娥与天问任务","承担月球、火星探测器飞行测控与任务实施等工作。"]
  ]},
  dongfeng:{name:"东风着陆场",location:"内蒙古自治区阿拉善盟额济纳旗",image:"images/发射中心/东风.jpg",video:"images/视频/东风.mp4",introHeading:"着陆场简介",videoHeading:"返回着陆现场视频",taskHeading:"代表性返回着陆任务",intro:"东风着陆场位于内蒙古自治区阿拉善盟额济纳旗，是神舟载人飞船返回舱、实验舱和其他航天器地面回收的重要保障区域。这里地势相对平坦开阔，降水少且能见度较好，便于直升机、地面车辆和搜救人员实施立体搜寻。飞船返回前，飞控中心会根据落区、天气和航天器状态完成落点预报；返回舱进入大气层并完成黑障期后，地面搜救力量还需依靠搜索定位、目视确认、通信引导和应急处置将舱体找到。着陆场不仅承担载人飞船的实际着陆保障，还负责返回舱外观检查、航天员初步转运、舱内医疗评估、现场数据回收以及材料安全处置。神舟系列多次载人任务都在东风着陆场安全完成回收，是航天员从太空顺利回到故乡的重要保障。",launches:[
   ["2021","神舟十二号","飞船返回舱在东风着陆场着陆,执行空间站阶段载人飞行任务的返回保障。"],
   ["2022","神舟十三号","乘组完成在轨驻留任务后,返回舱在东风着陆场着陆。"],
   ["2022","神舟十四号","完成空间站阶段任务后,乘组返回舱在东风着陆场着陆。"],
   ["持续任务","返回舱搜救与回收","承担返回舱搜索、现场处置和回收等地面保障工作。"]
  ]}
 };
 var detailKey=new URLSearchParams(window.location.search).get("site"),detail=launchBases[detailKey];
 if(!detail){$("#baseDetailError").hidden=false}
 else{
  $("#baseDetailHeading").textContent=detail.name;
  $("#baseDetailName").textContent=detail.name;
  $("#baseDetailCrumb").textContent=detail.name;
  $("#baseDetailLocation").textContent=detail.location;
  $("#baseDetailIntro").textContent=detail.intro;
  $("#baseVideoHeading").textContent=detail.videoHeading||"发射现场视频";
  $("#baseIntroHeading").textContent=detail.introHeading||"发射中心简介";
  $("#baseTaskHeading").textContent=detail.taskHeading||"代表性发射任务";
  document.title=detail.name+" - 星河航天";
  var detailImage=$("#baseDetailImage"),detailVideo=$("#baseVideo");
  detailImage.src=detail.image;detailImage.alt=detail.name;
  if(detailVideo){
   detailVideo.poster=detail.image;
   detailVideo.src=detail.video;
   detailVideo.setAttribute("aria-label",detail.videoHeading||detail.name+"视频");
   detailVideo.load();
  }
  detail.launches.forEach(function(item){
   var row=document.createElement("li"),year=document.createElement("time"),content=document.createElement("div"),title=document.createElement("h3"),description=document.createElement("p");
   year.textContent=item[0];title.textContent=item[1];description.textContent=item[2];
   content.appendChild(title);content.appendChild(description);row.appendChild(year);row.appendChild(content);
   $("#baseLaunchList").appendChild(row);
  });
  baseDetail.hidden=false;
 }
}
var personProfiles=[
 {id:"yang-liwei",name:"杨利伟",role:"首位进入太空的中国航天员",intro:"杨利伟是中国首位进入太空的航天员。2003年，他执行神舟五号任务，完成中国首次载人航天飞行。",history:[["2003","神舟五号","执行中国首次载人航天飞行任务，绕地球飞行后安全返回。"]]},
 {id:"fei-junlong",name:"费俊龙",role:"神舟六号、神舟十五号乘组指令长",intro:"费俊龙是中国航天员，曾执行神舟六号和神舟十五号任务，参与多人飞行与空间站阶段任务。",history:[["2005","神舟六号","与聂海胜执行中国首次多人多天载人飞行任务。"],["2022","神舟十五号","担任乘组指令长，参与空间站建造阶段任务。"]]},
 {id:"nie-haisheng",name:"聂海胜",role:"三次执行载人航天飞行任务",intro:"聂海胜曾执行神舟六号、神舟十号和神舟十二号任务，多次担任乘组指令长，是中国首位三次进入太空的航天员。",history:[["2005","神舟六号","执行中国首次多人多天载人飞行任务。"],["2013","神舟十号","担任乘组指令长，开展天宫一号空间实验室任务。"],["2021","神舟十二号","担任乘组指令长，进入天和核心舱开展空间站阶段任务。"]]},
 {id:"zhai-zhigang",name:"翟志刚",role:"神舟七号任务指令长",intro:"翟志刚担任神舟七号任务指令长，完成中国航天员首次空间出舱活动，之后又执行神舟十三号空间站任务。",history:[["2008","神舟七号","完成中国航天员首次空间出舱活动。"],["2021","神舟十三号","参与空间站长期驻留和在轨实验任务。"]]},
 {id:"liu-boming",name:"刘伯明",role:"神舟七号、神舟十二号乘组航天员",intro:"刘伯明曾执行神舟七号和神舟十二号任务，参与中国首次空间出舱活动及空间站阶段任务。",history:[["2008","神舟七号","参与中国航天员首次空间出舱活动。"],["2021","神舟十二号","参与天和核心舱驻留和空间站阶段任务。"]]},
 {id:"jing-haipeng",name:"景海鹏",role:"四次执行载人航天飞行任务",intro:"景海鹏先后执行神舟七号、九号、十一号和十六号任务，多次担任乘组指令长，拥有丰富的在轨飞行经验。",history:[["2008","神舟七号","参与中国首次空间出舱活动任务。"],["2012","神舟九号","参与天宫一号交会对接和空间实验室任务。"],["2016","神舟十一号","参与天宫二号空间实验室驻留任务。"],["2023","神舟十六号","担任乘组指令长，参与空间站应用与发展阶段任务。"]]},
 {id:"liu-wang",name:"刘旺",role:"神舟九号乘组航天员",intro:"刘旺执行神舟九号任务，参与天宫一号与神舟九号交会对接，并完成中国首次手控空间交会对接。",history:[["2012","神舟九号","参与天宫一号交会对接和空间实验室任务。"]]},
 {id:"zhang-xiaoguang",name:"张晓光",role:"神舟十号乘组航天员",intro:"张晓光执行神舟十号任务，参与天宫一号空间实验室飞行和在轨科学实验。",history:[["2013","神舟十号","参与天宫一号交会对接、驻留和太空授课任务。"]]},
 {id:"deng-qingming",name:"邓清明",role:"神舟十五号乘组航天员",intro:"邓清明经过长期训练和多次任务备份，最终执行神舟十五号任务，进入中国空间站开展驻留工作。",history:[["2022","神舟十五号","首次执行载人航天飞行任务，参与空间站建造阶段工作。"]]},
 {id:"liu-yang",name:"刘洋",role:"中国首位进入太空的女性航天员",intro:"刘洋是中国首位进入太空的女性航天员，曾执行神舟九号和神舟十四号任务，参与空间站建造阶段工作。",history:[["2012","神舟九号","成为首位进入太空的中国女性航天员。"],["2022","神舟十四号","参与空间站建造阶段任务。"]]},
 {id:"wang-yaping",name:"王亚平",role:"航天员与太空授课主讲人",intro:"王亚平执行神舟十号和神舟十三号任务，参与中国首次太空授课，并在神舟十三号任务期间完成中国女性航天员首次舱外活动。",history:[["2013","神舟十号","参与天宫一号任务并开展中国首次太空授课。"],["2021","神舟十三号","参与空间站驻留，完成中国女性航天员首次舱外活动。"]]},
 {id:"chen-dong",name:"陈冬",role:"神舟十一号、神舟十四号乘组航天员",intro:"陈冬曾执行神舟十一号和神舟十四号任务，并在神舟十四号任务中担任指令长，参与空间站建造。",history:[["2016","神舟十一号","参与天宫二号空间实验室驻留任务。"],["2022","神舟十四号","担任乘组指令长，参与空间站建造阶段任务。"]]},
 {id:"tang-hongbo",name:"汤洪波",role:"神舟十二号、神舟十七号乘组航天员",intro:"汤洪波先后执行神舟十二号和神舟十七号任务，参与空间站驻留、维护和科学实验。",history:[["2021","神舟十二号","首次进入空间站，参与在轨驻留任务。"],["2023","神舟十七号","担任乘组指令长，再次执行空间站任务。"]]},
 {id:"ye-guangfu",name:"叶光富",role:"神舟十三号、神舟十八号乘组航天员",intro:"叶光富曾执行神舟十三号和神舟十八号任务，参与空间站长期驻留、舱外活动和科学实验。",history:[["2021","神舟十三号","首次执行载人航天飞行任务，参与空间站驻留。"],["2024","神舟十八号","担任乘组指令长，开展空间站应用与发展阶段任务。"]]},
 {id:"cai-xuzhe",name:"蔡旭哲",role:"神舟十四号、神舟十九号乘组航天员",intro:"蔡旭哲曾执行神舟十四号和神舟十九号任务，参与中国空间站建造及应用阶段的在轨工作。",history:[["2022","神舟十四号","参与空间站建造阶段任务并实施舱外活动。"],["2024","神舟十九号","担任乘组指令长，执行空间站应用与发展阶段任务。"]]},
 {id:"zhang-lu",name:"张陆",role:"神舟十五号乘组航天员",intro:"张陆执行神舟十五号任务，参与空间站长期驻留、舱外活动和在轨维护工作。",history:[["2022","神舟十五号","首次执行载人航天飞行任务，参与空间站驻留和舱外活动。"]]},
 {id:"zhu-yangzhu",name:"朱杨柱",role:"航天飞行工程师",intro:"朱杨柱以航天飞行工程师身份执行神舟十六号任务，参与空间站组合体管理、设备维护和科学实验。",history:[["2023","神舟十六号","担任航天飞行工程师，参与空间站在轨任务。"]]},
 {id:"gui-haichao",name:"桂海潮",role:"载荷专家与高校教授",intro:"桂海潮是北京航空航天大学教授，以载荷专家身份执行神舟十六号任务，开展空间科学实验。",history:[["2023","神舟十六号","作为载荷专家进入中国空间站，参与空间科学与应用任务。"]]},
 {id:"tang-shengjie",name:"唐胜杰",role:"神舟十七号乘组航天员",intro:"唐胜杰执行神舟十七号任务，参与空间站驻留、设备维护和科学实验。",history:[["2023","神舟十七号","首次执行载人航天飞行任务，参与空间站任务。"]]},
 {id:"jiang-xinlin",name:"江新林",role:"神舟十七号乘组航天员",intro:"江新林执行神舟十七号任务，参与空间站长期驻留和在轨工作。",history:[["2023","神舟十七号","首次执行载人航天飞行任务，参与空间站任务。"]]},
 {id:"li-cong",name:"李聪",role:"神舟十八号乘组航天员",intro:"李聪执行神舟十八号任务，参与空间站驻留、舱外活动和在轨科学实验。",history:[["2024","神舟十八号","首次执行载人航天飞行任务，参与空间站应用与发展阶段工作。"]]},
 {id:"li-guangsu",name:"李广苏",role:"神舟十八号乘组航天员",intro:"李广苏执行神舟十八号任务，参与空间站驻留和舱外活动。",history:[["2024","神舟十八号","首次执行载人航天飞行任务，参与空间站任务。"]]},
 {id:"wu-fei",name:"武飞",role:"神舟二十一号乘组航天员",intro:"武飞执行神舟二十一号任务，参与中国空间站阶段飞行和在轨工作。",history:[["2025","神舟二十一号","首次执行载人航天飞行任务，参与空间站驻留。"]]},
 {id:"zhang-hongzhang",name:"张洪章",role:"神舟二十一号乘组航天员",intro:"张洪章执行神舟二十一号任务，参与空间站阶段飞行和在轨工作。",history:[["2025","神舟二十一号","首次执行载人航天飞行任务，参与空间站驻留。"]]},
 {id:"song-lingdong",name:"宋令东",role:"神舟十九号乘组航天员",intro:"宋令东执行神舟十九号任务，参与空间站驻留、舱外活动和科学实验。",history:[["2024","神舟十九号","首次执行载人航天飞行任务，参与空间站应用与发展阶段工作。"]]},
 {id:"wang-haoze",name:"王浩泽",role:"航天飞行工程师",intro:"王浩泽以航天飞行工程师身份执行神舟十九号任务，是中国首位执行载人航天飞行任务的女性航天飞行工程师。",history:[["2024","神舟十九号","担任航天飞行工程师，参与空间站在轨任务。"]]},
 {id:"chen-zhongrui",name:"陈中瑞",role:"神舟二十号乘组航天员",intro:"陈中瑞执行神舟二十号任务，参与空间站驻留、科学实验和平台维护。",history:[["2025","神舟二十号","首次执行载人航天飞行任务，参与空间站任务。"]]},
 {id:"wang-jie",name:"王杰",role:"神舟二十号乘组航天员",intro:"王杰执行神舟二十号任务，参与空间站在轨科学实验与日常维护。",history:[["2025","神舟二十号","首次执行载人航天飞行任务，参与空间站任务。"]]},
 {id:"zhang-zhiyuan",name:"张志远",role:"中国航天员队伍成员",intro:"张志远是中国航天员队伍成员，参与专业训练和任务准备。个人飞行任务履历将随公开信息持续更新。",history:[["持续训练","航天员训练与任务准备","开展航天专业训练，为后续载人航天任务做准备。"]]},
 {id:"li-jiaying",name:"黎家盈",role:"中国航天员队伍成员",intro:"黎家盈是中国航天员队伍成员，参与专业训练和任务准备。个人飞行任务履历将随公开信息持续更新。",history:[["持续训练","航天员训练与任务准备","开展航天专业训练，为后续载人航天任务做准备。"]]},
 {id:"muhammad-zeeshan-ali",name:"穆罕默德・齐尚・阿里（巴基斯坦）",role:"巴基斯坦航天员",intro:"穆罕默德・齐尚・阿里参与中巴载人航天合作。个人飞行任务与空间站任务安排以官方后续公布为准。",history:[["中巴合作","载人航天合作与训练","参与航天合作项目相关训练和任务准备。"]]}
];
var personPortraitFiles={
 "yang-liwei":"杨利伟.jpg",
 "fei-junlong":"费俊龙.jpg",
 "nie-haisheng":"聂海胜.jpg",
 "zhai-zhigang":"翟志刚.jpg",
 "liu-boming":"刘伯明.jpg",
 "jing-haipeng":"景海鹏.jpg",
 "liu-wang":"刘旺.jpg",
 "zhang-xiaoguang":"张晓光.png",
 "deng-qingming":"邓清明.png",
 "liu-yang":"刘洋.jpg",
 "wang-yaping":"王亚平.jpg",
 "chen-dong":"陈冬.jpg",
 "tang-hongbo":"汤洪波.jpg",
 "ye-guangfu":"叶光富.jpg",
 "cai-xuzhe":"蔡旭哲.jpg",
 "zhang-lu":"张陆.jpg",
 "zhu-yangzhu":"朱杨柱.jpg",
 "gui-haichao":"桂海潮.jpg",
 "tang-shengjie":"唐圣杰.jpg",
 "jiang-xinlin":"江新林.jpg",
 "li-cong":"李聪.jpg",
 "li-guangsu":"李广苏.jpg",
 "wu-fei":"武飞.jpg",
 "zhang-hongzhang":"张洪章.jpg",
 "song-lingdong":"宋令东.jpg",
 "wang-haoze":"王浩泽.jpg",
 "chen-zhongrui":"陈中瑞.jpg",
 "wang-jie":"王杰.jpg",
 "zhang-zhiyuan":"张志远.jpg",
 "li-jiaying":"黎家莹.jpg",
 "muhammad-zeeshan-ali":"穆罕默德·齐尚·阿里.jpg"
};
var personPersonalInfo={
 "yang-liwei":{birthplace:"辽宁省葫芦岛市绥中县",birthDate:"1965-06-21"},
 "fei-junlong":{birthplace:"江苏省昆山市",birthDate:"1965-05-05"},
 "nie-haisheng":{birthplace:"湖北省枣阳市",birthDate:"1964-09-13"},
 "zhai-zhigang":{birthplace:"黑龙江省齐齐哈尔市龙江县",birthDate:"1966-10-10"},
 "liu-boming":{birthplace:"吉林省伊通县",birthDate:"1966-09-17"},
 "jing-haipeng":{birthplace:"山西省运城市",birthDate:"1966-10-24"},
 "liu-wang":{birthplace:"山西平遥",birthYear:1969,birthMonth:3},
 "zhang-xiaoguang":{birthplace:"辽宁省锦州市",birthYear:1966},
 "deng-qingming":{birthplace:"江西省抚州市宜黄县",birthDate:"1966-03-16"},
 "liu-yang":{birthplace:"河南省林州市",birthDate:"1978-10-06"},
 "wang-yaping":{birthplace:"山东省烟台市",birthYear:1980},
 "chen-dong":{birthplace:"河南省洛阳市",birthDate:"1978-12-12"},
 "tang-hongbo":{birthplace:"湖南省湘潭市",birthYear:1975},
 "ye-guangfu":{birthplace:"四川省成都市",birthYear:1980},
 "cai-xuzhe":{birthplace:"河北省衡水市深州市",birthYear:1976},
 "zhang-lu":{birthplace:"湖南省常德市汉寿县",birthYear:1976},
 "zhu-yangzhu":{birthplace:"江苏省宿迁市",birthYear:1986},
 "gui-haichao":{birthplace:"云南省保山市",birthYear:1986},
 "tang-shengjie":{birthplace:"甘肃定西",birthYear:1989,birthMonth:12},
 "jiang-xinlin":{birthplace:"河南杞县",birthYear:1988,birthMonth:2},
 "li-cong":{birthplace:"河北邯郸",birthYear:1989,birthMonth:10},
 "li-guangsu":{birthplace:"江苏沛县",birthYear:1987,birthMonth:7},
 "wu-fei":{birthplace:"内蒙古包头达茂旗",birthYear:1993,birthMonth:10},
 "zhang-hongzhang":{birthplace:"山东邹平",birthYear:1986,birthMonth:4},
 "song-lingdong":{birthplace:"山东曹县",birthYear:1990,birthMonth:8},
 "wang-haoze":{birthplace:"河北滦平",birthYear:1990,birthMonth:3},
 "chen-zhongrui":{birthplace:"河南滑县",birthYear:1984,birthMonth:10},
 "wang-jie":{birthplace:"内蒙古巴彦淖尔",birthYear:1989,birthMonth:9},
 "zhang-zhiyuan":{birthplace:"甘肃白银",birthYear:1986,birthMonth:6},
 "li-jiaying":{birthplace:"广东顺德",birthYear:1982,birthMonth:11},
 "muhammad-zeeshan-ali":{birthplace:"巴基斯坦",birthYear:1986,birthMonth:8}
};
function formatPersonAge(info){
 if(info.birthDate){
  var birthday=new Date(info.birthDate+"T00:00:00"),today=new Date(),age=today.getFullYear()-birthday.getFullYear();
  if(today.getMonth()<birthday.getMonth()||(today.getMonth()===birthday.getMonth()&&today.getDate()<birthday.getDate()))age--;
  return age+"岁";
 }
 if(info.birthYear&&info.birthMonth){
  var currentDate=new Date(),monthAge=currentDate.getFullYear()-info.birthYear;
  if(currentDate.getMonth()+1<info.birthMonth)monthAge--;
  return monthAge+"岁";
 }
 return info.birthYear?"约"+(new Date().getFullYear()-info.birthYear)+"岁":"暂未公开";
}
var personBiographies={
 "yang-liwei":["杨利伟进入中国航天员队伍后，经过系统训练和任务考核，逐步完成从地面训练到执行飞行任务的准备。相关训练围绕飞船系统、在轨操作、空间环境适应和突发情况处置展开，为首次载人飞行做准备。","2003年10月15日，他乘神舟五号从酒泉升空，在轨运行约21小时、绕地球14圈后安全返回。这次飞行完成了中国首次载人航天任务。他的经历因此成为中国载人航天从地面训练走向载人飞行的重要开端，也让后续航天员任务有了可以借鉴的飞行经验。"],
 "fei-junlong":["费俊龙的飞行经历先后跨过飞船飞行和空间站驻留两个阶段。2005年，他与聂海胜执行神舟六号，完成中国首次多人、多天载人飞行。乘组需要在轨完成飞船操作、生活保障和各项试验，任务也对多人协同工作提出了新的要求。","多年后，他再次执行任务并担任神舟十五号指令长。乘组进入空间站后与神舟十四号乘组在轨会合，空间站首次形成六名航天员同时在轨的局面。随后，他带领乘组开展长期驻留、平台维护和科学实验，参与空间站建造阶段的收尾工作。"],
 "nie-haisheng":["聂海胜多次承担载人飞行任务，并在不同任务中担任指令长。2005年神舟六号任务中，他参与中国首次多人、多天飞行；2013年神舟十号任务中，他带领乘组进入天宫一号，完成交会对接、在轨驻留和科学实验。","2021年，他再次担任指令长执行神舟十二号任务，成为首批进入天和核心舱的航天员之一。乘组在轨驻留约三个月，开展空间站平台验证、设备维护和实验工作。三次飞行经历让他的个人航天履历贯穿飞船、空间实验室和空间站阶段。"],
 "zhai-zhigang":["翟志刚在2008年担任神舟七号指令长，乘组的核心任务之一是验证航天员出舱活动能力。他完成中国航天员首次空间出舱活动，迈出了中国航天员太空行走的第一步。这次任务也使出舱程序、舱外服使用和天地协同得到实际验证。","2021年，他执行神舟十三号任务并在空间站驻留约半年。乘组开展空间站日常维护、舱外活动和科学实验等工作，任务内容从短时飞行扩展到长期驻留。他从早期飞船阶段走到空间站阶段，参与了中国载人航天多个关键节点。"],
 "liu-boming":["刘伯明先后参加神舟七号和神舟十二号任务。神舟七号期间，翟志刚完成首次出舱活动，刘伯明在舱内配合相关操作，参与了这次高风险任务的协同保障。乘组的工作为后续航天员开展舱外活动积累了实践经验。","2021年，他再次进入太空，随神舟十二号乘组在天和核心舱驻留约三个月，参与空间站平台维护、设备检查和舱外活动。两次飞行相隔多年，任务环境也从飞船短期飞行转向空间站长期工作，展现了他在不同任务阶段的飞行经历。"],
 "jing-haipeng":["景海鹏先后执行神舟七号、九号、十一号和十六号任务，四次飞行横跨中国载人航天多个发展阶段。早期任务中，他参与飞船飞行和空间实验室任务；神舟十一号期间，他随乘组进入天宫二号并开展在轨驻留，进一步积累空间实验室阶段的工作经验。","2023年，他担任神舟十六号指令长，再次进入中国空间站，带领乘组开展空间科学实验、平台维护和在轨工作。多次执行任务让他经历从飞船飞行、交会对接、空间实验室到空间站应用阶段的变化，也使他成为中国首位四次进入太空的航天员。"],
 "liu-wang":["刘旺在神舟九号任务前接受飞船操作和交会对接相关训练。2012年，他与景海鹏、刘洋进入太空，乘组完成神舟九号与天宫一号的交会对接，并在轨驻留开展空间实验室工作。","任务中的手控交会对接由航天员依据飞船仪表和目标状态进行操作，是自动控制之外的重要验证方式。刘旺完成中国首次手控空间交会对接，证明航天员能够在轨执行精细控制任务。这一经历成为他个人飞行履历中最具代表性的环节之一。"],
 "zhang-xiaoguang":["张晓光执行神舟十号任务，进入天宫一号空间实验室并参与交会对接、在轨驻留和科学实验。乘组在轨期间开展多项空间科学活动，也需要完成飞船与实验室之间的操作配合及日常生活保障。","神舟十号任务还通过太空授课向公众介绍失重环境中的科学现象。王亚平担任授课主讲，张晓光作为乘组成员参与任务配合。此次飞行让他亲身参与空间实验室阶段的载人任务，也推动公众进一步了解航天员的在轨生活与工作。"],
 "deng-qingming":["邓清明长期参加航天员训练和载人飞行任务备份，曾多次为正式乘组进行备份准备。备份任务同样需要完成训练、考核和任务程序熟悉，随时具备接替执行飞行任务的能力。多年准备后，他终于迎来属于自己的飞行机会。","2022年，他执行神舟十五号任务，首次进入太空并在中国空间站驻留约半年。乘组与神舟十四号乘组完成在轨轮换后，继续开展空间站建造阶段工作，包括平台维护、科学实验和日常运行保障。他的经历体现了长期训练与最终执行任务之间的坚持。"],
 "liu-yang":["刘洋于2012年执行神舟九号任务，成为首位进入太空的中国女性航天员。她与乘组共同完成飞船和天宫一号的交会对接、在轨驻留及空间实验室任务，首次飞行让中国女性航天员进入载人航天任务实践。","十年后，她再次执行神舟十四号任务，随乘组在空间站驻留约半年，参与空间站建造阶段工作。乘组迎来新舱段、完成空间站组合体扩展期间的相关操作，并承担日常维护和实验任务。两次飞行记录了她从空间实验室阶段到空间站建造阶段的职业经历。"],
 "wang-yaping":["王亚平两次进入太空。2013年，她执行神舟十号任务并参与天宫一号空间实验室工作；任务期间，她担任中国首次太空授课的主讲人，通过演示失重环境中的现象，让公众了解空间科学和航天员生活。","2021年，她执行神舟十三号任务，在中国空间站驻留约半年，参与平台维护、科学实验和舱外活动，并完成中国女性航天员首次舱外活动。两次飞行中，她既承担航天任务，也持续参与航天科普，成为公众熟悉的航天员之一。"],
 "chen-dong":["陈冬在2016年首次执行载人飞行任务，随神舟十一号乘组进入天宫二号空间实验室并驻留约一个月。乘组在轨开展科学实验、设备操作和空间生活保障，这次飞行使他积累了空间实验室阶段的实际工作经验。","2022年，他再次进入太空并担任神舟十四号指令长，随乘组在轨驻留约半年，参与空间站建造阶段工作。乘组完成新舱段相关任务、空间站组合体运行维护和科学实验。他从首次飞行成员成长为指令长，承担了更全面的乘组组织与任务协同工作。"],
 "tang-hongbo":["汤洪波于2021年首次执行载人飞行任务，乘坐神舟十二号进入天和核心舱，参与中国空间站初期验证阶段工作。乘组在轨驻留约三个月，完成平台运行检查、设备维护和舱外活动等任务，为空间站长期运行积累经验。","2023年，他再次执行任务并担任神舟十七号指令长。再次飞行时，空间站已进入应用与发展阶段，乘组需要持续开展实验、日常维护和舱外工作。两次飞行让他从首次进入空间站的航天员，成长为带领乘组执行长期任务的指令长。"],
 "ye-guangfu":["叶光富首次执行任务是在2021年的神舟十三号飞行中。他与乘组在中国空间站驻留约半年，参与空间站日常运行、科学实验和舱外活动。这次任务让他完整经历了长期驻留的工作与生活，也积累了空间站在轨协同经验。","2024年，他担任神舟十八号指令长再次进入太空，带领乘组开展空间站应用与发展阶段任务。任务包括平台维护、科学实验和舱外活动等。两次飞行之间，他持续训练并为再次执行任务做准备，飞行经历从乘组成员延伸到指令长岗位。"],
 "cai-xuzhe":["蔡旭哲于2022年执行神舟十四号任务，随乘组参与空间站建造阶段工作。乘组在轨期间开展舱外活动、设备维护和科学实验，并配合空间站新舱段的到访与组合体运行。首次飞行使他参与了中国空间站建造时期的重要任务。","2024年，他再次进入太空并担任神舟十九号指令长，任务重点转向空间站应用与发展阶段的长期运行和科学实验。两次任务之间，他完成训练并提升任务经验；再次飞行时承担乘组指挥职责，继续参与空间站在轨工作。"],
 "zhang-lu":["张陆在2022年首次执行载人飞行任务，乘坐神舟十五号进入中国空间站并驻留约半年。乘组与神舟十四号航天员完成在轨轮换，随后共同开展空间站建造阶段的设备维护、科学实验和平台运行工作。","驻留期间，他还参与舱外活动，体验并执行空间站外部作业。神舟十五号乘组承担了空间站建造阶段后期的在轨工作，任务结束后安全返回地面。首次飞行让张陆完成从训练准备到长期空间站驻留的跨越，也积累了舱内外协同工作的经验。"],
 "zhu-yangzhu":["朱杨柱以航天飞行工程师身份执行神舟十六号任务，首次进入太空。飞行工程师除了参与乘组共同任务，还需要关注空间站平台设备运行、系统状态和维护操作，将工程技术知识用于在轨工作。","在空间站驻留期间，他与指令长和载荷专家共同完成平台管理、设备检查及科学实验等任务。神舟十六号乘组构成包含不同专业岗位，朱杨柱的任务经历体现了航天员队伍由飞行操作人员向工程技术、科学研究等多专业协同发展的特点。"],
 "gui-haichao":["桂海潮是高校教授，以载荷专家身份执行神舟十六号任务，也是中国首位进入太空执行飞行任务的载荷专家。与主要承担飞船和平台操作的岗位不同，载荷专家的任务重点之一是参与科学实验和空间应用项目。","在轨期间，他与乘组共同生活和工作，按计划开展空间科学实验，并配合完成空间站运行任务。这次飞行把地面科研人员带入空间站环境，拓展了中国载人航天任务的专业构成，也让桂海潮的科研工作经历延伸到在轨实验实践。"],
 "tang-shengjie":["唐胜杰于2023年首次执行载人飞行任务，随神舟十七号进入中国空间站并开展长期驻留。乘组在轨工作包括平台日常维护、科学实验和舱外活动，需要按照地面任务安排与其他航天员密切配合。","神舟十七号期间，乘组还承担空间站设备维护与相关修复工作。对首次飞行的航天员而言，长期在轨生活、设备操作和团队协同都是重要经历。任务结束后，他完成了从地面训练阶段到空间站实际工作的首次跨越。"],
 "jiang-xinlin":["江新林在神舟十七号任务中首次进入太空，随乘组在中国空间站驻留约半年。空间站工作由多名航天员共同分担，既包括科学实验和平台日常管理，也包括生活保障、设备检查和与地面团队的任务沟通。","神舟十七号任务还包括空间站设备维护与修复等工作，要求航天员按照程序协作完成在轨操作。江新林在首次飞行中参与这些长期任务，积累了空间站运行和乘组协同经验，完成了从航天员训练到实际飞行任务的转变。"],
 "li-cong":["李聪于2024年首次执行载人飞行任务，乘坐神舟十八号进入中国空间站。乘组在轨期间开展空间科学实验、平台维护和舱外活动等工作，航天员需要在有限的空间环境中按照计划完成多类任务，并保持空间站稳定运行。","首次飞行期间，他与叶光富、李广苏共同生活和工作，参与空间站应用与发展阶段的任务实施。长期驻留让他经历了从飞行准备、发射入轨到空间站日常工作及返回地面的完整任务周期，为后续飞行积累经验。"],
 "li-guangsu":["李广苏在2024年执行神舟十八号任务，首次进入太空并参与中国空间站长期驻留。乘组承担科学实验、设备检查和平台维护等工作，也需要根据任务安排开展舱外活动，与地面测控和工程团队协同。","神舟十八号期间，他作为乘组成员参与空间站应用与发展阶段工作。任务中的日常安排既包含专业操作，也包含长期在轨生活保障。首次飞行让他获得完整的空间站任务经历，从地面训练和发射准备走到实际在轨工作。"],
 "wu-fei":["武飞执行神舟二十一号任务，进入中国空间站开展在轨工作。载人飞行任务不仅包括发射、交会对接和返回，也包含空间站长期驻留期间的科学实验、平台维护、生活保障及与地面团队的协同。","关于他的个人成长经历和具体任务分工，目前公开资料相对有限，因此本页以已公开的飞行任务信息为主，不补写未经确认的教育、家庭或职业细节。后续如有官方发布的个人履历与任务记录，可继续补充到这篇人物介绍中。"],
 "zhang-hongzhang":["张洪章执行神舟二十一号任务，进入空间站参与长期驻留和在轨工作。空间站乘组需要共同完成科学实验、设备维护、平台状态检查和生活保障，任务内容既有按计划开展的项目，也包括持续监测空间站运行状况。","目前公开的个人履历和具体分工信息有限，本页重点记录其已公开的飞行任务经历。为保证人物资料可靠，暂不推测其教育背景、训练细节或个人生活；随着后续官方任务资料公开，可继续补全其职业经历与在轨工作记录。"],
 "song-lingdong":["宋令东于2024年执行神舟十九号任务，首次进入太空并随乘组在中国空间站驻留。空间站任务期间，乘组开展科学实验、平台维护和舱外活动，航天员需要与同伴协作，并按地面制定的工作计划完成在轨操作。","这次飞行使他经历了完整的载人任务过程，从发射前准备、飞船交会对接到空间站长期工作和返回。作为首次飞行的航天员，他参与空间站应用与发展阶段任务，积累了在轨生活和空间站运行方面的实战经验。"],
 "wang-haoze":["王浩泽以航天飞行工程师身份执行神舟十九号任务，是中国首位执行载人航天飞行任务的女性航天飞行工程师。她的专业岗位侧重工程技术工作，与指令长、其他乘组成员共同完成空间站任务。","在轨期间，她参与空间站平台运行、设备维护和科学实验等工作。飞行工程师需要理解设备与系统状态，并在任务中按程序完成操作。神舟十九号是她首次进入太空的任务，也让她把工程技术工作从地面延伸到空间站环境。"],
 "chen-zhongrui":["陈中瑞执行神舟二十号任务，首次进入太空并参与中国空间站驻留。乘组在轨期间需要完成空间科学实验、设备维护和平台运行检查，也要与地面团队保持沟通，按任务计划协调每日工作。","目前公开资料主要集中在神舟二十号任务及其乘组工作，个人履历细节较少。页面因此以首次飞行和空间站任务为主线介绍他的经历，不补写未公开的个人背景；随着官方后续资料发布，可再增加更具体的训练和任务节点。"],
 "wang-jie":["王杰执行神舟二十号任务，首次进入太空并参与空间站在轨科学实验与日常维护。乘组在轨工作涵盖实验项目、设备巡检、平台运行和生活保障，航天员需要根据任务安排分工，并在微重力环境中完成操作。","首次飞行让他经历从发射、交会对接、空间站驻留到返回地面的完整过程。空间站任务并非只有实验，也包括持续关注设备状态和团队协作。关于其个人经历的其他公开细节有限，本页以可确认的任务记录为依据进行介绍。"],
 "zhang-zhiyuan":["张志远是中国航天员队伍成员，现有可确认的公开资料主要涉及航天员身份和专业训练、任务准备等职业阶段。航天员工作需要持续学习飞行与空间站相关知识，并通过训练和考核为载人飞行任务做准备。","目前尚无足够公开资料介绍他的个人成长经历或已执行的飞行任务，因此本页不推测具体训练批次、教育背景和任务分工。待官方发布更完整的履历后，可继续按照时间顺序补充其入选、训练和任务经历。"],
 "li-jiaying":["黎家盈是中国航天员队伍成员，现有公开资料显示她参与航天专业训练和任务准备。航天员职业需要长期训练，熟悉飞行任务程序、空间环境和团队协作要求，并通过各项考核为后续任务做好准备。这一阶段也为后续承担载人航天任务打下基础。","目前关于她个人成长、专业背景和飞行任务的公开细节有限。本页先以已公开的身份信息和职业训练阶段为主，不添加未经证实的个人经历；后续若有官方履历或任务信息公布，可及时扩展这篇人物介绍。"],
 "muhammad-zeeshan-ali":["穆罕默德・齐尚・阿里参与中巴载人航天合作，是巴基斯坦航天领域与中国载人航天合作中的相关人物。跨国航天合作涉及专业训练、任务准备和不同团队之间的协作，相关安排以两国官方发布的信息为准。","目前可公开核实的个人履历及具体飞行安排有限，因此本页不将训练或合作计划写成已经执行的载人飞行经历，也不推测他的个人背景。随着官方公布更详细的合作进展、训练记录或任务信息，可继续补充其职业经历。"]
};
var personByName={};
personProfiles.forEach(function(profile){personByName[profile.name]=profile});
$$(".person-marquee-card").forEach(function(card){
 var caption=$("figcaption",card),profile=caption&&personByName[caption.textContent.trim()];
 if(!profile)return;
 var link=document.createElement("a");
 link.className=card.className;link.href="person-detail.html?id="+encodeURIComponent(profile.id);
 link.setAttribute("aria-label",profile.name+"人物介绍");link.title="查看"+profile.name+"的人物介绍";
 while(card.firstChild)link.appendChild(card.firstChild);
 card.parentNode.replaceChild(link,card);
});
var peopleSearchForm=$("#peopleSearchForm");
if(peopleSearchForm){
 var peopleSearchInput=$("#peopleSearch"),peopleSearchResults=$("#peopleSearchResults"),peopleSearchEmpty=$("#peopleSearchEmpty"),matchedPeople=[];
 function updatePeopleSearch(){
  var query=peopleSearchInput.value.trim().toLowerCase();
  while(peopleSearchResults.firstChild)peopleSearchResults.removeChild(peopleSearchResults.firstChild);
  matchedPeople=query?personProfiles.filter(function(profile){return profile.name.toLowerCase().indexOf(query)!==-1||profile.role.toLowerCase().indexOf(query)!==-1}):[];
  matchedPeople.forEach(function(profile){
   var item=document.createElement("li"),link=document.createElement("a"),name=document.createElement("span"),role=document.createElement("small");
   link.className="people-search-result";link.href="person-detail.html?id="+encodeURIComponent(profile.id);
   name.textContent=profile.name;role.textContent=profile.role;
   link.appendChild(name);link.appendChild(role);item.appendChild(link);peopleSearchResults.appendChild(item);
  });
  peopleSearchResults.hidden=matchedPeople.length===0;
  peopleSearchEmpty.hidden=!query||matchedPeople.length>0;
  peopleSearchInput.setAttribute("aria-expanded",matchedPeople.length?"true":"false");
 }
 peopleSearchInput.addEventListener("input",updatePeopleSearch);
 peopleSearchInput.addEventListener("keydown",function(e){
  if(e.key==="Escape"){peopleSearchInput.value="";updatePeopleSearch()}
 });
 peopleSearchForm.addEventListener("submit",function(e){
  e.preventDefault();updatePeopleSearch();
  if(matchedPeople.length)window.location.href="person-detail.html?id="+encodeURIComponent(matchedPeople[0].id);
 });
}
var animatePeople=window.matchMedia("(hover: hover)").matches&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if(animatePeople){$$(".people-track-set").forEach(function(set){var clone=set.cloneNode(true);clone.setAttribute("aria-hidden","true");$$(".person-marquee-card",clone).forEach(function(link){link.setAttribute("tabindex","-1")});set.parentNode.appendChild(clone)})}
var personDetail=$("#personDetail");
if(personDetail){
 var personId=new URLSearchParams(window.location.search).get("id"),selectedPerson=null;
 personProfiles.forEach(function(profile){if(profile.id===personId)selectedPerson=profile});
 if(!selectedPerson)$("#personDetailError").hidden=false;
 else{
  $("#personHeading").textContent=selectedPerson.name;
  $("#personRole").textContent=selectedPerson.role;
  $("#personCrumb").textContent=selectedPerson.name;
  $("#personIntro").textContent=selectedPerson.intro;
  personBiographies[selectedPerson.id].forEach(function(paragraph){
   var bioParagraph=document.createElement("p");bioParagraph.textContent=paragraph;$("#personBiography").appendChild(bioParagraph);
  });
  $("#personFactName").textContent=selectedPerson.name;
  var personalInfo=personPersonalInfo[selectedPerson.id]||{};
  $("#personFactBirthplace").textContent=personalInfo.birthplace||"暂未公开";
  $("#personFactAge").textContent=formatPersonAge(personalInfo);
  $("#personFactMissions").textContent=selectedPerson.history.map(function(item){return item[1]}).join("、");
  var portrait=$("#personPortrait"),portraitFile=personPortraitFiles[selectedPerson.id];
  if(portraitFile){
   portrait.src="images/航天员/"+portraitFile;
   portrait.alt=selectedPerson.name+"航天员肖像";
   $("figcaption",portrait.parentNode).textContent=selectedPerson.name+"航天员肖像";
  }else{
   portrait.alt="航天员插画,非"+selectedPerson.name+"肖像";
   $("figcaption",portrait.parentNode).textContent="未提供本人照片，显示通用插画";
  }
  document.title=selectedPerson.name+" - 航天人物 | 星河航天";
  selectedPerson.history.forEach(function(item){
   var row=document.createElement("li"),time=document.createElement("time"),content=document.createElement("div"),title=document.createElement("h3"),description=document.createElement("p");
   time.textContent=item[0];title.textContent=item[1];description.textContent=item[2];
   content.appendChild(title);content.appendChild(description);row.appendChild(time);row.appendChild(content);
   $("#personHistory").appendChild(row);
  });
  personDetail.hidden=false;
  var reducePersonMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(!reducePersonMotion&&"IntersectionObserver" in window){
   var revealTargets=$$(".person-intro-summary, .person-biography p, .person-infobox, .person-history-list li",personDetail);
   revealTargets.forEach(function(target,index){
    target.classList.add("person-reveal");
    target.style.setProperty("--person-reveal-delay",Math.min(index,5)*70+"ms");
   });
   var personRevealObserver=new IntersectionObserver(function(entries,observer){
    entries.forEach(function(entry){
     if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target)}
    });
   },{threshold:.12});
   revealTargets.forEach(function(target){personRevealObserver.observe(target)});
  }
 }
}
/* carousel */
var hero=$(".hero");
if(hero){var s=$$(".slide",hero),d=$$(".dots button",hero),i=0,timer;
 var copy=$(".hero-copy",hero),kicker=$("#heroKicker",copy),title=$("#heroTitle",copy),sub=$("#heroSub",copy);
 function go(n){s[i].classList.remove("on");d[i].classList.remove("on");i=(n+s.length)%s.length;s[i].classList.add("on");d[i].classList.add("on");
  if(kicker&&title&&sub){copy.classList.remove("changing");void copy.offsetWidth;copy.classList.add("changing");
   kicker.textContent=s[i].dataset.kicker||"";title.textContent=s[i].dataset.title||"";sub.textContent=s[i].dataset.sub||""}}
 function auto(){clearInterval(timer);timer=setInterval(function(){go(i+1)},5000)}
 $(".arr.l",hero).addEventListener("click",function(){go(i-1);auto()});
 $(".arr.r",hero).addEventListener("click",function(){go(i+1);auto()});
 d.forEach(function(b,k){b.addEventListener("click",function(){go(k);auto()})});auto()}
/* planetary gravity explorer */
var gravityLab=$("#gravityLab");
if(gravityLab){var bodyMass=$("#bodyMass",gravityLab),bodyMassOutput=$("#bodyMassOutput",gravityLab),gravityCards=$$(".gravity-card",gravityLab),gravityScene=$("#gravityScene",gravityLab),gravitySelectedPlanet=$("#gravitySelectedPlanet",gravityLab),gravitySelectedWeight=$("#gravitySelectedWeight",gravityLab),activeGravityCard;
 gravityCards.forEach(function(card){if(card.classList.contains("is-selected"))activeGravityCard=card});if(!activeGravityCard)activeGravityCard=gravityCards[0];
 function updateGravity(){var mass=Number(bodyMass.value);bodyMassOutput.textContent=mass+" kg";
  gravityCards.forEach(function(card){var gravity=Number(card.dataset.gravity),name=$(".gravity-card-name",card).textContent,weight=(mass*gravity/9.81).toFixed(1);
   $(".gravity-weight",card).textContent=weight;
   $(".gravity-factor",card).textContent=(gravity/9.81).toFixed(2)+"× 地球重力";
   $(".gravity-meter i",card).style.width=Math.min(100,gravity/24.79*100)+"%";
   card.setAttribute("aria-pressed",card===activeGravityCard?"true":"false")});
  var selectedName=$(".gravity-card-name",activeGravityCard).textContent,selectedGravity=Number(activeGravityCard.dataset.gravity);
  gravityScene.dataset.planet=activeGravityCard.dataset.planet;gravityScene.setAttribute("aria-label","小人站在体重秤上，当前目的地为"+selectedName);
  gravitySelectedPlanet.textContent=selectedName;gravitySelectedWeight.textContent=(mass*selectedGravity/9.81).toFixed(1)+" kg"}
 gravityCards.forEach(function(card){card.addEventListener("click",function(){activeGravityCard=card;gravityCards.forEach(function(option){option.classList.toggle("is-selected",option===activeGravityCard)});updateGravity()})});
 bodyMass.addEventListener("input",updateGravity);updateGravity()}
/* contact form */
var cf=$("#contactForm");
if(cf){cf.addEventListener("submit",function(e){e.preventDefault();var m=$("#cmsg"),ok=true;
 $$("input,textarea",cf).forEach(function(x){x.classList.remove("err-in")});
 function bad(el,t){el.classList.add("err-in");el.focus();m.textContent=t;m.className="msg err";ok=false}
 if(!cf.name.value.trim())return bad(cf.name,"请输入您的姓名");
 if(!/^1[3-9]\d{9}$/.test(cf.tel.value.trim()))return bad(cf.tel,"请输入正确的11位手机号码");
 if(!cf.addr.value.trim())return bad(cf.addr,"请填写您的现居地址");
 if(cf.q.value.trim().length<5)return bad(cf.q,"反馈内容至少需要5个字");
 m.textContent="提交成功,感谢您的反馈!";m.className="msg ok";cf.reset()})}
/* missions filter + detail */
var mg=$("#mgrid");
if(mg){var cards=$$(".mcard",mg),dm=$("#dmodal");
 function show(c){$("#dDate").textContent=c.dataset.date;$("#dName").textContent=c.dataset.name;$("#dText").textContent=c.dataset.text;
  $("#dFacts").innerHTML=c.dataset.facts.split("|").map(function(f){return "<li>"+f+"</li>"}).join("");dm.hidden=false;$("#dclose").focus()}
 cards.forEach(function(c){c.addEventListener("click",function(){show(c)});c.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();show(c)}})});
 var missionCubeScene=$("#missionCubeScene"),missionCubeToggle=$("#missionCubeToggle");
 if(missionCubeScene&&missionCubeToggle){
  var cubeFaces=$$(".mission-cube-face",missionCubeScene),cubeNote=$("#missionCubeNote"),allMissionsButton=$("#missionCubeAll"),missionFilters=$$(".filters .fb");
  function setMissionFilterButtons(type){
   missionFilters.forEach(function(button){
    var selected=button.getAttribute("data-f")===type;
    button.classList.toggle("on",selected);
    button.setAttribute("aria-pressed",selected?"true":"false");
   });
  }
  function filterMissionCard(targetCard,activeFace){
   cards.forEach(function(card){card.classList.toggle("hide",card!==targetCard)});
   cubeFaces.forEach(function(face){
    var selected=face===activeFace;
    face.classList.toggle("is-selected",selected);
    face.setAttribute("aria-pressed",selected?"true":"false");
   });
   setMissionFilterButtons("");
   cubeNote.textContent="已筛选"+activeFace.getAttribute("data-cube-label")+"主题,下方显示对应任务卡;点击任务卡查看详情。";
   mg.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});
  }
  function filterMissionType(type){
   var visibleCount=0;
   cards.forEach(function(card){
    var visible=type==="all"||card.dataset.type===type;
    card.classList.toggle("hide",!visible);
    if(visible)visibleCount++;
   });
   cubeFaces.forEach(function(face){face.classList.remove("is-selected");face.setAttribute("aria-pressed","false")});
   setMissionFilterButtons(type);
   cubeNote.textContent=type==="all"?"已显示全部"+cards.length+"项航天任务。点击任务卡查看详情。":"已筛选"+type+"主题，显示"+visibleCount+"项任务。点击任务卡查看详情。";
   mg.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});
  }
  function showAllMissions(){
   cards.forEach(function(card){card.classList.remove("hide")});
   cubeFaces.forEach(function(face){face.classList.remove("is-selected");face.setAttribute("aria-pressed","false")});
   setMissionFilterButtons("all");
   cubeNote.textContent="已显示全部"+cards.length+"项航天任务。点击任务卡查看详情。";
   mg.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});
  }
  missionFilters.forEach(function(button){
   button.setAttribute("aria-pressed",button.classList.contains("on")?"true":"false");
   button.addEventListener("click",function(){filterMissionType(button.getAttribute("data-f"))});
  });
  var missionCubeNet=$(".mission-cube-net",missionCubeScene);
  function setMissionCubeOpen(open,animateClose){
   missionCubeScene.classList.toggle("is-open",open);
   missionCubeScene.classList.remove("is-closing");
   missionCubeToggle.setAttribute("aria-expanded",open?"true":"false");
   missionCubeToggle.textContent=open?"收起魔方":"展开魔方";
   if(!open&&animateClose&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches)missionCubeScene.classList.add("is-closing");
  }
  missionCubeScene.addEventListener("animationend",function(e){
   if(e.target===missionCubeNet&&e.animationName==="mission-cube-close-spin")missionCubeScene.classList.remove("is-closing");
  });
  missionCubeToggle.addEventListener("click",function(){setMissionCubeOpen(!missionCubeScene.classList.contains("is-open"),true)});
  cubeFaces.forEach(function(face){
   face.addEventListener("click",function(){
    var targetName=face.getAttribute("data-mission-target"),targetCard=null;
    cards.forEach(function(card){if(card.dataset.name===targetName)targetCard=card});
    if(!targetCard){console.error("Mission cube face has no matching mission card:",targetName);return}
    filterMissionCard(targetCard,face);
   });
  });
  allMissionsButton.addEventListener("click",showAllMissions);
  setMissionCubeOpen(window.matchMedia("(prefers-reduced-motion: reduce)").matches,false);
 }
 $("#dclose").addEventListener("click",function(){dm.hidden=true});dm.addEventListener("click",function(e){if(e.target===dm)dm.hidden=true});
 document.addEventListener("keydown",function(e){if(e.key==="Escape")dm.hidden=true})}
/* history book (3D rotating on 3D spotlight + click-to-turn pages) */
var historyBook=$("#historyBook");
if(historyBook){
 var historyLeaves=$$(".history-book-leaf",historyBook),historyBookSpin=$("#historyBookSpin"),historyDock=$("#historyBookDock"),historyDockStatus=$("#historyDockStatus"),historyDockDots=$("#historyDockDots"),historyDockPrev=$("#historyDockPrev"),historyDockNext=$("#historyDockNext");
 if(historyLeaves.length&&historyDock&&historyDockDots){
  var currentBookStep=0,maxBookStep=historyLeaves.length,dockDots=[],spinAngle=0,lastSpinTs=null;
  var prefersReducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var stepTitles=["封面"];
  historyLeaves.forEach(function(leaf,index){
   if(index>0)stepTitles.push(leaf.getAttribute("data-step-title")||("第 "+index+" 页"));
  });
  stepTitles.push("封底");
  historyDock.hidden=false;
  stepTitles.forEach(function(label,stepIndex){
   var dot=document.createElement("button");
   dot.type="button";
   dot.className="history-dock-dot";
   dot.setAttribute("role","tab");
   dot.setAttribute("aria-label","跳至"+label);
   dot.title=label;
   dot.addEventListener("click",function(){setBookStep(stepIndex)});
   historyDockDots.appendChild(dot);
   dockDots.push(dot);
  });
  function setBookStep(nextStep){
   var clamped=Math.max(0,Math.min(maxBookStep,nextStep));
   currentBookStep=clamped;
   historyBook.setAttribute("data-book-state",clamped===0?"closed-front":clamped===maxBookStep?"closed-back":"open");
   historyLeaves.forEach(function(leaf,index){
    leaf.classList.toggle("is-flipped",index<clamped);
   });
   if(clamped===0){
    historyDockStatus.textContent="封面";
   }else if(clamped===maxBookStep){
    historyDockStatus.textContent="封底";
   }else{
    historyDockStatus.textContent="第 "+clamped+" 页 / 共 "+(maxBookStep-1)+" 页";
   }
   dockDots.forEach(function(dot,index){
    var active=index===clamped;
    dot.classList.toggle("is-active",active);
    dot.setAttribute("aria-selected",active?"true":"false");
   });
   if(historyDockPrev)historyDockPrev.disabled=clamped===0;
   if(historyDockNext)historyDockNext.disabled=clamped===maxBookStep;
  }
  function animateBookSpin(ts){
   if(historyBookSpin){
    var isDesktop=!window.matchMedia("(max-width: 760px)").matches;
    if(!isDesktop){
     historyBookSpin.style.transform="";
     lastSpinTs=ts;
    }else{
     var dt=lastSpinTs===null?0:Math.min(.05,(ts-lastSpinTs)/1000);
     lastSpinTs=ts;
     var shouldSpin=(currentBookStep===0||currentBookStep===maxBookStep)&&!prefersReducedMotion;
     if(shouldSpin){
      spinAngle=(spinAngle+dt*34)%360;
     }else{
      var targetAngle=currentBookStep===0?-10:currentBookStep===maxBookStep?10:0;
      var norm=((spinAngle%360)+540)%360-180;
      var diff=targetAngle-norm;
      if(Math.abs(diff)<.15){
       spinAngle=targetAngle;
      }else{
       spinAngle=norm+diff*Math.min(1,dt*10);
      }
     }
     historyBookSpin.style.transform="rotateY("+spinAngle.toFixed(2)+"deg)";
    }
   }
   window.requestAnimationFrame(animateBookSpin);
  }
  if(historyBookSpin)window.requestAnimationFrame(animateBookSpin);

  historyBook.addEventListener("click",function(){
   if(currentBookStep===0||currentBookStep===maxBookStep)setBookStep(1);
  });
  [$(".history-book-cover-front",historyBook),$(".history-book-cover-back",historyBook)].forEach(function(cover){
   if(!cover)return;
   cover.addEventListener("keydown",function(event){
    if((event.key==="Enter"||event.key===" ")&&(currentBookStep===0||currentBookStep===maxBookStep)){
     event.preventDefault();
     setBookStep(1);
    }
   });
  });
  if(historyDockPrev)historyDockPrev.addEventListener("click",function(){setBookStep(currentBookStep-1)});
  if(historyDockNext)historyDockNext.addEventListener("click",function(){setBookStep(currentBookStep+1)});
  document.addEventListener("keydown",function(event){
   var target=event.target;
   if(event.altKey||event.ctrlKey||event.metaKey||(target&&target.closest&&target.closest("input,textarea,select,[contenteditable=true]")))return;
   if(event.key==="ArrowRight"){event.preventDefault();setBookStep(currentBookStep+1)}
   else if(event.key==="ArrowLeft"){event.preventDefault();setBookStep(currentBookStep-1)}
  });
  setBookStep(0);
 }
}
/* starfield */
(function(){var cv=document.createElement("canvas");cv.className="stars";document.body.insertBefore(cv,document.body.firstChild.nextSibling);
var x=cv.getContext("2d"),W,H,S=[],still=window.matchMedia("(prefers-reduced-motion:reduce)").matches,sh=null;
function size(){W=cv.width=innerWidth;H=cv.height=innerHeight;S=[];var n=Math.round(W*H/5500);for(var i=0;i<n;i++)S.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.3+.2,a:Math.random()*6.28,v:.004+Math.random()*.012,d:Math.random()*.06+.01,c:Math.random()<.18?"150,215,255":(Math.random()<.1?"255,200,150":"255,255,255")})}
function draw(){x.clearRect(0,0,W,H);for(var i=0;i<S.length;i++){var s=S[i];if(!still){s.a+=s.v;s.y-=s.d;if(s.y<-2){s.y=H+2;s.x=Math.random()*W}}
 x.fillStyle="rgba("+s.c+","+(.35+.55*Math.abs(Math.sin(s.a)))+")";x.beginPath();x.arc(s.x,s.y,s.r,0,6.283);x.fill()}
 if(!still){if(!sh&&Math.random()<.004)sh={x:Math.random()*W*.8+W*.2,y:Math.random()*H*.4,l:0};
  if(sh){var g=x.createLinearGradient(sh.x,sh.y,sh.x+sh.l*.7,sh.y-sh.l*.35);g.addColorStop(0,"rgba(255,255,255,.9)");g.addColorStop(1,"rgba(255,255,255,0)");x.strokeStyle=g;x.lineWidth=1.6;x.beginPath();x.moveTo(sh.x,sh.y);x.lineTo(sh.x+sh.l*.7,sh.y-sh.l*.35);x.stroke();sh.x-=14;sh.y+=7;sh.l+=9;if(sh.l>260||sh.x<-50)sh=null}
  requestAnimationFrame(draw)}}
size();draw();addEventListener("resize",function(){size();if(still)draw()})})();
/* back to top */
var tt=document.createElement("button");tt.className="totop";tt.setAttribute("aria-label","回到顶部");tt.textContent="↑";document.body.appendChild(tt);
tt.addEventListener("click",function(){window.scrollTo({top:0,behavior:"smooth"})});
window.addEventListener("scroll",function(){tt.classList.toggle("show",window.scrollY>400)});
})();