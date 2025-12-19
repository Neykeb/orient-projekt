/*speichere alle 'button' Elemente in der var.*/ 
let alle_elemente = document.querySelectorAll('.button')

/*Alle Elemente (button) durchgehen und es bei jedem Durchgang knopf nennen. */
alle_elemente.forEach((knopf)=>{
    

    /*Hol dir zum aktuellen button (1. button1, 2. button2, 3. button3) bzw. 'knopf' das nächste Element drunter, in dem Fall <p> und speicher es in content. */
    let content = knopf.nextElementSibling

    /*nun führe zum aktuellen button eine Aktion durch, nämlich beim clicken drauf => die liste von allen Klassen durchgehen und schauen, ob 'open' enthalten ist, wenn nicht einfügen und den button öffnen, wenn nicht, entfernen und schließen. */
    knopf.addEventListener('click', function(){
        content.classList.toggle('open')
    })
})




    