	function op对话框(name,event1,event2,event3,event4,event5){
		/*属性设置*/
		this.NAME = name;
		this.Box=null;
		
		this.置弹出提示位置 = function (y){      
			b='100px';if(y==1){b='50%'}
			var c='.mui-toast-container{bottom:'+b+';}';
			var nod = document.createElement("style");  
			nod.innerHTML = c;
			document.getElementsByTagName("head")[0].appendChild(nod);
        } 
		this.弹出提示 = function (msg){      
			mui.toast(msg);
        } 
		
		this.弹出提示_原生 = function (msg){        
            plus.nativeUI.toast(msg);
        } 
		
		this.显示等待框 = function(msg){
			if(this.Box == null){
				var div=document.createElement("div");
				div.className = 'mui-backdrop';
				div.setAttribute("style","z-index:20000000;");
				var t='<div class="mui-popup mui-popup-in" style="width:auto;display:block;z-index:20000001; border-radius:2px;"><div class="mui-toast-message" style="width:180px;padding:20px 25px;"><a class="mui-icon mui-spinner" style="width:38px;height:38px;"></a><div style="margin-top:0px;">'+msg+'</div></div></div>';
				div.innerHTML=t;
				document.body.appendChild(div);  
				this.Box = div;
			}
		}
		
		this.关闭等待框 = function(){
			if(this.Box!=null){
				this.Box.parentNode.removeChild(this.Box);
                this.Box=null;
            }
		}
		
		this.显示等待框_原生 = function(msg,back){
			var xBack;
			if(back == true){
				xBack = 'close';
			}else{
				xBack = 'none';
			}
			var styles = {
				width:'120px',
				height:'120px',
				back:xBack
			}
			plus.nativeUI.showWaiting(msg,styles);
		}	
		
		this.关闭等待框_原生 = function(){
			plus.nativeUI.closeWaiting();
		}
		
		this.信息框 = function (a,msg,btn){        
            mui.alert(msg, a, btn,function(e) {
            	if(event1!=null){
                    event1();
                }
            },"div");
        } 
		
		this.信息框_原生 = function (a,msg,btn){        			
			plus.nativeUI.alert(msg, function(e){//e.index;0确认，-1取消了对话框
				if(event1!=null){
					event1();
				}
			},a,btn);		
		}
		
		//回调：0取消，1确认
		this.询问框 = function (a,msg,ok,no){
            var btnArray = [no,ok];
            mui.confirm(msg, a, btnArray, function(e) {
            	if(event2!=null){
                	event2(e.index); //0取消，1确认
                }
            },"div");
        } 
		
		//回调：0取消，1确认
		this.询问框_原生 = function(a,msg,ok,no){
			plus.nativeUI.confirm(msg, function(e){
				if(event2!=null){
					var index = e.index;
					if (index == 0){//确认
						event2(1);
					}else if(index == 1){//取消
						event2(0);
					}else if(index == -1){//取消了对话框
						event2(0);
					}
				}
			},{"title":a,"buttons":[ok,no]});		
		}
		
		//回调：0取消，1确认 | 输入框的值
		this.输入框 = function (a,msg,tip,ok,no){
            var btnArray = [no,ok];
            mui.prompt(msg, tip, a, btnArray, function(e) {
            	if(event3!=null){
            		event3(e.index,e.value);
            	}
            },"div");
        } 
		
		//回调：0取消，1确认 | 输入框的值
		this.输入框_原生 = function (title,msg,tip,ok,no){
            var btnArray = [ok,no];			
			plus.nativeUI.prompt(msg, function(e){
				if(event3!=null){
					var index = e.index;
					if (index == 0){//确认
						event3(1,e.value);
					}else if(index == 1){//取消
						event3(0,e.value);
					}else if(index == -1){//取消了输入框
						event3(0,e.value);
					}	
				}		
			},title,tip,btnArray);			
        }	
		
		this.输入框b = function (a,b,c,d){//标题，描述，提示，按钮
            var d1=document.createElement("div");
			d1.className = 'mui-popup-backdrop mui-active';
			d1.setAttribute("style","display: block;");
			document.body.appendChild(d1);
			var div=document.createElement("div");
			div.id="op-popup-prompt";
			div.className = 'mui-popup mui-popup-in op-popup-prompt';
			div.setAttribute("style","display: block;");
			var dText='';
			if(d){
				var w = d.length;
				for(var i=0;i<w;i++){
					var s = '<div class="mui-popup-buttons"><span class="mui-popup-button" but-index='+i+' style="border-radius:0;">'+d[i]+'</span></div>';
					dText = dText + s;
				}
			}
			var h='<div class="mui-popup-inner"><div class="mui-popup-title">'+a+'</div><div class="mui-popup-text">'+b+'</div><div class="mui-popup-input"><input type="text" autofocus="" placeholder="'+c+'" class="op-input-v1"></div></div>'+dText;
			div.innerHTML=h;
			document.body.appendChild(div);
			//绑定事件
			mui('#op-popup-prompt').on('tap', '.mui-popup-button', function() {	
				if(event4!=null){
					var h=this.parentNode.parentNode.getElementsByClassName("op-input-v1")[0].value;
					event4(Number(this.getAttribute("but-index")),h);
				}	
			});
        } 
		this.关闭输入框b = function (){
			var child=document.getElementById("op-popup-prompt");
			child.parentNode.removeChild(child);
			
			var child=document.getElementsByClassName("mui-popup-backdrop")[0];
			child.parentNode.removeChild(child);
		}
		this.弹出底部菜单框 = function (msTitle,BtnCancel,btnArray){
			var actionbuttons=btnArray;//[{title:"不同意",color:"#fe0000"},{title:"同意",color:"#000000"}];
			var ActionSheetStyles={title:msTitle,cancel:BtnCancel,buttons:actionbuttons};
			plus.nativeUI.actionSheet(ActionSheetStyles, function(e){
				if(event5!=null){
					if(e.index>0){
						var index = e.index-1;
						var title = actionbuttons[index].title;
						event5(index,title);
					}else{
						event5(-1,'');
					}
				}
			});
		}
		

	}