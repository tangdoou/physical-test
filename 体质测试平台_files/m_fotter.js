function align(dis){
  
  // get index of item
  var index = dis.index() + 1;
  
  // add active class to the new item
  $(".list-wrap li").removeClass("active");
  dis.delay(100).queue(function() {
    dis.addClass('active').dequeue();
  });
  
  // move the wave
  //var left = index * 71 - 91;
  var left = index * 65 - 91;
  $("#wave").css('left', left);
  
  // ▼ this is not necessary for the navigation ▼
  
  // set the background color
  //var color = dis.data('color');
  //$("body").css('background', color);
  
  // set the text
  //$(".page").text(dis.attr("title"));
}

function ReturnUrl(index){
    var url = "";
	switch (index) {
		case 0:
			url = "/Src/PlatForm/Personal/PHTest_StudentScore.aspx";
			break;
		case 1:
			url = "/Src/PlatForm/Personal/PHTest_ExemptApply.aspx";
			break;
		case 2:
			url = "/Src/PlatForm/Personal/PHTest_Booking.aspx";
			break;
		case 3:
			//url = "/Club/PlatForm/Personal/Club_index.aspx";
			url = "/Src/PlatForm/Personal/Course_index.aspx";
			break;
		case 4:
			url = "/Src/PlatForm/Personal/index_m.aspx";
			break;
		default:
			url = "/Src/PlatForm/Personal/index_m.aspx";
	}
	if(url != "")
	{
		window.location.href = url;
	}
}


    var showPhoneCode = "false";
    var thisOS = navigator.platform;
    var os = new Array

        ("iPhone", "iPod", "iPad", "android", "Nokia", "SymbianOS", "Symbian", "Windows Phone", "Phone", "Linux armv71", "MAUI", "UNTRUSTED/1.0", "Windows CE", "BlackBerry", "IEMobile");
    for (var i = 0; i < os.length; i++) {
        if (thisOS.match(os[i])) {
            // window.location = url;
            showPhoneCode = "true";
        }
    }

    if (navigator.platform.indexOf('iPad') != -1) {
        // window.location = url;
        showPhoneCode = "true";
    }


    var check = navigator.appVersion;

    if (check.match(/linux/i)) {
        if (check.match(/mobile/i) || check.match(/X11/i)) {
            // window.location = url;
            showPhoneCode = "true";
        }
    }

    Array.prototype.in_array = function (e) {
        for (i = 0; i < this.length; i++) {
            if (this[i] == e)
                return true;
        }
        return false;
    }

    if (showPhoneCode == "true") {
        // document.write("<link rel=\"stylesheet\" type=\"text/css\" href=\"../css/m_fotter.css\" />");
        document.write("<style type=\"text/css\">.main {width:320px;padding:20px 0px 0px 10px;}</style>");	// 预约流程条的宽度重定义
        document.getElementById('phone').style.display = "";
    }
	else
	{
        // document.write("<style type=\"text/css\">.main {width: 800px;padding:20px 0px 0px 20px;}</style>");	// 预约流程条的宽度重定义
	}