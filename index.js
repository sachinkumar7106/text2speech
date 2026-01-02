window.speechSynthesis.cancel();

let speech=new SpeechSynthesisUtterance();

let voices=[];
let voiceSelect=document.querySelector("select");
window.speechSynthesis.onvoiceschanged=()=>{
    voices=window.speechSynthesis.getVoices();
    speech.voice=voices[0];
    voices.forEach((voice,i)=>{
        voiceSelect.options[i]=new Option(voice.name,i);
    })
}

voiceSelect.addEventListener("change",()=>{
    window.speechSynthesis.cancel();
    speech.voice=voices[voiceSelect.value]
})

document.querySelector("button").addEventListener("click",()=>{
    window.speechSynthesis.cancel();
    speech.text=document.querySelector("textarea").value;
    window.speechSynthesis.speak(speech);
})