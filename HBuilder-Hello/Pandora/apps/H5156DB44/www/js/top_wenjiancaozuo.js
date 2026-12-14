	function top_文件操作(name,event1,event2,event3,event4,event5,event6,event7,event8,event9){  
		
		this.名称 = name;
		
		this.创建目录 = function (路径目录,目录名称){
			plus.io.resolveLocalFileSystemURL(路径目录,function(entry){
				entry.getDirectory(目录名称, {create:true,exclusive:false},function(entry1){
					if(event1 != null){
						event1(true,路径目录+目录名称);	
					}
				},function(e){
					if(event1 != null){
						event1(false,e.message);	
					}
				});
			},function(e){
				if(event1 != null){
					event1(false,e.message);	
				}
			});
		}
		
		this.创建文件 = function (路径目录,文件名称){
			plus.io.resolveLocalFileSystemURL(路径目录, function( entry ) {
				entry.getFile(文件名称,{create: true},function(writer){
					if(event2!=null){
						event2(true,路径目录+文件名称);
					}
				}, function ( e ) {
					if(event2!=null){
						event2(false,e.message);
					}					
				});
			}, function (e) {
				if(event2!=null){
					event2(false,e.message);
				}
			});
        } 
		
		//写入类型: 0覆盖现有数据 1从末尾开始写入
        this.写入文件 = function (文件路径,写入类型,写入内容){
			plus.io.resolveLocalFileSystemURL(文件路径, function( entry ) {
				entry.createWriter( function ( writer ) {
					if(写入类型 == 0){
						writer.seek(0);
					}else if(写入类型 ==1){
						writer.seek(writer.length);
					}
					writer.write(写入内容);
					if(event3!=null){
						event3(true,文件路径);
					}
				}, function ( e ) {
					if(event3!=null){
						event3(false,e.message);
					}	
				});
			}, function (e) {
				if(event3!=null){
					event3(false,e.message);
				}
			});         
        }  
		
		this.读取文件 = function (文件路径){
			plus.io.resolveLocalFileSystemURL(文件路径, function( entry ) {
				entry.file( function(file){
					var fileReader = new plus.io.FileReader();
					fileReader.readAsText(file, "utf-8");
					fileReader.onloadend = function(evt) {
						if(event4!=null){
							event4(true,evt.target.result,file);
						}						
					}
				},function ( e ) {
					if(event4!=null){
						event4(false,e.message,null);
					}	
				});
			}, function ( e ) {
				if(event4!=null){
					event4(false,e.message,null);
				}					
			});
        }   
		
		this.删除文件 = function (文件路径){
			plus.io.resolveLocalFileSystemURL(文件路径, function( entry ) {
				entry.remove(function(entry){
					if(event5!=null){
						event5(true,文件路径);
					}					
				}, function ( e ) {
					if(event5!=null){
						event5(false,e.message);
					}	
				});
			}, function (e) {
				if(event5!=null){
					event5(false,e.message);
				}
			});
        }
		
		this.取修改时间 = function (文件路径){
			plus.io.resolveLocalFileSystemURL(文件路径, function( entry ) {
				entry.getMetadata( function ( metadata ) {
					if(event6!=null){
						event6(true,"" + metadata.modificationTime);
					}
				}, function (e) {
					if(event6!=null){
						event6(false,"");
					}
				});
			}, function (e) {
				if(event6!=null){
					event6(false,"");
				}
			});
        }	
		
		this.取文件大小 = function (文件路径){
			plus.io.resolveLocalFileSystemURL(文件路径, function( entry ) {
				entry.getMetadata( function ( metadata ) {
					if(event7!=null){
						event7(true,metadata.size);
					}
				}, function (e) {
					if(event7!=null){
						event7(false,-1);
					}
				} );
			}, function (e) {
				if(event7!=null){
					event7(false,-1);
				}
			});
        }	
		
		this.目录是否存在 = function (目录路径){
			plus.io.resolveLocalFileSystemURL(目录路径,function(entry){
				if(entry.isDirectory){
					if(event8!=null){
						event8(true,目录路径);
					}
				}else{
					if(event8!=null){
						event8(false,"");
					}
				}
			},function(e){
				if(event8!=null){
					event8(false,"");
				}
			});
		}
		
		this.文件是否存在 = function (文件路径){
			plus.io.resolveLocalFileSystemURL(文件路径,function(entry){
				if(entry.isFile){
					if(event9!=null){
						event9(true,文件路径);
					}
				}else{
					if(event9!=null){
						event9(false,"");
					}
				}
			},function(e){
				if(event9!=null){
					event9(false,"");
				}
			});
		}
		
		this.打开文件 = function (文件路径){
			plus.runtime.openFile(文件路径);
        }	
	}