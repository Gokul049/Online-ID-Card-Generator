
document.getElementById("name-input").addEventListener("input", function(){
    document.getElementById("preview-name").textContent = this.value;
})

document.getElementById("dob-input").addEventListener("input", function(){
    document.getElementById("preview-dob").textContent = this.value;
})

document.getElementById("email-input").addEventListener("input", function(){
    document.getElementById("preview-email").textContent = this.value;
})

document.getElementById("number-input").addEventListener("input", function(){
    document.getElementById("preview-number").textContent = this.value;
})

document.getElementById("pan-input").addEventListener("input", function(){
    document.getElementById("preview-pan").textContent = this.value;
})

document.getElementById("aadhar-input").addEventListener("input", function(){
    document.getElementById("preview-aadhar").textContent = this.value;
})

document.getElementById("address-input").addEventListener("input", function(){
    document.getElementById("preview-address").textContent = this.value;
})

// img preview

document.getElementById("photo-input").addEventListener("change", function(e) {
    const file = e.target.files[0];
    document.getElementById("profilePhoto").src = URL.createObjectURL(file);
});


document.getElementById("btnDownload").addEventListener("click", function() {

    document.getElementById("id-card").style.borderRadius = "0px";

    html2canvas(document.getElementById("id-card")).then(canvas => {
        let link = document.createElement("a");
        link.download = "Card.png";
        link.href = canvas.toDataURL();
        link.click();
    });

     
    document.getElementById("name-input").value = "";
    document.getElementById("dob-input").value = "";
    document.getElementById("email-input").value = "";
    document.getElementById("number-input").value = "";
    document.getElementById("aadhar-input").value = "";
    document.getElementById("pan-input").value = "";
    document.getElementById("address-input").value = "";
    document.getElementById("photo-input").value = "";

    document.getElementById("preview-name").textContent = "Your Name"
    document.getElementById("preview-dob").textContent = "dd-mm-yyyy"
    document.getElementById("preview-email").textContent = "Your Email"
    document.getElementById("preview-number").textContent = "Your Phone Number"
    document.getElementById("preview-aadhar").textContent = "Your Aadhar Number"
    document.getElementById("preview-pan").textContent = "Your PAN Number"
    document.getElementById("preview-address").textContent = "Your Address"
    document.getElementById("profilePhoto").src = ""
    
    document.getElementById("id-card").style.borderRadius = "10px";





});

