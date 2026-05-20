
// location.href="data.html"

// location.href="https://www.idbk.ac.rw/";
window.open("https://www.idbk.ac.rw/about","_blank");
let mugisha= confirm("are you sure want to close");
if(mugisha){
    window.close();
}

else{
    document.write("Yes still browsing");
}
function print_div(){
    window.print();
}