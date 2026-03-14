
function scrollToSection(){

document.getElementById("about").scrollIntoView({
behavior:"smooth"
})

}


var typed = new Typed(".typing",{

strings:[
"AI / ML Student",
"Machine Learning Developer",
"Python Programmer",
"Future AI Engineer"
],

typeSpeed:80,
backSpeed:50,
loop:true

})


particlesJS("particles-js",{

particles:{

number:{value:80},

color:{value:"#00f5ff"},

size:{value:3},

line_linked:{

enable:true,

distance:150,

color:"#00f5ff"

}

}

})
