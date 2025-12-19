

var count= 0;
$(".submit").click(function() {
    var age = $(".age").val();
    var movie = $(".movie").val();
    $(".results").show();
    $(".results").append("<p> You are " + age + " years old and you like movies that are " + movie + "</p>")
    count = count + 1;
    $(".counter").text("This quiz has been taken " + count + " times");
});

