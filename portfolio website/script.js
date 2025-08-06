const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});

document.querySelectorAll(".elem").forEach(function(elem){
    var rotate = 0;
    var diffrot = 0;

     elem.addEventListener("mouseleave",function(pos){
       gsap.to(elem.querySelector("img"),{
        opacity:0,
        ease: Power3,
       duration:.5
        
        
       });
    });

    elem.addEventListener("mousemove",function(pos){
       var diff = pos.clientY-elem.getBoundingClientRect().top;
       diffrot = pos.clientX - rotate;
       rotate = pos.clientX;

       gsap.to(elem.querySelector("img"),{
        opacity:1,
        ease:Power3,
        top:diff,
        left:pos.clientX,
        rotate:gsap.utils.clamp(-20,20,diffrot)
        
       });
    });

    
});

function firstpageanim(){
     var t1 = gsap.timeline();
     
     t1.from("#nav",{
        y: -10,
        opacity:0,
        duration:2,
        ease:Expo.easeInOut
     })

     t1.to(".boundingele",{
        y:0,
        ease:Expo.easeInOut,
        duration:1.5,
        delay:-1,
        stagger:.3
     })
     t1.from("#footerdiv",{
         y: -10,
        opacity:0,
        duration:2,
        delay:-1,
        ease:Expo.easeInOut
     })
}

var timeout = 0;
function flattencircle()
{
    var xscale = 1;
    var yscale = 1;

    var xprev = 0;
    var yprev = 0;
    window.addEventListener('mousemove',function(pos){
        clearTimeout(timeout)
         xscale = gsap.utils.clamp(.8,1.2, pos.clientX-xprev)
         yscale= gsap.utils.clamp(.8,1.2, pos.clientY-yprev)

        xprev= pos.clientX;
        yprev= pos.clientY;

        circlemousefollwer(xscale,yscale);
        timeout = setTimeout(function(){
            document.querySelector('#minicirle').style.transform = `translate(${pos.clientX}px,${pos.clientY}px) scale(1,1)`
        },100)
    })    
}


function circlemousefollwer(xscale, yscale)
{
    window.addEventListener('mousemove',function(pos)
{
    document.querySelector('#minicirle').style.transform = `translate(${pos.clientX}px,${pos.clientY}px) scale(${xscale}, ${yscale})`
})
}

flattencircle();
firstpageanim();
circlemousefollwer();