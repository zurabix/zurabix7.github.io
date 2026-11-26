$(document).ready(function(){
    console.log("Слайдер инициализирован");

    $('.slider').slick({
        // Основные настройки
        infinite: true,      // Бесконечная прокрутка (зацикленная)
        slidesToShow: 3,     // Показывать 3 слайда одновременно
        slidesToScroll: 1,   // Прокручивать по одному слайду за клик
        arrows: true,        // Включить стрелки (влево/вправо)
        dots: true,          // Включить пейджер (точки внизу)
        
        // Настройки адаптивности (Responsive)
        responsive: [
            {
                breakpoint: 768, // Для экранов меньше 768px (смартфоны и планшеты)
                settings: {
                    slidesToShow: 1, // Показывать только 1 слайд
                    slidesToScroll: 1
                }
            }
        ]
    });
});