    const form= document.getElementById("myform")
    form.addEventListener("submit",
        function(e){
            e.preventDefault;
            const name=document.getElementById("name");
            const name=document.getElementById("location");
            const name=document.getElementById("date");
            const name=document.getElementById("phone");
            // empty check
            if(isEmpty(name)){
                ShowError("user can't empty");
                return;
            }
            if(isTooshort(name,8)){
                ShowError("user must have 8 character");
                return;

            }
            if(isDate(date)){
                let c=Number(prompt("enter your birht date"));
                let cry=2026;
                let me=cry-c;
                if(me>=18&&me<=25){
                    document.write("your are allowed");
                }
                else{
                    document.write("enter well data");
                }
                return;
            }
         if(isNumber(phone)){
            let a=Number(prompt("enter phone number"));
            if(a==16&&a!=15){
                document.write(a);
            }
            ShowError("enter number only");
            return;
         }

        }
    )
    functionshowError(msg){
        document.getElementById(message).textContent=msg;
        document.getElementsById("message");
        style.color="red";
        functionshowError(msg){
            document.getElementById("message").textContent=msg;
            document.stylecolor="green";
        }
    }