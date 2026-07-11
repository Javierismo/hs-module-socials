document.addEventListener('DOMContentLoaded', function(){
	function buildShareUrl(platform){
		var url = encodeURIComponent(window.location.href);
		var title = encodeURIComponent(document.title || '');
		switch(platform){
			case 'facebook': return 'https://www.facebook.com/sharer/sharer.php?u='+url;
			case 'x': return 'https://x.com/intent/post?url=='+url+'&text='+title;
			case 'linkedin': return 'https://www.linkedin.com/feed/?shareActive=true&url='+url+'&title='+title;
			case 'whatsapp': return 'https://api.whatsapp.com/send?text='+title+'%20'+url;
			case 'email': return 'mailto:?subject='+title+'&body='+url;
			default: return url;
		}
	}

	document.querySelectorAll('.jf-share-btn').forEach(function(btn){
		btn.addEventListener('click', function(e){
			var platform = btn.getAttribute('data-platform');
			var shareUrl = buildShareUrl(platform);
			if(platform === 'email'){
				window.location.href = shareUrl; return;
			}
			var w = 600, h = 500;
			var left = (screen.width/2)-(w/2);
			var top = (screen.height/2)-(h/2);
			window.open(shareUrl,'sharewindow','toolbar=0,status=0,width='+w+',height='+h+',top='+top+',left='+left);
		});
	});
});
