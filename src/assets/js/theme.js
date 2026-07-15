var App = function () {
    "use strict";
    return {
        initPage: function()
        {

            //sidebar menu profile options
            $(".profile-options-open").on("click", function(){
                $(".profile-options-container").slideDown('1000');
            });

            $(".profile-options-close").on("click", function(){
                $(".profile-options-container").slideUp('1000');

                $('.profile-main .image, .profile-main .name, .profile-main .position').addClass("animated zoomIn").one('webkitAnimationEnd mozAnimationEnd MSAnimationEnd oanimationend animationend', function(){
                    $(this).removeClass("animated zoomIn")

                });
            });


            //live progress bar
            var $pb1 = $('#progress-live-1 .progress .progress-bar');
            $('#progress-live-1 #start-progress-1').on('click', function() {
                $pb1.attr('data-transitiongoal', $pb1.attr('data-transitiongoal-backup'));
                $pb1.progressbar().progressbar();
            });

            var $pb2 = $('#progress-live-2 .progress .progress-bar');
            $('#progress-live-2 #start-progress-2').on('click', function() {

                $pb2.attr('data-transitiongoal', $pb2.attr('data-transitiongoal-backup'));
                $pb2.progressbar().progressbar({display_text: 'fill'});
            });

            $('#reset-progress-1').on('click', function() {
                $('#progress-live-1 .progress-bar').attr('data-transitiongoal', 0).progressbar();
            });

            $('#reset-progress-2').on('click', function() {
                $('#progress-live-2 .progress-bar').attr('data-transitiongoal', 0).progressbar();
            });

            //Tooltipster
            $('.tooltip-fullscreen').on('click', function() {
                if($(this).hide()) {
                    $('body').fullscreen();
                    $('.tooltip-resize-fullscreen').show();
                }
            });

            $('.tooltip-resize-fullscreen').on('click', function() {

                if($(this).hide()) {
                    $.fullscreen.exit();
                    $('.tooltip-fullscreen').show();
                }
            });

            $(".btn-menu-grid").on('click', function() {

                var $icongrid = $(this).children();

                var style = document.documentElement.style;

                if (
                    style.webkitTransition !== undefined ||
                    style.MozTransition !== undefined ||
                    style.OTransition !== undefined ||
                    style.MsTransition !== undefined ||
                    style.transition !== undefined
                )
                {

                    $( "#grid-menu" ).toggleClass( "clicked", function(){
                        if($(this).hasClass('clicked')) {
                            $(this).show();
                            $(this).addClass("animated slideInDown").one('webkitAnimationEnd mozAnimationEnd MSAnimationEnd oanimationend animationend', function(){

                                $(this).removeClass("animated slideInDown");

                                $('html, body').animate({
                                    scrollTop: $(this).offset().top - 200
                                }, 1000);

                                $icongrid.addClass("fg-red");

                            });
                        }else{
                            $(this).addClass("animated slideOutUp").one('webkitAnimationEnd mozAnimationEnd MSAnimationEnd oanimationend animationend', function(){

                                $(this).removeClass("animated slideOutUp");
                                $(this).hide();
                                $icongrid.removeClass("fg-red");
                            });
                        }
                    } );

                }else{
                    $( "#grid-menu" ).toggleClass( "clicked", function(){
                        if($(this).hasClass('clicked')) {

                            $(this).show();

                            $('html, body').animate({
                                scrollTop: $(this).offset().top - 200
                            }, 1000);

                            $icongrid.addClass("fg-red");

                        }else{

                            $(this).hide();
                            $icongrid.removeClass("fg-red");
                        }
                    });
                }
            });

            //check browser support transition
            var style = document.documentElement.style;
            if (
                    style.webkitTransition !== undefined ||
                    style.MozTransition !== undefined ||
                    style.OTransition !== undefined ||
                    style.MsTransition !== undefined ||
                    style.transition !== undefined
            ){
            }else{
                $(".no-support-transition").text("Sorry, your browser is not transition supported you cannot use this feature.");
            }
        },

        initRightSideBar: function() {

            $(".right-sidebar-panel-content").niceScroll({
                cursorcolor: "rgb(231, 231, 231)",
                cursorborder: "0px solid #fff",
                cursorborderradius: "0px",
                cursorwidth: "3px"
            });

            $("#right-sidebar .right-sidebar-list").niceScroll({
                cursorcolor: "rgb(231, 231, 231)",
                cursorborder: "0px solid #fff",
                cursorborderradius: "0px",
                cursorwidth: "3px"
            });

            //auto click the sidebar toggles if opened
            $(window).resize(function(){

                if($("html").outerWidth() <= 750) {

                    if($("#sidebar").hasClass("show-left-bar-mobile")) {
                        $("#sidebar").removeClass("show-left-bar-mobile");
                    }

                    if($("#sidebar").hasClass("hide-left-bar")) {
                        $("#sidebar").removeClass("hide-left-bar");
                    }

                    if(!$("#right-sidebar").hasClass("hide-right-bar-notifications")) {
                        $("#right-sidebar").addClass("hide-right-bar-notifications");
                    }

                    if($("#main-content").hasClass("merge-right-sidebar-notifications")) {
                        $("#main-content").removeClass("merge-left merge-right-sidebar-notifications");
                    }
                }
                //Fixing Issue: 09-25-15
                if($("html").outerWidth() >= 768) {
                    if($("#main-content").hasClass("merge-left") && !$("#main-content").hasClass("merge-right-sidebar-notifications") && !$("#sidebar").hasClass("hide-left-bar")) {
                        $("#main-content").removeClass("merge-left");
                    }
                }
            });

            $('.top-page-header .toggle-right-sidebar span').on('click', function() {


                if($("#right-sidebar").hasClass("hide-right-bar-notifications")) {

                    $(".btn-bottom-right-sidebar-close").fadeIn("fast"); //show the button close for sidebar notifications

                    //insert class to left sidebar
                    if(!$("#sidebar").hasClass('hide-left-bar')) {

                        $("#sidebar").addClass("hide-left-bar");
                        $("#main-content").addClass("merge-left");

                        if($("html").outerWidth() <= 750) {
                            if($('#sidebar').hasClass('show-left-bar-mobile')) {
                                $('#sidebar').removeClass("show-left-bar-mobile");
                            }
                        }

                    }else{
                        if($("html").outerWidth() <= 750) {
                            if($('#sidebar').hasClass('show-left-bar-mobile')) {
                                $('#sidebar').removeClass("show-left-bar-mobile");
                            }
                        }
                    }
                    $("#right-sidebar").removeClass("hide-right-bar-notifications");

                    $("#right-sidebar").addClass(" animated fadeInRight").one('webkitAnimationEnd mozAnimationEnd MSAnimationEnd oanimationend animationend', function(){
                        $(this).removeClass(" animated fadeInRight");
                    });

                    $("#main-content").addClass("merge-right-sidebar-notifications");

                    $(this).removeClass("fa-outdent");
                    $(this).addClass("fa-indent");

                }else{

                    $(".btn-bottom-right-sidebar-close").fadeOut("fast"); //hide the button close for sidebar notifications

                    //remove class to left sidebar
                    if($("#sidebar").hasClass('hide-left-bar')) {
                        $("#sidebar").removeClass("hide-left-bar");
                        $("#main-content").removeClass("merge-left");
                    }

                    $("#right-sidebar").addClass("hide-right-bar-notifications");

                    $("#right-sidebar").addClass(" animated fadeOutRight").one('webkitAnimationEnd mozAnimationEnd MSAnimationEnd oanimationend animationend', function(){
                        $(this).removeClass(" animated fadeOutRight");
                    });

                    $("#main-content").removeClass("merge-right-sidebar-notifications");

                    $(this).removeClass("fa-indent");
                    $(this).addClass("fa-outdent");
                }

            });

            $(".btn-bottom-right-sidebar-close").on("click", function(){

                $(this).fadeOut("fast"); //hide the button close for sidebar notifications
                //remove class to left sidebar
                if($("#sidebar").hasClass('hide-left-bar')) {
                    $("#sidebar").removeClass("hide-left-bar");
                    $("#main-content").removeClass("merge-left");
                }

                $("#right-sidebar").addClass("hide-right-bar-notifications");

                $("#right-sidebar").addClass(" animated fadeOutRight").one('webkitAnimationEnd mozAnimationEnd MSAnimationEnd oanimationend animationend', function(){
                    $(this).removeClass(" animated fadeOutRight");
                });

                $("#main-content").removeClass("merge-right-sidebar-notifications");

                $('.top-page-header .toggle-right-sidebar span').removeClass("fa-indent");
                $('.top-page-header .toggle-right-sidebar span').addClass("fa-outdent");

            });
        },

        //Left sidebar navigation
        initLeftSideBar: function() {
            if ($.fn.dcAccordion) {
                $('#nav-accordion').dcAccordion({
                    eventType: 'click',
                    autoClose: true,
                    saveState: true,
                    disableLink: true,
                    speed: 'slow',
                    showCount: false,
                    autoExpand: true,
                    classExpand: 'dcjq-current-parent'
                });
            }

            $(".leftside-navigation .sub-menu > a").on('click', function() {
                var o = ($(this).offset());
                var diff = 80 - o.top;
                if (diff > 0)
                    $(".leftside-navigation").scrollTo("-=" + Math.abs(diff), 500);
                else
                    $(".leftside-navigation").scrollTo("+=" + Math.abs(diff), 500);
            });

            $('.right-sidebar-toggle-box .fa-bars').on('click', function(e) {

                $('#main-content-right').toggleClass('merge-right');
                $('#right-sidebar').toggleClass('hide-right-sidebar');
                e.stopPropagation();
            });

            $('.sidebar-toggle-box .fa-bars').on('click', function(e) {

                $(".leftside-navigation-scroll").niceScroll({
                    cursorcolor: "#1FB5AD",
                    cursorborder: "0px solid #fff",
                    cursorborderradius: "0px",
                    cursorwidth: "3px"
                });

                if(!$("#right-sidebar").hasClass("hide-right-bar-notifications")) {
                    $('#right-sidebar').addClass('hide-right-bar-notifications');
                    $('#main-content').removeClass('merge-right-sidebar-notifications');
                }

                $('#sidebar').toggleClass('hide-left-bar show-left-bar-mobile');
                if ($('#sidebar').hasClass('hide-left-bar')) {
                    $(".leftside-navigation-scroll").getNiceScroll().hide();
                }

                $(".leftside-navigation-scroll").getNiceScroll().show();
                $('#main-content').toggleClass('merge-left');

                e.stopPropagation();

                if ($('#container').hasClass('open-right-panel')) {
                    $('#container').removeClass('open-right-panel')
                }
                if ($('.header').hasClass('merge-header')) {
                    $('.header').removeClass('merge-header')
                }
                $(".btn-bottom-right-sidebar-close").fadeOut("fast"); //show the button close for sidebar notifications

            });

            $(".rightside-navigation").niceScroll({
                cursorcolor: "rgba(76, 81, 86, .2)",
                cursorborder: "0px solid #fff",
                cursorborderradius: "0px",
                cursorwidth: "3px"
            });
            $('.toggle-right-box .fa-bars').on('click', function(e) {

                $('#container').toggleClass('open-right-panel');
                $('.right-sidebar').toggleClass('open-right-bar');
                $('.header').toggleClass('merge-header');

                e.stopPropagation();
            });

            $('.header,#main-content,#sidebar').on('click', function() {
                if ($('#container').hasClass('open-right-panel')) {
                    $('#container').removeClass('open-right-panel')
                }
                if ($('.right-sidebar').hasClass('open-right-bar')) {
                    $('.right-sidebar').removeClass('open-right-bar')
                }

                if ($('.header').hasClass('merge-header')) {
                    $('.header').removeClass('merge-header')
                }


            });
        },

        //Panels
        initPanels: function() {

            if (!$().sortable) {
                return;
            }
            $('.sortable').sortable({
                connectWith: '.sortable',
                item: '.c_panel',
                cursor: 'move',
                helper: 'original',
                revert: true,
                placeholder: 'panel-placeholder',
                forcePlaceholderSize: true,
                opacity: 0.8,
                //axis: 'x',
                sortAnimateDuration: 400,
                sortAnimate: true,
                stop: function(event, ui){
                    var sortorder='';
                    $('.column').each(function(){
                        var itemorder=$(this).sortable('toArray');
                        var columnId=$(this).attr('id');
                        sortorder+=columnId+'='+itemorder.toString()+'&';
                    });
                    $(".sortable-panel-json-generated pre").html('Sort Order Result: '+JSON.stringify(sortorder));
                    /*Pass sortorder variable to server using ajax to save state*/
                }
            })
            $(".column").disableSelection();

            //panel scoller for fixed height
            $(".c_panel .scroller").niceScroll({
                cursorcolor: "#ddd",
                cursorborder: "0px solid #fff",
                cursorborderradius: "0px",
                cursorwidth: "5px"
            });

            $('.full-screen').on('click', function() {
                var c_panel = $(this).closest('div.c_panel');

                if(c_panel.attr('style')) {
                    c_panel.removeAttr('style');
                    $(this).find('span[class=icon-size-actual]').remove();
                    $(this).html('<span class="icon-size-fullscreen"></span>');
                }else{
                    $(this).find('span[class=icon-size-fullscreen]').remove();
                    $(this).html('<span class="icon-size-actual"></span>');
                    c_panel.css({
                        'position':'fixed',
                        'top':0,
                        'left':0,
                        width: '100%',
                        height: '100%',
                        'z-index':10000
                    });
                }

            });

            /** Collapse box function **/
            $('.collapse-link').on('click', function() {
                var c_panel = $(this).closest('div.c_panel');
                var button = $(this).find('i');
                var content = c_panel.find('div.c_content');
                content.slideToggle(200);
                (c_panel.hasClass('fixed_height_390') ? c_panel.toggleClass('').toggleClass('fixed_height_390') : '');
                (c_panel.hasClass('fixed_height_320') ? c_panel.toggleClass('').toggleClass('fixed_height_320') : '');
                button.toggleClass('fa-chevron-up').toggleClass('fa-chevron-down');
                setTimeout(function () {
                    c_panel.resize();
                }, 50);
            });

            // Close box function
            $('.close-link').on('click', function() {
                var content = $(this).closest('div.c_panel');
                content.remove();
            });

            $(".c_panel .overlay").append('<img src=../assets/images/loader.gif" class="loading-overlay">');
            //check if panel has tab inside  addclass unpadding
            $(".c_panel [class*='line-tabs bottom pull-left']").parent().parent().find(".tab-content").addClass('unpadding');
        },

        initSlimScroll: function() {
            if ($.fn.slimScroll) {
                $('.event-list').slimscroll({
                    height: '305px',
                    wheelStep: 20
                });
                $('.conversation-list').slimscroll({
                    height: '360px',
                    wheelStep: 35
                });
                $('.to-do-list').slimscroll({
                    height: '300px',
                    wheelStep: 35
                });
            }
        },


        initMenuSelected: function(){
            $( "ul.sub li a.active" ).closest( "ul" ).show().parent().children().addClass('active');

            var pathname = window.location.pathname;

            var hostname = window.location.hostname;

            var protocol = window.location.protocol;

            var arr_pathname = pathname.split("/");
            var last_value =  arr_pathname[arr_pathname.length-1];

            if(pathname.slice(-1) != "/") {

                if(last_value != "index.php") {

                    if($(".leftside-navigation").length && $(".leftside-navigation").find("a[href='"+protocol+"//"+hostname+""+pathname+"']").parent().html() !== undefined) {
                        $(".leftside-navigation").animate({
                            scrollTop: $('.leftside-navigation li>a.active').offset().top
                        }, 1000);
                    }
                }
            }
        },



    };

}();


