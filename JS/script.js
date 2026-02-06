// Առաջադրանք 1
$(function(){
// $('#btn').click(function() {
//     let number = +$(this).text();
//     $(this).text(number + 1);

//     let r = Math.floor(Math.random() * 256);
//     let g = Math.floor(Math.random() * 256);
//     let b = Math.floor(Math.random() * 256);

//     let rgbColor = `rgb(${r}, ${g}, ${b})`;

//     $(this).css('background-color', rgbColor);
// });




// Առաջադրանք 2

    let students = ["Արամ Պողոսյան", "Անի Հակոբյան", "Կարեն Սարգսյան"];
    let text = "";
    for (let i = 0; i < students.length; i++) {
        text += "<h2>" + students[i] + "</h2>";
    }

    $("#container").html(text);

})