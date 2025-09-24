function encryption()
{
    let msg = document.getElementById("txt").value;
    if(!msg)
    {
        alert("Please enter a message to encrypt.");
        return;
    }
    let encrypt = btoa(msg); 
    document.getElementById("txt1").value = encrypt;
}

function decryption()
{
    let msg = document.getElementById("txt1").value;
    if(!msg)
    {
        alert("No Encrypted msg");
        return
    }
    let decrypt = atob(msg); 
    document.getElementById("txt1").value = decrypt;
}
document.getElementById("btn1").onclick = encryption;
document.getElementById("btn2").onclick = decryption;