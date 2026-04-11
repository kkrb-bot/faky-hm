window.onload = function() {
    var count01 = 3000;
    setTimeout(function () { $('#loading-wrapper').addClass('completed'); }, count01);
    var count02 = 5000;
    setTimeout(function () {
        $('body,html').stop().scrollTop(0);
        $('#omikuji-result').addClass('omikuji-display-none_on');
    },count02);
}

/* 1-oz */
function downloadImg1(){
    const url = './assets/images/omikuji/oz.png';
    const fileName = 'oz.png';
    if (window.navigator.msSaveOrOpenBlob) {
        let xhr = new XMLHttpRequest();
        xhr.open('GET', url);
        xhr.responseType = 'blob';
        xhr.onload = function () {
            if (xhr.status !== 200) {
                return false;
            }
            window.navigator.msSaveOrOpenBlob(xhr.response, fileName);
        }
        xhr.send();
    } else {
        let link = document.getElementById("download");
        link.href = url;
        link.download = fileName;
    }
}

/* 2-arthur */
function downloadImg2(){
    const url = './assets/images/omikuji/omikuji_arthur.png';
    const fileName = 'arthur.png';
    if (window.navigator.msSaveOrOpenBlob) {
        let xhr = new XMLHttpRequest();
        xhr.open('GET', url);
        xhr.responseType = 'blob';
        xhr.onload = function () {
            if (xhr.status !== 200) {
                return false;
            }
            window.navigator.msSaveOrOpenBlob(xhr.response, fileName);
        }
        xhr.send();
    } else {
        let link = document.getElementById("download");
        link.href = url;
        link.download = fileName;
    }
}

/* 3-cain */
function downloadImg3(){
    const url = './assets/images/omikuji/omikuji_cain.png';
    const fileName = 'cain.png';
    if (window.navigator.msSaveOrOpenBlob) {
        let xhr = new XMLHttpRequest();
        xhr.open('GET', url);
        xhr.responseType = 'blob';
        xhr.onload = function () {
            if (xhr.status !== 200) {
                return false;
            }
            window.navigator.msSaveOrOpenBlob(xhr.response, fileName);
        }
        xhr.send();
    } else {
        let link = document.getElementById("download");
        link.href = url;
        link.download = fileName;
    }
}

/* 4-riquet */
function downloadImg4(){
    const url = './assets/images/omikuji/omikuji_riquet.png';
    const fileName = 'riquet.png';

    if (window.navigator.msSaveOrOpenBlob) {
        let xhr = new XMLHttpRequest();
        xhr.open('GET', url);
        xhr.responseType = 'blob';
        xhr.onload = function () {
            if (xhr.status !== 200) {
                return false;
            }
            window.navigator.msSaveOrOpenBlob(xhr.response, fileName);
        }
        xhr.send();
    } else {
        let link = document.getElementById("download");
        link.href = url;
        link.download = fileName;
    }
}

/* 5-snow */
function downloadImg5(){
    const url = './assets/images/omikuji/omikuji_snow.png';
    const fileName = 'snow.png';

    if (window.navigator.msSaveOrOpenBlob) {
        let xhr = new XMLHttpRequest();
        xhr.open('GET', url);
        xhr.responseType = 'blob';
        xhr.onload = function () {
            if (xhr.status !== 200) {
                return false;
            }
            window.navigator.msSaveOrOpenBlob(xhr.response, fileName);
        }
        xhr.send();
    } else {
        let link = document.getElementById("download");
        link.href = url;
        link.download = fileName;
    }
}

/* 6-white */
function downloadImg6(){
    const url = './assets/images/omikuji/omikuji_white.png';
    const fileName = 'white.png';

    if (window.navigator.msSaveOrOpenBlob) {
        let xhr = new XMLHttpRequest();
        xhr.open('GET', url);
        xhr.responseType = 'blob';
        xhr.onload = function () {
            if (xhr.status !== 200) {
                return false;
            }
            window.navigator.msSaveOrOpenBlob(xhr.response, fileName);
        }
        xhr.send();
    } else {
        let link = document.getElementById("download");
        link.href = url;
        link.download = fileName;
    }
}

/* 7-mithra */
function downloadImg7(){
    const url = './assets/images/omikuji/omikuji_mithra.png';
    const fileName = 'mithra.png';

    if (window.navigator.msSaveOrOpenBlob) {
        let xhr = new XMLHttpRequest();
        xhr.open('GET', url);
        xhr.responseType = 'blob';
        xhr.onload = function () {
            if (xhr.status !== 200) {
                return false;
            }
            window.navigator.msSaveOrOpenBlob(xhr.response, fileName);
        }
        xhr.send();
    } else {
        let link = document.getElementById("download");
        link.href = url;
        link.download = fileName;
    }
}

