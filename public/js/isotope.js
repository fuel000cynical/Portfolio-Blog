// Solution working for a multiple buttons checked at a time
// https://codepen.io/desandro/pen/JGKyrY
//
var $blogposts = $('#blogposts');
$blogposts.css('visibility', 'hidden');
$(window).on('load', function() {
    $blogposts.isotope({
        itemSelector: '.col',
        getSortData: { date: '[data-date] parseInt' },
        sortBy: 'date',
        sortAscending: false
    });
    $blogposts.css('visibility', 'visible');
});
var $checkboxes = $('#filters input');

$checkboxes.change( function() {
    var inclusives = [];
    $checkboxes.each( function( i, elem ) {
      if ( elem.checked ) {
        inclusives.push( elem.id );
      }
    });
    var filterValue = inclusives.length ? inclusives.join(', ') : '*';
    $blogposts.isotope({ filter: filterValue, sortBy: 'date', sortAscending: false })
});

// Solution working for a single button checked at a time
// https://codepen.io/desandro/pen/lxzDA
//
// var $blogposts = $('#blogposts'); 
// $blogposts.isotope({
//   itemSelector : '.col'
// }); 
// $('#filters').on( 'click', 'button', function() {
//     var selector = $(this).attr('data-filter');
//     $blogposts.isotope({ filter: selector });
//     return false;
// });
// $('.button-group').each( function( i, buttonGroup ) {
//     var $buttonGroup = $( buttonGroup );
//     $buttonGroup.on( 'click', 'button', function() {
//       $buttonGroup.find('.is-checked').removeClass('is-checked');
//       $( this ).addClass('is-checked');
//     });
// });