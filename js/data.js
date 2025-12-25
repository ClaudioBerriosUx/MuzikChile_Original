window.MuziK.recentData = [];
		if(window.MuziK.data.length >= 30){
			window.MuziK.recentData = window.MuziK.data.splice(0, 10);
			shuffleArray(window.MuziK.recentData);
		}
		shuffleArray(window.MuziK.data);