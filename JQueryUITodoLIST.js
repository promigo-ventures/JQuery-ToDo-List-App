$(document).ready(function(){

  $('#button').click(function(event){
    event.preventDefault()
    var toAdd = $('input[name=ListItem]').val()
    if (toAdd.trim() !== '') {
      $('ul').append('<li>'+toAdd+'</li>')
      $('input[name=ListItem]').val('')
    }
    $('ul').sortable();
  });
$(document).on('dblclick','li',function(){

  $(this).remove('strike').fadeOut('slow')
})

})