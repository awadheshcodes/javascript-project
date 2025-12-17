// exit
function exit()
{
	var exit_btn = document.getElementById("exit");
	exit_btn.onclick = function(){
		history.back();
	}
}

exit();

// menu hover coding
function menu_hover()
{
	var app_name = document.getElementById("app-box");
	var li = app_name.getElementsByTagName("LI");
	var i;
	for(i=0;i<li.length;i++)
	{
		li[i].onmouseover = function(){
			this.style.webkitTransform = "rotate(360deg)";
			this.style.mozTransform = "rotate(360deg)";
			this.style.transform = "rotate(360deg)";
			this.style.webkitTransition = "1s";
			this.style.mozTransition = "1s";
			this.style.transition = "1s";
		}

		li[i].onmouseout = function(){
			this.style.webkitTransform = "rotate(0deg)";
			this.style.mozTransform = "rotate(0deg)";
			this.style.transform = "rotate(0deg)";
			this.style.webkitTransition = "1s";
			this.style.mozTransition = "1s";
			this.style.transition = "1s";
		}
	}
}

menu_hover();

// update default ledgers
function default_ledger()
{
	var cash = localStorage.getItem("cash_ledger");
	var profit_loss = localStorage.getItem("profit_loss_ledger");
	if(cash == null && profit_loss == null)
	{
		var cash_ledger = {ledger_name:"Cash",group:"Cash in hand",balance:"",mode:""};
		var cash_store = JSON.stringify(cash_ledger);
		localStorage.setItem("cash_ledger",cash_store);

		var profit_loss_ledger = {ledger_name:"Profit & Loss A/c",group:"Profit & Loss A/c",balance:"",mode:""};
		var profit_loss_store = JSON.stringify(profit_loss_ledger);
		localStorage.setItem("profit_loss_ledger",profit_loss_store);
	}



}

default_ledger();

// unit of measure
function unit_of_measure()
{
  var unit_btn = document.getElementById("unit-of-measure");
  unit_btn.onclick = function()
  {
    var frame = document.getElementById("unit-frame");
    frame.style.display = "block";
    frame.src = "accounts_only.html#unit-of-measure";
    alert(frame.innerHTML)
  }
}
unit_of_measure();

// unit of measure
function unit_of_measure()
{
	document.getElementById("unit-of-measure").onclick = function()
	{
	var frame = document.getElementById("frame");
	frame.style.display = "block";
	frame.src = "accounts_only.html#unit-of-measure";
	frame.onload = function(){
		var target = this.contentWindow.document.getElementById("unit-of-measure");
		target.style.position = "absolute";
		target.style.top = "0";	
		target.style.left = "0";
		target.click();
		frame.contentWindow.document.getElementById("close-icon").style.display = "none";
		var close_btn = document.createElement("I");
		close_btn.className = "fa fa-close";
		target.append(close_btn);
		close_btn.style.float = "right";
		close_btn.onclick = function(){
			frame.style.display = "none";
			setTimeout(function(){window.location = location.href;},100);
		}
	}
	}
}

unit_of_measure();