/* 8-owen */
function downloadImg8(){
    const url = './assets/images/omikuji/omikuji_owen.png';
    const fileName = 'owen.png';

    if (window.navigator.msSaveOrOpenBlob) {
        let xhr = new XMLHttpRequest();
        xhr.open('GET', url);
        xhr.responseType = 'blob';
        xhr.onload = function () {
            if (xhr.status !== 200) {
                return false;
            }
            window.navigator.msSaveOrOpenBlob(xhr.response, fileName);
        }
        xhr.send();
    } else {
        let link = document.getElementById("download");
        link.href = url;
        link.download = fileName;
    }
}

/* 9-bradley */
function downloadImg9(){
    const url = './assets/images/omikuji/omikuji_bradley.png';
    const fileName = 'bradley.png';
    if (window.navigator.msSaveOrOpenBlob) {
        let xhr = new XMLHttpRequest();
        xhr.open('GET', url);
        xhr.responseType = 'blob';
        xhr.onload = function () {
            if (xhr.status !== 200) {
                return false;
            }
            window.navigator.msSaveOrOpenBlob(xhr.response, fileName);
        }
        xhr.send();
    } else {
        let link = document.getElementById("download");
        link.href = url;
        link.download = fileName;
    }
}

/* 10-faust */
function downloadImg10(){
    const url = './assets/images/omikuji/omikuji_faust.png';
    const fileName = 'faust.png';
    if (window.navigator.msSaveOrOpenBlob) {
        let xhr = new XMLHttpRequest();
        xhr.open('GET', url);
        xhr.responseType = 'blob';
        xhr.onload = function () {
            if (xhr.status !== 200) {
                return false;
            }
            window.navigator.msSaveOrOpenBlob(xhr.response, fileName);
        }
        xhr.send();
    } else {
        let link = document.getElementById("download");
        link.href = url;
        link.download = fileName;
    }
}

/* 11-shino */
function downloadImg11(){
    const url = './assets/images/omikuji/omikuji_shino.png';
    const fileName = 'shino.png';
    if (window.navigator.msSaveOrOpenBlob) {
        let xhr = new XMLHttpRequest();
        xhr.open('GET', url);
        xhr.responseType = 'blob';
        xhr.onload = function () {
            if (xhr.status !== 200) {
                return false;
            }
            window.navigator.msSaveOrOpenBlob(xhr.response, fileName);
        }
        xhr.send();
    } else {
        let link = document.getElementById("download");
        link.href = url;
        link.download = fileName;
    }
}

/* 12-heathcliff */
function downloadImg12(){
    const url = './assets/images/omikuji/omikuji_heathcliff.png';
    const fileName = 'heathcliff.png';
    if (window.navigator.msSaveOrOpenBlob) {
        let xhr = new XMLHttpRequest();
        xhr.open('GET', url);
        xhr.responseType = 'blob';
        xhr.onload = function () {
            if (xhr.status !== 200) {
                return false;
            }
            window.navigator.msSaveOrOpenBlob(xhr.response, fileName);
        }
        xhr.send();
    } else {
        let link = document.getElementById("download");
        link.href = url;
        link.download = fileName;
    }
}

/* 13-nero */
function downloadImg13(){
    const url = './assets/images/omikuji/omikuji_nero.png';
    const fileName = 'nero.png';
    if (window.navigator.msSaveOrOpenBlob) {
        let xhr = new XMLHttpRequest();
        xhr.open('GET', url);
        xhr.responseType = 'blob';
        xhr.onload = function () {
            if (xhr.status !== 200) {
                return false;
            }
            window.navigator.msSaveOrOpenBlob(xhr.response, fileName);
        }
        xhr.send();
    } else {
        let link = document.getElementById("download");
        link.href = url;
        link.download = fileName;
    }
}

/* 14-shylock */
function downloadImg14(){
    const url = './assets/images/omikuji/omikuji_shylock.png';
    const fileName = 'shylock.png';
    if (window.navigator.msSaveOrOpenBlob) {
        let xhr = new XMLHttpRequest();
        xhr.open('GET', url);
        xhr.responseType = 'blob';
        xhr.onload = function () {
            if (xhr.status !== 200) {
                return false;
            }
            window.navigator.msSaveOrOpenBlob(xhr.response, fileName);
        }
        xhr.send();
    } else {
        let link = document.getElementById("download");
        link.href = url;
        link.download = fileName;
    }
}

