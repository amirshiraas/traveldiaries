AOS.init({
	duration: 800,
	easing: 'slide',
	once: true
});

$(function(){

	'use strict';

	$(".loader").delay(200).fadeOut("slow");
	$("#overlayer").delay(200).fadeOut("slow");	

	var siteMenuClone = function() {

		$('.js-clone-nav').each(function() {
			var $this = $(this);
			$this.clone().attr('class', 'site-nav-wrap').appendTo('.site-mobile-menu-body');
		});


		setTimeout(function() {
			
			var counter = 0;
			$('.site-mobile-menu .has-children').each(function(){
				var $this = $(this);
				
				$this.prepend('<span class="arrow-collapse collapsed">');

				$this.find('.arrow-collapse').attr({
					'data-toggle' : 'collapse',
					'data-target' : '#collapseItem' + counter,
				});

				$this.find('> ul').attr({
					'class' : 'collapse',
					'id' : 'collapseItem' + counter,
				});

				counter++;

			});

		}, 1000);

		$('body').on('click', '.arrow-collapse', function(e) {
			var $this = $(this);
			if ( $this.closest('li').find('.collapse').hasClass('show') ) {
				$this.removeClass('active');
			} else {
				$this.addClass('active');
			}
			e.preventDefault();  
			
		});

		$(window).resize(function() {
			var $this = $(this),
			w = $this.width();

			if ( w > 768 ) {
				if ( $('body').hasClass('offcanvas-menu') ) {
					$('body').removeClass('offcanvas-menu');
				}
			}
		})

		$('body').on('click', '.js-menu-toggle', function(e) {
			var $this = $(this);
			e.preventDefault();

			if ( $('body').hasClass('offcanvas-menu') ) {
				$('body').removeClass('offcanvas-menu');
				$('body').find('.js-menu-toggle').removeClass('active');
			} else {
				$('body').addClass('offcanvas-menu');
				$('body').find('.js-menu-toggle').addClass('active');
			}
		}) 

		// click outisde offcanvas
		$(document).mouseup(function(e) {
			var container = $(".site-mobile-menu");
			if (!container.is(e.target) && container.has(e.target).length === 0) {
				if ( $('body').hasClass('offcanvas-menu') ) {
					$('body').removeClass('offcanvas-menu');
					$('body').find('.js-menu-toggle').removeClass('active');
				}
			}
		});
	}; 
	siteMenuClone();

	var owlPlugin = function() {
		var owl3Options = {
			loop: true,
			autoHeight: false,
			margin: 10,
			autoplay: true,
			mouseDrag: true,
			touchDrag: false,
			pullDrag: false,
			freeDrag: false,
			smartSpeed: 700,
			items: 1,
			nav: true,
			dots: true,
			navText: ['<span class="icon-keyboard_backspace"></span>','<span class="icon-keyboard_backspace"></span>'],
			responsive:{
				0:{
					items:1
				},
				600:{
					items:1
				},
				800: {
					items:2
				},
				1000:{
					items:2
				},
				1100:{
					items:3
				}
			}
		};

		var bindPackageWheelScroll = function() {
			var carousel = document.querySelector('.owl-3-slider');
			if (!carousel || carousel.dataset.wheelBound === 'true') {
				return;
			}

			var wheelLocked = false;
			var wheelDeltaBuffer = 0;
			var wheelThreshold = 24;
			carousel.dataset.wheelBound = 'true';
			carousel.addEventListener('wheel', function(event) {
				var horizontalDelta = event.deltaX;
				var verticalDelta = event.deltaY;

				if (Math.abs(horizontalDelta) <= Math.abs(verticalDelta)) {
					return;
				}

				event.preventDefault();
				wheelDeltaBuffer += horizontalDelta;

				if (wheelLocked) {
					return;
				}

				if (Math.abs(wheelDeltaBuffer) < wheelThreshold) {
					return;
				}

				wheelLocked = true;
				wheelDeltaBuffer = 0;
				setTimeout(function() {
					wheelLocked = false;
				}, 300);

				$(carousel).trigger(horizontalDelta > 0 ? 'next.owl.carousel' : 'prev.owl.carousel');
			}, { passive: false });
		};

		var bindPackageTouchSwipe = function() {
			var carousel = document.querySelector('.owl-3-slider');
			if (!carousel || carousel.dataset.touchBound === 'true') {
				return;
			}

			var startX = 0;
			var startY = 0;
			var isHorizontalSwipe = false;
			var isVerticalSwipe = false;
			var swipeThreshold = 40;

			carousel.dataset.touchBound = 'true';
			carousel.addEventListener('touchstart', function(event) {
				if (!event.touches || !event.touches.length) {
					return;
				}

				startX = event.touches[0].clientX;
				startY = event.touches[0].clientY;
				isHorizontalSwipe = false;
				isVerticalSwipe = false;
			}, { passive: true });

			carousel.addEventListener('touchmove', function(event) {
				if (!event.touches || !event.touches.length) {
					return;
				}

				var currentX = event.touches[0].clientX;
				var currentY = event.touches[0].clientY;
				var deltaX = currentX - startX;
				var deltaY = currentY - startY;

				if (!isHorizontalSwipe && !isVerticalSwipe) {
					if (Math.abs(deltaX) > Math.abs(deltaY) + 8) {
						isHorizontalSwipe = true;
					} else if (Math.abs(deltaY) > Math.abs(deltaX) + 8) {
						isVerticalSwipe = true;
					}
				}

				if (isHorizontalSwipe) {
					event.preventDefault();
				}
			}, { passive: false });

			carousel.addEventListener('touchend', function(event) {
				if (!isHorizontalSwipe || !event.changedTouches || !event.changedTouches.length) {
					return;
				}

				var endX = event.changedTouches[0].clientX;
				var deltaX = endX - startX;

				if (Math.abs(deltaX) < swipeThreshold) {
					return;
				}

				$(carousel).trigger(deltaX < 0 ? 'next.owl.carousel' : 'prev.owl.carousel');
			}, { passive: true });
		};

		var tourPackageBase = 'images/TourPackages';

		var packageImageUrl = function(path) {
			return tourPackageBase + '/' + path.split('/').map(function(segment) {
				return encodeURIComponent(segment);
			}).join('/');
		};

		var tourPackages = {
			inbound: [
				'Inbound/CEYLON CHRONICLES.png',
				'Inbound/MISTY HILLS & SRI LANKA SHORES.png',
				'Inbound/SRI LANKA\u2019S SPLENDID ESCAPE.png',
				'Inbound/THE SRI LANKA SERENDIB ESCAPE M.png',
				'Inbound/THE SRI LANKA SERENDIB ESCAPE.png'
			],
			outboundBoth: [
				'Outbound/Bangkok City Break.png',
				'Outbound/Best of Phuket.png',
				'Outbound/Phuket - Krabi.png',
				'Outbound/Splendors of Phuket & Krabi 3x.png',
				'Outbound/Splendors of Phuket & Krabi 4x.png',
				'Outbound/Vietnam Signature Journey.png'
			],
			outboundLkr: [
				'Outbound/LKR/Bangkok City Breaks LKR.png',
				'Outbound/LKR/Best of Thailand LKR.png',
				'Outbound/LKR/Da Nang & Ho Chi Minh Highlights LKR.png',
				'Outbound/LKR/Hanoi & Halong Bay Cruise Discovery LKR.png',
				'Outbound/LKR/Kuala Lumpur Escapes - LKR.png',
				'Outbound/LKR/Phu Quoc Island Escape LKR.png',
				'Outbound/LKR/Simply Singapore LKR.png',
				'Outbound/LKR/Ultimate Azerbaijan Experience LKR.png'
			],
			outboundUsd: [
				'Outbound/USD/Bangkok City Breaks USD.png',
				'Outbound/USD/Best of Thailand USD.png',
				'Outbound/USD/Da Nang & Ho Chi Minh Highlights USD.png',
				'Outbound/USD/Hanoi & Halong Bay Cruise Discovery USD.png',
				'Outbound/USD/Kuala Lumpur Escapes - USD.png',
				'Outbound/USD/Phu Quoc Island Escape USD.png',
				'Outbound/USD/Simply Singapore USD.png',
				'Outbound/USD/Ultimate Azerbaijan Experience USD.png'
			]
		};

		var packageAltFromPath = function(path) {
			var name = path.split('/').pop().replace(/\.(png|jpe?g)$/i, '');
			return name.replace(/\s+(LKR|USD)$/i, '').replace(/\s+-\s+(LKR|USD)$/i, '');
		};

		var getPackageImages = function(direction, currency) {
			if (direction === 'inbound') {
				return tourPackages.inbound.map(function(path) {
					return {
						src: packageImageUrl(path),
						alt: packageAltFromPath(path)
					};
				});
			}

			var currencyPaths = currency === 'usd' ? tourPackages.outboundUsd : tourPackages.outboundLkr;
			var paths = tourPackages.outboundBoth.concat(currencyPaths);
			return paths.map(function(path) {
				return {
					src: packageImageUrl(path),
					alt: packageAltFromPath(path)
				};
			});
		};

		var renderPackageCarousel = function(images) {
			var $carousel = $('.owl-3-slider');
			if (!$carousel.length) {
				return;
			}

			if ($carousel.hasClass('owl-loaded')) {
				$carousel.trigger('destroy.owl.carousel');
				$carousel.removeClass('owl-loaded owl-hidden');
			}

			$carousel.empty();
			images.forEach(function(image) {
				var $item = $('<div class="item"></div>');
				$item.append($('<img>', {
					src: image.src,
					alt: image.alt,
					class: 'img-fluid'
				}));
				$carousel.append($item);
			});

			$carousel.owlCarousel(owl3Options);
		};

		var tourPackageFilters = function() {
			var $carousel = $('.owl-3-slider');
			if (!$carousel.length) {
				return;
			}

			var direction = 'inbound';
			var currency = 'lkr';
			var $currencyFilters = $('#package-currency-filters');

			var updateView = function() {
				if (direction === 'outbound') {
					$currencyFilters.removeClass('is-hidden');
				} else {
					$currencyFilters.addClass('is-hidden');
				}
				renderPackageCarousel(getPackageImages(direction, currency));
			};

			$('.btn-package-filter').on('click', function() {
				direction = $(this).data('direction');
				$('.btn-package-filter').removeClass('active');
				$(this).addClass('active');
				updateView();
			});

			$('.btn-package-currency').on('click', function() {
				currency = $(this).data('currency');
				$('.btn-package-currency').removeClass('active');
				$(this).addClass('active');
				if (direction === 'outbound') {
					renderPackageCarousel(getPackageImages(direction, currency));
				}
			});

			updateView();
		};

		if ( $('.owl-3-slider').length > 0 ) {
			bindPackageWheelScroll();
			bindPackageTouchSwipe();
			tourPackageFilters();
		}
		if ( $('.owl-4-slider').length > 0 ) {
			var owl4 = $('.owl-4-slider').owlCarousel({
				loop: true,
				autoHeight: true,
				margin: 10,
				autoplay: true,
				smartSpeed: 700,
				items: 4,
				nav: true,
				dots: true,
				navText: ['<span class="icon-keyboard_backspace"></span>','<span class="icon-keyboard_backspace"></span>'],
				responsive:{
					0:{
						items:1
					},
					600:{
						items:2
					},
					800: {
						items:2
					},
					1000:{
						items:3
					},
					1100:{
						items:4
					}
				}
			});

			$('.js-custom-next-v2').click(function(e) {
				e.preventDefault();
				owl4.trigger('next.owl.carousel');
			})
			$('.js-custom-prev-v2').click(function(e) {
				e.preventDefault();
				owl4.trigger('prev.owl.carousel');
			})
		}

		if ( $('.owl-single-text').length > 0 ) {
			var owlText = $('.owl-single-text').owlCarousel({
				loop: true,
				autoHeight: true,
				margin: 0,
				autoplay: true,
				smartSpeed: 1200,
				items: 1,
				nav: false,
				navText: ['<span class="icon-keyboard_backspace"></span>','<span class="icon-keyboard_backspace"></span>']
			});
		}
		if ( $('.owl-single').length > 0 ) {
			var owl = $('.owl-single').owlCarousel({
				loop: true,
				autoHeight: true,
				margin: 0,
				autoplay: true,
				smartSpeed: 800,
				items: 1,
				nav: false,
				navText: ['<span class="icon-keyboard_backspace"></span>','<span class="icon-keyboard_backspace"></span>'],
				onInitialized: counter
			});

			function counter(event) {
				$('.owl-total').text(event.item.count);
			}
			
			$('.js-custom-owl-next').click(function(e) {
				e.preventDefault();
				owl.trigger('next.owl.carousel');
				owlText.trigger('next.owl.carousel');
			})
			$('.js-custom-owl-prev').click(function(e) {
				e.preventDefault();
				owl.trigger('prev.owl.carousel');
				owlText.trigger('prev.owl.carousel');
			})

			$('.owl-dots .owl-dot').each(function(i) {
				$(this).attr('data-index', i - 3);
			});

			owl.on('changed.owl.carousel', function(event) {
				var i = event.item.index;
				if ( i === 1 ) {
					i = event.item.count;
				} else {
					i = i - 1;
				}
				$('.owl-current').text(i);
				$('.owl-total').text(event.item.count);
			})
		}

	}
	owlPlugin();

	var counter = function() {
		
		$('.count-numbers').waypoint( function( direction ) {

			if( direction === 'down' && !$(this.element).hasClass('ut-animated') ) {

				var comma_separator_number_step = $.animateNumber.numberStepFactories.separator(',')
				$('.counter > span').each(function(){
					var $this = $(this),
					num = $this.data('number');
					$this.animateNumber(
					{
						number: num,
						numberStep: comma_separator_number_step
					}, 7000
					);
				});
				
			}

		} , { offset: '95%' } );

	}
	counter();

	var onePageNavigation = function() {
		var $nav = $('.site-nav');
		var navSelector = '.site-menu a[href^="#"], .site-mobile-menu .site-nav-wrap a[href^="#"]';
		var $navLinks = $(navSelector).filter(function() {
			var href = $(this).attr('href');
			return href && href.length > 1 && $(href).length;
		});

		if (!$navLinks.length) {
			return;
		}

		var getNavOffset = function() {
			return $nav.outerHeight() + 18;
		};

		var setActiveNav = function(id) {
			if (!id) {
				return;
			}

			$('.site-menu > li, .site-mobile-menu .site-nav-wrap > li').removeClass('active');
			$('.site-menu a[href="#' + id + '"], .site-mobile-menu .site-nav-wrap a[href="#' + id + '"]').each(function() {
				$(this).closest('li').addClass('active');
			});
		};

		var updateActiveSection = function() {
			var scrollPosition = $(window).scrollTop() + getNavOffset() + 10;
			var currentId = $navLinks.first().attr('href').slice(1);

			$navLinks.each(function() {
				var targetId = $(this).attr('href');
				var $target = $(targetId);

				if ($target.length && $target.offset().top <= scrollPosition) {
					currentId = targetId.slice(1);
				}
			});

			setActiveNav(currentId);
		};

		$('body').on('click', navSelector + ', .hero-actions a[href^="#"]', function(e) {
			var targetSelector = $(this).attr('href');
			var $target = $(targetSelector);

			if (!$target.length) {
				return;
			}

			e.preventDefault();

			$('html, body').stop().animate({
				scrollTop: Math.max($target.offset().top - getNavOffset(), 0)
			}, 650, 'swing');

			setActiveNav(targetSelector.slice(1));

			if ($('body').hasClass('offcanvas-menu')) {
				$('body').removeClass('offcanvas-menu');
				$('body').find('.js-menu-toggle').removeClass('active');
			}
		});

		$(window).on('scroll resize load', updateActiveSection);
		updateActiveSection();
	};
	onePageNavigation();
	
	if($('input[name="daterange"]').length) {
		$('input[name="daterange"]').daterangepicker();
	}
})
