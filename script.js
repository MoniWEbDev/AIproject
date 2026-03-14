let btn = document.querySelector("#btn")
let content = document.querySelector("#content")
let voice1= document.querySelector("#voice1")

// ye function mainly text se voice me converd karga //
function speak(text){
    let text_speak = new SpeechSynthesisUtterance(text)
   text_speak.rate=1
   text_speak.pitch=1
   text_speak.volume=1
   text_speak.lang = "hi-IN"
   window.speechSynthesis.speak(text_speak)

}

//wish karne ke liye function time ke baces me //
function wishMe(){
    let day =new Date()
   let  hours= day.getHours();
//    console.log( hours);
if(hours >=0 && hours<12){
    speak("gooood Morning Moni ")
}
else if(hours >= 12 && hours < 4 ){
    speak("good afternoon moni")
}
else{
    speak("good evening moni")
}
}

window.addEventListener('load',()=>{
    wishMe()
})
// ab ahm bolne ke liye speech recognistion ka use karenge//
 // ye besicly jo bhi ham bolte hei usko recognis karta hai or API ke form me array form me //
 //  data deta hai  jisse hm unko exicess kar sakte hai //

let speechRcognition = window.SpeechRecognition || window.webkitSpeechRecognition
// // ab ham variable ka object bana sakte hai //
let recognition  =new speechRcognition()
recognition.onresult=(event)=>{

    let currentIndex = event.resultIndex
  let transcript =  event.results[currentIndex][0].transcript
//ab hame butten me text likhwana hai to uske liye //
content.innerText= transcript

//ab jo ham bolenge uske hisab se wo jawab de to uske liye takecommand ye command ko lene ka kam karega//
            takeCommand(transcript.toLowerCase())
    // console.log(event);
}
btn.addEventListener("click", ()=>{
    recognition.start()
    btn.style.display="none"
    voice1.style.display="block"
})
//  recognition.start()

 function takeCommand(message){
       btn.style.display="flex"
        voice1.style.display="none"
if(message.includes("hello") || message.includes("hey")){
   speak("hello Mouni  what can i help you?")
}
else if(message.includes("who are you")){
    speak("i am virtual assistant , created by Mouni ")
}
else if(message.includes("open youtube")){
    speak("opening youtube")
    window.open("https://www.youtube.com/")
}
else if(message.includes("open google")){
    speak("opening google")
    window.open("https://www.google.com/")
}
else if(message.includes("open chat")){
    speak("opening chatgpt")
    window.open("https://chatgpt.com/")
}
else if(message.includes("open mail")){
    speak("opning gmail")
    window.open("https://mail.google.com/")
}
else if(message.includes("open gemini")){
    speak("opning gemini")
    window.open("https://gemini.google.com/")
}
else{
    speak(`this is what i found on internet regarding ${message.replace("shiryy", "") || message.replace("shiryyyy","")} `)
    window.open(`https://www.google.com/search?q=${message.replace("shiryy", "") || message.replace("shiryyyy","")} `, "_blanck")
}
   
}

// voice ke recarding wo hame google me sarch kar ke uska result 
// dikhne ke liye function











































































































































































































































































