function allerSurprise(){

    window.location.href="surprise.html";
    
    }
    
    function repondre(){
    
    window.open("https://wa.me/2250747786684?text=J'ai%20vu%20ta%20surprise%20et%20elle%20m'a%20fait%20sourire%20❤️");
    
    }
    
    function lancerCoeurs(){
    
    setInterval(function(){
    
    var coeur=document.createElement("div");
    
    coeur.className="heart";
    
    coeur.innerHTML="❤️";
    
    coeur.style.left=Math.random()*100+"vw";
    
    coeur.style.fontSize=(Math.random()*20+20)+"px";
    
    document.body.appendChild(coeur);
    
    setTimeout(function(){
    
    coeur.remove();
    
    },6000);
    
    },300);
    
    }