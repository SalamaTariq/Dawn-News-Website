function swapPic(){
    document.getElementById('befor').src="swap1.jpg"
}
function adds(){
    document.getElementById("img").className="hidden"
}

// Sports Article

let redMore=document.getElementById('redMore');
let extraText=document.getElementById('extraText');
redMore.onclick = (e)=>{
e.preventDefault();
    if(extraText.style.display==="none"){
        extraText.style.display="inline";
        redMore.textContent="Read Less"
    }
    else{
     extraText.style.display="none";
        redMore.textContent="Read More"   
    }
}

// Bussniss Article

let readMore=document.getElementById('readMore');
let extraPara=document.getElementById('extraPara');
readMore.onclick = (e)=>{
   e.preventDefault();
    if(extraPara.style.display==="none"){
        extraPara.style.display="inline";
        readMore.textContent="Read Less"
    }
    else{
     extraPara.style.display="none";
        readMore.textContent="Read More"   
    }
}

// Education Article

let readMor=document.getElementById('readMor');
let extraLine=document.getElementById('extraLine');
readMor.onclick = (e)=>{
     e.preventDefault();
    if(extraLine.style.display==="none"){
        extraLine.style.display="inline";
        readMor.textContent="Read Less"
    }
    else{
     extraLine.style.display="none";
        readMor.textContent="Read More"   
    }
}

// Hospital Artical

let read=document.getElementById('read');
let extraWord=document.getElementById('extraWord');
read.onclick = (e)=>{
    e.preventDefault();
    if(extraWord.style.display==="none"){
        extraWord.style.display="inline";
        read.textContent="Read Less"
    }
    else{
     extraWord.style.display="none";
        read.textContent="Read More"   
    }
}

// Politics Article

let reMo=document.getElementById('reMo');
let extraWording=document.getElementById('extraWording');
reMo.onclick = (e)=>{
     e.preventDefault();
    if(extraWording.style.display==="none"){
        extraWording.style.display="inline";
        reMo.textContent="Read Less"
    }
    else{
     extraWording.style.display="none";
        reMo.textContent="Read More"   
    }
}

// Mobile Article

let readM=document.getElementById('readM');
let extraParagraph=document.getElementById('extraParagraph');
readM.onclick = (e)=>{
       e.preventDefault();
    if(extraParagraph.style.display==="none"){
        extraParagraph.style.display="inline";
        readM.textContent="Read Less"
    }
    else{
     extraParagraph.style.display="none";
        readM.textContent="Read More"   
    }
}