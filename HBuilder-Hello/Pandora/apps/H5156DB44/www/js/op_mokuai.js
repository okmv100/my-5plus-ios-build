    function op模块(name,event1,event2){   
        this.name=name;
		this.子文本替换 = function (Str,StrA,StrB){
			var regExp = new RegExp(StrA, "g");
   			return Str.replace(regExp,StrB);
		}
		
		function 取文本左边(str,len){
			if(isNaN(len)||len==null){
                len = str.length;
            }else{
                if(parseInt(len)<0||parseInt(len)>str.length){
                    len = str.length;
                }
            }
            return str.substr(0,len);
        }
		
		function 取文本右边(str,len){
			if(isNaN(len)||len==null){
                len = str.length;
            }else{
                if(parseInt(len)<0||parseInt(len)>str.length){
                    len = str.length;
                }
            }
            return str.substring(str.length-len,str.length);
        }
		
		this.取指定文本 = function (Str,StrLeft,StrRight){
			var Rindex=0;var Pindex = Str.length;var Left;var Right;var X;var i=0;var ArrTEXT = new Array();
			while(Rindex < Pindex){
				Left = Str.indexOf(StrLeft, Rindex);
				if(Left == -1 ){break;}
				Left = Left + StrLeft.length;
				Right = Str.indexOf(StrRight, Left);
				if(Right == -1 ){break;}
				X = Str.substr(Left, Right-Left);
				ArrTEXT[i] = X;
				Rindex = Right + 1;
				i = i+1;
			}
			return ArrTEXT;
		}
		
		this.取指定文本2 = function (Str,StrLeft,StrRight){
			var Left;var Right;
			Left = Str.indexOf(StrLeft, 0);
			if(Left == -1 ){return "";}
			Left = Left + StrLeft.length;
			Right = Str.indexOf(StrRight, Left);
			if(Right == -1 ){return "";}
			return Str.substr(Left, Right-Left);
		}
		
		this.取指定文本3 = function (Str,Text){
			var TextLength = Text.length;
			var xLength = Str.length;
			var Left = Str.lastIndexOf(Text, xLength-1) +TextLength;
			return 取文本右边(Str,xLength - Left);
		}
		
		this.取指定文本4 = function (Str,StrLeft,StrRight){
			var StrLeftLength = StrLeft.length;
			var xLength = Str.length;
			var Left = Str.lastIndexOf(StrLeft, xLength-1) +StrLeftLength;
			var x1 = 取文本右边(Str,xLength - Left);
			var Right = x1.indexOf(StrRight, 0);
			return 取文本左边(x1,Right);
		}
		
		this.取当前网址参数 = function(name){
			var reg = new RegExp("(^|&)" +name+ "=([^&]*)(&|$)");
			var r = window.location.search.substr(1).match(reg);
			if(r){return decodeURI(r[2]);}else{return "";}
		}
		
		this.取指定网址参数 = function(url,name){
			var reg = new RegExp("(^|&)" +name+ "=([^&]*)(&|$)");
			if(url.indexOf("?") != -1){
　　　　　　	var r = url.split("?")[1].match(reg);
				if(r){return decodeURI(r[2]);}else{return "";}
　　　		}else{
				return "";
			}
		}
		this.base64编码 = function (str){
			return btoa(encodeURI(str));
		}
		
		this.base64解码 = function (str){
			return decodeURI(atob(str));
		}
		this.url编码 = function (str){
			return encodeURI(str);
		}
		
		this.url解码 = function (str){
			return decodeURI(str);
		}
		
		this.url编码2 = function (str){
			return encodeURIComponent(str);
		}
		
		this.url解码2 = function (str){
			return decodeURIComponent(str);
		}
		
		this.unicode转中文 = function (str){
			str = str.replace(/\\/g, "%");  
   			return unescape(str);  
		}
		
		this.中文转unicode = function (str){
			var res = [];  
   			for ( var i=0; i<str.length; i++ ) {  
    			res[i] = ( "00" + str.charCodeAt(i).toString(16) ).slice(-4);  
    		}  
   			return "\\u" + res.join("\\u");  
		}

		this.取json键名 = function (arr,selIndex){
    		for(i in arr){
      			if(index == selIndex){
					return i; //i就是键，arr[i]就是值
     			}
    		}
			return null;
		}
		
		this.取json键值 = function (arr,selIndex){
    		for(i in arr){
      			if(index == selIndex){
					return arr[i]; //i就是键，arr[i]就是值
     			}
    		}
			return null;
		}
		
		this.取json键值2 = function(json,str){
			var x = json[str];
			if(x == undefined){
				return null;
			}else{
				return x;
			}
		}
		
		this.返回桌面 = function (){
		 	plus.android.runtimeMainActivity().moveTaskToBack(false);
		}
		
        this.置组件外边距 = function (NAME,a,b,c,d){
			var x = document.getElementById(NAME);
			if(a){x.style.marginTop=a;}
			if(b){x.style.marginRight=b;}
			if(c){x.style.marginBottom=c;}
			if(d){x.style.marginLeft=d;}
        } 
		
		this.置组件内边距 = function (NAME,a,b,c,d){
			var x = document.getElementById(NAME);
			if(a){x.style.paddingTop=a;}
			if(b){x.style.paddingRight=b;}
			if(c){x.style.paddingBottom=c;}
			if(d){x.style.paddingLeft=d;}
        } 
		
		this.置组件高宽度 = function (NAME,width,height){
			var div = document.querySelector("#"+NAME);
            div.parentNode.style.textAlign = "center";
            div.style.width = width;
			div.style.height = height;
            div.style.cssFloat="none";
		}
		
		this.置组件层级 = function (NAME,Position,Zindex){
			var x = document.getElementById(NAME);
			x.style.position = Position;
			x.style.zIndex = Zindex;
		}
		
		this.置组件样式 = function (NAME,setStyles){
			var x = document.querySelector("#"+NAME);
			var style = x.getAttribute("style"); 
			if(style == null){
				x.setAttribute("style",setStyles);
			}else{
				var	Y = style.replace(/(^\s*)|(\s*$)/g, "");  //删首尾空
				if(取文本右边(Y,1) != ";"){
					x.setAttribute("style",Y + ";" +setStyles);
				}else{
					x.setAttribute("style",Y + setStyles);
				}
			}
		}
		
		this.添加类名 = function (NAME,b){
			document.getElementById(NAME).classList.add(b);
		}
		
		this.删除类名 = function (NAME,b){
			document.getElementById(NAME).classList.remove(b);
		}
		
		this.取窗口高度 = function (){
			return $(window).height();
		}
		
		this.取窗口宽度 = function (){
			return $(window).width();
		}
		
		this.取文档高度 = function (){
			return $(document).height();
		}
		
		this.取文档宽度 = function (){
			return $(document).width();
		}
		
		this.取组件高度 = function (NAME){
			return $("#"+NAME).get(0).scrollHeight;
		}
		
		this.取元素高度 = function (NAME){
			return $(NAME).get(0).scrollHeight;
		}
		
		this.取元素高度2 = function (TYPE,NAME){
			if (TYPE == 1){
				return $(NAME).height(); //返回元素的高度（不包括内边距、边框或外边距）
			}else if(TYPE == 2){
				return $(NAME).innerHeight(); //返回元素的高度（包括内边距）
			}else if(TYPE == 3){
				return $(NAME).outerHeight(); //返回元素的高度（包括内边距和边框）
			}else{
				return 0;
			}
		}
		
		this.取元素宽度2 = function (TYPE,NAME){
			if (TYPE == 1){
				return $(NAME).width();
			}else if(TYPE == 2){
				return $(NAME).innerWidth(); //返回元素的宽度（不包括内边距、边框或外边距）
			}else if(TYPE == 3){
				return $(NAME).outerWidth(); //返回元素的宽度（包括内边距）
			}else{
				return $(NAME).outerWidth(); //返回元素的宽度（包括内边距和边框）
			}
		}
		
		this.取距离顶边滚动高度 = function (){
			return $(document).scrollTop();
		}
		
		this.取距离左边滚动宽度 = function (){
			return $(document).scrollLeft();
		}
		
		this.监听窗口滚动 = function (){
			$(window).scroll(function(){
				var i=$(this).scrollTop();//距顶边滚动距离
				if (event1 != null){
					event1(i);
				}
			});
		}
		this.增减日期 = function (日期文本,增减值){
            return 自定义_增减日期(日期文本,增减值);
        } 
        
		this.增减日期时间 = function (日期时间文本,增减值){
			var x = 日期时间文本; // 取得的TextBox中的时间  格式：2050-09-28 14:25:26
    		var time = new Date(x.replace("-","/"));
   			var b = 增减值; //分钟数  1 或 -1
    		time.setMinutes(time.getMinutes() + b, time.getSeconds(), 0);
			return time;
		} 	
		
		this.增减日期时间2 = function (日期时间文本,增减值){
			var x = 日期时间文本; // 取得的TextBox中的时间  格式：2050-09-28 14:25:26
    		var time = new Date(x.replace("-","/"));
   			var b = 增减值; //分钟数  1 或 -1
    		time.setMinutes(time.getMinutes() + b, time.getSeconds(), 0);
    		
			//开始取日期
			var month = time.getMonth() + 1;
			var strDate = time.getDate();
            if (month >= 1 && month <= 9) {
                month = "0" + month;
            }
            if (strDate >= 0 && strDate <= 9) {
                strDate = "0" + strDate;
            }
            var currentdate = time.getFullYear() + "-" + month + "-" + strDate;  //取出日期
           //return currentdate;
		   
			//开始取时间
            var getHours = time.getHours();
            var getMinutes = time.getMinutes();
            var getSeconds = time.getSeconds();
            if (getHours >= 0 && getHours <= 9) {
                getHours = "0" + getHours;
            }
            if (getMinutes >= 0 && getMinutes <= 9) {
                getMinutes = "0" + getMinutes;
            }
            if (getSeconds >= 0 && getSeconds <= 9) {
                getSeconds = "0" + getSeconds;
            }
            var currenttime = getHours + ":" + getMinutes + ":" + getSeconds;  //取出时间
			
			return currentdate + " " + currenttime;
		} 		
		
        this.日期时间文本转时间型 = function (STR){
   			var t = Date.parse(STR);  
   			if (!isNaN(t)) {  
       			return new Date(Date.parse(STR.replace(/-/g, "/")));  
    		} else {  
        		return new Date();  
    		}  
        } 
		
		this.时间型转日期时间文本 = function (date){
			return new Date(+date+8*3600*1000).toISOString().replace(/T/g,' ').replace(/\.[\d]{3}Z/,'');   
		}
		
		this.取现行日期 = function (F){
			var date = new Date();
            var month = date.getMonth() + 1;
            var strDate = date.getDate();
            if (month >= 1 && month <= 9) {month = "0" + month;}
            if (strDate >= 0 && strDate <= 9) {strDate = "0" + strDate;}
            return date.getFullYear() + F + month + F + strDate;
		}
		
		this.取现行时间 = function (F){
			var date = new Date();
            var getHours = date.getHours();
            var getMinutes = date.getMinutes();
            var getSeconds = date.getSeconds();
            if (getHours >= 0 && getHours <= 9) { getHours = "0" + getHours;}
            if (getMinutes >= 0 && getMinutes <= 9) {getMinutes = "0" + getMinutes;}
            if (getSeconds >= 0 && getSeconds <= 9) {getSeconds = "0" + getSeconds;}
            return getHours + F + getMinutes + F + getSeconds;
		}
		
		this.取现行时间戳 = function (TYPE){
			if(TYPE == 1){
				return Math.round(new Date().getTime()/1000);//10位
			}
			if(TYPE == 2){
				return new Date().getTime();//13位
			}
		}
		
		this.时间戳转日期时间 = function (value){
			var now = new Date(value);
			var year=now.getFullYear();  //取得4位数的年份
			var month=now.getMonth()+1;  //取得日期中的月份，其中0表示1月，11表示12月
			var date=now.getDate();      //返回日期月份中的天数（1到31）
			var hour=now.getHours();     //返回日期中的小时数（0到23）
			var minute=now.getMinutes(); //返回日期中的分钟数（0到59）
			var second=now.getSeconds(); //返回日期中的秒数（0到59）
			if (month >= 1 && month <= 9) {month = "0" + month;}
			if (date >= 0 && date <= 9) {date = "0" + date;}
			if (hour >= 0 && hour <= 9) {hour = "0" + hour;}
			if (minute >= 0 && minute <= 9) {minute = "0" + minute;}
			if (second >= 0 && second <= 9) {second = "0" + second;}
			return year+ "-" +month+ "-" +date+ " " +hour+ ":" +minute+ ":" +second;
		}
		
		this.日期时间转时间戳 = function (TYPE,STR){//返回格式：1555065130
			var s = STR.replace(/-/g,"/"); // 将-替换成/，因为下面这个构造函数只支持/分隔的日期字符串
			var time = new Date(s).getTime();
			if(TYPE == 1){
				return time/1000;//10位
			}
			if(TYPE == 2){
				return time;//13位
			}
		} 
		
		function 自定义_增减日期(dateText,Value){
			Date.prototype.Format = function (fmt) {  //格式化日期函数
				var o = {  
					"M+": this.getMonth() + 1, //月份   
					"d+": this.getDate(), //日   
					"h+": this.getHours(), //小时   
					"m+": this.getMinutes(), //分   
					"s+": this.getSeconds(), //秒   
					"q+": Math.floor((this.getMonth() + 3) / 3), //季度   
					"S": this.getMilliseconds() //毫秒   
				}; 
				
				if (/(y+)/.test(fmt)) fmt = fmt.replace(RegExp.$1, (this.getFullYear() + "").substr(4 - RegExp.$1.length));  
					for (var k in o)  
					if (new RegExp("(" + k + ")").test(fmt)) fmt = fmt.replace(RegExp.$1, (RegExp.$1.length == 1) ? (o[k]) : (("00" + o[k]).substr(("" + o[k]).length)));  
					return fmt;  
			}  
  			//var date= new Date().Format("yyyy-MM-dd");//Format("输入你想要的时间格式:yyyy-MM-dd,yyyyMMdd")

			//取现行时间
			function daysJian(Value){  
				var date = new Date();//获取当前时间  
				date.setDate(date.getDate() + Value);//设置天数 -1 或 +1天  
				return date.Format("yyyy-MM-dd");  
			}  
		
			//自定义时间:
			function daysJian2(dateText,Value){  
				var date = dateText;//获取当前时间  
				date.setDate(date.getDate() + Value);//设置天数 -1 或 +1天  
				return date.Format("yyyy-MM-dd");
			}  
		
			if(dateText){
				return daysJian2(dateText,Value);
			}else{
				return daysJian(Value);
			}
		}
		
    }