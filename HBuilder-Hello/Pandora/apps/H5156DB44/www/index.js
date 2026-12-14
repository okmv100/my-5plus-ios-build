mui.init({swipeBack: false
,gestureConfig: {tap:true,doubletap:true,longtap:true,hold:true,release:true}});

var 按钮1 = new 按钮("按钮1",按钮1_被单击,null,null);
var 编辑框1 = new 编辑框("编辑框1",null,null,null,null,null);
var 按钮组2 = new 按钮组("按钮组2",按钮组2_被单击);
var 剪贴板1 = new 剪贴板("剪贴板1");
var 按钮2 = new 按钮("按钮2",按钮2_被单击,null,null);
var op模块1 = new op模块("op模块1",null);
var op对话框1 = new op对话框("op对话框1",null,op对话框1_询问框被单击,null,null,null);
var 编辑框2 = new 编辑框("编辑框2",null,null,null,null,null);
var 按钮组1 = new 按钮组("按钮组1",按钮组1_被单击);
var top_文件操作1 = new top_文件操作("top_文件操作1",null,top_文件操作1_创建文件回调,top_文件操作1_写入文件回调,top_文件操作1_读取文件回调,null,null,null,null,top_文件操作1_文件是否存在回调);
var 按钮3 = new 按钮("按钮3",按钮3_被单击,null,null);

	var _URL;
function 按钮组2_被单击(按钮索引){
	switch(按钮索引){
		case 0 :
			编辑框1.置内容(剪贴板1.取剪贴板内容());
		break;
		case 2 :
			编辑框1.置内容("");
		break;
	}
}
function 按钮2_被单击(){
	var a=文本操作.删首尾空(编辑框1.取内容());
	var b=op模块1.取指定文本2(a,".com/","/");
	if(b ){
		var c="https://v.douyin.com/" +b+ "/";
		编辑框2.置内容(c);
	}else{
		编辑框2.置内容("");
		op对话框1.弹出提示("NG");
	}
}
function 按钮组1_被单击(按钮索引){
	switch(按钮索引){
		case 0 :
			剪贴板1.置剪贴板内容(编辑框2.取内容());
			op对话框1.弹出提示("已复制");
		break;
		case 1 :
			_URL = 文本操作.删首尾空(编辑框2.取内容());
			if(_URL && 文本操作.寻找文本(_URL,"douyin.com",0) != -1 ){
				top_文件操作1.文件是否存在("_documents/douyinUrl.txt");
			}else{
				op对话框1.弹出提示("数据不匹配");
			}
		break;
	}
}
function top_文件操作1_文件是否存在回调(结果,文件路径){
	if(结果 ==false ){
		top_文件操作1.创建文件("_documents/","douyinUrl.txt");
		return;
	}
	读本地文件();
}
function top_文件操作1_创建文件回调(结果,文件路径){
	if(结果==true ){
		读本地文件();
	}else{
		op对话框1.信息框("NG","创建文件失败","确认");
	}
}


function 读本地文件(){
	top_文件操作1.读取文件("_documents/douyinUrl.txt");
}
function top_文件操作1_读取文件回调(结果,文件内容,文件属性){
	if(结果==true ){
		if(文本操作.寻找文本(文件内容,_URL,0)==-1 ){
			保存文件();
		}else{
			op对话框1.弹出提示("重复");
		}
	}else{
		op对话框1.信息框("NG2","读取文件失败","确认");
	}
}
function 保存文件(){
	top_文件操作1.写入文件("_documents/douyinUrl.txt",1,"\n"+_URL);
}
function top_文件操作1_写入文件回调(结果,文件路径){
	if(结果 == true ){
		op对话框1.弹出提示("已保存");
	}else{
		op对话框1.信息框("NG","保存失败","确认");
	}
}


function 按钮3_被单击(){
	窗口操作.切换窗口("web1.html");
}

function 按钮1_被单击(){
	op对话框1.询问框("请确认","是否清空所有数据","确认","取消");
}
function op对话框1_询问框被单击(按钮索引){
	if(按钮索引==1 ){
		top_文件操作1.写入文件("_documents/douyinUrl.txt",0,"");
		op对话框1.弹出提示("已清空");
	}
}