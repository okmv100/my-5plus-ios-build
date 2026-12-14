mui.init({swipeBack: false
,gestureConfig: {tap:true,doubletap:true,longtap:true,hold:true,release:true}});

var top_文件操作1 = new top_文件操作("top_文件操作1",null,null,null,top_文件操作1_读取文件回调,null,null,null,null,null);
var op模块1 = new op模块("op模块1",null);
var op对话框1 = new op对话框("op对话框1",null,null,null,null,null);
var 按钮1 = new 按钮("按钮1",按钮1_被单击,null,null);
var 按钮2 = new 按钮("按钮2",按钮2_被单击,null,null);
var 列表框1 = new 列表框("列表框1",false,列表框1_表项被单击,列表框1_按钮被单击);
var 剪贴板1 = new 剪贴板("剪贴板1");

function 按钮1_被单击(){
	列表框1.清空项目();
	var str=top_文件操作1.读取文件("_documents/douyinUrl.txt");
}
function top_文件操作1_读取文件回调(结果,文件内容,文件属性){
	if(结果 ==true ){
		var arr = 文本操作.分割文本(文件内容,"\n");
		var i=0;
		var p=数组操作.取成员数(arr);
		var e=0;
		while(i<p){
			var u=文本操作.删首尾空(arr[i]);
			if(u ){
				e=e+1;
				列表框1.添加项目("" +e+ "<br>"+u,u,"mui-btn mui-btn-primary","复制");
			}
			i=i+1;
		}
	}else{
		op对话框1.弹出提示("NG");
	}
}
function 列表框1_按钮被单击(项目索引){
	剪贴板1.置剪贴板内容(列表框1.取项目标记(项目索引));
	op对话框1.弹出提示("已复制");
}
function 列表框1_表项被单击(项目索引,项目标题,项目标记){
	窗口操作.打开指定网址(列表框1.取项目标记(项目索引),2);
}
function 按钮2_被单击(){
	var i=0;
	var p=列表框1.取项目总数();
	var str="";
	while(i < p){
		str = str + "\n" + 列表框1.取项目标记(i);
		i=i+1;
	}
	剪贴板1.置剪贴板内容(文本操作.删首尾空(str));
	op对话框1.信息框("OK","已复制全部","确认");
}