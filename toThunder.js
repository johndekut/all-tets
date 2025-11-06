async function sendMessage() {
  const url = "http://localhost:3000"

 try {
   fetch(url , {
    method:"POST",
    headers:{
      "content-type":"application/json",
    },
    body:{
      message:"hello world",
      type: "text"
    }
  })

  response = res.json();
  console.log(response)

 } catch (error) {
  console.log(error)
 }
}
sendMessage();