/* 15-murr */
function downloadImg15(){
    const url = './assets/images/omikuji/omikuji_murr.png';
    const fileName = 'murr.png';
    if (window.navigator.msSaveOrOpenBlob) {
        let xhr = new XMLHttpRequest();
        xhr.open('GET', url);
        xhr.responseType = 'blob';
        xhr.onload = function () {
            if (xhr.status !== 200) {
                return false;
            }
            window.navigator.msSaveOrOpenBlob(xhr.response, fileName);
        }
        xhr.send();
    } else {
        let link = document.getElementById("download");
        link.href = url;
        link.download = fileName;
    }
}

/* 16-chloe */
function downloadImg16(){
    const url = './assets/images/omikuji/omikuji_chloe.png';
    const fileName = 'chloe.png';
    if (window.navigator.msSaveOrOpenBlob) {
        let xhr = new XMLHttpRequest();
        xhr.open('GET', url);
        xhr.responseType = 'blob';
        xhr.onload = function () {
            if (xhr.status !== 200) {
                return false;
            }
            window.navigator.msSaveOrOpenBlob(xhr.response, fileName);
        }
        xhr.send();
    } else {
        let link = document.getElementById("download");
        link.href = url;
        link.download = fileName;
    }
}

/* 17-rustica */
function downloadImg17(){
    const url = './assets/images/omikuji/omikuji_rustica.png';
    const fileName = 'rustica.png';
    if (window.navigator.msSaveOrOpenBlob) {
        let xhr = new XMLHttpRequest();
        xhr.open('GET', url);
        xhr.responseType = 'blob';
        xhr.onload = function () {
            if (xhr.status !== 200) {
                return false;
            }
            window.navigator.msSaveOrOpenBlob(xhr.response, fileName);
        }
        xhr.send();
    } else {
        let link = document.getElementById("download");
        link.href = url;
        link.download = fileName;
    }
}

/* 18-figaro */
function downloadImg18(){
    const url = './assets/images/omikuji/omikuji_figaro.png';
    const fileName = 'figaro.png';
    if (window.navigator.msSaveOrOpenBlob) {
        let xhr = new XMLHttpRequest();
        xhr.open('GET', url);
        xhr.responseType = 'blob';
        xhr.onload = function () {
            if (xhr.status !== 200) {
                return false;
            }
            window.navigator.msSaveOrOpenBlob(xhr.response, fileName);
        }
        xhr.send();
    } else {
        let link = document.getElementById("download");
        link.href = url;
        link.download = fileName;
    }
}

/* 19-rutile */
function downloadImg19(){
    const url = './assets/images/omikuji/omikuji_rutile.png';
    const fileName = 'rutile.png';
    if (window.navigator.msSaveOrOpenBlob) {
        let xhr = new XMLHttpRequest();
        xhr.open('GET', url);
        xhr.responseType = 'blob';
        xhr.onload = function () {
            if (xhr.status !== 200) {
                return false;
            }
            window.navigator.msSaveOrOpenBlob(xhr.response, fileName);
        }
        xhr.send();
    } else {
        let link = document.getElementById("download");
        link.href = url;
        link.download = fileName;
    }
}

/* 20-lennox */
function downloadImg20(){
    const url = './assets/images/omikuji/omikuji_lennox.png';
    const fileName = 'lennox.png';
    if (window.navigator.msSaveOrOpenBlob) {
        let xhr = new XMLHttpRequest();
        xhr.open('GET', url);
        xhr.responseType = 'blob';
        xhr.onload = function () {
            if (xhr.status !== 200) {
                return false;
            }
            window.navigator.msSaveOrOpenBlob(xhr.response, fileName);
        }
        xhr.send();
    } else {
        let link = document.getElementById("download");
        link.href = url;
        link.download = fileName;
    }
}

/* 21-mitile */
function downloadImg21(){
    const url = './assets/images/omikuji/omikuji_mitile.png';
    const fileName = 'mitile.png';
    if (window.navigator.msSaveOrOpenBlob) {
        let xhr = new XMLHttpRequest();
        xhr.open('GET', url);
        xhr.responseType = 'blob';
        xhr.onload = function () {
            if (xhr.status !== 200) {
                return false;
            }
            window.navigator.msSaveOrOpenBlob(xhr.response, fileName);
        }
        xhr.send();
    } else {
        let link = document.getElementById("download");
        link.href = url;
        link.download = fileName;
    }
}
