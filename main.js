function setimageProperties(img) {
    img.src = 'https://cutt37.is-a.dev/src/Loli';
    img.id = 'fixed-image';

    img.style.position = 'fixed';
    img.style.pointerEvents = 'none';

    img.style.right = '8px';
    img.style.bottom = '8px';

    img.style.height = '75vh';
    img.style.opacity = '0.8';

}

function setimageAnimation(img) {
    const details = document.getElementsByTagName('details');
    const keyframes = [
        { transform: 'translateY(0)', offset: 0 },
        { transform: 'translateY(-45px)', offset: .3 },
        { transform: 'translateY(-60px)', offset: .6 },
        { transform: 'translateY(-45px)', offset: .8 },
        { transform: 'translateY(-20px)', offset: .9 },
        { transform: 'translateY(0)', offset: 1 }
    ]

    const others = { duration: 500, easing: 'ease-out' }
    
    Array.from(details).forEach(details => {
        details.onclick = function () { img.animate( keyframes, others ) }
    })

}

function landscapeUI(img) {
    document.body.style.maxWidth = '1024px';
    document.body.style.marginInline = 'auto';
    document.body.style.paddingInline = '8px';

    img.style.right =
        getComputedStyle(document.body).marginRight;
    
}

function portraitUI(img) {
    document.documentElement.style.zoom = "75%";
    img.style.height = '85vh';

}


function init() {
    const img = document.createElement('img');   
    const mobile = /Mobile|Android|iPhone/i.test(navigator.userAgent);

    setimageProperties(img)
    setimageAnimation(img)

    mobile ? portraitUI(img) : landscapeUI(img)

    window.onresize = function () {
        img.style.right =
            getComputedStyle(document.body).marginRight;
        
    }

    document.body.appendChild(img);
    document.body.style.display = 'block';
    document.body.style.height = '95vh';
}

window.addEventListener('DOMContentLoaded', init)
