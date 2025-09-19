const user = [
    {
        name: "dog",
        pic: "https://images.unsplash.com/photo-1503256207526-0d5d80fa2f47?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZG9nfGVufDB8fDB8fHww",
        bio: "Dog is a loyal pet for humans",
    },
    {
        name: "cat",
        pic: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2F0fGVufDB8fDB8fHww",
        bio: "Cat is a cute and fast-reacting pet",
    },
    {
        name :"tiger",
        pic: "https://images.unsplash.com/photo-1615963244664-5b845b2025ee?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dGlnZXJ8ZW58MHx8MHx8fDA%3D",
        bio:"that is tiger",
    },
    {
        name:"lion",
        pic:"https://plus.unsplash.com/premium_photo-1661900213349-c6e616eda162?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZGFnZXJvdXMlMjBsaW9ufGVufDB8fDB8fHww",
        bio:"that is lion",
    },
     {
        name:"elephant",
        pic:"https://images.unsplash.com/photo-1544211412-2a32426e7fd5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZWxlcGhhbnR8ZW58MHx8MHx8fDA%3D",
        bio:"that is big elephat",
     },
     {
        name:"deer",
        pic:"https://images.unsplash.com/photo-1637425981559-67cdc3bc3adf?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZGVhcnxlbnwwfHwwfHx8MA%3D%3D",
        bio:"that is deer and cute deer",
     },
     {
        name:"deer",
        pic:"https://images.unsplash.com/photo-1637425981559-67cdc3bc3adf?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZGVhcnxlbnwwfHwwfHx8MA%3D%3D",
        bio:"that is deer and cute deer",
     },
];

let container = document.querySelector("#container");
let  input = document.querySelector("input");

function show(arr) {
    // Clear previous results
    container.innerHTML = "";

    arr.forEach((user) => {
        let div = document.createElement("div");
        div.className = "img";

        let img = document.createElement("img");
        img.src = user.pic;

        let name = document.createElement("h2");
        name.textContent = user.name;

        let bio = document.createElement("p");
        bio.textContent = user.bio;

        div.appendChild(img);
        div.appendChild(name);
        div.appendChild(bio);

        container.appendChild(div);
    });
}


show(user);


input.addEventListener("input", function () {
    
    
    let msg= document.createElement("p");

    let found =false;
    let newuser= user.filter((u) =>{
        if(u.name.startsWith(input.value))
            {
                found=true;
                
            }
        
        return u.name.startsWith(input.value);
       
    
    });
    
    console.log(found);
    
    if(found==false)
    {
       
       msg.textContent="not found";
       document.body.appendChild(msg);
      
    }
    
   show(newuser);
   
});
