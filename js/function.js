	$(function() {
			window.heading = new MuziK.Views.ShowView( { el : $('h1') });
			window.about_btn = new MuziK.Views.AboutButtonView( { el : $('#about-btn') });
			window.contact_btn = new MuziK.Views.ContactButtonView( { el : $('#contact-btn') });
			window.next_btn = new MuziK.Views.NextButtonView( { el : $('#play-btn') });
			window.about = new MuziK.Views.AboutView( { el : $('#about') });
			window.contact = new MuziK.Views.ContactView( { el : $('#contact') });
			window.play = new MuziK.Views.PlayButtonView( { el : $('#next-btn') });
			window.info_btn = new MuziK.Views.InfoButtonView( { el : $('#info-btn') });
			window.playlist = new MuziK.Collections.Playlist();
			window.recentPlaylist = new MuziK.Collections.Playlist();
			window.app = new MuziK.Views.AppView();

			$('form').submit(function(ev) {
			    // Prevent the form from actually submitting
			    ev.preventDefault();
			    // Get the post data
			    var data = $(this).serialize();
			    var that = this;
			    // Send it to the server
			    $.post('index.html', data, function(response) {
			        if (response.success) {
						$(that).hide();
						that.reset();
						$('#thanks').show();

                        window.setInterval(function(){
                            $('#thanks').hide();
                            $('form').show();
                        }, 3000)
			        } else {
			            // response.error will be an object containing any validation errors that occurred, indexed by field name
						if("fromEmail" in response.error) {
							$('#fromEmail').css({"color":"red"});
						} else {
							$('#fromEmail').css({"color":"#f5f5f5"});
						}
						if("message" in response.error) {
							$('#message').css({"color":"red"});
						} else {
							$('#message').css({"color":"#f5f5f5"});
						}
			        }
			    });
			});
		});

	

	    window.twttr = (function(d, s, id) {
		var js, fjs = d.getElementsByTagName(s)[0],
		t = window.twttr || {};
		if (d.getElementById(id)) return t;
		js = d.createElement(s);
		js.id = id;
		js.src = "";
		fjs.parentNode.insertBefore(js, fjs);
		t._e = [];
		t.ready = function(f) {
		t._e.push(f);
		};
		return t;
		}(document, "script", "twitter-wjs"));

		(function(d, s, id) {
		  var js, fjs = d.getElementsByTagName(s)[0];
		  if (d.getElementById(id)) return;
		  js = d.createElement(s); js.id = id;
		  js.src = "";
		  fjs.parentNode.insertBefore(js, fjs);
		}(document, 'script', 'facebook-jssdk'));