/** Global variable of background colors **/
var bgEmerald       = "#2ECC71",
bgEmerald1          = "#86F7B6",
bgEmerald2          = "#77F2AB",
bgEmerald3          = "#61E89B",
bgEmerald4          = "#4EDE8B",
bgEmeraldHover      = "#27AE60",
bgWhite             = "#ffffff",
bgTorquoise         = "#1ABC9C",
bgTorquoise1        = "#7AF5DD",
bgTorquoise2        = "#5FEDD1",
bgTorquoise3        = "#4BEBCB",
bgTorquoise4        = "#31DEBC",
bgTorquoiseHover    = "#16A085",

bgPeterRiver        = "#3498DB",
bgPeterRiverHover   = "#2980B9",
bgAmethyst          = "#9B59B6",
bgAmethystHover     = "#8E44AD",
bgAsphalt           = "#34495E",
bgAsphaltHover      = "#2C3E50",
bgSunFlower         = "#F1C40F",
bgSunFlowerHover    = "#F39C12",
bgCarrot            = "#E67E22",
bgCarrotHover       = "#D35400",
bgAlizarin          = "#E74C3C",
bgAlizarinHover     = "#C0392B",
bgClouds            = "#ECF0F1",
bgCloudsHover       = "#BDC3C7",
bgConcrete          = "#95A5A6",
bgConcreteHover     = "#7F8C8D",
bgPrimary           = "#337ab7",
bgInfo              = "#5bc0de",
bgSuccess           = "#5cb85c",
bgWarning           = "#f0ad4e",
bgDanger            = "#d9534f";


