(function($) {
    "use strict";

    $(window).on('load', function() {
        $('#ensign-nivoslider-1').nivoSlider({
            effect: 'boxRainGrowReverse',
            slices: 15,
            boxCols: 8,
            boxRows: 4,
            animSpeed: 1000,
            pauseTime: 20000,
            startSlide: 0,
            directionNav: true,
            controlNav: true,
            controlNavThumbs: false,
            pauseOnHover: false,
            manualAdvance: false,
            prevText: 'Prev',
            nextText: 'Next',
            randomStart: false,
            beforeChange: function() {},
            afterChange: function() {},
            slideshowEnd: function() {},
            lastSlide: function() {},
            afterLoad: function() {}
        });
    });

})(jQuery);

