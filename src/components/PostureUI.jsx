import axios from "axios"
import { useState } from "react"

function PostureUI(){

const [running,setRunning] = useState(false)
const [hoverStart,setHoverStart] = useState(false)
const [hoverStop,setHoverStop] = useState(false)
const [popup,setPopup] = useState("")

const startAI = async ()=>{
await axios.post("http://localhost:4000/start")
setRunning(true)
setPopup("Camera Started Successfully")
setTimeout(()=>{
setPopup("")
},3000)
}

const stopAI = async ()=>{
await axios.post("http://localhost:4000/stop")
setRunning(false)
setPopup("Camera Stopped")
setTimeout(()=>{
setPopup("")
},3000)
}

return(

<div style={styles.page}>

{popup && (
<div style={styles.popup}>
{popup}
</div>
)}

<div style={styles.card}>

<h1 style={styles.title}>AI Posture Detection</h1>

<p style={styles.subtitle}>
Maintain a healthy sitting posture
</p>

<div style={styles.cameraBox}>

{running ? (
<img src="http://localhost:5000/video" style={styles.video} />
) : (
<div style={styles.placeholder}>
Camera Preview
</div>
)}

</div>

<div style={styles.statusContainer}>

<span
style={{
...styles.statusDot,
backgroundColor: running ? "#00ff7f" : "#ff4d4d"
}}
></span>

<span style={styles.statusText}>
{running ? "AI Running" : "AI Stopped"}
</span>

</div>

<div style={styles.buttonContainer}>

<button

style={{
...styles.startBtn,
transform: hoverStart ? "scale(1.08)" : "scale(1)",
boxShadow: hoverStart ? "0 5px 15px rgba(0,0,0,0.3)" : "none"
}}

onMouseEnter={()=>setHoverStart(true)}
onMouseLeave={()=>setHoverStart(false)}
onClick={startAI}

>
Start
</button>

<button

style={{
...styles.stopBtn,
transform: hoverStop ? "scale(1.08)" : "scale(1)",
boxShadow: hoverStop ? "0 5px 15px rgba(0,0,0,0.3)" : "none"
}}

onMouseEnter={()=>setHoverStop(true)}
onMouseLeave={()=>setHoverStop(false)}
onClick={stopAI}

>
Stop
</button>

</div>

</div>

</div>

)

}

const styles = {

page:{
minHeight:"100vh",
display:"flex",
justifyContent:"center",
alignItems:"center",
background:"linear-gradient(135deg,#1e3c72,#2a5298)",
fontFamily:"Arial",
padding:"15px"
},

card:{
background:"white",
padding:"30px 20px",
borderRadius:"15px",
boxShadow:"0 10px 25px rgba(0,0,0,0.2)",
textAlign:"center",
width:"100%",
maxWidth:"750px"
},

title:{
marginBottom:"5px",
fontSize:"clamp(20px,4vw,32px)"
},

subtitle:{
color:"#666",
marginBottom:"20px",
fontSize:"clamp(12px,3vw,16px)"
},

cameraBox:{
width:"100%",
maxWidth:"640px",
aspectRatio:"4/3",
borderRadius:"12px",
overflow:"hidden",
border:"4px solid #2a5298",
margin:"auto",
background:"#000",
display:"flex",
justifyContent:"center",
alignItems:"center"
},

video:{
width:"100%",
height:"100%",
objectFit:"cover"
},

placeholder:{
color:"white",
fontSize:"clamp(14px,4vw,20px)",
textAlign:"center"
},

buttonContainer:{
marginTop:"25px",
display:"flex",
flexWrap:"wrap",
justifyContent:"center",
gap:"15px"
},

startBtn:{
padding:"10px 25px",
border:"none",
borderRadius:"8px",
background:"#00c853",
color:"white",
fontSize:"clamp(14px,3vw,16px)",
cursor:"pointer",
transition:"all 0.2s ease"
},

stopBtn:{
padding:"10px 25px",
border:"none",
borderRadius:"8px",
background:"#ff1744",
color:"white",
fontSize:"clamp(14px,3vw,16px)",
cursor:"pointer",
transition:"all 0.2s ease"
},

statusContainer:{
marginTop:"15px",
display:"flex",
justifyContent:"center",
alignItems:"center",
gap:"10px"
},

statusDot:{
width:"12px",
height:"12px",
borderRadius:"50%"
},

statusText:{
fontSize:"clamp(12px,3vw,14px)",
color:"#444"
},

popup:{
position:"fixed",
top:"15px",
right:"15px",
background:"black",
color:"white",
padding:"12px 18px",
borderRadius:"10px",
fontWeight:"bold",
boxShadow:"0 8px 20px rgba(0,0,0,0.3)",
zIndex:1000,
fontSize:"clamp(12px,3vw,14px)"
}

}

export default PostureUI